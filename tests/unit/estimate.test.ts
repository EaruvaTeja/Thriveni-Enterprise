import { describe, it, expect } from 'vitest'
import { energy, unitsFromBill, suggestedKw, subsidy, estimate, roundDownTo10, subsidyStillShown } from '../../lib/estimate'

describe('first slab and kW limits (F2 gaps)', () => {
  it('prices the first 50 units at the first slab rate, exactly (M11)', () => {
    // 50 units x ₹1.95 = ₹97.50. A change of one paisa in the rate moves this number.
    expect(energy(50)).toBeCloseTo(97.5, 10)
    expect(energy(40)).toBeCloseTo(78, 10)
  })

  it('keeps the suggested kW between 1 and 10', () => {
    expect(suggestedKw(5)).toBe(1)
    expect(suggestedKw(2000)).toBe(10)
  })
})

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

  // Plan 11.6: every row of the test table.
  const table: Array<{ units: number; kw: number; month: number; year: number; subsidy: number; roof: number }> = [
    { units: 100, kw: 1, month: 252.5, year: 3030, subsidy: 30000, roof: 108 },
    { units: 150, kw: 1.5, month: 580, year: 6960, subsidy: 45000, roof: 162 },
    { units: 200, kw: 2, month: 820, year: 9840, subsidy: 60000, roof: 216 },
    { units: 250, kw: 2.5, month: 1405, year: 16860, subsidy: 69000, roof: 270 },
    { units: 300, kw: 3, month: 1790, year: 21480, subsidy: 78000, roof: 324 },
    { units: 300, kw: 2, month: 1537.5, year: 18450, subsidy: 60000, roof: 216 },
    { units: 500, kw: 5, month: 3640, year: 43680, subsidy: 78000, roof: 540 },
    { units: 1000, kw: 10, month: 8490, year: 101880, subsidy: 78000, roof: 1080 },
  ]

  it.each(table)('matches plan 11.6 for $units units at $kw kW', (row) => {
    const res = estimate(row.units, row.kw, 'home')
    expect(res.savingPerMonth).toBe(row.month)
    expect(res.savingPerYear).toBe(row.year)
    expect(res.subsidyAmount).toBe(row.subsidy)
    expect(res.roofArea).toBe(row.roof)
  })

  it('rounds money down to the nearest ₹10', () => {
    expect(roundDownTo10(252.5)).toBe(250)
    expect(roundDownTo10(1537.5)).toBe(1530)
    expect(roundDownTo10(1790)).toBe(1790)
    expect(roundDownTo10(1790 - 1e-12)).toBe(1790)
    expect(roundDownTo10(1789.99)).toBe(1780)
    expect(roundDownTo10(9.99)).toBe(0)
    expect(roundDownTo10(0)).toBe(0)
  })

  it('shows the subsidy through its expiry day and not after', () => {
    const expiry = '2027-03-31'
    // Last moment of the expiry day in the visitor's own clock: still shown.
    expect(subsidyStillShown(new Date(2027, 2, 31, 23, 59, 59, 999), expiry)).toBe(true)
    // Midnight starting 1 April: hidden.
    expect(subsidyStillShown(new Date(2027, 3, 1, 0, 0, 0, 0), expiry)).toBe(false)
    // One millisecond either side of that midnight.
    expect(subsidyStillShown(new Date(2027, 3, 1, 0, 0, 0, -1), expiry)).toBe(true)
    expect(subsidyStillShown(new Date(2027, 3, 1, 0, 0, 0, 1), expiry)).toBe(false)
  })
})
