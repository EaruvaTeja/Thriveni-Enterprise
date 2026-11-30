'use client'

import React, { useEffect, useState } from 'react'
import { PRICES_UPDATED, type Plan, type ServiceId } from '@/content/pricing'
import { canShowPrice, plansFor, confirmedPlansFor } from '@/lib/pricing'
import { Tabs } from '@/components/ui/tabs'
import { buttonVariants } from '@/components/ui/button'
import { SERVICES } from '@/content/services'
import { PRICES_EVENT } from '@/lib/prices'
import { QuoteSheet } from './quote-sheet'

// The tabs come from the one service list (content/services.ts, T5.1.1).
const TABS: { id: ServiceId; label: string }[] = SERVICES.map((s) => ({ id: s.id, label: s.name }))

function PlanNames({ plans }: { plans: Plan[] }) {
  return (
    <ul className="list-none p-0 m-0 max-w-xl border-t border-[var(--line)]">
      {plans.map((plan) => (
        <li
          key={plan.id}
          className="flex items-baseline justify-between gap-6 py-4 border-b border-dashed border-[var(--line)] font-instrument text-[var(--ink)]"
        >
          <span className="font-bricolage text-xl font-semibold">{plan.name}</span>
          <span className="font-mono text-sm text-[var(--soft)]">{plan.unit}</span>
        </li>
      ))}
    </ul>
  )
}

export const PricingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceId>('solar')

  // "See prices" in a service row opens its tab (plan 10).
  useEffect(() => {
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail
      const tab = TABS.find((t) => t.id === id)
      if (tab) setActiveTab(tab.id)
    }
    window.addEventListener(PRICES_EVENT, open)
    return () => window.removeEventListener(PRICES_EVENT, open)
  }, [])

  const activeLabel = TABS.find((t) => t.id === activeTab)?.label ?? ''
  const confirmed = confirmedPlansFor(activeTab)
  const unconfirmed = plansFor(activeTab).filter((plan) => !canShowPrice(plan))

  return (
    <section id="pricing" className="relative py-24 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10">
        {/* Heading */}
        <div className="mb-12">
          <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0">
            Prices
          </h2>
          <p className="mt-3 font-instrument text-lg text-[var(--soft)] max-w-xl">
            Clear starting points. Your written quote follows a call or site visit.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="mb-12 overflow-x-auto pb-2">
          <Tabs tabs={TABS} activeTab={activeTab} onChange={(id) => setActiveTab(id as ServiceId)} />
        </div>

        {/* Confirmed plans get the quote sheet (plan 12, T7.1.2) */}
        {confirmed.length > 0 && (
          <>
            <QuoteSheet plans={confirmed} caption={`Prices for ${activeLabel}`} />
            {PRICES_UPDATED && (
              <p className="mt-8 font-mono text-xs text-[var(--soft)] text-right">Prices updated {PRICES_UPDATED}</p>
            )}
          </>
        )}

        {/* Plans without a confirmed price: names and units only (plan 12) */}
        {unconfirmed.length > 0 && <PlanNames plans={unconfirmed} />}

        {/* One "Get a quote" button for the tab when no plan has a price to show */}
        {confirmed.length === 0 && (
          <div className="mt-10">
            <a
              href="#contact"
              data-quote
              data-service={activeTab}
              data-source="pricing"
              data-message={`Pricing: ${activeLabel}`}
              className={buttonVariants({ className: 'w-full sm:w-auto' })}
            >
              Get a quote
            </a>
          </div>
        )}
      </div>
    </section>
  )
}
