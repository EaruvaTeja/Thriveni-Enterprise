export const solarConfig = {
  enabled: true,
  unitsPerKwPerMonth: 100,
  roofAreaPerKwSqFt: 108,
  subsidyExpiryDate: '2027-03-31',
  // Plan 11.3 and the Telangana verification report of 8 December 2026 (Docs/research/telangana-solar-verification-2026-12-08.md).
  // A flag means: the official source and rule were checked on its verifiedAt date, and the rule applies between its dates.
  // Savings show only when tariffVerified is true and today is inside the tariff year.
  // The subsidy shows only when subsidyVerified is true and today is on or before subsidyExpiryDate.
  tariffVerified: true,
  tariffVerifiedAt: '2026-12-08',
  tariffValidFrom: '2026-04-01',
  tariffValidThrough: '2027-03-31',
  tariffSource: 'https://tgsouthernpower.org/resources/PDF/Tariffs/69tarifffile.pdf',
  subsidyVerified: true,
  subsidyVerifiedAt: '2026-12-08',
  subsidySource: 'https://pmsuryaghar.gov.in',
  subsidyGuidelineSource: 'https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf',
  // Shown on the page as "Checked <date>" (plan 11.5). Kept empty: the design does not show it, and the page must match the design.
  subsidyCheckedOn: null as string | null,
  // F8.5: the day the tariff and subsidy information was last checked against the official sources. Change it only
  // after an actual check. Its text is SOLAR_NOTES.infoChecked (a unit test keeps the two in step).
  infoCheckedOn: '2026-12-08',
}

// ---- T16: wording of the calculator that makes a claim (final design, design/pricing.html). ----
// Shown only through the flags above: the government panel when subsidyVerified, savings when tariffVerified.
export const SOLAR_NOTES = {
  freePower:
    'If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide.',
  larger: 'For larger systems, talk to us.',
  business: 'Business tariffs differ. We will work out your saving with you.',
  subsidyLine: 'Subsidy applies to eligible homes with a registered vendor.',
  estimateOnly:
    'Estimate only, based on energy charges. Your actual figure depends on your bill, roof, sanctioned load and eligibility.',
  estimateOnlyWithFixed: 'Estimate only. Based on the energy charges and the fixed charge above. Your actual figure depends on your bill, roof, sanctioned load and eligibility.',
  estimateOnlySize: 'Estimate only. Your actual figure depends on your bill, roof, sanctioned load and eligibility.',
  // F8.5: Teja's decision (8 December 2026). The date is hard-coded here, so update it together with solarConfig.infoCheckedOn (a unit test checks they match).
  infoChecked: 'Tariff and subsidy information last checked: 8 December 2026',
} as const

export const SOLAR_GOV = {
  badge: 'Government support',
  title: 'Your government gives you money to go solar',
  slabs: [
    { label: '1 kW', long: '₹30,000', short: '₹30k' },
    { label: '2 kW', long: '₹60,000', short: '₹60k' },
    { label: '3 kW and above', long: '₹78,000', short: '₹78k' },
  ],
  points: [
    'Up to 300 units of free electricity a month from your own roof',
    'Low-interest loans, around 7%, with no collateral, for systems up to 3 kW',
    'We help with the application, approval and net metering',
  ],
  eligible: ['You own the house', 'Valid electricity connection', 'No other solar subsidy'],
  source: 'This is the central PM Surya Ghar: Muft Bijli Yojana. Amounts can change, so check',
  sourceUrl: 'https://pmsuryaghar.gov.in',
  sourceLabel: 'pmsuryaghar.gov.in',
  farmers: 'Farmers can look at PM-KUSUM for solar pumps.',
  // F8.8: key lines from the two official PDFs, each with a "Click me for pdf" link to the served copy
  // (app/documents/[file]/route.ts). The link text is `linkLabel`. The lines are copied from the documents: the MNRE guideline, section 1(h), the
  // general-category column (not the special category states); the TGERC FY 2026-27 schedule, LT-I domestic,
  // Appendix A (its fixed/demand charge column). Checked 9 December 2026.
  documents: [
    {
      file: 'pm-surya-ghar-guidelines.pdf',
      heading: 'The subsidy, from the MNRE guidelines',
      linkLabel: 'Read the MNRE guideline (PDF)',
      lines: [
        '₹30,000 per kWp for the first 2 kWp, and ₹18,000 per kWp for each further kWp, up to 3 kWp.',
        'No extra subsidy for solar capacity above 3 kWp.',
      ],
    },
    {
      file: 'tgerc-tariff-fy-2026-27.pdf',
      heading: 'The fixed charge, from the TGERC tariff',
      linkLabel: 'Read the TGERC tariff (PDF)',
      lines: [
        'Homes (LT-I): ₹10 per kW a month up to 800 units, and ₹50 per kW a month above 800 units.',
        'It is worked out on your connection load in kW. The energy charges are separate.',
      ],
    },
  ],
  businessBadge: 'For businesses',
  businessTitle: 'The home subsidy does not cover business roofs',
  businessPoints: [
    'Net metering can still bring your bill down',
    'We size the system to your sanctioned load and your roof',
    'We work out the best option for your site and put it in writing',
  ],
} as const
