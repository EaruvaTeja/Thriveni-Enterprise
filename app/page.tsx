import React from 'react'
import { Hero } from '@/components/hero/hero'
import { Sections } from '@/components/sections/sections'
import { SiteFooter } from '@/components/footer/site-footer'

export default function Page() {
  return (
    <>
      <main>
        <Hero />
        <Sections />
      </main>
      <SiteFooter />
    </>
  )
}
