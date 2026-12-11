'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { SERVICE_IDS } from '@/lib/lead-schema'
import { ServiceIcon } from '@/components/v4/icons'
import {
  DRAFT_EVENT, DRAFT_KEYS, EMPTY_FORM, SERVICE_LABELS, applyQuote, clearDraft, leadResolver, newSubmissionId, readDraft,
  saveDraft, whatsappUrl, type FormPayload, type FormValues,
} from '@/lib/lead-form'
import { readQuote, PREFILL_EVENT, type QuoteValues } from '@/lib/quote'
import { PHONE_DISPLAY, PHONE_TEL } from '@/content/site'
import { Turnstile, type TurnstileHandle } from '@/components/lead/turnstile'
import { track } from '@/lib/analytics'

type Status = 'idle' | 'sending' | 'success' | 'failure'

// The popup keeps only the fields it shows (plan 16.1).
const SHORT_DRAFT_KEYS = ['name', 'phone', 'service'] as const

export interface LeadFormProps {
  // "full": the contact section (every field). "short": the popup (name, mobile and service only; plan 16.1).
  variant?: 'full' | 'short'
  // Prefix for element IDs, so two forms can be on one page. The contact form keeps "lead".
  idPrefix?: string
  // The source sent with the enquiry when no quote link sets one (plan 15.2).
  source?: string
}

// Plan 15.3: Idle, Checking, Sending, Success and Failure, with the server's ok:true as the only success.
export const LeadForm: React.FC<LeadFormProps> = ({ variant = 'full', idPrefix = 'lead', source = 'direct' }) => {
  const [status, setStatus] = useState<Status>('idle')
  const [doneName, setDoneName] = useState('')
  const [donePhone, setDonePhone] = useState('')
  const okRef = useRef<HTMLDivElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const sourceRef = useRef<string>(source)
  const submissionRef = useRef<string | null>(null)
  const sendingRef = useRef(false)
  const turnstile = useRef<TurnstileHandle>(null)
  const short = variant === 'short'

  const {
    register, handleSubmit, setValue, getValues, watch, formState: { errors, isSubmitted },
  } = useForm<FormValues, unknown, FormPayload>({
    defaultValues: EMPTY_FORM,
    resolver: leadResolver as unknown as Resolver<FormValues, unknown, FormPayload>,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  // Restore the typed values, then apply a quote link's values (plan 15.4). The draft is read again when the popup
  // hands over to the contact form (DRAFT_EVENT), so the typed values are kept (plan 16.1).
  useEffect(() => {
    const restoreDraft = () => {
      const draft = readDraft()
      if (!draft) return
      for (const key of DRAFT_KEYS) {
        if (typeof draft[key] === 'string') setValue(key, draft[key] as string)
      }
    }
    restoreDraft()
    const apply = (quote: QuoteValues) => {
      sourceRef.current = quote.source || 'direct'
      const next = applyQuote(getValues(), quote)
      setValue('service', next.service)
      setValue('message', next.message)
    }
    const saved = readQuote()
    if (saved) apply(saved)

    const onPrefill = (event: Event) => apply((event as CustomEvent<QuoteValues>).detail)
    window.addEventListener(PREFILL_EVENT, onPrefill)
    window.addEventListener(DRAFT_EVENT, restoreDraft)
    return () => {
      window.removeEventListener(PREFILL_EVENT, onPrefill)
      window.removeEventListener(DRAFT_EVENT, restoreDraft)
    }
  }, [getValues, setValue])

  // Keep the typed values for this tab (values are not sent until the visitor submits).
  useEffect(() => {
    const sub = watch((values) => {
      if (status === 'idle' || status === 'failure') saveDraft(values as FormValues, short ? SHORT_DRAFT_KEYS : DRAFT_KEYS)
    })
    return () => sub.unsubscribe()
  }, [watch, status, short])

  const send = async (data: FormPayload) => {
    if (sendingRef.current) return
    sendingRef.current = true
    setStatus('sending')
    if (!submissionRef.current) submissionRef.current = newSubmissionId()

    // A token is asked for at submit time; each one works once (plan 15.3).
    const token = await turnstile.current?.execute()
    if (!token) {
      turnstile.current?.reset()
      sendingRef.current = false
      track('lead_error', { code: 'turnstile' })
      setStatus('failure')
      return
    }

    let ok = false
    let reason = 'server'
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          submissionId: submissionRef.current,
          source: sourceRef.current,
          turnstileToken: token,
        }),
      })
      const body = (await response.json().catch(() => null)) as { ok?: boolean } | null
      ok = response.ok && body?.ok === true
    } catch {
      ok = false
      reason = 'network'
    } finally {
      sendingRef.current = false
      turnstile.current?.reset()
    }

    if (ok) {
      setDoneName(data.name)
      setDonePhone(data.phone)
      submissionRef.current = null
      clearDraft()
      track('lead_success', { source: sourceRef.current, service: data.service })
      setStatus('success')
    } else {
      track('lead_error', { code: reason })
      setStatus('failure')
    }
  }

  const onValid = (data: FormPayload) => send(data)
  // Plan 15.3 (Checking): move focus to the first field with an error. The service has two visible controls
  // (pills on desktop, a dropdown on phones) and a hidden value, so it is focused here, not by the form library.
  const onInvalid = (bad: Record<string, unknown>) => {
    const first = (['service', 'name', 'phone', 'location', 'email', 'message'] as const).find((key) => bad[key])
    if (first === 'service') {
      const dropdown = formRef.current?.querySelector<HTMLElement>('.sp-btn')
      if (dropdown && dropdown.offsetParent) dropdown.focus()
      else formRef.current?.querySelector<HTMLElement>('input[name="svc"]')?.focus()
    } else if (first) document.getElementById(`${idPrefix}-${first}`)?.focus()
  }

  useEffect(() => {
    if (status === 'success') okRef.current?.focus()
    // The form is disabled while sending, which drops the keyboard focus. After a failure put it back on the
    // button ("Try again"), so a keyboard user does not start again from the top of the page.
    if (status === 'failure') sendRef.current?.focus()
  }, [status])

  const service = watch('service')
  const pickService = (id: string) => setValue('service', id, { shouldValidate: isSubmitted, shouldDirty: true })

  if (status === 'success') {
    const first = doneName.trim().split(/\s+/)[0]
    const label = (SERVICE_LABELS[service as keyof typeof SERVICE_LABELS] ?? 'your enquiry').toLowerCase()
    const shown = `+91 ${donePhone.slice(0, 5)} ${donePhone.slice(5)}`
    return (
      <div className="ok" role="status" tabIndex={-1} ref={okRef}>
        <div className="chk">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0F1D18" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
        <h3>Thank you, {first}. We have your request.</h3>
        <p>
          We will call you on <b>{shown}</b>. You can also reach us now.
        </p>
        <div className="acts">
          <a className="btn btn-p" href={PHONE_TEL}>
            Call {PHONE_DISPLAY.replace(/ /g, ' ')}
          </a>
          <a className="btn btn-s" href={whatsappUrl({ ...EMPTY_FORM, name: doneName, service: service || '' })} target="_blank" rel="noopener noreferrer" data-service-label={label}>
            WhatsApp
          </a>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'
  const id = (name: string) => `${idPrefix}-${name}`
  // The service, name, mobile and email lines are always in the page (the design has them, and a live region
  // that is already there is announced reliably). Location and message have none in the design, so theirs
  // is added only when there is something to say; an empty one would add 5 px of height.
  const err = (name: string, message?: string, always = true) =>
    always || message ? (
      <p className="er" id={id(`${name}-error`)} role="alert">
        {message}
      </p>
    ) : null

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit(onValid, onInvalid)} aria-busy={sending} className={short ? 'pop-form' : undefined}>
      <fieldset className="f" id={variant === 'full' ? 'g-s' : id('g-s')} data-bad={errors.service ? '' : undefined} disabled={sending}>
        <legend>What do you need?</legend>
        {!short && (
          <div className="tg" role="radiogroup" aria-label="Service">
            {SERVICE_IDS.map((serviceId) => (
              <label className="tl" key={serviceId}>
                <input type="radio" name="svc" value={serviceId} checked={service === serviceId} onChange={() => pickService(serviceId)} />
                <span className="tc">
                  <ServiceIcon k={serviceId} />
                  {SERVICE_LABELS[serviceId]}
                </span>
              </label>
            ))}
          </div>
        )}
        <ServiceDropdown value={service} onPick={pickService} listId={variant === 'full' ? 'spl' : id('spl')} />
        <input type="hidden" id={id('service')} {...register('service')} />
        {err('service', errors.service?.message)}
      </fieldset>

      <fieldset className="nofs" disabled={sending}>
        <div className="fr">
          <div className="f" data-bad={errors.name ? '' : undefined}>
            <label htmlFor={id('name')}>Your name</label>
            <input id={id('name')} className="in" type="text" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby={id('name-error')} {...register('name')} />
            {err('name', errors.name?.message)}
          </div>
          <div className="f" data-bad={errors.phone ? '' : undefined}>
            <label htmlFor={id('phone')}>Mobile number</label>
            <div className="ph">
              <em>+91</em>
              <input id={id('phone')} className="in" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby={id('phone-error')} {...register('phone')} />
            </div>
            {err('phone', errors.phone?.message)}
          </div>
        </div>
        {!short && (
          <>
            <div className="fr">
              <div className="f" data-bad={errors.location ? '' : undefined}>
                <label htmlFor={id('location')}>
                  Location <small>(optional)</small>
                </label>
                <input id={id('location')} className="in" type="text" autoComplete="address-level2" maxLength={100} placeholder="e.g. Kukatpally" aria-invalid={!!errors.location} aria-describedby={errors.location ? id('location-error') : undefined} {...register('location')} />
                {err('location', errors.location?.message, false)}
              </div>
              <div className="f" data-bad={errors.email ? '' : undefined}>
                <label htmlFor={id('email')}>
                  Email <small>(optional)</small>
                </label>
                <input id={id('email')} className="in" type="email" inputMode="email" autoComplete="email" maxLength={120} aria-invalid={!!errors.email} aria-describedby={id('email-error')} {...register('email')} />
                {err('email', errors.email?.message)}
              </div>
            </div>
            <div className="f" data-bad={errors.message ? '' : undefined}>
              <label htmlFor={id('message')}>
                Anything else? <small>(optional)</small>
              </label>
              <textarea id={id('message')} maxLength={1000} aria-invalid={!!errors.message} aria-describedby={errors.message ? id('message-error') : undefined} {...register('message')} />
              {err('message', errors.message?.message, false)}
            </div>
          </>
        )}

        <Turnstile ref={turnstile} />

        {/* Trap field (plan 15.2): hidden from people and screen readers, must stay empty. */}
        <div className="hp" aria-hidden="true">
          <label>
            Company website
            <input tabIndex={-1} autoComplete="off" {...register('company_website')} />
          </label>
        </div>

        {status === 'failure' && (
          <div className="ferr" role="alert">
            We couldn&rsquo;t send that. Your details are still here.{' '}
            <a href={whatsappUrl(getValues())} target="_blank" rel="noopener noreferrer">
              Send it on WhatsApp
            </a>{' '}
            or call <a href={PHONE_TEL}>{PHONE_DISPLAY.replace(/ /g, ' ')}</a>.
          </div>
        )}

        <button type="submit" className="btn btn-p send" aria-busy={sending} disabled={sending} ref={sendRef}>
          {sending && <i className="spin" aria-hidden="true" />}
          <span>{sending ? 'Sending…' : status === 'failure' ? 'Try again' : 'Request a callback'}</span>
        </button>
        <p className="fine">By sending, you agree that we may contact you about your enquiry.</p>
      </fieldset>
    </form>
  )
}

// Phones: one button that shows the chosen service; desktop keeps the pills above. Both write the same value.
function ServiceDropdown({ value, onPick, listId }: { value: string; onPick: (id: string) => void; listId: string }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const chosen = SERVICE_IDS.find((id) => id === value)

  useEffect(() => {
    const away = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [])

  useEffect(() => {
    if (!open) return
    const target = list.current?.querySelector<HTMLElement>('[aria-selected=true]') ?? (list.current?.firstElementChild as HTMLElement | null)
    target?.focus()
  }, [open])

  const onKey = (e: React.KeyboardEvent) => {
    const items = [...(list.current?.querySelectorAll<HTMLElement>('.so') ?? [])]
    const i = items.indexOf(document.activeElement as HTMLElement)
    if (e.key === 'Escape') {
      e.preventDefault()
      setOpen(false)
      btn.current?.focus()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      items[(i + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length]?.focus()
    } else if (e.key === 'Home' || e.key === 'End') {
      e.preventDefault()
      ;(e.key === 'Home' ? items[0] : items[items.length - 1])?.focus()
    } else if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div className="sp" ref={root}>
      <button type="button" className="sp-btn" ref={btn} aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} onClick={() => setOpen((v) => !v)}>
        {chosen ? (
          <span className={`sp-val${SERVICE_LABELS[chosen].length > 9 ? ' long' : ''}`}>
            <span className="ic">
              <ServiceIcon k={chosen} />
            </span>
            <span className="tx">
              <b>{SERVICE_LABELS[chosen]}</b>
            </span>
          </span>
        ) : (
          <span className="sp-ph">Select a service</span>
        )}
        <svg className="sp-chev" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      <div className="spl" id={listId} role="listbox" aria-label="Services" ref={list} hidden={!open} onKeyDown={onKey}>
        {SERVICE_IDS.map((id) => (
          <button
            key={id}
            type="button"
            className="so"
            role="option"
            data-v={id}
            aria-selected={id === value}
            onClick={() => {
              onPick(id)
              setOpen(false)
              btn.current?.focus()
            }}
          >
            <span className="ic">
              <ServiceIcon k={id} />
            </span>
            <span className="tx">
              <b>{SERVICE_LABELS[id]}</b>
            </span>
            <svg className="ck" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  )
}
