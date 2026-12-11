import { EMAIL_ADDRESS, PHONE_TEL } from "@/content/site"

// F19 (plan 19.2): the title and description used by the layout, and the LocalBusiness data for the home page.
// Only confirmed facts: the name, the phone, the email, Hyderabad. No address line, hours, reviews or prices.
export const SITE_TITLE = "Solar, Construction & AutoCAD in Hyderabad | Thriveni Enterprise"
export const SITE_DESCRIPTION =
  "Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team. Fast websites and Tally accounting too."

export function localBusinessJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Thriveni Enterprise",
    description: SITE_DESCRIPTION,
    url,
    telephone: PHONE_TEL.replace("tel:", ""),
    email: EMAIL_ADDRESS,
    areaServed: { "@type": "City", name: "Hyderabad" },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  }
}
