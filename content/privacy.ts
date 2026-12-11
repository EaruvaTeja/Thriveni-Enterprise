// F19 (plan 19.4, Appendix A): the privacy text. Lines and phrases that still need the client's confirmation are
// left out, never shown as markers. The client's legal name, the retention period, the contact person and the reply
// time are added when confirmed. Nothing here is legal advice; the client must approve the page before launch.
export interface PrivacySection {
  heading: string
  paragraphs: string[]
}

export const PRIVACY_TITLE = "Privacy Policy"
export const PRIVACY_INTRO = "Privacy Policy: Thriveni Enterprise"

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    heading: "Who we are",
    paragraphs: [
      "Thriveni Enterprise, Hyderabad. Contact: thrivenienterprise@gmail.com, +91 97046 18853.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: [
      "When you send an enquiry: your name, phone number, the service you need and, if you choose to give them, email address, location and message. We also record the date, time and what led you to the form. Our website and service providers may process technical data such as IP address, browser, device and pages visited.",
    ],
  },
  {
    heading: "Why we use it",
    paragraphs: [
      "To contact you about your enquiry, prepare quotes, deliver services, prevent spam, and understand how the website is used. We do not sell your information.",
    ],
  },
  {
    heading: "Your consent",
    paragraphs: [
      "By sending the form you agree that we may contact you by phone, WhatsApp or email about your request. You may withdraw consent at any time by contacting us.",
    ],
  },
  {
    heading: "Who processes it",
    paragraphs: [
      "Google (Sheets, email and Analytics), Netlify (website hosting) and Cloudflare (spam protection). If you contact us through WhatsApp, WhatsApp's own policy applies. These providers may process data outside India. We may also disclose data when the law requires it.",
    ],
  },
  {
    heading: "Cookies and similar storage",
    paragraphs: [
      "Google Analytics uses cookies to measure visits. Spam protection may use technical signals. Your browser also stores a small setting so the enquiry popup is not shown again, and keeps what you type in the form until you close the tab. You can clear or block these in your browser.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "Enquiry details are kept for as long as needed to deal with your enquiry and any work that follows, unless a longer period is needed for a contract, accounts or law.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Access to enquiry records is limited to authorised people. No method of storage or transmission is completely secure.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "You may ask to see, correct or delete your personal data, or raise a complaint. Write to thrivenienterprise@gmail.com.",
    ],
  },
  {
    heading: "Children",
    paragraphs: ["The enquiry form is meant for adults."],
  },
  {
    heading: "Changes",
    paragraphs: ["We may update this policy from time to time."],
  },
]
