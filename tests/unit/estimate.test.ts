import { describe, it, expect } from 'vitest'
import { energy, unitsFromBill, suggestedKw, subsidy, estimate, roundDownTo10, subsidyStillShown, tariffStillValid, fixedCharge, fixedChargeRatePerKw, billEstimate, parseConnectionLoad } from '../../lib/estimate'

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

describe('each slab and boundary, pinned to plan 11.3 and design/pricing.html (F7)', () => {
  // Plan 11.3 reads the table as bands: 101 to 200 units use the 101-200 row (first 100 at 3.40, then 4.80), and
  // 201 to 300 units use the 201-300 row (the first 200 at 5.10, then 7.70), and so on. The rates below are checked
  // one slab at a time, by differences, so a change to one slab cannot hide behind the others.
  it('prices each slab alone at its own rate', () => {
    expect(energy(1)).toBeCloseTo(1.95, 10)                  // 0-50 slab: 1 unit
    expect(energy(50) - energy(0)).toBeCloseTo(97.5, 10)     // 0-50 slab: 50 units at 1.95
    expect(energy(100) - energy(50)).toBeCloseTo(155, 10)    // 51-100 slab: 50 units at 3.10
    expect(energy(101) - 4.8).toBeCloseTo(340, 10)           // 101-200 row: first 100 units at 3.40
    expect(energy(200) - energy(101)).toBeCloseTo(475.2, 10) // 101-200 row: 99 units at 4.80
    expect(energy(300) - energy(201)).toBeCloseTo(762.3, 10) // 201-300 row: 99 units at 7.70
    expect(energy(400) - energy(300)).toBeCloseTo(900, 10)   // 301-400: 100 units at 9.00
    expect(energy(800) - energy(400)).toBeCloseTo(3800, 10)  // 401-800: 400 units at 9.50
    expect(energy(801) - energy(800)).toBeCloseTo(10, 10)    // above 800: 1 unit at 10.00
  })

  it.each([
    [0, 0],
    [1, 1.95],
    [50, 97.5],
    [51, 100.6],
    [100, 252.5],
    [101, 344.8],
    [200, 820],
    [201, 1027.7],
    [300, 1790],
    [301, 1799],
    [400, 2690],
    [401, 2699.5],
    [800, 6490],
    [801, 6500],
  ])('bills %i units as ₹%s', (units, bill) => {
    expect(energy(units)).toBeCloseTo(bill, 6)
  })
})

describe('tariff year and net metering (Telangana verification report, 8 December 2026)', () => {
  const from = '2026-04-01'
  const through = '2027-03-31'

  it('applies the FY 2026-27 tariff from 1 April 2026 to 31 March 2027, inclusive', () => {
    expect(tariffStillValid(new Date(2026, 2, 31, 23, 59, 59, 999), from, through)).toBe(false)
    expect(tariffStillValid(new Date(2026, 3, 1, 0, 0, 0, 0), from, through)).toBe(true)
    expect(tariffStillValid(new Date(2027, 2, 31, 23, 59, 59, 999), from, through)).toBe(true)
    expect(tariffStillValid(new Date(2027, 3, 1, 0, 0, 0, 0), from, through)).toBe(false)
  })

  it('prices the solar bill on net units: 250 units less 200 generated is 50 units, in the 0-50 slab', () => {
    // Before solar: energy(250) = 1,405. With solar (net 50 units, first slab): energy(50) = 97.50. Saving 1,307.50.
    expect(energy(250)).toBeCloseTo(1405, 10)
    expect(estimate(250, 2, 'home').savingPerMonth).toBeCloseTo(1307.5, 6)
  })

  it('stops the saving at the energy charge when generation covers all units (surplus is not priced here)', () => {
    expect(estimate(100, 3, 'home').savingPerMonth).toBeCloseTo(252.5, 6)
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

// F8.7: fixed (demand) charge, LT-I domestic, FY 2026-27 (Appendix A, Fixed/Demand Charge column; Regulation 1 of 2025
// clause 2.1(h): for an LT consumer the connected load and the contracted load are the same). The connection load is an
// input of its own: it never comes from the monthly units or the solar size.
describe('fixed charge rate and bands (F8.7)', () => {
  it('is Rs 10 per kW a month up to and including 800 units, Rs 50 above 800', () => {
    for (const u of [0, 1, 50, 100, 101, 200, 201, 300, 400, 800]) {
      expect(fixedChargeRatePerKw(u), `units ${u}`).toBe(10);
    }
    for (const u of [801, 802, 1000]) {
      expect(fixedChargeRatePerKw(u), `units ${u}`).toBe(50);
    }
  });

  it('multiplies the rate by the connection load and is zero for zero load', () => {
    expect(fixedCharge(100, 2)).toBe(20);
    expect(fixedCharge(800, 2)).toBe(20);
    expect(fixedCharge(801, 2)).toBe(100);
    expect(fixedCharge(300, 0)).toBe(0);
    expect(fixedCharge(300, 2.5)).toBe(25);
  });

  it('uses the connection load, never the solar size', () => {
    const a = billEstimate(300, 1, 2);
    const b = billEstimate(300, 5, 2);
    expect(a.fixedNow).toBe(20);
    expect(b.fixedNow).toBe(20);
    expect(billEstimate(100, 1, 5).fixedNow).toBe(50);
  });

  it('gives 100 units with a 2 kW load: Rs 20 before and with solar, no fixed-charge saving', () => {
    const e = billEstimate(100, 1, 2);
    expect(e.energyNow).toBe(250);
    expect(e.energyWithSolar).toBe(0);
    expect(e.fixedNow).toBe(20);
    expect(e.fixedWithSolar).toBe(20);
    expect(e.fixedSaving).toBe(0);
    expect(e.totalNow).toBe(270);
    expect(e.totalWithSolar).toBe(20);
    expect(e.totalSaving).toBe(250);
  });

  it('applies the band of each scenario: 801 units before solar, 650 after a 2 kW system', () => {
    const e = billEstimate(850, 2, 2);
    expect(e.fixedNow).toBe(100);
    expect(e.fixedWithSolar).toBe(20);
    expect(e.fixedSaving).toBe(80);
    expect(e.energySaving).toBe(e.energyNow - e.energyWithSolar);
    expect(e.totalSaving).toBe(e.energySaving + 80);
  });

  it('gives an equal fixed charge when both scenarios are in the same band', () => {
    const e = billEstimate(801, 0, 2);
    expect(e.fixedNow).toBe(100);
    expect(e.fixedWithSolar).toBe(100);
    expect(e.fixedSaving).toBe(0);
  });

  it('shows no fixed charge and a saving of energy charges only with no connection load', () => {
    const e = billEstimate(250, 2, null);
    expect(e.fixedNow).toBe(0);
    expect(e.fixedWithSolar).toBe(0);
    expect(e.totalNow).toBe(e.energyNow);
    expect(e.totalSaving).toBe(e.energySaving);
  });

  it('keeps the totals equal to the sum of their displayed parts over a grid of inputs', () => {
    for (let u = 0; u <= 1200; u += 50) {
      for (let kw = 0.5; kw <= 10; kw += 0.5) {
        for (const load of [null, 0.5, 1, 2.5, 10]) {
          const e = billEstimate(u, kw, load);
          expect(e.totalNow).toBe(e.energyNow + e.fixedNow);
          expect(e.totalWithSolar).toBe(e.energyWithSolar + e.fixedWithSolar);
          expect(e.totalSaving).toBe(e.totalNow - e.totalWithSolar);
          expect(e.totalSaving).toBe(e.energySaving + e.fixedSaving);
          expect(e.energySaving).toBeGreaterThanOrEqual(0);
          expect(e.totalSaving).toBeGreaterThanOrEqual(0);
          expect(e.fixedWithSolar).toBeLessThanOrEqual(e.fixedNow);
        }
      }
    }
  });

  it('shows money in Rs 10 steps, so a 2.5 kW load at 300 units shows Rs 20 (rounded down, plan 11.4)', () => {
    const e = billEstimate(300, 0, 2.5);
    expect(e.fixedNow).toBe(roundDownTo10(25));
    expect(e.fixedNow).toBe(20);
  });
});

describe('connection load input (F8.7)', () => {
  it('accepts whole and decimal values from 0.1 to 100 kW with at most two decimals', () => {
    expect(parseConnectionLoad('2')).toBe(2);
    expect(parseConnectionLoad('2.')).toBe(2);
    expect(parseConnectionLoad('2.0')).toBe(2);
    expect(parseConnectionLoad('2.55')).toBe(2.55);
    expect(parseConnectionLoad('.5')).toBe(0.5);
    expect(parseConnectionLoad('0.1')).toBe(0.1);
    expect(parseConnectionLoad('100')).toBe(100);
    expect(parseConnectionLoad(' 3 ')).toBe(3);
  });

  it('rejects empty, zero, negative, non-numeric, out-of-range and over-precise values', () => {
    for (const bad of ['', '   ', '0', '0.0', '0.05', '-1', '-2.5', 'abc', '1e2', '2.555', '2.5.5', '.', '100.5', '101', '1,000']) {
      expect(parseConnectionLoad(bad), `"${bad}"`).toBeNull();
    }
  });
});

describe('subsidy is independent of the connection load (F8.7)', () => {
  it('keeps the approved PM Surya Ghar amounts: 1 kW Rs 30,000, 2 kW Rs 60,000, 3 kW and above Rs 78,000', () => {
    expect(subsidy(1, 'home')).toBe(30000);
    expect(subsidy(2, 'home')).toBe(60000);
    expect(subsidy(3, 'home')).toBe(78000);
    expect(subsidy(5, 'home')).toBe(78000);
    expect(subsidy(3, 'business')).toBe(0);
  });
});

describe('energy-charge conversion (F8.7)', () => {
  it('converts an energy-charge amount to the units it buys, using the energy charges only', () => {
    expect(unitsFromBill(0)).toBe(0);
    expect(unitsFromBill(1790)).toBe(300);
    expect(unitsFromBill(1800)).toBe(301);
    expect(energy(unitsFromBill(1800))).toBeLessThanOrEqual(1800);
    expect(energy(unitsFromBill(1800) + 1)).toBeGreaterThan(1800);
  });
});

// ---- merged from fixed-charge-band.test.ts (F21 U-A11) ----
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
