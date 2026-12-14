// Business details shared by the hero, header and footer. Plain text only.

export const PHONE_DISPLAY = '+91 97046 18853'
export const PHONE_TEL = 'tel:+919704618853'

// Plan section 17: the line under the footer's brand.
export const FOOTER_TAGLINE =
  'Thriveni is a Hyderabad team for rooftop solar, construction, drawings, accounts and websites.'

// Plan 16.3. Teja confirmed this number is on WhatsApp (F22, 13 December 2026).
export const WHATSAPP_NUMBER = '919704618853'
// Plan 15.1: shown as a plain email link in the contact section.
export const EMAIL_ADDRESS = 'thrivenienterprise@gmail.com'
export const WHATSAPP_HERO_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi Thriveni Enterprise, I would like to know about your services.',
)}`

// Plan 8.1: which sections show. Work, Reviews and FAQ hide themselves until they have real content (T8).
export const SECTIONS = {
  services: true,
  calculator: true,
  pricing: true,
  work: true, // the section hides itself until three real photos exist (plan 13.1)
  about: true,
  reviews: true, // the section hides itself until a review has written permission (plan 13.3)
  faq: true, // the section hides itself until four answers are confirmed (plan 14)
  contact: true,
} as const

// F15 (plan 16.1). The enquiry popup is off until Teja approves its wording (plan 27, "[CONFIRM]"). Turn it on by
// setting the Netlify variable NEXT_PUBLIC_POPUP_ENABLED to true (no code change), or set `enabled` here.
export const POPUP = {
  enabled: process.env.NEXT_PUBLIC_POPUP_ENABLED === 'true',
}

// F19 (plan 19.4, section 25). The privacy page stays a draft until the client approves its text. While false, the page
// shows a "Draft" note on every build that is not production. Launch needs this set to true.
export const PRIVACY = { approved: true }
