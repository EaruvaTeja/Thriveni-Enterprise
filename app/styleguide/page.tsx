'use client'

import { SERVICES } from '@/content/services'
import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { LeaderLine } from '@/components/ui/leader-line'
import { TextControl } from '@/components/ui/text-control'
import { Section } from '@/components/layout/section'
import { QuoteSheet } from '@/components/sections/quote-sheet'
import type { Plan } from '@/content/pricing'
import { WorkGrid } from '@/components/sections/work-grid'
import type { WorkPhoto } from '@/content/work'
import { ReviewList } from '@/components/sections/reviews'
import type { Review } from '@/content/reviews'
import { FaqList } from '@/components/sections/faq'
import '@/components/v4/te4.css'
import type { FaqItem } from '@/content/faq'

// Plain placeholder boxes, to show the Work grid and lightbox behaviour. Not photos.
const WORK_PLACEHOLDERS: WorkPhoto[] = [
  { id: 'p1', service: 'solar', alt: 'Placeholder 1', src: null, area: 'Area', size: 'Size', year: 'Year', confirmed: true },
  { id: 'p2', service: 'construction', alt: 'Placeholder 2', src: null, area: 'Area', size: 'Size', year: 'Year', confirmed: true },
  { id: 'p3', service: 'solar', alt: 'Placeholder 3', src: null, area: 'Area', size: 'Size', year: 'Year', confirmed: true },
  { id: 'p4', service: 'construction', alt: 'Placeholder 4', src: null, area: 'Area', size: 'Size', year: 'Year', confirmed: true },
]

// Plainly fake sample plans for checking the quote sheet layout (plan 12, T7.1.2). Not prices.
const SAMPLE_PLANS: Plan[] = [
  { id: 'sample-a', service: 'solar', name: 'Sample plan A', price: 1000, prefix: 'from', unit: 'Sample unit', includes: ['Sample item one', 'Sample item two'], excludes: ['Sample exclusion'], gst: 'included', confirmed: true },
  { id: 'sample-b', service: 'solar', name: 'Sample plan B', price: 2000, prefix: 'from', unit: 'Sample unit', includes: ['Sample item one'], excludes: [], gst: 'extra', confirmed: true },
  { id: 'sample-c', service: 'solar', name: 'Sample plan C', price: 3000, prefix: 'fixed', unit: 'Sample unit', includes: ['Sample item one', 'Sample item two', 'Sample item three'], excludes: ['Sample exclusion'], gst: 'included', confirmed: true },
]

// Plain sample text for checking the review layout (plan 13.3). Not reviews; never shown on the live site.
const REVIEW_SAMPLES: Review[] = [
  { id: 's1', quote: 'Sample quote one, for layout only.', name: 'Sample name', area: 'Sample area', service: 'solar', permissionOnFile: true },
  { id: 's2', quote: 'Sample quote two, for layout only.', name: 'Sample name', area: 'Sample area', service: 'construction', permissionOnFile: true },
  { id: 's3', quote: 'Sample quote three, for layout only.', name: 'Sample name', area: 'Sample area', service: 'drawings', permissionOnFile: true },
]

// Plain sample text for checking the FAQ layout (plan 14). Not answers; never shown on the live site.
const FAQ_SAMPLES: FaqItem[] = [
  { id: 'f1', group: 'solar', question: 'Sample question one?', answer: 'Sample answer one, for layout only.', confirmed: true },
  { id: 'f2', group: 'solar', question: 'Sample question two?', answer: 'Sample answer two, for layout only.', confirmed: true },
  { id: 'f3', group: 'working', question: 'Sample question three?', answer: 'Sample answer three, for layout only.', confirmed: true },
  { id: 'f4', group: 'working', question: 'Sample question four?', answer: 'Sample answer four, for layout only.', confirmed: true },
]

export default function StyleguidePage() {
  const [activeTab, setActiveTab] = useState('solar')
  const tabOptions = SERVICES.map((s) => ({ id: s.id, label: s.name }))

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pb-24">
      <div className="max-w-[1360px] mx-auto px-[clamp(16px,4vw,40px)] pt-16">
        <h1 className="text-4xl font-bold font-bricolage mb-4">
          Thriveni Enterprise · Design System Styleguide
        </h1>
        <p className="text-[var(--soft)] mb-12">
          Temporary styleguide showing all design tokens, components, and interactive states (Plan Section 6).
        </p>

        {/* Colours */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-bricolage">Colour Tokens</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[
              { name: '--bg', val: '#EBEEE8' },
              { name: '--paper', val: '#F7F9F5' },
              { name: '--white', val: '#FDFEFB' },
              { name: '--ink', val: '#0F1D18' },
              { name: '--soft', val: '#47564F' },
              { name: '--green', val: '#62CE8F' },
              { name: '--deep', val: '#1D6B45' },
              { name: '--sun', val: '#F3D597' },
              { name: '--error', val: '#A52A1D' },
              { name: '--edge', val: '#4B6358' },
            ].map((c) => (
              <div key={c.name} className="p-4 rounded-xl border border-[var(--line)] bg-[var(--white)]">
                <div className="h-12 rounded-lg mb-2 border border-[var(--line)]" style={{ backgroundColor: c.val }} />
                <div className="font-mono text-xs font-bold">{c.name}</div>
                <div className="font-mono text-xs text-[var(--soft)]">{c.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Typography */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-bricolage">Typography</h2>
          <div className="space-y-4 bg-[var(--paper)] p-8 rounded-2xl border border-[var(--line)]">
            <h1 className="font-bricolage text-[clamp(3.4rem,8.6vw,7.6rem)] font-bold leading-[0.93] tracking-[-0.05em] max-w-[9.5em]">
              Hero h1 heading
            </h1>
            <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4.25rem)] font-bold leading-[1] tracking-[-0.04em]">
              Section h2 heading
            </h2>
            <h3 className="font-bricolage text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
              h3 subheading
            </h3>
            <p className="font-instrument text-[1.0625rem] font-normal leading-[1.55] text-[var(--ink)] max-w-[65ch]">
              Body text in Instrument Sans. Lines stay under 65 characters so they are easy to read on a phone and on a laptop.
            </p>
            <p className="font-instrument text-[0.9rem] font-medium leading-[1.55] text-[var(--soft)]">
              Small text, used for notes and captions.
            </p>
            <p className="font-mono text-[0.75rem] tabular-nums text-[var(--soft)]">
              Drawing label: Solar 3 kW · 108 sq ft
            </p>
            <p className="font-mono text-[1.5rem] tabular-nums text-[var(--ink)]">
              ₹24,500 · 3 kW · 108 sq ft
            </p>
          </div>
        </div>

        {/* Buttons & Tabs */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-bricolage">Controls & Tabs</h2>
          <div className="flex flex-wrap gap-6 items-center mb-8">
            <Button variant="primary">Get a free quote</Button>
            <Button variant="secondary">WhatsApp us</Button>
            <Button size="header">Header Button</Button>
          </div>
          <div className="bg-[var(--white)] p-6 rounded-2xl border border-[var(--line)] inline-block">
            <Tabs tabs={tabOptions} activeTab={activeTab} onChange={setActiveTab} />
          </div>
        </div>

        {/* Inputs & Textareas */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-bricolage">Form Controls</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            <Input label="Your Name" placeholder="Enter full name" />
            <Input label="Mobile Number" placeholder="10-digit number" error="Enter a 10-digit mobile number" />
            <Input label="Focused (shown as it looks when selected)" placeholder="Enter full name" className="border-[var(--ink)] ring-2 ring-[var(--ink)]" />
            <div className="md:col-span-2">
              <Textarea label="Message or requirements" placeholder="Tell us what you need..." />
            </div>
          </div>
        </div>

        {/* Leader Line & Text Control */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-bricolage">Leader Line & Text Control</h2>
          <div className="space-y-6 max-w-xl bg-[var(--paper)] p-8 rounded-2xl border border-[var(--line)]">
            <LeaderLine label="Rooftop solar · 3 kW system" />
            <div>
              <TextControl href="#contact">Explore service requirements</TextControl>
            </div>
          </div>
        </div>
      </div>

      <Section tone="bg" title="Work grid (placeholders)" subtitle="Placeholder boxes, not photos. Filter pills appear when two services have photos.">
        <WorkGrid photos={WORK_PLACEHOLDERS} />
      </Section>

      <Section tone="paper" title="Review layout (sample)" subtitle="Sample text, not reviews. The live section stays hidden until a real review has written permission.">
        <ReviewList reviews={REVIEW_SAMPLES} />
      </Section>

      <Section tone="bg" title="FAQ layout (sample)" subtitle="Sample text, not answers. The live FAQ stays hidden until four answers are confirmed.">
        <div className="te4">
          <div className="frame">
            <FaqList items={FAQ_SAMPLES} />
          </div>
        </div>
      </Section>

      <Section tone="bg" title="Quote Sheet (sample)" subtitle="Sample figures to check the layout only. These are not prices.">
        <QuoteSheet plans={SAMPLE_PLANS} caption="Sample quote sheet, not prices" />
      </Section>

      <Section tone="paper" title="Section Component" subtitle="Alternative paper tone with standard left header layout and bottom rule.">
        <p className="text-[var(--soft)]">
          Content inside the section component matches container constraints and styling rules.
        </p>
      </Section>
    </div>
  )
}
