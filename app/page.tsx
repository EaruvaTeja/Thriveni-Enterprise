import React from 'react'
import { Hero } from '@/components/hero/hero'
import { Sections } from '@/components/sections/sections'
import { Footer } from '@/components/layout/footer'

export default function Page() {
  return (
    <main>
      <Hero />
      <Sections />
      <Footer />
    </main>
  )
}
