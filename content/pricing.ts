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

// Plan 12. The names and units are the proposed ones. Nothing is confirmed yet, so no price,
// inclusion, exclusion or "popular" label is written here. The client supplies those (plan 12 table).
export const PRICING_PLANS: Plan[] = [
  // Solar
  { id: 'solar-1kw', service: 'solar', name: '1 kW', price: null, prefix: 'from', unit: 'Per system', includes: [], gst: null, confirmed: false },
  { id: 'solar-2kw', service: 'solar', name: '2 kW', price: null, prefix: 'from', unit: 'Per system', includes: [], gst: null, confirmed: false },
  { id: 'solar-3kw', service: 'solar', name: '3 kW', price: null, prefix: 'from', unit: 'Per system', includes: [], gst: null, confirmed: false },
  { id: 'solar-5kw', service: 'solar', name: '5 kW or more', price: null, prefix: 'from', unit: 'Per system', includes: [], gst: null, confirmed: false },

  // Construction
  { id: 'cons-basic', service: 'construction', name: 'Basic', price: null, prefix: 'from', unit: 'Per sq ft', includes: [], gst: null, confirmed: false },
  { id: 'cons-standard', service: 'construction', name: 'Standard', price: null, prefix: 'from', unit: 'Per sq ft', includes: [], gst: null, confirmed: false },
  { id: 'cons-premium', service: 'construction', name: 'Premium', price: null, prefix: 'from', unit: 'Per sq ft', includes: [], gst: null, confirmed: false },

  // Drawings
  { id: 'draw-floor', service: 'drawings', name: 'Floor plan', price: null, prefix: 'from', unit: 'Per sq ft or sheet', includes: [], gst: null, confirmed: false },
  { id: 'draw-elevation', service: 'drawings', name: 'Plan and elevation', price: null, prefix: 'from', unit: 'Per sq ft or sheet', includes: [], gst: null, confirmed: false },
  { id: 'draw-full', service: 'drawings', name: 'Full set', price: null, prefix: 'from', unit: 'Per sq ft or sheet', includes: [], gst: null, confirmed: false },

  // Accounts
  { id: 'acc-setup', service: 'accounts', name: 'Setup', price: null, prefix: 'from', unit: 'One-time', includes: [], gst: null, confirmed: false },
  { id: 'acc-monthly', service: 'accounts', name: 'Monthly bookkeeping', price: null, prefix: 'from', unit: 'Monthly', includes: [], gst: null, confirmed: false },
  { id: 'acc-training', service: 'accounts', name: 'Training', price: null, prefix: 'from', unit: 'One-time', includes: [], gst: null, confirmed: false },

  // Websites
  { id: 'web-one-page', service: 'websites', name: 'One page', price: null, prefix: 'from', unit: 'Starting price', includes: [], gst: null, confirmed: false },
  { id: 'web-business', service: 'websites', name: 'Business site', price: null, prefix: 'from', unit: 'Starting price', includes: [], gst: null, confirmed: false },
  { id: 'web-custom', service: 'websites', name: 'Custom', price: null, prefix: 'from', unit: 'Starting price', includes: [], gst: null, confirmed: false },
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
