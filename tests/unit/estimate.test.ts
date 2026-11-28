import { describe, it, expect } from 'vitest'
import { unitsFromBill, suggestedKw, subsidy, estimate } from '../../lib/estimate'

describe('Solar Calculator pure functions (estimate.ts)', () => {
  it('calculates energy bills and units correctly', () => {
    // ₹300 bill -> approx 100 units
    expect(unitsFromBill(300)).toBe(100)
    // ₹1000 bill -> approx 200 units
    expect(unitsFromBill(1000)).toBe(200)
    // ₹1790 bill -> approx 300 units
    expect(unitsFromBill(1790)).toBe(300)
    // ₹3640 bill -> approx 500 units
    expect(unitsFromBill(3640)).toBe(500)
  })

  it('suggests standard kW system sizes properly', () => {
    expect(suggestedKw(100)).toBe(1)
    expect(suggestedKw(150)).toBe(1.5)
    expect(suggestedKw(200)).toBe(2)
    expect(suggestedKw(300)).toBe(3)
    expect(suggestedKw(500)).toBe(5)
    expect(suggestedKw(1000)).toBe(10)
  })

  it('calculates government solar subsidies accurately', () => {
    expect(subsidy(1, 'home')).toBe(30000)
    expect(subsidy(1.5, 'home')).toBe(45000)
    expect(subsidy(2, 'home')).toBe(60000)
    expect(subsidy(2.5, 'home')).toBe(69000)
    expect(subsidy(3, 'home')).toBe(78000)
    expect(subsidy(5, 'home')).toBe(78000)
    expect(subsidy(3, 'business')).toBe(0)
  })

  it('generates exact estimates matching test specifications', () => {
    const res1 = estimate(100, 1, 'home')
    expect(res1.savingPerMonth).toBe(252.5)
    expect(res1.savingPerYear).toBe(3030)
    expect(res1.subsidyAmount).toBe(30000)
    expect(res1.roofArea).toBe(108)

    const res2 = estimate(300, 3, 'home')
    expect(res2.savingPerMonth).toBe(1790)
    expect(res2.savingPerYear).toBe(21480)
    expect(res2.subsidyAmount).toBe(78000)
    expect(res2.roofArea).toBe(324)

    const res3 = estimate(300, 2, 'home')
    expect(res3.savingPerMonth).toBe(1537.5)
    expect(res3.savingPerYear).toBe(18450)
    expect(res3.subsidyAmount).toBe(60000)
  })
})
