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
