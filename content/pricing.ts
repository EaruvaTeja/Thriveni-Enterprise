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

export const PRICING_LAST_UPDATED = 'November 2026'

export const PRICING_PLANS: Plan[] = [
  // Solar
  {
    id: 'solar-1kw',
    service: 'solar',
    name: '1 kW System',
    price: null,
    prefix: 'from',
    unit: 'Per system',
    includes: ['Rooftop solar panels', 'Inverter setup', 'Structure & wiring', 'Basic maintenance support'],
    excludes: ['Net-metering government fees'],
    gst: null,
    confirmed: false,
  },
  {
    id: 'solar-3kw',
    service: 'solar',
    name: '3 kW System (Popular)',
    price: null,
    prefix: 'from',
    unit: 'Per system',
    includes: ['Rooftop solar panels (DCR)', 'High-efficiency inverter', 'Mounting structure', 'Subsidy paperwork assistance'],
    excludes: ['Net-metering charges'],
    gst: null,
    popular: true,
    confirmed: false,
  },
  {
    id: 'solar-5kw',
    service: 'solar',
    name: '5 kW+ Commercial/Large Home',
    price: null,
    prefix: 'from',
    unit: 'Per system',
    includes: ['High-capacity commercial panels', 'Three-phase inverter', 'Robust mounting', 'Comprehensive warranty'],
    excludes: ['Grid connection fees'],
    gst: null,
    confirmed: false,
  },

  // Construction
  {
    id: 'cons-basic',
    service: 'construction',
    name: 'Basic Structure',
    price: null,
    prefix: 'from',
    unit: 'Per sq ft',
    includes: ['Standard steel & cement', 'Brickwork & plastering', 'Basic flooring', 'Roof slab work'],
    excludes: ['Interiors & woodwork'],
    gst: null,
    confirmed: false,
  },
  {
    id: 'cons-standard',
    service: 'construction',
    name: 'Standard Turnkey (Popular)',
    price: null,
    prefix: 'from',
    unit: 'Per sq ft',
    includes: ['Quality branded materials', 'Standard electrical & plumbing', 'Tile flooring', 'Painting & finishing'],
    excludes: ['Luxury fittings'],
    gst: null,
    popular: true,
    confirmed: false,
  },
  {
    id: 'cons-premium',
    service: 'construction',
    name: 'Premium Villa',
    price: null,
    prefix: 'from',
    unit: 'Per sq ft',
    includes: ['Premium branded finishes', 'Advanced architectural detailing', 'Teak woodwork fixtures', 'Landscape support'],
    excludes: [],
    gst: null,
    confirmed: false,
  },

  // Drawings
  {
    id: 'draw-floor',
    service: 'drawings',
    name: 'Floor Plan',
    price: null,
    prefix: 'from',
    unit: 'Per sq ft',
    includes: ['2D floor layout', 'Room dimensions', 'Furniture placement guide', '1 revision round'],
    excludes: ['3D structural rendering'],
    gst: null,
    confirmed: false,
  },
  {
    id: 'draw-full',
    service: 'drawings',
    name: 'Full Ready-to-Build Set (Popular)',
    price: null,
    prefix: 'from',
    unit: 'Per project',
    includes: ['Architectural drawings', 'Structural engineering layout', 'MEP (Plumbing & Electrical)', '3D elevation view'],
    excludes: ['Site supervision'],
    gst: null,
    popular: true,
    confirmed: false,
  },

  // Accounts
  {
    id: 'acc-setup',
    service: 'accounts',
    name: 'Tally Setup & Audit',
    price: null,
    prefix: 'from',
    unit: 'One-time',
    includes: ['Tally software configuration', 'Ledger creation', 'Opening balance verification', 'Initial staff walkthrough'],
    excludes: ['Ongoing monthly filing'],
    gst: null,
    confirmed: false,
  },
  {
    id: 'acc-monthly',
    service: 'accounts',
    name: 'Monthly Bookkeeping (Popular)',
    price: null,
    prefix: 'from',
    unit: 'Per month',
    includes: ['Regular bookkeeping', 'GST filing assistance', 'Payroll management', 'Financial statement review'],
    excludes: ['Annual audit fees'],
    gst: null,
    popular: true,
    confirmed: false,
  },

  // Websites
  {
    id: 'web-landing',
    service: 'websites',
    name: 'Business Landing Page',
    price: null,
    prefix: 'from',
    unit: 'Starting price',
    includes: ['Responsive single-page site', 'Lead contact form', 'Fast mobile optimization', 'Basic SEO setup'],
    excludes: ['Domain & hosting renewal'],
    gst: null,
    confirmed: false,
  },
  {
    id: 'web-business',
    service: 'websites',
    name: 'Full Business Site (Popular)',
    price: null,
    prefix: 'from',
    unit: 'Starting price',
    includes: ['Multi-page website setup', 'Enquiry Google Sheets sync', 'Advanced mobile responsiveness', 'Complete on-page SEO'],
    excludes: ['E-commerce payment gateway integration'],
    gst: null,
    popular: true,
    confirmed: false,
  },
]
