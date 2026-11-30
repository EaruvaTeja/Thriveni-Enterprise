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
