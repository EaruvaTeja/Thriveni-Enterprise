import type { Metadata } from "next"
import { PageHeader } from "@/components/layout/page-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { PRIVACY } from "@/content/site"
import { PRIVACY_INTRO, PRIVACY_SECTIONS, PRIVACY_TITLE } from "@/content/privacy"
import { isProductionContext } from "@/lib/site-context"

// F19 (plan 19.4): the privacy page. It stays a draft until the client approves the text (PRIVACY.approved).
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
      <PageHeader />
      <main id="main" tabIndex={-1} className="mx-auto max-w-[680px] px-4 py-16 md:py-24 text-[var(--ink)]">
        {showDraft && (
          <p role="note" className="mb-8 rounded-md border border-[var(--edge)] px-4 py-2 font-mono text-sm text-[var(--soft)]">
            Draft: this page is not approved yet. It is hidden from search engines on this build.
          </p>
        )}
        <h1 className="font-bricolage text-4xl font-bold tracking-tight mb-6">{PRIVACY_TITLE}</h1>
        <p className="mb-10 text-[var(--soft)]">{PRIVACY_INTRO}</p>
        {PRIVACY_SECTIONS.map((section) => (
          <section key={section.heading} className="mb-8">
            <h2 className="font-bricolage text-xl font-bold mb-3">{section.heading}</h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="leading-relaxed mb-3">
                {p}
              </p>
            ))}
          </section>
        ))}
      </main>
      <SiteFooter prefix="/" />
    </>
  )
}
