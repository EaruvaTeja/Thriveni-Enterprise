// Plan 13.2: About copy. The draft text has no numbers and is flagged for approval.
// [CONFIRM] Teja or the client approves the text before launch.
// F18: the About pictures (hero and the three plan pictures) stay hidden until Teja sends real photos of the work.
// The placeholder files in public/images stay for the swap. Flip to true only with real, confirmed photos (plan 13.1).
export const ABOUT_PHOTOS_SHOWN = false

export const ABOUT_HEADING = 'A Hyderabad team you can call'

export const ABOUT_TEXT =
  'Thriveni Enterprise works on rooftop solar, home construction and AutoCAD drawings in Hyderabad, and also helps with Tally accounting and websites. Tell us what you need, and we will explain what it takes and put the price in writing.'

// Plan 13.2: up to three facts on leader lines, only when verified. None are verified yet.
export interface AboutFact {
  id: string
  label: string
  value: string
  verified: boolean
}

export const ABOUT_FACTS: AboutFact[] = []

// ---- T11: the finalised About page (design/about.html). [CONFIRM] Teja approves this wording before launch. ----
export const ABOUT_PAGE = {
  kicker: 'Who we are',
  title: 'About',
  quote: 'Plain answers, prices in writing, and one team from the first sketch to the last entry in the books.',
  points: ['One call reaches the whole team', 'A written quote that lists everything', 'Based in Hyderabad, Telangana'],
  heroAlt: 'A home with solar panels, drawings and a laptop, and a website on a screen',
  helpTitle: 'What we help with',
  helpLead: 'Five services, one team. Open any of them to see what is inside.',
  help: [
    ['solar', 'Solar', 'Rooftop panels sized to your roof and bill.'],
    ['construction', 'Construction', 'Homes and buildings, floor by floor.'],
    ['drawings', 'Drawings', 'Plans and AutoCAD drawings, ready to build from.'],
    ['accounts', 'Accounts', 'Tally accounting, GST and payroll.'],
    ['websites', 'Websites', 'Fast sites that turn visits into enquiries.'],
  ] as const,
  planTitle: 'From plan to finished work',
  planLead: 'The same team follows your job from the first sketch to the last entry in the books.',
  plan: [
    { src: '/images/about-plans.jpg', alt: 'Architectural floor plans on a drawing sheet', kick: '01 / Plan', title: 'Drawings you can build from', text: 'Plans, structural layouts and plumbing and electrical routing.' },
    { src: '/images/about-build.jpg', alt: 'A house under construction, floor by floor', kick: '02 / Build', title: 'Built floor by floor', text: 'Houses, villas and extensions, from foundation to handover.' },
    { src: '/images/about-accounts.jpg', alt: 'Two desks, one for accounting and GST work and one for web design and development', kick: '03 / Books', title: 'Books and website in order', text: 'Tally accounting and GST, and a site that brings in enquiries.' },
  ],
  howTitle: 'How we work',
  howLead: 'No guesswork. You always know what happens next.',
  how: [
    ['You call or send the form', 'Three details are enough. We call you back.'],
    ['We look at what you need', 'A short call or a site visit, to see the roof, plot or project.'],
    ['You get a written quote', 'It lists what is included, what is not, and what happens next.'],
  ],
  expectTitle: 'What you can expect',
  expect: [
    ['Plain answers', 'We explain what a job takes before you decide.'],
    ['Prices in writing', 'No surprises. Anything extra is told to you first.'],
    ['One team', 'Solar, building, drawings, accounts and websites under one roof.'],
    ['Local to Hyderabad', 'We know the area, the rules and the weather.'],
  ],
  band: { chip: 'Start here', title: 'Tell us what you need', text: 'Three details are enough. We will call you.', tags: ['Free quote', 'Written price', 'Hyderabad team'], send: 'Send your details' },
} as const
