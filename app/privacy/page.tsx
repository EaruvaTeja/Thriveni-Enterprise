import type { Metadata } from "next"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { FloatingButtons } from "@/components/floating/floating-buttons"
import { PRIVACY } from "@/content/site"
import { PRIVACY_SECTIONS, PRIVACY_TITLE, PRIVACY_UPDATED } from "@/content/privacy"
import { isProductionContext } from "@/lib/site-context"
import "@/components/layout/legal.css"

// F19.4: the privacy page with the home header and footer. The draft note shows only while PRIVACY.approved is false.
export const metadata: Metadata = {
  title: `${PRIVACY_TITLE} | Thriveni Enterprise`,
  description: "How Thriveni Enterprise uses the details you send with an enquiry, and your rights.",
  alternates: { canonical: "/privacy" },
}

export default function PrivacyPage() {
  const showDraft = !PRIVACY.approved && !isProductionContext()
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader prefix="/" />
      <main id="main" tabIndex={-1} className="page-top legal">
        <article className="legal-body">
          {showDraft && (
            <p role="note" className="legal-draft">
              Draft: this page is not approved yet. Search engines are kept out of this build.
            </p>
          )}
          <h1>{PRIVACY_TITLE}</h1>
          <p className="legal-updated">{PRIVACY_UPDATED}</p>
          {PRIVACY_SECTIONS.map((section) => (
            <section key={section.heading} className="legal-section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter prefix="/" />
      <FloatingButtons prefix="/" />
    </>
  )
}
