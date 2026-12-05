import { describe, it, expect } from 'vitest'
import { PRICING_PLANS, type Plan } from '../../content/pricing'
import { plansFor, canShowPrice, confirmedPlansFor } from '../../lib/pricing'

// Plan 12 and T7.1.1. The old pricing data (made-up inclusions and "Popular" labels) was replaced
// with the proposed names and units from the approved design; nothing is confirmed yet.

const proposed: Record<string, string[]> = {
  solar: ['1 kW system', '3 kW system', '5 kW and above'],
  construction: ['Basic', 'Standard', 'Premium'],
  drawings: ['Floor plan', 'Plan and elevation', 'Full set'],
  accounts: ['Setup', 'Monthly bookkeeping', 'Training'],
  websites: ['One page', 'Business site', 'Custom'],
}

describe('Pricing content (plan 12)', () => {
  it.each(Object.entries(proposed))('lists the proposed plans for %s', (service, names) => {
    expect(plansFor(service as Plan['service']).map((p) => p.name)).toEqual(names)
  })

  it('shows no price, inclusion, exclusion or "popular" on an unconfirmed plan', () => {
    for (const plan of PRICING_PLANS.filter((p) => !p.confirmed)) {
      expect(plan.price, plan.id).toBeNull()
      expect(plan.includes, plan.id).toEqual([])
      expect(plan.excludes ?? [], plan.id).toEqual([])
      expect(plan.popular ?? false, plan.id).toBe(false)
      expect(canShowPrice(plan), plan.id).toBe(false)
    }
  })

  it('shows no confirmed plan yet, so no tab has prices to show', () => {
    for (const service of Object.keys(proposed) as Plan['service'][]) {
      expect(confirmedPlansFor(service)).toEqual([])
    }
  })

  it('needs a price and a GST setting before a price can show', () => {
    const base: Plan = {
      id: 'x', service: 'solar', name: 'x', price: 1000, prefix: 'from',
      unit: 'Per system', includes: [], gst: 'included', confirmed: true,
    }
    expect(canShowPrice(base)).toBe(true)
    expect(canShowPrice({ ...base, gst: null })).toBe(false)
    expect(canShowPrice({ ...base, price: null })).toBe(false)
    expect(canShowPrice({ ...base, confirmed: false })).toBe(false)
  })
})
