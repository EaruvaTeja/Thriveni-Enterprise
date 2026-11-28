import { describe, it, expect } from 'vitest'
import { PRICING_PLANS } from '../../content/pricing'

describe('Pricing Content & Schema (pricing.ts)', () => {
  it('contains plans for all five services', () => {
    const services = ['solar', 'construction', 'drawings', 'accounts', 'websites']
    for (const service of services) {
      const plans = PRICING_PLANS.filter((p) => p.service === service)
      expect(plans.length).toBeGreaterThan(0)
    }
  })

  it('validates plan structure and unconfirmed fallbacks', () => {
    for (const plan of PRICING_PLANS) {
      expect(plan.id).toBeTypeOf('string')
      expect(plan.name).toBeTypeOf('string')
      expect(plan.includes).toBeInstanceOf(Array)
      if (plan.confirmed) {
        expect(plan.price).not.toBeNull()
        expect(plan.gst).not.toBeNull()
      } else {
        expect(plan.price).toBeNull()
      }
    }
  })
})
