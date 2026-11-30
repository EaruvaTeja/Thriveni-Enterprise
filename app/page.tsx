import React from 'react'
import { Hero } from '@/components/hero/hero'
import { Sections } from '@/components/sections/sections'
import { SiteFooter } from '@/components/footer/site-footer'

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
    </>
  )
}
