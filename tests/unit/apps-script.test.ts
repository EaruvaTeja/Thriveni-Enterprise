import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { beforeEach, describe, expect, it } from 'vitest'
import { loadScript, type ScriptHarness } from '../helpers/apps-script'

// F13 (plan 18): the lead script's decisions, run for real in a sandbox. Each test seeds an in-memory Leads tab.
// Test data only: the names, phone numbers and emails are made up.

const UUID = '3f2a9c1e-7b4d-4e8a-9c6f-1a2b3c4d5e6f'
const KEY = 'test-key-0123456789abcdef0123456789abcdef'

const valid = (over: Record<string, unknown> = {}) => ({
  key: KEY,
  submissionId: UUID,
  name: 'Ravi Kumar',
  phone: '+91 98765 43210',
  email: 'ravi@example.test',
  location: 'Gachibowli',
  service: 'solar',
  message: 'Please call me.',
  source: 'hero',
  company_website: '',
  ...over,
})

let h: ScriptHarness

beforeEach(() => {
  h = loadScript()
  h.setupSheet()
})

// Writes a row below the header, as a saved lead or a hand-typed row would be.
function seed(values: Partial<Record<'leadId' | 'received' | 'name' | 'phone' | 'email' | 'service' | 'message' | 'source' | 'submissionId' | 'status' | 'attempts' | 'lastAttempt', unknown>>) {
  const row = h.getLastRow() + 1
  const v = {
    leadId: 'TE-SEED0001', received: h.date('2026-12-10T04:00:00Z'), name: 'Test Person', phone: '9876543210',
    email: '', service: 'solar', message: 'Test message', source: 'hero', submissionId: UUID,
    status: 'PENDING', attempts: 0, lastAttempt: '', ...values,
  }
  const line = [v.leadId, v.received, v.name, v.phone, v.email, '', v.service, v.message, v.source, v.submissionId,
    v.status, v.attempts, v.lastAttempt, 'New', '']
  line.forEach((value, i) => h.setCell(row, i + 1, value))
  return row
}

const statusOf = (row: number) => h.getCell(row, 11)

type Mail = { to: string; subject: string; replyTo?: string; name?: string; body: string; htmlBody: string }
// The team's email goes to NOTIFY_TO (the client); the customer's goes to the address they gave.
const team = (): Mail[] => h.state.sent.filter((m) => (m as Mail).to === 'owner@example.test') as Mail[]
const customer = (): Mail[] => h.state.sent.filter((m) => (m as Mail).to === 'ravi@example.test') as Mail[]

describe('saving a lead (plan 18.3)', () => {
  it('saves one row with a TE- lead ID, PENDING status, New follow-up and a normalised phone', () => {
    const r = h.post(valid())
    expect(r.ok).toBe(true)
    expect(r.id).toMatch(/^TE-[0-9A-F]{8}$/)
    expect(h.getCell(2, 1)).toBe(r.id)
    expect(h.getCell(2, 4)).toBe('9876543210')
    expect(h.getCell(2, 14)).toBe('New')
    expect(h.getLastRow()).toBe(2)
  })

  it('does not add a second row for a repeated submissionId, and answers with the same lead ID', () => {
    const first = h.post(valid())
    const second = h.post(valid())
    expect(second.ok).toBe(true)
    expect(second.id).toBe(first.id)
    expect(h.getLastRow()).toBe(2)
  })

  it('refuses a submissionId that is not a UUID, and saves nothing', () => {
    expect(h.post(valid({ submissionId: 'not-a-uuid' }))).toEqual({ ok: false, code: 'VALIDATION' })
    expect(h.getLastRow()).toBe(1)
  })

  it('refuses a wrong or missing key with AUTH, and does no work', () => {
    expect(h.post(valid({ key: 'wrong' }))).toEqual({ ok: false, code: 'AUTH' })
    const noKey: Record<string, unknown> = { ...valid() }
    delete noKey.key
    expect(h.post(noKey)).toEqual({ ok: false, code: 'AUTH' })
    expect(h.getLastRow()).toBe(1)
  })

  it('refuses a filled trap field, and saves nothing', () => {
    expect(h.post(valid({ company_website: 'http://spam.example.test' }))).toEqual({ ok: false, code: 'VALIDATION' })
    expect(h.getLastRow()).toBe(1)
  })

  it('refuses a body over 10 KB even when it is valid JSON, and saves nothing', () => {
    // a valid lead with an extra field that pushes the body past the limit
    expect(h.post({ ...valid(), padding: 'x'.repeat(11 * 1024) })).toEqual({ ok: false, code: 'VALIDATION' })
    expect(h.getLastRow()).toBe(1)
  })

  it('refuses malformed JSON', () => {
    expect(h.postRaw('{not json')).toEqual({ ok: false, code: 'VALIDATION' })
  })

  it('answers BUSY when another request holds the lock, and saves nothing', () => {
    h.state.lockFree = false
    expect(h.post(valid())).toEqual({ ok: false, code: 'BUSY' })
    expect(h.getLastRow()).toBe(1)
  })

  it('answers SERVER and logs the details when the Leads tab is missing', () => {
    h.state.props.SHEET_TAB = 'Missing'
    expect(h.post(valid())).toEqual({ ok: false, code: 'SERVER' })
    expect(h.state.logs.join('\n')).toContain('doPost failed')
  })

  it('refuses a phone number that is not an Indian mobile number', () => {
    expect(h.post(valid({ phone: '12345' }))).toEqual({ ok: false, code: 'VALIDATION' })
  })

  it('accepts a phone with a leading 0 and saves it as 10 digits', () => {
    h.post(valid({ phone: '098765 43210' }))
    expect(h.getCell(2, 4)).toBe('9876543210')
  })

  it('refuses an unknown service and an invalid email', () => {
    expect(h.post(valid({ service: 'rockets' }))).toEqual({ ok: false, code: 'VALIDATION' })
    expect(h.post(valid({ email: 'not-an-email', submissionId: '3f2a9c1e-7b4d-4e8a-9c6f-1a2b3c4d5e70' }))).toEqual({ ok: false, code: 'VALIDATION' })
  })

  it('stores text that starts with a formula character with a leading apostrophe', () => {
    h.post(valid({ name: '=HYPERLINK("https://example.test")' }))
    expect(h.getCell(2, 3)).toBe('\'=HYPERLINK("https://example.test")')
  })
})

describe('the lead email on save (plan 18.4)', () => {
  it('sends the team one email with the service, name and area in the subject, and marks the row SENT', () => {
    h.post(valid())
    expect(team()).toHaveLength(1)
    const mail = team()[0]
    expect(mail.subject).toBe('New enquiry: Solar | Ravi Kumar | Gachibowli')
    expect(mail.replyTo).toBe('ravi@example.test')
    expect(statusOf(2)).toBe('SENT')
  })

  it('sends the customer a thank-you email after the team email, replying to the team', () => {
    h.post(valid())
    expect(customer()).toHaveLength(1)
    const mail = customer()[0]
    expect(mail.subject).toBe('Thank you for your enquiry, Ravi | Thriveni Enterprise')
    expect(mail.name).toBe('Thriveni Enterprise')
    expect(mail.replyTo).toBe('thrivenienterprise@gmail.com')
    expect(mail.htmlBody).toContain('Thank you, Ravi.')
    expect(mail.htmlBody).toContain('TE-')
    expect(mail.htmlBody).toContain('+91 97046 18853')
    expect(mail.htmlBody).toContain('thrivenienterprise@gmail.com')
    expect(mail.htmlBody).toContain('Every item and price is listed before any work starts.')
    expect(h.state.sent.indexOf(team()[0] as never)).toBeLessThan(h.state.sent.indexOf(customer()[0] as never))
  })

  it('never shows the team inbox to the customer: not in Reply-To, the HTML or the text', () => {
    h.post(valid())
    const mail = customer()[0]
    expect(mail.replyTo).not.toBe('owner@example.test')
    expect(mail.htmlBody).not.toContain('owner@example.test')
    expect(mail.body).not.toContain('owner@example.test')
    expect(JSON.stringify(mail)).not.toContain('owner@example.test')
  })

  it('sends no customer email when the enquiry has no email address', () => {
    h.post(valid({ email: '' }))
    expect(team()).toHaveLength(1)
    expect(h.state.sent).toHaveLength(1)
  })

  it('still marks the row SENT and alerts the developer, without resending the team email, when the customer email fails', () => {
    h.state.failTo = 'ravi@example.test'
    const r = h.post(valid())
    expect(r.ok).toBe(true)
    expect(statusOf(2)).toBe('SENT')
    expect(team()).toHaveLength(1)
    const alerts = h.state.sent.filter((m) => (m as Mail).to === 'dev@example.test') as Mail[]
    expect(alerts).toHaveLength(1)
    expect(alerts[0].subject).toBe('[Thriveni leads] Customer confirmation failed')
    expect(alerts[0].body).toContain(h.getCell(2, 1) as string)
    h.state.failTo = null
    h.retryPendingEmails()
    expect(team()).toHaveLength(1)
  })

  it('keeps the customer email as text: no HTML in the plain-text version', () => {
    h.post(valid())
    expect(customer()[0].body).not.toMatch(/<[a-z]/i)
    expect(customer()[0].body).toContain('Reference: TE-')
  })

  it('escapes what the customer typed in the customer email too', () => {
    h.post(valid({ name: '<img src=x onerror=alert(1)> Ravi' }))
    const html = customer()[0].htmlBody
    expect(html).not.toContain('<img')
    expect(html).toContain('Thank you, &lt;img.')
  })

  it('pins the business details in the script to the website values', () => {
    const site = readFileSync(resolve(__dirname, '../../content/site.ts'), 'utf8')
    expect(site).toContain("PHONE_DISPLAY = '" + h.BUSINESS.phoneDisplay + "'")
    expect(site).toContain("EMAIL_ADDRESS = '" + h.BUSINESS.email + "'")
    expect(site).toContain("WHATSAPP_NUMBER = '" + h.BUSINESS.whatsapp + "'")
  })

  it('sets no Reply-To and says the location was not given when the enquiry has neither', () => {
    h.post(valid({ email: '', location: '' }))
    const mail = team()[0]
    expect(mail.subject).toBe('New enquiry: Solar | Ravi Kumar | Location not given')
    expect(mail.replyTo).toBeUndefined()
  })

  it('escapes what the customer typed in the HTML body', () => {
    h.post(valid({ name: 'Ravi <script>alert(1)</script>', message: '<b>bold</b> & more' }))
    const html = team()[0].htmlBody
    expect(html).not.toContain('<script>alert')
    expect(html).toContain('Ravi &lt;script&gt;alert(1)&lt;/script&gt;')
    expect(html).toContain('&lt;b&gt;bold&lt;/b&gt; &amp; more')
  })

  it('leaves the row PENDING and uses no attempt when there is no mail quota', () => {
    h.state.quota = 0
    h.post(valid())
    expect(h.state.sent).toHaveLength(0)
    expect(statusOf(2)).toBe('PENDING')
    expect(h.getCell(2, 12)).toBe(0)
  })

  it('leaves the row PENDING and uses one attempt when the mail service fails', () => {
    h.state.mailFails = true
    const r = h.post(valid())
    expect(r.ok).toBe(true)
    expect(statusOf(2)).toBe('PENDING')
    expect(h.getCell(2, 12)).toBe(1)
  })
})

describe('the retry timer (plan 18.4)', () => {
  it('sends a PENDING row and marks it SENT', () => {
    h.state.mailFails = true
    h.post(valid())
    h.state.mailFails = false
    h.retryPendingEmails()
    expect(team()).toHaveLength(1)
    expect(customer()).toHaveLength(1)
    expect(statusOf(2)).toBe('SENT')
  })

  it('does not send a SENT row again', () => {
    h.post(valid())
    h.retryPendingEmails()
    expect(team()).toHaveLength(1)
    expect(customer()).toHaveLength(1)
  })

  it('sends a hand-typed row with a name and phone and a blank status, even with no Received date', () => {
    const row = seed({ status: '', received: '', name: 'Hand Typed', phone: '9123456789' })
    h.retryPendingEmails()
    expect(team()).toHaveLength(1)
    expect(statusOf(row)).toBe('SENT')
    expect(team()[0].htmlBody).toContain('Time not recorded')
  })

  it('retries a SENDING row that is stale, but not a fresh one', () => {
    const stale = seed({ status: 'SENDING', attempts: 1, lastAttempt: h.date('2026-12-10T03:00:00Z'), submissionId: '3f2a9c1e-7b4d-4e8a-9c6f-1a2b3c4d5e71' })
    const fresh = seed({ status: 'SENDING', attempts: 1, lastAttempt: h.date(new Date().toISOString()), submissionId: '3f2a9c1e-7b4d-4e8a-9c6f-1a2b3c4d5e72' })
    h.retryPendingEmails()
    expect(statusOf(stale)).toBe('SENT')
    expect(statusOf(fresh)).toBe('SENDING')
  })

  it('marks a row FAILED and alerts the developer once after five attempts', () => {
    h.state.mailFails = true
    const row = seed({ attempts: 4 })
    h.retryPendingEmails()
    expect(statusOf(row)).toBe('FAILED')
    const alerts = h.state.sent.filter((m) => (m as { to: string }).to === 'dev@example.test')
    expect(alerts).toHaveLength(1)
    expect((alerts[0] as { subject: string }).subject).toBe('[Thriveni leads] Lead email failed')
  })

  it('does not send a SENT row again, even when the send is asked for directly', () => {
    h.post(valid())
    expect(statusOf(2)).toBe('SENT')
    h.state.sent.length = 0
    h.sendLeadEmail_(2)
    expect(h.state.sent).toHaveLength(0)
    expect(statusOf(2)).toBe('SENT')
  })

  it('does not try a row that has used all five attempts again, and marks it FAILED', () => {
    const row = seed({ attempts: 5 })
    h.retryPendingEmails()
    expect(h.state.sent.filter((m) => (m as { to: string }).to === 'owner@example.test')).toHaveLength(0)
    expect(statusOf(row)).toBe('FAILED')
  })
})
