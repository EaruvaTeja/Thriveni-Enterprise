// Plan 15.3 and 18.1: the server checks each Turnstile token with Cloudflare before saving anything.
// Tokens work once and expire after 300 seconds, so a repeat or old token is refused.
export const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
export const VERIFY_TIMEOUT_MS = 5_000

export type TurnstileVerdict = 'ok' | 'refused' | 'unreachable'

export async function verifyTurnstile(
  token: string,
  secret: string,
  fetchImpl: typeof fetch = fetch,
): Promise<TurnstileVerdict> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), VERIFY_TIMEOUT_MS)
  try {
    // No IP address is sent or stored (plan 19.3: no personal data beyond the enquiry).
    const response = await fetchImpl(SITEVERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }).toString(),
      signal: controller.signal,
    })
    if (!response.ok) return 'unreachable'
    const answer = (await response.json().catch(() => null)) as { success?: unknown } | null
    return answer?.success === true ? 'ok' : 'refused'
  } catch {
    return 'unreachable'
  } finally {
    clearTimeout(timer)
  }
}
