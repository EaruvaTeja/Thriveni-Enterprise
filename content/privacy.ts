// F19 (plan 19.4, Appendix A): the privacy policy text. Approved by the client (PRIVACY.approved is true).
// Change the date below whenever the text changes.
export interface PrivacySection {
  heading: string
  paragraphs: string[]
  items?: string[] // a short list shown after the paragraphs
}

export const PRIVACY_TITLE = "Privacy Policy"
export const PRIVACY_UPDATED = "Last updated: 11 December 2026"

export const PRIVACY_SECTIONS: PrivacySection[] = [
  {
    heading: "1. About this policy",
    paragraphs: [
      "This policy explains what personal information Thriveni Enterprise collects when you use our website at thrivenienterprise.com, when you send us an enquiry, and when you contact us by phone or WhatsApp after an enquiry. It also explains what we do with that information, who we share it with, how long we keep it, and what choices and rights you have.",
      "Please read this policy before you send us any information. If you do not agree with it, please do not send us an enquiry. You can still call or write to us, and we will explain the same things in that conversation.",
    ],
  },
  {
    heading: "2. Who we are",
    paragraphs: [
      "Thriveni Enterprise is a small business based in Hyderabad, Telangana, India. We provide rooftop solar, home and small building construction, AutoCAD drawings, Tally accounting and website work.",
      "You can contact us at thrivenienterprise@gmail.com or on +91 97046 18853. Our contact for privacy questions is the same email address.",
    ],
  },
  {
    heading: "3. Information you give us",
    paragraphs: [
      "When you send an enquiry through the form on our website, or through the short form that opens on the website, we ask for the following details. Only the first three are required to send the form.",
    ],
    items: [
      "Your name, so that we know who to reply to.",
      "Your mobile number, so that we can call or message you about your enquiry.",
      "The service you need, chosen from the list on the form.",
      "Your email address, if you choose to give it.",
      "Your location or area, if you choose to give it. It helps us plan a site visit or an estimate.",
      "Your message, if you choose to write one. Please do not include passwords, bank details, card numbers or identity document numbers in your message.",
    ],
  },
  {
    heading: "4. Information collected when you use the website",
    paragraphs: [
      "When you visit the website, the hosting provider that serves our pages (Netlify) may keep technical records such as the time of the visit, the page requested, the browser and device type, and the IP address of the connection. These records are kept by the host to keep the site running and to keep it secure. We do not use them to find out who you are.",
      "When you send an enquiry, the form also records the service you chose, the section of the website you were in (for example services, pricing or the popup), and a unique reference number for the enquiry. This reference stops the same enquiry being saved twice if the form is sent again.",
      "On the live website only, we use Google Analytics to count visits and to see which buttons and sections people use. Google Analytics does not receive your name, phone number, email address or message. We have set up the website to send only the name of the button or section, the service you picked, and a short error code if a form does not send.",
    ],
  },
  {
    heading: "5. Information we do not ask for",
    paragraphs: [
      "We do not ask you to create an account or a password. We do not take payments on this website, and we do not ask for card numbers, bank account details, Aadhaar numbers, PAN numbers or copies of identity documents through the website. If we need documents for a project, we will ask for them separately and explain why.",
      "Our services are for adults. We do not knowingly collect personal information from children under 18. If you believe a child has sent us information, please contact us and we will delete it.",
    ],
  },
  {
    heading: "6. How we use your information",
    paragraphs: [
      "We use the information you give us to reply to your enquiry, to call or message you about it, to prepare an estimate or a quote, to arrange a site visit, and to deliver the work you ask us to do.",
      "We also use it to keep our records in order, to check and prevent spam and misuse of the form, to keep the website working and secure, and to understand which services and pages people use, so that we can improve the website. We do not use your information to make decisions about you by automated means.",
      "We do not sell your personal information, and we do not use it for advertising sold by other companies.",
    ],
  },
  {
    heading: "7. Consent",
    paragraphs: [
      "When you press the button to send an enquiry, you agree that we may use the information you gave us for the purposes in section 6, and that we may contact you by phone, WhatsApp or email about your enquiry. You can choose not to give optional details, and you can choose not to send the form at all.",
      "You may withdraw your consent at any time by writing to us. If you withdraw consent, we will stop using your information for the purposes that depended on it, although we may keep records we are legally required to keep, as explained in section 13.",
      "Where the law requires another reason for using information, we will rely on that reason and tell you about it.",
    ],
  },
  {
    heading: "8. Where your enquiry goes",
    paragraphs: [
      "When you send an enquiry, it is checked by our website and then saved as a new row in a Google Sheet that only our team can open. The same enquiry is also sent by email to our team, so that we can reply quickly. These steps are handled by a script that we run in our Google account.",
      "After we receive your enquiry, we may contact you by phone, WhatsApp or email. Those conversations are held on those services, and the services' own privacy terms also apply to them.",
    ],
  },
  {
    heading: "9. Service providers we use",
    paragraphs: [
      "We rely on a small number of service providers to run the website and to handle enquiries. Each of them processes information only to provide its service to us.",
    ],
    items: [
      "Google, for the Google Sheet and the email that record and send each enquiry, and for Google Analytics on the live website.",
      "Netlify, which hosts the website and keeps the technical records described in section 4.",
      "Cloudflare, which runs the Turnstile check. This check runs when you send the form, to confirm that a real person is sending it.",
      "WhatsApp, if you choose to message us. WhatsApp's own privacy policy applies to messages you send there.",
    ],
  },
  {
    heading: "10. Cookies and browser storage",
    paragraphs: [
      "Our website keeps a few small settings in your browser. These are not used to identify you across other websites.",
      "The form keeps what you have typed in your browser until you send the form or close the tab. The details of a quote button you press are kept the same way, so the form can be filled in for you. Both are removed when you close the tab.",
      "The popup that offers an enquiry form remembers that it has been shown, so that it does not open again on every page. This setting stays in your browser until you clear it.",
      "Google Analytics, on the live website only, may set cookies to count visits. Cloudflare's Turnstile check may set technical cookies to confirm that a visit is genuine. You can delete cookies and stored settings in your browser at any time, and you can block them in your browser or with a browser extension. The website will still work if you do.",
    ],
  },
  {
    heading: "11. When we share your information",
    paragraphs: [
      "We share your information only with the service providers in section 9, which act on our instructions, and when we are required to do so by law, by a court or by a government authority that has the power to ask for it.",
      "We may also share it with a professional adviser, such as an accountant or a lawyer, when we need their advice to run our business. They must keep it confidential.",
      "If our business is sold or joined with another business, the new owner may receive your information. They must use it only for the purposes in this policy, and we will tell you on our website if this happens.",
    ],
  },
  {
    heading: "12. Information sent outside India",
    paragraphs: [
      "Some of our service providers, such as Google, Netlify and Cloudflare, store or process information on servers outside India. Where this happens, we choose providers that keep the information secure and that agree to use it only to provide the service to us.",
    ],
  },
  {
    heading: "13. How long we keep information",
    paragraphs: [
      "We keep enquiry details for 24 months after our last contact with you. After that, we delete them from the Google Sheet and from our email records, unless a longer period is needed because of a contract, a project that is still in progress, our accounts and tax records, or a legal requirement.",
      "Records of a project you hired us for may be kept for the period that the project and the law require. If you ask us to delete your information earlier, we will do so, except for records we must keep by law. We will tell you what we kept and why.",
    ],
  },
  {
    heading: "14. Keeping your information safe",
    paragraphs: [
      "We take reasonable steps to protect your information. The form sends your details over an encrypted connection. The keys that connect the website to our Google Sheet are stored in the hosting settings and are not visible to visitors. Only the people who run the business can open the enquiry records.",
      "No system can be made completely secure. If we learn of a breach that affects your information, we will tell you and take the steps the law requires.",
    ],
  },
  {
    heading: "15. Your rights",
    paragraphs: [
      "You have the right to know what personal information we hold about you, to ask us to correct it, to ask us to delete it, and to withdraw your consent to its use. You can also ask us to tell you how your information is being used.",
      "These rights are given to you by the Digital Personal Data Protection Act, 2023 and the rules made under it. Where a right is given to you by that law, we will respect it.",
    ],
  },
  {
    heading: "16. How to ask us something or make a complaint",
    paragraphs: [
      "To use any of your rights, or to ask a question about this policy, write to thrivenienterprise@gmail.com with the subject line \"Privacy request\". Please say which enquiry you mean, using the name and mobile number you gave us, so that we can find it. We may ask you to confirm your identity before we act, so that we do not share information with the wrong person.",
      "We will reply to your request as soon as we can, and within the time the law requires. If you are not satisfied with our reply, you may contact the Data Protection Board of India, which is set up under the same law.",
    ],
  },
  {
    heading: "17. Links to other websites and services",
    paragraphs: [
      "Our website links to WhatsApp so that you can message us, and to our phone number so that you can call us. Those services are not run by us, and their privacy policies apply when you use them. We are not responsible for the privacy practices of other websites.",
    ],
  },
  {
    heading: "18. Changes to this policy",
    paragraphs: [
      "We may change this policy from time to time, for example when we start using a new service provider or when the law changes. When we do, we will publish the new version on this page and change the date at the top. For major changes, we will also say so clearly on the website.",
    ],
  },
  {
    heading: "19. Contact us",
    paragraphs: [
      "Thriveni Enterprise, Hyderabad, Telangana, India.",
      "Email: thrivenienterprise@gmail.com. Phone: +91 97046 18853.",
    ],
  },
]
