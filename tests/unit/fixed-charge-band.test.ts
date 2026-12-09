import { describe, expect, it } from 'vitest'
import { billEstimate, suggestedKw } from '@/lib/estimate'

// F8.8: Teja asked whether the "Monthly electricity used" slider and the "Fixed monthly charge" figures are linked, and
// whether they are right. They are linked on purpose. The rate per kW depends on the monthly units (Rs 10 up to 800,
// Rs 50 above 800, TGERC FY 2026-27 Appendix A). Before solar the band is set by the gross units. With solar it is set
// by the net units (units minus the solar energy of the suggested size, Regulation 1 of 2025 clause 8.1.3), so a
// system that brings the net units to 800 or below moves the rate from Rs 50 to Rs 10. The solar size comes from
// suggestedKw(units), capped at 10 kW, which the visitor can change. These tests pin the figures for a 3 kW
// connection load, the load Teja typed.

const LOAD = 3

describe('fixed-charge band with a 3 kW connection load (F8.8, explains Teja\'s question)', () => {
  it.each([
    // units, suggested size, fixed now, fixed with solar, fixed saving
    [500, 5, 30, 30, 0],
    [800, 8, 30, 30, 0],
    [801, 8.5, 150, 30, 120],
    [1000, 10, 150, 30, 120],
    [1800, 10, 150, 30, 120],
    [1801, 10, 150, 150, 0],
    [2000, 10, 150, 150, 0],
  ])('%i units, solar %s kW: fixed %i now, %i with solar, saving %i', (units, kw, now, withSolar, saving) => {
    expect(suggestedKw(units)).toBe(kw)
    const be = billEstimate(units, suggestedKw(units), LOAD)
    expect(be.fixedNow).toBe(now)
    expect(be.fixedWithSolar).toBe(withSolar)
    expect(be.fixedSaving).toBe(saving)
  })

  it('the 0 to 800 range shows Rs 30, Rs 30 and a saving of Rs 0, as Teja saw', () => {
    for (const units of [50, 300, 600, 800]) {
      const be = billEstimate(units, suggestedKw(units), LOAD)
      expect(be.fixedNow, `${units} units`).toBe(30)
      expect(be.fixedWithSolar, `${units} units`).toBe(30)
      expect(be.fixedSaving, `${units} units`).toBe(0)
    }
  })
})
