import { PRICING_PLANS, type Plan, type ServiceId } from '@/content/pricing'

// Plan 12: a number is shown only when the client has confirmed it and said how GST applies.
// Everything else is shown as "Get a quote". These helpers keep that rule in one place.

export function plansFor(service: ServiceId): Plan[] {
  return PRICING_PLANS.filter((plan) => plan.service === service)
}

export function canShowPrice(plan: Plan): boolean {
  return plan.confirmed && plan.price !== null && plan.gst !== null
}

export function confirmedPlansFor(service: ServiceId): Plan[] {
  return plansFor(service).filter(canShowPrice)
}

// Indian digit grouping (12,34,567) written by hand: the output must not depend on the ICU data of the
// server or the browser, or the server page and the hydrated page could differ.
export function formatInr(amount: number): string {
  const whole = Math.round(amount)
  const digits = String(Math.abs(whole))
  const last3 = digits.slice(-3)
  const rest = digits.slice(0, -3)
  const grouped = rest ? rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3 : last3
  return (whole < 0 ? '-' : '') + '₹' + grouped
}

// Plan 12: inclusions, exclusions and the "most asked" label belong to a confirmed plan only.
export function extrasVisible(plan: Plan): boolean {
  return plan.confirmed
}

export function gstNote(plan: Plan): 'included' | 'extra' | null {
  return canShowPrice(plan) ? plan.gst : null
}
