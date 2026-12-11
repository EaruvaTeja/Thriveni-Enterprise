import React from 'react'
import { Hero } from '@/components/hero/hero'
import { Sections } from '@/components/sections/sections'
import { SiteFooter } from '@/components/footer/site-footer'
import { FloatingButtons } from '@/components/floating/floating-buttons'
import { QuoteListener } from '@/components/effects/quote-listener'
import { PopupHost } from '@/components/lead/popup'
import { POPUP } from '@/content/site'
import { FooterSnap } from '@/components/effects/footer-snap'
import type { Metadata } from 'next'
import { localBusinessJsonLd } from '@/lib/seo'
import { siteUrl } from '@/lib/site-url'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd(siteUrl().href)) }}
      />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Sections />
      </main>
      <FooterSnap />
      <SiteFooter />
      <FloatingButtons />
      <PopupHost enabled={POPUP.enabled} />
      <QuoteListener />
    </>
  )
}
