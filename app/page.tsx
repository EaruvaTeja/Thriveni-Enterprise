import React from 'react'
import { Hero } from '@/components/hero/hero'
import { Sections } from '@/components/sections/sections'
import { SiteFooter } from '@/components/footer/site-footer'
import { FloatingButtons } from '@/components/floating/floating-buttons'
import { QuoteListener } from '@/components/effects/quote-listener'

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main id="main" tabIndex={-1}>
        <Hero />
        <Sections />
      </main>
      <SiteFooter />
      <FloatingButtons />
      <QuoteListener />
    </>
  )
}
