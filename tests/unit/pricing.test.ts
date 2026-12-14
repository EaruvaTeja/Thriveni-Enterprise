import { describe, it, expect } from 'vitest'
import { PRICING_PLANS, type Plan } from '../../content/pricing'
import { plansFor, canShowPrice, confirmedPlansFor } from '../../lib/pricing'

// Plan 12 and T7.1.1. The names and units are the ones in design/pricing.html (its PL and U tables), word for word
// (T19.2: the older Basic / Standard / Premium, three drawing plans, Setup / Training and One page / Custom were wrong).
// Nothing is confirmed yet. tests/unit/pricing-content-parity.test.ts compares the file with the design itself.

const proposed: Record<string, string[]> = {
  solar: ['1 kW system', '3 kW system', '5 kW and above'],
  construction: ['Basic structure', 'Standard turnkey', 'Premium villa'],
  drawings: ['Floor plan', 'Full ready-to-build set'],
  accounts: ['Tally set-up and audit', 'Monthly bookkeeping'],
  websites: ['Business landing page', 'Full business site'],
}

describe('Pricing content (plan 12)', () => {
  it.each(Object.entries(proposed))('lists the proposed plans for %s', (service, names) => {
    expect(plansFor(service as Plan['service']).map((p) => p.name)).toEqual(names)
  })

  it('shows no price on an unconfirmed plan, but its card points and "Most asked" come from the design', () => {
    // guard: the loop below must not pass by checking nothing
    expect(PRICING_PLANS.some((p) => !p.confirmed)).toBe(true)
    for (const plan of PRICING_PLANS.filter((p) => !p.confirmed)) {
      expect(plan.price, plan.id).toBeNull()
      expect(plan.includes.length, plan.id).toBeGreaterThan(0)
      expect(canShowPrice(plan), plan.id).toBe(false)
    }
    // one "Most asked" card per service, as in the design (the five ids are the plan's fixed list, F22 T1-24)
    for (const service of ['solar', 'construction', 'drawings', 'accounts', 'websites'] as const) {
      expect(plansFor(service).filter((p) => p.popular).length, service).toBe(1)
    }
  })

  it('shows no confirmed plan yet, so no tab has prices to show', () => {
    for (const service of Object.keys(proposed) as Plan['service'][]) {
      expect(confirmedPlansFor(service)).toEqual([])
    }
  })

  it('needs a price and a GST setting before a price can show', () => {
    const base: Plan = {
      id: 'x',
      service: 'solar',
      name: 'x',
      price: 1000,
      prefix: 'from',
      unit: 'per system',
      includes: [],
      gst: 'included',
      confirmed: true,
    }
    expect(canShowPrice(base)).toBe(true)
    expect(canShowPrice({ ...base, gst: null })).toBe(false)
    expect(canShowPrice({ ...base, price: null })).toBe(false)
    expect(canShowPrice({ ...base, confirmed: false })).toBe(false)
  })
})
