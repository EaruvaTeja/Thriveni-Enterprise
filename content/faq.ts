// Plan 14: FAQ answers. Only confirmed answers show. The subsidy answer also needs solarConfig.subsidyVerified and the date.
// Teja asked on 10 December 2026 for the FAQ to show, so the answers are confirmed here (the wording is the design's, in
// design/contact.html). To take an answer off the live site, change its q() call in this file (the helper sets confirmed: true for every answer; F22 D-04).
export type FaqGroup = 'solar' | 'building' | 'pricing' | 'working'

// Topic order and names on the site (final design, T11).
export const FAQ_GROUPS: { id: FaqGroup; label: string }[] = [
  { id: 'solar', label: 'Solar' },
  { id: 'building', label: 'Building and drawings' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'working', label: 'Working with us' },
]

export interface FaqItem {
  id: string
  group: FaqGroup
  question: string
  answer: string
  confirmed: boolean
  // Plan 11.5 / 14: the subsidy answer shows "Checked <date>" when solarConfig.subsidyCheckedOn is set (currently null), and follows the subsidy flag.
  subsidy?: boolean
}

// The questions and answers are Teja's finalised wording (design/contact.html), confirmed for the live site.
const q = (id: string, group: FaqGroup, question: string, answer: string, subsidy = false): FaqItem => ({
  id, group, question, answer, confirmed: true, ...(subsidy ? { subsidy: true } : {}),
})

export const FAQ_ITEMS: FaqItem[] = [
  q('subsidy', 'solar', 'Is there a subsidy for solar?', 'Yes, for eligible homes. The central PM Surya Ghar scheme gives ₹30,000 per kW for the first 2 kW and ₹18,000 for the third kW, up to ₹78,000. The scheme can change, so we confirm the current amount with you.', true),
  q('net-metering', 'solar', 'What is net metering?', 'It lets your home send extra solar power to the grid and get credit for it on your bill. We help with the paperwork.'),
  q('under-200', 'solar', 'I use under 200 units. Is solar worth it?', 'If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide.'),
  q('roof', 'solar', 'How much roof space do I need?', 'About 108 sq ft for each kW. The estimate above uses that figure.'),
  q('cloudy', 'solar', 'Do panels work on cloudy days?', 'They still make power, just less. Output is highest in bright sun, so we size your system for the whole year, not one good day.'),
  q('warranty', 'solar', 'How long do panels last?', 'Good panels carry long performance warranties, often around 25 years. Your quote lists the warranty for the panels and the inverter.'),
  q('own-drawings', 'building', 'Can you build from my own drawings?', 'Yes. We can build from your drawings, or prepare them for you in AutoCAD.'),
  q('mep', 'building', 'Do you do structural and plumbing drawings?', 'Yes. Our drawings cover architectural, structural and MEP (plumbing and electrical) plans.'),
  q('3d', 'building', 'Can I see the building before it is built?', 'Yes. 3D modelling and elevation views let you see it first.'),
  q('no-fixed', 'pricing', 'Why is there no fixed price here?', 'Roofs, plots and projects differ, so we price once we understand yours. Every quote says exactly what is and is not included.'),
  q('free', 'pricing', 'Do I pay for a quote?', 'No. Getting a quote is free.'),
  q('one-quote', 'pricing', 'Can I get one quote for more than one service?', 'Yes. Tell us everything you need and we will put it in one written quote.'),
  q('changes', 'pricing', 'Can the quote change after I accept it?', 'If you ask for something extra, we will tell you the difference in writing before we go ahead.'),
  q('start', 'working', 'How do I start?', 'Call, WhatsApp or send the form. Three details are enough, and we will call you.'),
  q('question-first', 'working', 'Can I just ask a question first?', 'Yes. Call or WhatsApp us any time, with no obligation.'),
  q('one-team', 'working', 'Can one team do my home, solar and accounts?', 'Yes, that is the idea. One call, one team, one written quote.'),
  q('gst', 'working', 'Do you help small businesses with GST?', 'Yes. Accounts covers Tally set-up, bookkeeping, GST filing and payroll.'),
]
