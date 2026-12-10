import { leadSchema, SERVICE_IDS, type LeadFormData } from '@/lib/lead-schema'
import { WHATSAPP_NUMBER } from '@/content/site'

// Plan 15.3 and 15.4: helpers for the contact form (T10.1.2). Pure, so they can be unit tested.
export const DRAFT_KEY = 'te.lead.draft.v1'

export const SERVICE_LABELS: Record<(typeof SERVICE_IDS)[number], string> = {
  solar: 'Solar',
  construction: 'Construction',
  drawings: 'Drawings',
  accounts: 'Accounts',
  websites: 'Websites',
  other: 'Other',
}

// Everything the form holds. The trap field is included so the browser refuses a filled one too.
export interface FormValues {
  name: string
  phone: string
  service: string
  location: string
  email: string
  message: string
  company_website: string
}

export const EMPTY_FORM: FormValues = {
  name: '', phone: '', service: '', location: '', email: '', message: '', company_website: '',
}

// The browser checks the same rules as the server (plan 15.2), without the automatic fields.
export const formSchema = leadSchema.omit({ submissionId: true, source: true })
export type FormPayload = LeadFormData & { company_website: string }

type FieldError = { type: string; message: string }

// A small resolver for React Hook Form, so no extra package is needed.
export function leadResolver(values: FormValues): { values: Record<string, unknown>; errors: Record<string, FieldError> } {
  const result = formSchema.safeParse(values)
  if (result.success) return { values: result.data, errors: {} }
  const errors: Record<string, FieldError> = {}
  for (const issue of result.error.issues) {
    const key = String(issue.path[0] ?? '')
    if (key && !errors[key]) errors[key] = { type: issue.code, message: issue.message }
  }
  return { values: {}, errors }
}

// Plan 15.4: a quote link fills the service and adds its message once. The source is kept separately.
export function applyQuote(current: FormValues, quote: { service: string; message: string }): FormValues {
  const service = (SERVICE_IDS as readonly string[]).includes(quote.service) ? quote.service : current.service
  let message = current.message
  if (quote.message && !current.message.includes(quote.message)) {
    message = current.message ? `${current.message}\n${quote.message}` : quote.message
  }
  return { ...current, service, message }
}

// The WhatsApp fallback carries the typed details (plan 15.3).
export function whatsappUrl(values: FormValues): string {
  const lines = [
    'Hi Thriveni Enterprise.',
    values.name && `Name: ${values.name}`,
    values.phone && `Phone: ${values.phone}`,
    values.service && `Service: ${SERVICE_LABELS[values.service as keyof typeof SERVICE_LABELS] ?? values.service}`,
    values.location && `Location: ${values.location}`,
    values.message && `Message: ${values.message}`,
  ].filter(Boolean)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
}

// One ID per filled form, reused on retry (plan 15.2 and 18.2).
export function newSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID()
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  bytes[6] = (bytes[6] & 0x0f) | 0x40
  bytes[8] = (bytes[8] & 0x3f) | 0x80
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

// Typed values are kept for the tab session. Storage can be blocked, so every call is guarded.
export function readDraft(): Partial<FormValues> | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY)
    return raw ? (JSON.parse(raw) as Partial<FormValues>) : null
  } catch {
    return null
  }
}

// The fields kept in the draft. The popup keeps only the fields it shows, so it never blanks the others.
export const DRAFT_KEYS = ['name', 'phone', 'service', 'location', 'email', 'message'] as const
// Fired when the popup hands over to the contact form, so the contact form shows what was typed (plan 16.1).
export const DRAFT_EVENT = 'te:draft'

export function saveDraft(values: FormValues, keys: readonly string[] = DRAFT_KEYS) {
  try {
    const picked: Record<string, string> = {}
    for (const key of keys) picked[key] = String(values[key as keyof FormValues] ?? '')
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ ...(readDraft() ?? {}), ...picked }))
  } catch {
    // ignored on purpose
  }
}

export function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY)
  } catch {
    // ignored on purpose
  }
}
