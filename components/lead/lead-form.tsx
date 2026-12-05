'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { SERVICE_IDS } from '@/lib/lead-schema'
import { ServiceIcon } from '@/components/v4/icons'
import {
  EMPTY_FORM, SERVICE_LABELS, applyQuote, clearDraft, leadResolver, newSubmissionId, readDraft, saveDraft,
  whatsappUrl, type FormPayload, type FormValues,
} from '@/lib/lead-form'
import { readQuote, PREFILL_EVENT, type QuoteValues } from '@/lib/quote'
import { PHONE_DISPLAY, PHONE_TEL } from '@/content/site'
import { Turnstile, type TurnstileHandle } from '@/components/lead/turnstile'

type Status = 'idle' | 'sending' | 'success' | 'failure'


// Plan 15.3: Idle, Checking, Sending, Success and Failure, with the server's ok:true as the only success.
export const LeadForm: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle')
  const [doneName, setDoneName] = useState('')
  const [donePhone, setDonePhone] = useState('')
  const okRef = useRef<HTMLDivElement>(null)
  const sendRef = useRef<HTMLButtonElement>(null)
  const sourceRef = useRef<string>('direct')
  const submissionRef = useRef<string | null>(null)
  const sendingRef = useRef(false)
  const turnstile = useRef<TurnstileHandle>(null)

  const {
    register, handleSubmit, setValue, getValues, watch, formState: { errors, isSubmitted },
  } = useForm<FormValues, unknown, FormPayload>({
    defaultValues: EMPTY_FORM,
    resolver: leadResolver as unknown as Resolver<FormValues, unknown, FormPayload>,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  })

  // Restore the typed values, then apply a quote link's values (plan 15.4).
  useEffect(() => {
    const draft = readDraft()
    if (draft) {
      for (const key of ['name', 'phone', 'service', 'location', 'email', 'message'] as const) {
        if (typeof draft[key] === 'string') setValue(key, draft[key] as string)
      }
    }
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
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [getValues, setValue])

  // Keep the typed values for this tab (values are not sent until the visitor submits).
  useEffect(() => {
    const sub = watch((values) => {
      if (status === 'idle' || status === 'failure') saveDraft(values as FormValues)
    })
    return () => sub.unsubscribe()
  }, [watch, status])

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
      setStatus('failure')
      return
    }

    let ok = false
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
    } finally {
      sendingRef.current = false
      turnstile.current?.reset()
    }

    if (ok) {
      setDoneName(data.name)
      setDonePhone(data.phone)
      submissionRef.current = null
      clearDraft()
      setStatus('success')
    } else {
      setStatus('failure')
    }
  }

  const onValid = (data: FormPayload) => send(data)
  // Plan 15.3 (Checking): move focus to the first field with an error. The service has two visible controls
  // (pills on desktop, a dropdown on phones) and a hidden value, so it is focused here, not by the form library.
  const onInvalid = (bad: Record<string, unknown>) => {
    const first = (['service', 'name', 'phone', 'location', 'email', 'message'] as const).find((key) => bad[key])
    if (first === 'service') {
      const dropdown = document.querySelector<HTMLElement>('#contact .sp-btn')
      if (dropdown && dropdown.offsetParent) dropdown.focus()
      else document.querySelector<HTMLElement>('#contact input[name="svc"]')?.focus()
    } else if (first) document.getElementById(`lead-${first}`)?.focus()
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
    const shown = `+91\u00a0${donePhone.slice(0, 5)}\u00a0${donePhone.slice(5)}`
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
            Call {PHONE_DISPLAY.replace(/ /g, '\u00a0')}
          </a>
          <a className="btn btn-s" href={whatsappUrl({ ...EMPTY_FORM, name: doneName, service: service || '' })} target="_blank" rel="noopener noreferrer" data-service-label={label}>
            WhatsApp
          </a>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'
  // The service, name, mobile and email lines are always in the page (the design has them, and a live region
  // that is already there is announced reliably). Location and message have none in the design, so theirs
  // is added only when there is something to say; an empty one would add 5 px of height.
  const err = (id: string, message?: string, always = true) =>
    always || message ? (
      <p className="er" id={id} role="alert">
        {message}
      </p>
    ) : null

  return (
    <form noValidate onSubmit={handleSubmit(onValid, onInvalid)} aria-busy={sending}>
      <fieldset className="f" id="g-s" data-bad={errors.service ? '' : undefined} disabled={sending}>
        <legend>What do you need?</legend>
        <div className="tg" role="radiogroup" aria-label="Service">
          {SERVICE_IDS.map((id) => (
            <label className="tl" key={id}>
              <input type="radio" name="svc" value={id} checked={service === id} onChange={() => pickService(id)} />
              <span className="tc">
                <ServiceIcon k={id} />
                {SERVICE_LABELS[id]}
              </span>
            </label>
          ))}
        </div>
        <ServiceDropdown value={service} onPick={pickService} />
        <input type="hidden" id="lead-service" {...register('service')} />
        {err('lead-service-error', errors.service?.message)}
      </fieldset>

      <fieldset className="nofs" disabled={sending}>
        <div className="fr">
          <div className="f" data-bad={errors.name ? '' : undefined}>
            <label htmlFor="lead-name">Your name</label>
            <input id="lead-name" className="in" type="text" autoComplete="name" maxLength={80} aria-invalid={!!errors.name} aria-describedby="lead-name-error" {...register('name')} />
            {err('lead-name-error', errors.name?.message)}
          </div>
          <div className="f" data-bad={errors.phone ? '' : undefined}>
            <label htmlFor="lead-phone">Mobile number</label>
            <div className="ph">
              <em>+91</em>
              <input id="lead-phone" className="in" type="tel" inputMode="tel" autoComplete="tel" aria-invalid={!!errors.phone} aria-describedby="lead-phone-error" {...register('phone')} />
            </div>
            {err('lead-phone-error', errors.phone?.message)}
          </div>
        </div>
        <div className="fr">
          <div className="f" data-bad={errors.location ? '' : undefined}>
            <label htmlFor="lead-location">
              Location <small>(optional)</small>
            </label>
            <input id="lead-location" className="in" type="text" autoComplete="address-level2" maxLength={100} placeholder="e.g. Kukatpally" aria-invalid={!!errors.location} aria-describedby={errors.location ? 'lead-location-error' : undefined} {...register('location')} />
            {err('lead-location-error', errors.location?.message, false)}
          </div>
          <div className="f" data-bad={errors.email ? '' : undefined}>
            <label htmlFor="lead-email">
              Email <small>(optional)</small>
            </label>
            <input id="lead-email" className="in" type="email" inputMode="email" autoComplete="email" maxLength={120} aria-invalid={!!errors.email} aria-describedby="lead-email-error" {...register('email')} />
            {err('lead-email-error', errors.email?.message)}
          </div>
        </div>
        <div className="f" data-bad={errors.message ? '' : undefined}>
          <label htmlFor="lead-message">
            Anything else? <small>(optional)</small>
          </label>
          <textarea id="lead-message" maxLength={1000} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'lead-message-error' : undefined} {...register('message')} />
          {err('lead-message-error', errors.message?.message, false)}
        </div>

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
            or call <a href={PHONE_TEL}>{PHONE_DISPLAY.replace(/ /g, '\u00a0')}</a>.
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
function ServiceDropdown({ value, onPick }: { value: string; onPick: (id: string) => void }) {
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
      <button type="button" className="sp-btn" ref={btn} aria-haspopup="listbox" aria-expanded={open} aria-controls="spl" onClick={() => setOpen((v) => !v)}>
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
      <div className="spl" id="spl" role="listbox" aria-label="Services" ref={list} hidden={!open} onKeyDown={onKey}>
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
