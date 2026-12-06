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

// Plan 12. The plan names and units are the ones in design/pricing.html (its PL and U tables), word for word.
// Nothing is confirmed yet, so no price, inclusion, exclusion or "popular" label is written here. The design's
// sample figures, lists and "Most asked" tags are not facts and are not copied (plan 12, locked rule: never invent).
// The ids stay as they were so saved links keep working; a plan the design does not have was removed.
const plan = (id: string, service: ServiceId, name: string, unit: string): Plan => ({
  id,
  service,
  name,
  price: null,
  prefix: 'from',
  unit,
  includes: [],
  gst: null,
  confirmed: false,
})

export const PRICING_PLANS: Plan[] = [
  // Solar
  plan('solar-1kw', 'solar', '1 kW system', 'per system'),
  plan('solar-3kw', 'solar', '3 kW system', 'per system'),
  plan('solar-5kw', 'solar', '5 kW and above', 'per system'),

  // Construction
  plan('cons-basic', 'construction', 'Basic structure', 'per sq ft'),
  plan('cons-standard', 'construction', 'Standard turnkey', 'per sq ft'),
  plan('cons-premium', 'construction', 'Premium villa', 'per sq ft'),

  // Drawings (two plans in the design)
  plan('draw-floor', 'drawings', 'Floor plan', 'per floor, up to 1,000 sq ft'),
  plan('draw-full', 'drawings', 'Full ready-to-build set', 'per floor, up to 1,000 sq ft'),

  // Accounts (two plans in the design)
  plan('acc-setup', 'accounts', 'Tally set-up and audit', 'one-time'),
  plan('acc-monthly', 'accounts', 'Monthly bookkeeping', 'per month'),

  // Websites (two plans in the design)
  plan('web-one-page', 'websites', 'Business landing page', 'starting price'),
  plan('web-business', 'websites', 'Full business site', 'starting price'),
]

// ---- T11: wording of the finalised Prices section (design/pricing.html) ----
export const PRICE_COPY = {
  title: 'Prices',
  lead: 'Clear starting points. Your written quote follows a call or site visit.',
  quoteAfterCall: 'Quote after a call',
  // Shown on a plan card until its inclusions are confirmed (the design's lists are sample text, so they are not shown).
  scopeNote: 'Scope is confirmed before we prepare your written quote.',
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
