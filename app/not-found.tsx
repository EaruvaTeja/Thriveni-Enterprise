import React from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { FloatingButtons } from "@/components/floating/floating-buttons"
import "@/components/layout/legal.css"

// F19.4 and the wording change (Teja, 11 December 2026): a clear message, the likely reasons, and three ways on.
// The page is served with HTTP status 404, so search engines drop it from results.
export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader prefix="/" />
      <main id="main" tabIndex={-1} className="page-top legal notfound">
        <div className="legal-body">
          <p className="notfound-code">404</p>
          <h1>Oops, this page is not here</h1>
          <p>
            The page may have moved, the link you followed may be broken, or the address may have a typing mistake. Choose one of the
            options below to carry on.
          </p>
          <div className="notfound-actions">
            <Link href="/" className="btn btn-p">
              Go to the home page
            </Link>
            <Link href="/#services" className="btn btn-s">
              See our services
            </Link>
            <Link href="/#contact" className="btn btn-s">
              Contact us
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter prefix="/" />
      <FloatingButtons prefix="/" />
    </>
  )
}
