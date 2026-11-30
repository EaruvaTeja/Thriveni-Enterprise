// Plan 13.2: About copy. The draft text has no numbers and is flagged for approval.
// [CONFIRM] Teja or the client approves the text before launch.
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
