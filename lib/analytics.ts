import { isProductionContext } from "@/lib/site-context"

// F19 (plan 19.3). Events carry no personal data: only the source, the service, a short error code.
// Analytics loads only on the live site and only with a real Google Analytics ID set in Netlify (NEXT_PUBLIC_GA_ID).
export const ANALYTICS_EVENTS = [
  "quote_click",
  "popup_shown",
  "popup_closed",
  "lead_success",
  "lead_error",
  "whatsapp_click",
  "call_click",
  "calculator_use",
  "pricing_tab",
] as const

export type AnalyticsEvent = (typeof ANALYTICS_EVENTS)[number]

export const GA_ID_PATTERN = /^G-[A-Z0-9]{4,12}$/

// The ID to load, or null. Null on every build that is not production, and when the ID is missing or not a GA4 ID.
export function analyticsId(env: Record<string, string | undefined> = process.env): string | null {
  if (!isProductionContext(env)) return null
  const id = env.NEXT_PUBLIC_GA_ID?.trim()
  return id && GA_ID_PATTERN.test(id) ? id : null
}

type Gtag = (...args: unknown[]) => void

// Sends one event if Google Analytics has loaded. Without it (no ID, or not production), this does nothing.
export function track(name: AnalyticsEvent, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return
  try {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag
    if (typeof gtag === "function") gtag("event", name, params)
  } catch {
    // analytics must never break the page
  }
}
