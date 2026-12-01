'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useForm, type Resolver } from 'react-hook-form'
import { SERVICE_IDS } from '@/lib/lead-schema'
import {
  EMPTY_FORM, SERVICE_LABELS, applyQuote, clearDraft, leadResolver, newSubmissionId, readDraft, saveDraft,
  whatsappUrl, type FormPayload, type FormValues,
} from '@/lib/lead-form'
import { readQuote, PREFILL_EVENT, type QuoteValues } from '@/lib/quote'
import { PHONE_DISPLAY, PHONE_TEL } from '@/content/site'
import { buttonVariants } from '@/components/ui/button'
import { Turnstile, type TurnstileHandle } from '@/components/lead/turnstile'

type Status = 'idle' | 'sending' | 'success' | 'failure'

const LABEL = 'font-instrument text-sm font-medium text-[var(--ink)]'
const FIELD =
  'h-12 w-full px-4 rounded-[12px] bg-[var(--white)] border border-[var(--field-line)] font-instrument text-base text-[var(--ink)] placeholder:text-[var(--soft)]/60 focus:outline-none focus:border-[var(--ink)] focus-visible:ring-2 focus-visible:ring-[var(--ink)] aria-[invalid=true]:border-[var(--error)]'
const ERROR = 'font-instrument text-xs text-[var(--error)] mt-0.5'

// Plan 15.3: Idle, Checking, Sending, Success and Failure, with the server's ok:true as the only success.
export const LeadForm: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle')
  const [doneName, setDoneName] = useState('')
  const sourceRef = useRef<string>('direct')
  const submissionRef = useRef<string | null>(null)
  const sendingRef = useRef(false)
  const turnstile = useRef<TurnstileHandle>(null)

  const {
    register, handleSubmit, setValue, getValues, watch, formState: { errors }, reset,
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
      submissionRef.current = null
      clearDraft()
      setStatus('success')
    } else {
      setStatus('failure')
    }
  }

  const onValid = (data: FormPayload) => send(data)
  // handleSubmit focuses the first field with an error (plan 15.3: Checking).
  const onInvalid = () => {}

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-6">
        <p className="font-bricolage text-2xl font-semibold text-[var(--ink)] m-0">
          Thank you, {doneName}. We have your request.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={PHONE_TEL} className={buttonVariants({ variant: 'primary' })}>Call {PHONE_DISPLAY}</a>
          <a href={whatsappUrl({ ...EMPTY_FORM, name: doneName })} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'secondary' })}>WhatsApp</a>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'

  return (
    <form noValidate onSubmit={handleSubmit(onValid, onInvalid)} className="flex flex-col gap-5">
      <fieldset disabled={sending} className="flex flex-col gap-5 min-w-0 border-0 p-0 m-0">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-name" className={LABEL}>Your name</label>
          <input id="lead-name" className={FIELD} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'lead-name-error' : undefined} {...register('name')} />
          {errors.name && <span id="lead-name-error" className={ERROR}>{errors.name.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-phone" className={LABEL}>Mobile number</label>
          <input id="lead-phone" type="tel" inputMode="tel" autoComplete="tel" className={FIELD} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'lead-phone-error' : undefined} {...register('phone')} />
          {errors.phone && <span id="lead-phone-error" className={ERROR}>{errors.phone.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-service" className={LABEL}>Service</label>
          <select id="lead-service" className={FIELD} aria-invalid={!!errors.service} aria-describedby={errors.service ? 'lead-service-error' : undefined} {...register('service')}>
            <option value="">Choose a service</option>
            {SERVICE_IDS.map((id) => (
              <option key={id} value={id}>{SERVICE_LABELS[id]}</option>
            ))}
          </select>
          {errors.service && <span id="lead-service-error" className={ERROR}>{errors.service.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-location" className={LABEL}>Area (optional)</label>
          <input id="lead-location" className={FIELD} autoComplete="address-level2" aria-invalid={!!errors.location} {...register('location')} />
          {errors.location && <span className={ERROR}>{errors.location.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-email" className={LABEL}>Email (optional)</label>
          <input id="lead-email" type="email" inputMode="email" autoComplete="email" className={FIELD} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'lead-email-error' : undefined} {...register('email')} />
          {errors.email && <span id="lead-email-error" className={ERROR}>{errors.email.message}</span>}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lead-message" className={LABEL}>What you need (optional)</label>
          <textarea id="lead-message" rows={4} className={`${FIELD} h-auto py-3`} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'lead-message-error' : undefined} {...register('message')} />
          {errors.message && <span id="lead-message-error" className={ERROR}>{errors.message.message}</span>}
        </div>

        <Turnstile ref={turnstile} />

        {/* Trap field (plan 15.2): hidden from people and screen readers, must stay empty. */}
        <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
          <label>
            Company website
            <input tabIndex={-1} autoComplete="off" {...register('company_website')} />
          </label>
        </div>

        {status === 'failure' && (
          <div role="alert" className="flex flex-col gap-3 rounded-[12px] border border-[var(--error)] p-4">
            <p className="m-0 font-instrument text-base text-[var(--ink)]">We couldn&apos;t send that. Your details are still here.</p>
            <div className="flex flex-wrap gap-3">
              <button type="button" className={buttonVariants({ variant: 'primary' })} onClick={() => handleSubmit(onValid, onInvalid)()}>
                Try again
              </button>
              <a href={whatsappUrl(getValues())} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'secondary' })}>
                Send on WhatsApp
              </a>
            </div>
          </div>
        )}

        {status !== 'failure' && (
          <button type="submit" className={buttonVariants({ variant: 'primary', className: 'w-full sm:w-auto' })} aria-busy={sending} disabled={sending}>
            {sending ? (
              <span className="inline-flex items-center gap-2">
                <span aria-hidden="true" className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                Sending…
              </span>
            ) : (
              'Request a callback'
            )}
          </button>
        )}

        <p className="m-0 font-instrument text-sm text-[var(--soft)]">
          By sending, you agree that we may contact you about your enquiry.
        </p>
      </fieldset>
    </form>
  )
}

