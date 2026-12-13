import { describe, it, expect } from 'vitest'
import { vi } from 'vitest'
import { applyQuote, EMPTY_FORM, leadResolver, newSubmissionId, whatsappUrl, type FormValues } from '../../lib/lead-form'
import { WHATSAPP_NUMBER } from '../../content/site'

// T10.1.2 (plan 15.3 and 15.4): helpers used by the form.
const filled: FormValues = { ...EMPTY_FORM, name: 'Test Person', phone: '9000000000', service: 'solar' }

describe('leadResolver (browser checks = server checks)', () => {
  it('passes a valid form and returns the normalised values', () => {
    const { errors, values } = leadResolver({ ...filled, phone: '+91 90000 00000' })
    expect(errors).toEqual({})
    expect((values as { phone: string }).phone).toBe('9000000000')
  })

  // The messages below are the plan 15.2 wording, typed here on purpose (F22 T1-20).
  it('reports each bad field once, with the plan 15.2 message', () => {
    const { errors } = leadResolver({ ...EMPTY_FORM, email: 'bad' })
    expect(errors.name?.message).toBe('Enter your name')
    expect(errors.phone?.message).toBe('Enter a 10-digit mobile number')
    expect(errors.service?.message).toBe('Choose a service')
    expect(errors.email?.message).toBe('Check the email address')
  })

  it('refuses a filled trap field', () => {
    expect(leadResolver({ ...filled, company_website: 'x' }).errors.company_website).toBeDefined()
  })
})

describe('applyQuote (plan 15.4)', () => {
  it('selects a known service and adds the message once', () => {
    const once = applyQuote(EMPTY_FORM, { service: 'accounts', message: 'Pricing: Accounts' })
    expect(once.service).toBe('accounts')
    expect(once.message).toBe('Pricing: Accounts')
    const twice = applyQuote(once, { service: 'accounts', message: 'Pricing: Accounts' })
    expect(twice.message).toBe('Pricing: Accounts')
  })

  it('keeps typed text and adds a new quote message on a new line', () => {
    const next = applyQuote({ ...EMPTY_FORM, message: 'Please call after 6' }, { service: 'solar', message: 'Plan: 3 kW' })
    expect(next.message).toBe('Please call after 6\nPlan: 3 kW')
  })

  it('ignores an unknown service and keeps the current one', () => {
    expect(applyQuote({ ...EMPTY_FORM, service: 'drawings' }, { service: 'rockets', message: '' }).service).toBe('drawings')
  })
})

describe('whatsappUrl (plan 15.3)', () => {
  it('carries the typed details, encoded, to the business number', () => {
    const url = whatsappUrl({ ...filled, message: 'Roof 40 ft' })
    expect(url.startsWith(`https://wa.me/${WHATSAPP_NUMBER}?text=`)).toBe(true)
    const text = decodeURIComponent(url.split('?text=')[1])
    expect(text).toContain('Name: Test Person')
    expect(text).toContain('Phone: 9000000000')
    expect(text).toContain('Service: Solar')
    expect(text).toContain('Message: Roof 40 ft')
  })

  // F2-14: the location line was never asserted. It is in the text only when a location was typed.
  it('adds the location line only when a location was typed (F2-14)', () => {
    const withLocation = decodeURIComponent(whatsappUrl({ ...filled, location: 'Kukatpally' }).split('?text=')[1])
    expect(withLocation).toContain('Location: Kukatpally')
    const withoutLocation = decodeURIComponent(whatsappUrl({ ...filled, location: '' }).split('?text=')[1])
    expect(withoutLocation).not.toContain('Location:')
  })
})

describe('newSubmissionId', () => {
  it('makes a UUID each time', () => {
    const id = newSubmissionId()
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i)
    expect(newSubmissionId()).not.toBe(id)
  })

  // F2-14: the fallback runs only when the browser has no randomUUID. It must still make a version 4 UUID, each time new.
  it('falls back when randomUUID is missing, and still makes a version 4 UUID (F2-14)', () => {
    const real = globalThis.crypto
    vi.stubGlobal('crypto', { getRandomValues: (bytes: Uint8Array) => real.getRandomValues(bytes) })
    try {
      const first = newSubmissionId()
      expect(first).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
      expect(newSubmissionId()).not.toBe(first)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
