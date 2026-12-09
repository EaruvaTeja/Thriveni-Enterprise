export function energy(u: number): number {
  if (u <= 0) return 0;
  if (u <= 100) {
    if (u <= 50) {
      return u * 1.95;
    } else {
      return 50 * 1.95 + (u - 50) * 3.10;
    }
  } else if (u <= 200) {
    if (u <= 100) {
      return u * 3.40;
    } else {
      return 100 * 3.40 + (u - 100) * 4.80;
    }
  } else {
    let total = 0;
    if (u <= 200) {
      total = u * 5.10;
    } else {
      total += 200 * 5.10;
      const rem1 = u - 200;
      if (rem1 <= 100) {
        total += rem1 * 7.70;
      } else {
        total += 100 * 7.70;
        const rem2 = rem1 - 100;
        if (rem2 <= 100) {
          total += rem2 * 9.00;
        } else {
          total += 100 * 9.00;
          const rem3 = rem2 - 100;
          if (rem3 <= 400) {
            total += rem3 * 9.50;
          } else {
            total += 400 * 9.50;
            const rem4 = rem3 - 400;
            total += rem4 * 10.00;
          }
        }
      }
    }
    return total;
  }
}

export function unitsFromBill(bill: number): number {
  let low = 0;
  let high = 5000;
  let ans = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (energy(mid) <= bill) {
      ans = mid;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return ans;
}

export function suggestedKw(units: number): number {
  const kw = Math.ceil((units / 100) * 2) / 2;
  return Math.min(Math.max(kw, 1), 10);
}

export function subsidy(kw: number, propertyType: 'home' | 'business'): number {
  if (propertyType === 'business') return 0;
  const first2 = Math.min(kw, 2) * 30000;
  const third = Math.max(0, Math.min(kw - 2, 1)) * 18000;
  return Math.min(78000, first2 + third);
}

export interface EstimateResult {
  kw: number;
  roofArea: number;
  savingPerMonth: number;
  savingPerYear: number;
  subsidyAmount: number;
}

export function estimate(
  units: number,
  kw: number,
  propertyType: 'home' | 'business'
): EstimateResult {
  const generated = kw * 100;
  const remaining = Math.max(0, units - generated);
  const savingPerMonth = energy(units) - energy(remaining);
  const savingPerYear = savingPerMonth * 12;
  const subsidyAmount = subsidy(kw, propertyType);
  const roofArea = kw * 108;

  return {
    kw,
    roofArea,
    savingPerMonth,
    savingPerYear,
    subsidyAmount,
  };
}

// Fixed (demand) charge, LT-I domestic, Telangana FY 2026-27 (TGERC Retail Supply Tariff, Appendix A, Abstract of the
// Tariff, LT-I Domestic, "Fixed/Demand Charge" column): Rs 10 per kW per month for each slab up to and including
// 800 units a month; Rs 50 per kW per month above 800 units. It is charged on the contracted load (for an LT consumer
// the connected load and the contracted load are the same, Regulation 1 of 2025, clause 2.1(h), Explanation A).
// It is a separate charge from the energy charges. No minimum charge applies to LT-I domestic (Appendix A, "Minimum
// Charges": "-"). Non-domestic categories have other rates and are not modelled here.
export function fixedChargeRatePerKw(units: number): number {
  return units > 800 ? 50 : 10;
}

// Rs per month for a contracted load of `connectionLoadKw` kW at `units` monthly units. The solar size does not enter.
export function fixedCharge(units: number, connectionLoadKw: number): number {
  if (connectionLoadKw <= 0) return 0;
  return connectionLoadKw * fixedChargeRatePerKw(units);
}

// Optional input. Accepts 0.1 to 100 kW, whole or decimal with at most two decimals ("2", "2.5", ".5", "2."). Empty,
// zero, negative, non-numeric, too many decimals or too large is null: no fixed-charge figure is shown for it.
export function parseConnectionLoad(text: string): number | null {
  const t = text.trim();
  if (!/^(\d{1,3}(\.\d{0,2})?|\.\d{1,2})$/.test(t)) return null;
  const n = Number(t);
  return n >= 0.1 && n <= 100 ? n : null;
}

export interface BillEstimate {
  energyNow: number;
  energyWithSolar: number;
  energySaving: number;
  fixedNow: number;
  fixedWithSolar: number;
  fixedSaving: number;
  totalNow: number;
  totalWithSolar: number;
  totalSaving: number;
}

// Every money figure is rounded down to Rs 10 (plan 11.4) before it is added or subtracted, so the figures the visitor
// sees add up exactly: totalNow = energyNow + fixedNow, totalSaving = energySaving + fixedSaving.
// Scenario "now": gross monthly units. Scenario "with solar": units left after the solar energy of the suggested size
// (net consumption, Regulation 1 of 2025 clause 8.1.3; export is not priced here). Each scenario picks its own band.
// With no connection load, the fixed-charge figures are 0 and the total is the energy charges only.
export function billEstimate(units: number, solarKw: number, connectionLoadKw: number | null): BillEstimate {
  const remaining = Math.max(0, units - solarKw * 100);
  const energyNow = roundDownTo10(energy(units));
  const energyWithSolar = roundDownTo10(energy(remaining));
  const fixedNow = connectionLoadKw ? roundDownTo10(fixedCharge(units, connectionLoadKw)) : 0;
  const fixedWithSolar = connectionLoadKw ? roundDownTo10(fixedCharge(remaining, connectionLoadKw)) : 0;
  const totalNow = energyNow + fixedNow;
  const totalWithSolar = energyWithSolar + fixedWithSolar;
  return {
    energyNow,
    energyWithSolar,
    energySaving: energyNow - energyWithSolar,
    fixedNow,
    fixedWithSolar,
    fixedSaving: fixedNow - fixedWithSolar,
    totalNow,
    totalWithSolar,
    totalSaving: totalNow - totalWithSolar,
  };
}

// Plan 11.4: money is shown rounded down to the nearest ₹10. The epsilon stops
// float noise such as 1789.9999999 from dropping a whole ten.
export function roundDownTo10(amount: number): number {
  return Math.floor(amount / 10 + 1e-9) * 10;
}

// Plan 11.3: the subsidy stays on through its expiry day and goes at local midnight after it.
// `now` is the visitor's clock, so the check follows their calendar, not the build's.
export function subsidyStillShown(now: Date, expiryDate: string): boolean {
  const [year, month, day] = expiryDate.split('-').map(Number);
  const dayAfterExpiry = new Date(year, month - 1, day + 1);
  return now.getTime() < dayAfterExpiry.getTime();
}

// Telangana verification report (8 December 2026), section 4: the tariff applies only for its tariff year.
// From the first day to the last day, inclusive, on the visitor's own calendar.
export function tariffStillValid(now: Date, validFrom: string, validThrough: string): boolean {
  const [fy, fm, fd] = validFrom.split('-').map(Number);
  const [ty, tm, td] = validThrough.split('-').map(Number);
  const start = new Date(fy, fm - 1, fd);
  const dayAfterEnd = new Date(ty, tm - 1, td + 1);
  return now.getTime() >= start.getTime() && now.getTime() < dayAfterEnd.getTime();
}
