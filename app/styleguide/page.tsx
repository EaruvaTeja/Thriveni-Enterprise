'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Tabs } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { LeaderLine } from '@/components/ui/leader-line'
import { TextControl } from '@/components/ui/text-control'
import { Section } from '@/components/layout/section'

export default function StyleguidePage() {
  const [activeTab, setActiveTab] = useState('solar')
  const tabOptions = [
    { id: 'solar', label: 'Solar' },
    { id: 'construction', label: 'Construction' },
    { id: 'drawings', label: 'Drawings' },
    { id: 'accounts', label: 'Accounts' },
    { id: 'websites', label: 'Websites' },
  ]

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)] pb-24">
      <div className="max-w-[1360px] mx-auto px-[clamp(16px,4vw,40px)] pt-16">
        <h1 className="text-4xl font-bold font-[family-name:var(--font-bricolage)] mb-4">
          Thriveni Enterprise · Design System Styleguide
        </h1>
        <p className="text-[var(--soft)] mb-12">
          Temporary styleguide showing all design tokens, components, and interactive states (Plan Section 6).
        </p>

        {/* Colours */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-bricolage)]">Colour Tokens</h2>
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
          <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-bricolage)]">Typography</h2>
          <div className="space-y-4 bg-[var(--paper)] p-8 rounded-2xl border border-[var(--line)]">
            <h1 className="text-5xl font-bold font-[family-name:var(--font-bricolage)]">
              Hero h1 heading (Bricolage Grotesque)
            </h1>
            <h2 className="text-3xl font-bold font-[family-name:var(--font-bricolage)]">
              Section h2 heading
            </h2>
            <h3 className="text-xl font-semibold font-[family-name:var(--font-bricolage)]">
              h3 Subheading
            </h3>
            <p className="text-base text-[var(--ink)] leading-relaxed">
              Body text in Instrument Sans. Designed for readability with clean tracking and pleasant line height.
            </p>
            <p className="font-mono text-sm text-[var(--soft)]">
              Figures and drawing labels in IBM Plex Mono: ₹24,500 / 3 kW / 108 sq ft.
            </p>
          </div>
        </div>

        {/* Buttons & Tabs */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-bricolage)]">Controls & Tabs</h2>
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
          <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-bricolage)]">Form Controls</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            <Input label="Your Name" placeholder="Enter full name" />
            <Input label="Mobile Number" placeholder="10-digit number" error="Enter a 10-digit mobile number" />
            <div className="md:col-span-2">
              <Textarea label="Message or requirements" placeholder="Tell us what you need..." />
            </div>
          </div>
        </div>

        {/* Leader Line & Text Control */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 font-[family-name:var(--font-bricolage)]">Leader Line & Text Control</h2>
          <div className="space-y-6 max-w-xl bg-[var(--paper)] p-8 rounded-2xl border border-[var(--line)]">
            <LeaderLine label="Rooftop solar · 3 kW system" />
            <div>
              <TextControl href="#contact">Explore service requirements</TextControl>
            </div>
          </div>
        </div>
      </div>

      <Section tone="paper" title="Section Component" subtitle="Alternative paper tone with standard left header layout and bottom rule.">
        <p className="text-[var(--soft)]">
          Content inside the section component matches container constraints and styling rules.
        </p>
      </Section>
    </div>
  )
}
