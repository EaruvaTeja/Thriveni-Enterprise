import React from "react"
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"
import { PageHeader } from "@/components/layout/page-header"
import { SiteFooter } from "@/components/footer/site-footer"

// Plan 19.4: "This page has moved." with buttons to Home, Services and Contact, and the same header and footer.
// Links to home sections start with "/#" so they work from any page.
export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <PageHeader />
      <main id="main" tabIndex={-1} className="min-h-[70svh] flex flex-col items-center justify-center px-4 py-24 text-center bg-[var(--bg)] text-[var(--ink)]">
        <div className="max-w-[500px]">
          <p className="font-mono text-sm text-[var(--soft)] mb-3">404 error</p>
          <h1 className="font-bricolage text-5xl font-bold tracking-tight mb-8">This page has moved.</h1>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className={buttonVariants()}>
              Home
            </Link>
            <Link href="/#services" className={buttonVariants({ variant: "secondary" })}>
              Services
            </Link>
            <Link href="/#contact" className={buttonVariants({ variant: "secondary" })}>
              Contact
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter prefix="/" />
    </>
  )
}
