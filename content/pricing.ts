export type ServiceId = 'solar' | 'construction' | 'drawings' | 'accounts' | 'websites'

export type Plan = {
  id: string
  service: ServiceId
  name: string
  price: number | null
  prefix: 'from' | 'fixed'
  unit: string
  includes: string[]
  excludes?: string[]
  gst: 'included' | 'extra' | null
  popular?: boolean
  confirmed: boolean
}

// Shown as "Prices updated <month year>" only with a confirmed sheet. Set by Teja when prices are confirmed.
export const PRICES_UPDATED: string | null = null

// The plan names, units, card points ("includes" / "excludes") and "Most asked" plans are the ones in
// design/pricing.html (its PL and U tables), word for word. The design shows them by default, so the site does too.
// Prices stay hidden: every plan reads "Quote after a call" until Teja confirms a price, GST and the plan's wording
// (the design's own default view). The ids stay as they were so saved links keep working.
type Card = [name: string, unit: string, includes: string[], excludes: string[], popular: boolean]

const plan = (id: string, service: ServiceId, [name, unit, includes, excludes, popular]: Card): Plan => ({
  id,
  service,
  name,
  price: null,
  prefix: 'from',
  unit,
  includes,
  excludes,
  gst: null,
  popular,
  confirmed: false,
})

const UNIT = {
  ps: 'per system',
  sf: 'per sq ft',
  pf: 'per floor, up to 1,000 sq ft',
  ot: 'one-time',
  pm: 'per month',
  sp: 'starting price',
} as const

export const PRICING_PLANS: Plan[] = [
  plan('solar-1kw', 'solar', [
    '1 kW system',
    UNIT.ps,
    ['Rooftop solar panels', 'Inverter setup', 'Structure and wiring', 'Basic maintenance support'],
    ['Net-metering government fees'],
    false,
  ]),
  plan('solar-3kw', 'solar', [
    '3 kW system',
    UNIT.ps,
    ['Rooftop solar panels (DCR)', 'High-efficiency inverter', 'Mounting structure', 'Subsidy paperwork assistance'],
    ['Net-metering charges'],
    true,
  ]),
  plan('solar-5kw', 'solar', [
    '5 kW and above',
    UNIT.ps,
    ['Commercial-grade panels', 'Three-phase inverter', 'Robust mounting', 'Comprehensive warranty'],
    ['Grid connection fees'],
    false,
  ]),

  plan('cons-basic', 'construction', [
    'Basic structure',
    UNIT.sf,
    ['Standard steel and cement', 'Brickwork and plastering', 'Basic flooring', 'Roof slab work'],
    ['Interiors and woodwork'],
    false,
  ]),
  plan('cons-standard', 'construction', [
    'Standard turnkey',
    UNIT.sf,
    ['Quality branded materials', 'Standard electrical and plumbing', 'Tile flooring', 'Painting and finishing'],
    ['Luxury fittings'],
    true,
  ]),
  plan('cons-premium', 'construction', [
    'Premium villa',
    UNIT.sf,
    ['Premium branded finishes', 'Advanced architectural detailing', 'Teak woodwork fixtures', 'Landscape support'],
    [],
    false,
  ]),

  plan('draw-floor', 'drawings', [
    'Floor plan',
    UNIT.pf,
    ['2D floor layout', 'Room dimensions', 'Furniture placement guide', '1 revision round'],
    ['3D structural rendering'],
    false,
  ]),
  plan('draw-full', 'drawings', [
    'Full ready-to-build set',
    UNIT.pf,
    ['Architectural drawings', 'Structural engineering layout', 'MEP (plumbing and electrical)', '3D elevation view'],
    ['Site supervision'],
    true,
  ]),

  plan('acc-setup', 'accounts', [
    'Tally set-up and audit',
    UNIT.ot,
    ['Tally software configuration', 'Ledger creation', 'Opening balance verification', 'Initial staff walkthrough'],
    ['Ongoing monthly filing'],
    false,
  ]),
  plan('acc-monthly', 'accounts', [
    'Monthly bookkeeping',
    UNIT.pm,
    ['Regular bookkeeping', 'GST filing assistance', 'Payroll management', 'Financial statement review'],
    ['Annual audit fees'],
    true,
  ]),

  plan('web-one-page', 'websites', [
    'Business landing page',
    UNIT.sp,
    ['Responsive single-page site', 'Lead contact form', 'Fast mobile optimisation', 'Basic SEO set-up'],
    ['Domain and hosting renewal'],
    false,
  ]),
  plan('web-business', 'websites', [
    'Full business site',
    UNIT.sp,
    ['Multi-page website set-up', 'Enquiries synced to Google Sheets', 'Advanced mobile responsiveness', 'Complete on-page SEO'],
    ['E-commerce payment gateway'],
    true,
  ]),
]

// ---- T11: wording of the finalised Prices section (design/pricing.html) ----
export const PRICE_COPY = {
  title: 'Prices',
  lead: 'Clear starting points. Your written quote follows a call or site visit.',
  quoteAfterCall: 'Quote after a call',
  popularTag: 'Most asked',
  from: 'From',
  gstIncluded: 'GST included',
  gstExtra: 'plus GST',
  notIncluded: 'not included',
  updated: 'Prices updated',
  get: 'Get a quote',
  customTitle: 'Something else?',
  customLead: 'Every project is different. Tell us what you have in mind and we will put a price in writing.',
  customPoints: [
    'Mixed jobs, like a new home with solar and drawings',
    'Extensions, repairs and upgrades',
    'Shops, offices and apartment projects',
  ],
  customCta: 'Tell us about it',
  howTitle: 'How you get a price',
  how: [
    ['A call or a site visit', 'Tell us what you need, or we come and look.'],
    ['We work it out', 'Your roof, plot or project, measured properly.'],
    ['A written quote', 'It lists what is included, what is not, and what happens next.'],
  ],
} as const
