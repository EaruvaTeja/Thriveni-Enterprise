// Plan 14: FAQ drafts. Every answer is a draft until the client confirms it ([CONFIRM]).
// Only confirmed answers show. The subsidy answer also needs solarConfig.subsidyVerified and the date.
export type FaqGroup = 'solar' | 'general'

export interface FaqItem {
  id: string
  group: FaqGroup
  question: string
  answer: string
  confirmed: boolean
  // Plan 11.5 / 14: the subsidy and metering answers carry "Checked <date>" and follow the subsidy flag.
  subsidy?: boolean
}

export const FAQ_ITEMS: FaqItem[] = [
  { id: 'roof', group: 'solar', question: 'How much roof space does solar need?', answer: 'About 10 square metres (108 sq ft) of shade-free roof for each kW.', confirmed: false },
  { id: 'subsidy', group: 'solar', question: 'How much subsidy can a home get?', answer: 'Under PM Surya Ghar, eligible homes get ₹30,000 per kW for the first 2 kW and ₹18,000 for the third, up to ₹78,000. Rules apply.', confirmed: false, subsidy: true },
  { id: 'cloudy', group: 'solar', question: 'Does solar work on cloudy days?', answer: 'It makes less power then. With net metering, your bill counts units taken from the grid minus units sent back.', confirmed: false },
  { id: 'install-time', group: 'solar', question: 'How long does a solar installation take?', answer: 'The old site says 5 to 10 days.', confirmed: false },
  { id: 'after-form', group: 'general', question: 'What happens after I send the form?', answer: 'Your details reach us straight away. We call you, visit the site if needed, and give you a written quote.', confirmed: false },
  { id: 'free', group: 'general', question: 'Is asking for a quote free?', answer: 'Yes. Asking for a quote costs nothing.', confirmed: false },
  { id: 'drawings', group: 'general', question: 'Can I order only drawings?', answer: 'Yes, drawings can be ordered on their own.', confirmed: false },
  { id: 'areas', group: 'general', question: 'Which areas do you serve?', answer: 'Hyderabad and nearby areas.', confirmed: false },
]
