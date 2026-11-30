'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { PRICING_PLANS, ServiceId } from '@/content/pricing'
import { Tabs } from '@/components/ui/tabs'
import { buttonVariants } from '@/components/ui/button'
import { SERVICES } from '@/content/services'
import { PRICES_EVENT } from '@/lib/prices'

// The tabs come from the one service list (content/services.ts, T5.1.1).
const TABS: { id: ServiceId; label: string }[] = SERVICES.map((s) => ({ id: s.id, label: s.name }))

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

  const currentPlans = PRICING_PLANS.filter((p) => p.service === activeTab)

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
          <Tabs
            tabs={TABS}
            activeTab={activeTab}
            onChange={(id) => setActiveTab(id as ServiceId)}
          />
        </div>

        {/* Quote Sheet */}
        {currentPlans.length === 0 ? (
          <div className="bg-[var(--white)] border border-[var(--line)] rounded-3xl p-12 text-center text-[var(--soft)]">
            Prices are customized for this service. <Link href="#contact" data-quote data-service="other" data-source="pricing" className="underline text-[var(--ink)]">Get a quote</Link>.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPlans.map((plan) => (
              <div
                key={plan.id}
                className={`relative bg-[var(--white)] border rounded-3xl p-8 flex flex-col justify-between shadow-sm transition-all duration-200 ${
                  plan.popular
                    ? 'border-[var(--green)] ring-2 ring-[var(--green)]/20'
                    : 'border-[var(--line)]'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-8 px-3 py-0.5 rounded-full bg-[var(--green)] text-[var(--ink)] font-mono text-xs font-bold uppercase tracking-wider">
                    Popular
                  </span>
                )}

                <div>
                  <h3 className="font-bricolage text-2xl font-bold text-[var(--ink)] m-0 mb-2">
                    {plan.name}
                  </h3>
                  <div className="font-mono text-2xl md:text-3xl font-bold text-[var(--ink)] mb-1">
                    {plan.confirmed && plan.price !== null ? (
                      <>
                        {plan.prefix === 'from' && <span className="text-sm font-normal text-[var(--soft)] mr-1">from</span>}
                        ₹{plan.price.toLocaleString('en-IN')}
                        <span className="text-xs font-normal text-[var(--soft)] ml-1">/ {plan.unit}</span>
                      </>
                    ) : (
                      <span className="text-xl font-instrument font-medium text-[var(--soft)]">Get a quote</span>
                    )}
                  </div>
                  {plan.confirmed && plan.gst && (
                    <p className="font-mono text-xs text-[var(--soft)] mb-6">
                      GST {plan.gst}
                    </p>
                  )}

                  {/* Includes List */}
                  <div className="mt-6 pt-6 border-t border-[var(--line)]">
                    <p className="font-instrument font-semibold text-xs text-[var(--soft)] uppercase tracking-wider mb-3">
                      Includes
                    </p>
                    <ul className="list-none p-0 m-0 space-y-2 font-instrument text-sm text-[var(--ink)]">
                      {plan.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2">
                          <span className="text-[var(--green)] font-bold">✓</span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Excludes List */}
                  {plan.excludes && plan.excludes.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-[var(--line)]">
                      <p className="font-instrument font-semibold text-xs text-[var(--soft)] uppercase tracking-wider mb-2">
                        Not included
                      </p>
                      <ul className="list-none p-0 m-0 space-y-1.5 font-instrument text-sm text-[var(--soft)]">
                        {plan.excludes.map((exc) => (
                          <li key={exc} className="flex items-start gap-2">
                            <span className="text-[var(--soft)]">·</span>
                            <span>{exc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--line)]">
                  <Link href="#contact" data-quote data-service={plan.service} data-message={`Plan: ${plan.name}`} data-source="pricing" className={buttonVariants({ className: "w-full" })}>
                    Get this quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pricing Update Stamp */}
        <p className="mt-8 font-mono text-xs text-[var(--soft)] text-right">
          Prices updated November 2026
        </p>
      </div>
    </section>
  )
}
