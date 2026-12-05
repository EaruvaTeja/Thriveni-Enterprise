export const solarConfig = {
  enabled: true,
  unitsPerKwPerMonth: 100,
  roofAreaPerKwSqFt: 108,
  subsidyHomeMax: 78000,
  subsidyExpiryDate: '2027-03-31',
  // Checked 5 December 2026 against the current FY 2026-27 TGSPDCL tariff schedule
  // and MNRE PM-Surya Ghar scheme guidance. Figures are still estimates, not a bill or subsidy promise.
  tariffVerified: true,
  subsidyVerified: true,
  // Date the official tariff and scheme values were checked (shown with the subsidy line).
  subsidyCheckedOn: '2026-12-05' as string | null,
}

// ---- T16: wording of the calculator that makes a claim (final design, design/pricing.html). ----
// Shown only through the flags above: the government panel when subsidyVerified, savings when tariffVerified.
export const SOLAR_NOTES = {
  freePower: 'If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide.',
  larger: 'For larger systems, talk to us.',
  business: 'Business tariffs differ. We will work out your saving with you.',
  subsidyFootnote: '* For eligible homes, installed by a registered vendor with Indian-made (DCR) panels.',
  estimateOnly: 'Estimate only, based on energy charges. Your actual figure depends on your bill, roof, sanctioned load and eligibility.',
  estimateOnlySize: 'Estimate only. Your actual figure depends on your bill, roof, sanctioned load and eligibility.',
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
    'Collateral-free, repo-linked loans may be available for systems up to 3 kW',
    'Apply through the official portal with an eligible, registered vendor',
  ],
  eligible: ['You own the house', 'Valid electricity connection', 'No other solar subsidy'],
  source: 'This is the central PM Surya Ghar: Muft Bijli Yojana. Eligibility and payment depend on scheme rules; check',
  sourceUrl: 'https://pmsuryaghar.gov.in',
  sourceLabel: 'pmsuryaghar.gov.in',
  farmers: 'Farmers can look at PM-KUSUM for solar pumps.',
  businessBadge: 'For businesses',
  businessTitle: 'The home subsidy does not cover business roofs',
  businessPoints: [
    'Commercial tariffs and metering rules differ from home electricity rates',
    'We review your bill, sanctioned load and usable roof area',
    'Your written quote sets out the recommended system and its terms',
  ],
} as const
