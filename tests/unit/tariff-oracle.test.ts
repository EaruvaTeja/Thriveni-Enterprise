import { describe, expect, it } from 'vitest'
import { billEstimate, energy, fixedChargeRatePerKw, fixedCharge, roundDownTo10, subsidy, suggestedKw, unitsFromBill } from '@/lib/estimate'

// F8.9: an independent check of every money figure against the official TGERC table (Appendix A, LT-I domestic,
// FY 2026-27, page 289 of the schedule). The oracle below is written from the table, not from lib/estimate.ts.
//
// The table: a group is chosen by the monthly units (A: up to 100; B(i): above 100 up to 200; B(ii): above 200). Inside
// the chosen group each slab's energy rate applies to the units that fall in that slab (slab by slab):
//   A:     0-50 @ 1.95, 51-100 @ 3.10
//   B(i):  0-100 @ 3.40, 101-200 @ 4.80
//   B(ii): 0-200 @ 5.10, 201-300 @ 7.70, 301-400 @ 9.00, 401-800 @ 9.50, above 800 @ 10.00
// Fixed/demand charge: Rs 10 per kW a month up to 800 units; Rs 50 per kW a month above 800 units.
// The reading "slab by slab inside the group chosen by the total" is the one to confirm with Teja (PROGRESS, F8.9).

type Slab = [upTo: number, rate: number]

function oracleEnergy(units: number): number {
  if (units <= 0) return 0
  let slabs: Slab[]
  if (units <= 100) slabs = [[50, 1.95], [100, 3.1]]
  else if (units <= 200) slabs = [[100, 3.4], [200, 4.8]]
  else slabs = [[200, 5.1], [300, 7.7], [400, 9.0], [800, 9.5], [Infinity, 10.0]]
  let total = 0
  let floor = 0
  for (const [upTo, rate] of slabs) {
    const inSlab = Math.max(0, Math.min(units, upTo) - floor)
    total += inSlab * rate
    floor = upTo
  }
  return total
}

const oracleFixedRate = (units: number) => (units > 800 ? 50 : 10)
const oracleRoundDown10 = (amount: number) => Math.floor(amount / 10 + 1e-9) * 10

describe('energy charges against the official table (F8.9)', () => {
  it('matches the table at every whole unit from 0 to 2000', () => {
    const mismatches: string[] = []
    for (let u = 0; u <= 2000; u++) {
      const app = energy(u)
      const want = oracleEnergy(u)
      if (Math.abs(app - want) > 1e-6) mismatches.push(`${u}: app ${app} vs table ${want}`)
    }
    expect(mismatches.slice(0, 10)).toEqual([])
  })

  it.each([
    [50, 97.5],
    [51, 100.6],
    [100, 252.5],
    [101, 344.8],
    [150, 580],
    [200, 820],
    [201, 1027.7],
    [300, 1790],
    [301, 1799],
    [400, 2690],
    [401, 2699.5],
    [800, 6490],
    [801, 6500],
    [1000, 8490],
  ])('%i units cost Rs %s in energy charges', (units, rupees) => {
    expect(energy(units)).toBeCloseTo(rupees, 6)
  })
})

describe('the bill-to-units conversion used by the Charges (₹) mode (F8.9)', () => {
  it('energy never goes down as units go up, so the conversion has one answer', () => {
    for (let u = 1; u <= 2000; u++) expect(energy(u), `${u}`).toBeGreaterThanOrEqual(energy(u - 1))
  })

  it('the units returned for a bill cost no more than the bill, and one more unit would cost more', () => {
    for (let bill = 0; bill <= 12000; bill += 37) {
      const u = unitsFromBill(bill)
      expect(energy(u), `bill ${bill}`).toBeLessThanOrEqual(bill)
      expect(energy(u + 1), `bill ${bill}`).toBeGreaterThan(bill)
    }
  })
})

describe('fixed charge against the official table (F8.9)', () => {
  it.each([
    [1, 10],
    [800, 10],
    [801, 50],
    [2000, 50],
  ])('%i units: Rs %i per kW a month', (units, rate) => {
    expect(fixedChargeRatePerKw(units)).toBe(rate)
    expect(oracleFixedRate(units)).toBe(rate)
  })

  it('the fixed charge is the load times the rate, for every units value', () => {
    for (const load of [0.5, 1, 2.5, 3, 7.25]) {
      for (let u = 0; u <= 2000; u += 7) {
        expect(fixedCharge(u, load)).toBeCloseTo(load * oracleFixedRate(u), 9)
      }
    }
  })
})

describe('the figures on the page (billEstimate) against the table (F8.9)', () => {
  it('energy now and with solar are the table value, rounded down to Rs 10', () => {
    for (let u = 50; u <= 2000; u += 3) {
      const solar = suggestedKw(u)
      const be = billEstimate(u, solar, null)
      const net = Math.max(0, u - solar * 100)
      expect(be.energyNow, `${u} units`).toBe(oracleRoundDown10(oracleEnergy(u)))
      expect(be.energyWithSolar, `${u} units, net ${net}`).toBe(oracleRoundDown10(oracleEnergy(net)))
    }
  })

  it('with a load, the fixed charge figures are the table value, rounded down to Rs 10', () => {
    for (const load of [1, 2.5, 3]) {
      for (let u = 50; u <= 2000; u += 13) {
        const solar = suggestedKw(u)
        const net = Math.max(0, u - solar * 100)
        const be = billEstimate(u, solar, load)
        expect(be.fixedNow, `${u} units, ${load} kW`).toBe(oracleRoundDown10(load * oracleFixedRate(u)))
        expect(be.fixedWithSolar, `${u} units, net ${net}, ${load} kW`).toBe(oracleRoundDown10(load * oracleFixedRate(net)))
      }
    }
  })

  it('the saving is the energy saving plus the fixed-charge saving, and the parts add up', () => {
    for (const load of [null, 3]) {
      for (let u = 50; u <= 2000; u += 11) {
        const be = billEstimate(u, suggestedKw(u), load)
        expect(be.totalNow).toBe(be.energyNow + be.fixedNow)
        expect(be.totalWithSolar).toBe(be.energyWithSolar + be.fixedWithSolar)
        expect(be.totalSaving).toBe(be.totalNow - be.totalWithSolar)
        expect(be.energySaving).toBe(be.energyNow - be.energyWithSolar)
        expect(be.fixedSaving).toBe(be.fixedNow - be.fixedWithSolar)
      }
    }
  })

  it('a 300 unit home with 3 kW solar and a 3 kW load: the figures the page shows', () => {
    const be = billEstimate(300, 3, 3)
    expect(be.energyNow).toBe(1790) // 300 units: 1,020 + 770
    expect(be.energyWithSolar).toBe(0) // net 0 units
    expect(be.fixedNow).toBe(30) // 3 kW x Rs 10 (300 units is at most 800)
    expect(be.fixedWithSolar).toBe(30) // the fixed charge does not fall to zero when the net is zero
    expect(be.totalNow).toBe(1820)
    expect(be.totalWithSolar).toBe(30)
    expect(be.totalSaving).toBe(1790)
  })
})

describe('size, roof, panels and subsidy (F8.9)', () => {
  it('the suggested size is units / 100 in half-kW steps, between 1 and 10 kW', () => {
    expect(suggestedKw(50)).toBe(1)
    expect(suggestedKw(101)).toBe(1.5)
    expect(suggestedKw(300)).toBe(3)
    expect(suggestedKw(301)).toBe(3.5)
    expect(suggestedKw(2000)).toBe(10)
  })

  it('the subsidy: Rs 30,000 per kWp for the first 2 kWp, Rs 18,000 for the next kWp, nothing above 3 kWp, capped at 78,000', () => {
    expect(subsidy(1, 'home')).toBe(30000)
    expect(subsidy(2, 'home')).toBe(60000)
    expect(subsidy(3, 'home')).toBe(78000)
    expect(subsidy(5, 'home')).toBe(78000)
    expect(subsidy(1.5, 'home')).toBe(45000) // the guideline's own example: 30,000 x 1.5
    expect(subsidy(2.5, 'home')).toBe(69000) // pro rata for the part kW, as in the guideline's example
    expect(subsidy(3, 'business')).toBe(0)
  })

  it('the round-down helper gives the same result as an independent floor to Rs 10', () => {
    for (const v of [0, 9.99, 10, 97.5, 1797.7, 6499.999, 6500]) {
      expect(roundDownTo10(v)).toBe(oracleRoundDown10(v))
    }
  })
})
