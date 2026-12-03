export interface ServiceItem {
  id: 'solar' | 'construction' | 'drawings' | 'accounts' | 'websites'
  name: string
  line: string
  includes: string[]
  isoKey: 'solar' | 'cons' | 'plan' | 'acc' | 'web'
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'solar',
    name: 'Solar',
    line: 'Rooftop solar designed around your roof.',
    includes: ['Rooftop systems', 'Net metering', 'Installation', 'Maintenance'],
    isoKey: 'solar',
  },
  {
    id: 'construction',
    name: 'Construction',
    line: 'Homes and buildings, floor by floor.',
    includes: ['House construction', 'Villas', 'Structural work', 'Turnkey projects'],
    isoKey: 'cons',
  },
  {
    id: 'drawings',
    name: 'Drawings',
    line: 'Plans and AutoCAD drawings, ready to build from.',
    includes: ['Architectural', 'Structural', 'MEP', '3D modelling'],
    isoKey: 'plan',
  },
  {
    id: 'accounts',
    name: 'Accounts',
    line: 'Tally accounting, kept in order.',
    includes: ['GST filing', 'Bookkeeping', 'Payroll', 'Accounting support'],
    isoKey: 'acc',
  },
  {
    id: 'websites',
    name: 'Websites',
    line: 'Fast websites that turn visits into enquiries.',
    includes: ['Business sites', 'Corporate sites', 'Landing pages', 'SEO'],
    isoKey: 'web',
  },
]

// Find a service by its drawing layer (lib/iso.ts). Throws if the layer is unknown, so a typo fails at build.
export function serviceByIsoKey(key: ServiceItem['isoKey']): ServiceItem {
  const found = SERVICES.find((s) => s.isoKey === key)
  if (!found) throw new Error(`No service for drawing layer ${key}`)
  return found
}

// Button labels of the service rows (plan 10). Kept here so the components hold no business text.
export const SERVICE_ACTIONS = {
  seePrices: 'See prices',
  askAbout: 'Ask about this',
  estimateSavings: 'Estimate your savings',
} as const

// ---- T11: the finalised "Start from what you want" and "What we do" sections (design/services.html) ----

export type ServiceId = ServiceItem['id']

// One line per included item, shown in the open service panel.
export const SERVICE_ITEM_NOTES: Record<ServiceId, [string, string][]> = {
  solar: [
    ['Rooftop systems', 'Panels sized to your roof and your bill'],
    ['Net metering', 'Help with the paperwork to export extra power'],
    ['Installation', 'Mounting, wiring and inverter set-up'],
    ['Maintenance', 'Cleaning and support after install'],
  ],
  construction: [
    ['House construction', 'From foundation to finishing'],
    ['Villas', 'Independent homes built to your plan'],
    ['Structural work', 'Columns, slabs and load-bearing detail'],
    ['Turnkey projects', 'One team from drawing to handover'],
  ],
  drawings: [
    ['Architectural', 'Floor plans and elevations'],
    ['Structural', 'Layouts your builder can follow'],
    ['MEP', 'Plumbing and electrical routing'],
    ['3D modelling', 'See the building before it is built'],
  ],
  accounts: [
    ['GST filing', 'Returns filed on time'],
    ['Bookkeeping', 'Day-to-day entries in Tally'],
    ['Payroll', 'Salaries and statutory deductions'],
    ['Accounting support', 'Answers when the books do not add up'],
  ],
  websites: [
    ['Business sites', 'Clear pages that explain what you do'],
    ['Corporate sites', 'A fuller site for larger teams'],
    ['Landing pages', 'One focused page for one offer'],
    ['SEO', 'Be found when people search in Hyderabad'],
  ],
}

export const SERVICE_FIT: Record<ServiceId, { goodFor: string[]; pairsWith: ServiceId[] }> = {
  solar: { goodFor: ['Homes', 'Shops', 'Offices', 'Small factories'], pairsWith: ['construction', 'drawings'] },
  construction: { goodFor: ['New homes', 'Villas', 'Extensions', 'Small commercial'], pairsWith: ['drawings', 'solar'] },
  drawings: { goodFor: ['House plans', 'Renovations', 'Shop and office layouts', 'Builder-ready sets'], pairsWith: ['construction', 'solar'] },
  accounts: { goodFor: ['Small businesses', 'Shops', 'Start-ups', 'Professionals'], pairsWith: ['websites'] },
  websites: { goodFor: ['Local businesses', 'Clinics and studios', 'Contractors', 'Shops'], pairsWith: ['accounts'] },
}

// "Start from what you want": the sentence the visitor recognises, and the service it opens.
export const START_LINES: { text: string; service: ServiceId }[] = [
  { text: 'I want a lower power bill', service: 'solar' },
  { text: 'I am building a home', service: 'construction' },
  { text: 'I need plans I can build from', service: 'drawings' },
  { text: 'My books and GST need order', service: 'accounts' },
  { text: 'I need a website', service: 'websites' },
]

export const SERVICES_COPY = {
  startTitle: 'Start from what you want',
  startLead: 'Pick the line that sounds like you. We will show what is inside.',
  title: 'What we do',
  lead: 'Five services from one team. Pick one to see what is inside.',
  somethingElse: 'Something else?',
  somethingElseSmall: 'Tell us what you need',
  goodFor: 'Good for',
  pairsWith: 'Pairs well with',
  flowLabel: 'How it goes',
  flow: ['Tell us', 'Site visit or call', 'Written quote'],
} as const
