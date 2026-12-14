import { leadSchema } from '@/lib/lead-schema'
import { verifyTurnstile } from '@/lib/turnstile'

// Plan 18.2: the website side of a lead. Pure apart from the script call, so tests can mock it.
export const MAX_BODY_BYTES = 10 * 1024
export const SCRIPT_TIMEOUT_MS = 15_000

export type LeadApiCode = 'VALIDATION' | 'BOT' | 'UPSTREAM' | 'TIMEOUT'

export interface LeadApiResult {
  status: number
  body: { ok: true } | { ok: false; code: LeadApiCode }
}

export interface LeadApiInput {
  contentType: string | null
  origin: string | null
  host: string | null
  rawBody: string
}

export interface LeadApiConfig {
  scriptUrl?: string
  scriptKey?: string
  fetchImpl?: typeof fetch
  timeoutMs?: number
  turnstileSecret?: string
  turnstileFetch?: typeof fetch
}

const fail = (status: number, code: LeadApiCode): LeadApiResult => ({ status, body: { ok: false, code } })
const OK: LeadApiResult = { status: 200, body: { ok: true } }

// "Same origin" means the Origin header matches the host that received the request (plan 18.2).
function sameOrigin(origin: string | null, host: string | null): boolean {
  if (!origin || !host) return false
  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function handleLeadRequest(input: LeadApiInput, config: LeadApiConfig): Promise<LeadApiResult> {
  if (!sameOrigin(input.origin, input.host)) return fail(403, 'BOT')

  if (!input.contentType || !input.contentType.toLowerCase().startsWith('application/json')) {
    return fail(400, 'VALIDATION')
  }
  if (new TextEncoder().encode(input.rawBody).length > MAX_BODY_BYTES) return fail(400, 'VALIDATION')

  let parsed: unknown
  try {
    parsed = JSON.parse(input.rawBody)
  } catch {
    return fail(400, 'VALIDATION')
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fail(400, 'VALIDATION')

  // Trap field filled: answer success, save nothing (plan 18.2).
  const trap = (parsed as Record<string, unknown>).company_website
  if (typeof trap === 'string' && trap.length > 0) return OK

  const checked = leadSchema.safeParse(parsed)
  if (!checked.success) return fail(400, 'VALIDATION')
  const lead = checked.data

  // Plan 18.1: the Turnstile token is checked before anything is saved. A missing token is a bot.
  const token = (parsed as Record<string, unknown>).turnstileToken
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) return fail(403, 'BOT')
  if (!config.turnstileSecret) {
    console.error('lead api: turnstile secret missing')
    return fail(502, 'UPSTREAM')
  }
  const verdict = await verifyTurnstile(token, config.turnstileSecret, config.turnstileFetch)
  if (verdict === 'refused') return fail(403, 'BOT')
  if (verdict === 'unreachable') {
    console.error('lead api: turnstile check unreachable')
    return fail(502, 'UPSTREAM')
  }

  if (!config.scriptUrl || !config.scriptKey) {
    // Logs say which setting is missing, never its value (plan 18.2: never log details).
    console.error('lead api: script settings missing')
    return fail(502, 'UPSTREAM')
  }

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), config.timeoutMs ?? SCRIPT_TIMEOUT_MS)
  const fetchImpl = config.fetchImpl ?? fetch

  let text: string
  try {
    // F22 A-12: the timer also covers reading the body, so a script that sends headers and then stalls is cut off too.
    const response = await fetchImpl(config.scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      redirect: 'follow', // Apps Script answers through a redirect (plan 18.2)
      signal: controller.signal,
      body: JSON.stringify({
        key: config.scriptKey,
        submissionId: lead.submissionId,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        location: lead.location,
        service: lead.service,
        message: lead.message,
        source: lead.source,
      }),
    })
    text = await response.text()
  } catch {
    if (controller.signal.aborted) return fail(504, 'TIMEOUT')
    console.error('lead api: script unreachable')
    return fail(502, 'UPSTREAM')
  } finally {
    clearTimeout(timer)
  }

  let answer: { ok?: unknown; code?: unknown } | null = null
  try {
    answer = JSON.parse(text) as { ok?: unknown; code?: unknown }
  } catch {
    answer = null
  }
  // A non-JSON answer from the script is UPSTREAM, never a success (plan 18.2).
  if (!answer || typeof answer !== 'object') {
    console.error('lead api: script answered without JSON')
    return fail(502, 'UPSTREAM')
  }
  if (answer.ok === true) return OK

  console.error(`lead api: script refused with code ${String(answer.code)}`)
  if (answer.code === 'VALIDATION') return fail(400, 'VALIDATION')
  return fail(502, 'UPSTREAM') // AUTH, BUSY and SERVER are the site's problem, not the visitor's
}
