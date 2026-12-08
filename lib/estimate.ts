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

// F8.6 (Teja's decision, 8 December 2026): the fixed (demand) charge is a separate line, never part of the energy
// charges. TGERC tariff order FY 2026-27, Appendix A (LT-I domestic), page 289: Rs 10 per kW per month up to 800
// units, Rs 50 per kW per month above 800 units. The kW is the billed load the visitor types in, not the solar size.
export function fixedCharge(units: number, billedLoadKw: number): number {
  if (billedLoadKw <= 0) return 0;
  return billedLoadKw * (units > 800 ? 50 : 10);
}

// Accepts 0.1 to 100 kW with at most two decimals. Anything else (empty, zero, too large) is null, so no fixed line.
export function parseBilledLoad(text: string): number | null {
  const t = text.trim();
  if (!/^\d{1,3}(\.\d{1,2})?$/.test(t)) return null;
  const n = Number(t);
  return n >= 0.1 && n <= 100 ? n : null;
}

export interface BillEstimate {
  energyNow: number;
  energyWithSolar: number;
  fixedNow: number;
  fixedWithSolar: number;
  saving: number;
}

// Money in ₹10 steps. Saving = the energy saving plus the fixed-charge difference (the fixed charge moves when the
// units cross 800). With no billed load the fixed charge is 0 and the saving is the energy saving only.
export function billEstimate(units: number, kw: number, billedLoadKw: number | null): BillEstimate {
  const remaining = Math.max(0, units - kw * 100);
  const energyNow = roundDownTo10(energy(units));
  const energyWithSolar = roundDownTo10(energy(remaining));
  const fixedNow = billedLoadKw ? roundDownTo10(fixedCharge(units, billedLoadKw)) : 0;
  const fixedWithSolar = billedLoadKw ? roundDownTo10(fixedCharge(remaining, billedLoadKw)) : 0;
  const saving = Math.max(0, energyNow + fixedNow - energyWithSolar - fixedWithSolar);
  return { energyNow, energyWithSolar, fixedNow, fixedWithSolar, saving };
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
