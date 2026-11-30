'use client'

import React, { useState, useSyncExternalStore } from 'react'
import { suggestedKw, estimate, energy, unitsFromBill, roundDownTo10, subsidyStillShown } from '@/lib/estimate'
import { solarConfig } from '@/content/solar'
import { buttonVariants } from '@/components/ui/button'

// The date does not change while the page is open, so nothing needs to be subscribed to.
const noSubscribe = () => () => {}

export const CalculatorSection: React.FC = () => {
  const [property, setProperty] = useState<'home' | 'business'>('home')
  const [units, setUnits] = useState<number>(300)
  const [bill, setBill] = useState<number>(1790)
  const [customKw, setCustomKw] = useState<number | null>(null)
  // Typed text is a draft until the box is left or Enter is pressed. Applying each key at once
  // would clamp 300 to the minimum on the first "3" (plan T6.1.2).
  const [unitsDraft, setUnitsDraft] = useState<string | null>(null)
  const [billDraft, setBillDraft] = useState<string | null>(null)

  // Plan 11.3: the subsidy date is checked with the visitor's own clock in the browser.
  // The server render says hidden; the browser's answer comes after load, so no hydration error.
  const subsidyOpen = useSyncExternalStore(
    noSubscribe,
    () => subsidyStillShown(new Date(), solarConfig.subsidyExpiryDate),
    () => false,
  )

  // Plan 11.3: savings need a confirmed tariff; the subsidy needs a confirmed subsidy and a date still in range.
  const showSavings = solarConfig.tariffVerified
  const showSubsidy = solarConfig.subsidyVerified && subsidyOpen

  if (!solarConfig.enabled) return null

  // Handle unit slider or input changes
  const handleUnitsChange = (val: number) => {
    const u = Math.min(Math.max(val, 50), 2000)
    setUnits(u)
    setBill(Math.round(energy(u)))
    setCustomKw(null) // Reset custom size on units change
  }

  // Handle bill input changes
  const handleBillChange = (val: number) => {
    const b = Math.min(Math.max(val, 200), 20000)
    setBill(b)
    setUnits(unitsFromBill(b))
    setCustomKw(null) // Reset custom size on bill change
  }

  // Apply what was typed. Text that is not a number is dropped and the last good value stays.
  const commitUnitsDraft = () => {
    if (unitsDraft !== null) {
      const n = parseInt(unitsDraft, 10)
      if (!Number.isNaN(n)) handleUnitsChange(n)
    }
    setUnitsDraft(null)
  }

  const commitBillDraft = () => {
    if (billDraft !== null) {
      const n = parseInt(billDraft, 10)
      if (!Number.isNaN(n)) handleBillChange(n)
    }
    setBillDraft(null)
  }

  // Suggested and current sizes
  const sKw = suggestedKw(units)
  const currentKw = customKw !== null ? customKw : sKw

  // Calculate results
  const res = estimate(units, currentKw, property)

  const handleSizeAdjust = (direction: 'prev' | 'next') => {
    setCustomKw((prev) => {
      const current = prev !== null ? prev : sKw
      const nextSize = direction === 'next' ? current + 0.5 : current - 0.5
      return Math.min(Math.max(nextSize, 1), 10)
    })
  }

  // Exact quote hash-link

  return (
    <section className="py-24 border-b border-[var(--line)] bg-[var(--bg)]" id="calculator">
      <div className="max-w-[1360px] mx-auto px-[clamp(16px,4vw,40px)] grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Input Box */}
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--white)] p-6 sm:p-8 shadow-sm">
          <span className="font-mono text-xs text-[var(--soft)] tracking-wider uppercase block mb-2">
            Calculate your system
          </span>
          <h2 className="font-bricolage text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            How much solar does your roof need?
          </h2>
          <p className="font-instrument text-[var(--soft)] text-sm sm:text-base leading-relaxed mb-8">
            Move the slider to match your electricity use or monthly bill.
          </p>

          {/* Property Type Toggle */}
          <div className="grid grid-cols-2 gap-2 p-1 border border-[var(--line)] rounded-full bg-[var(--paper)] mb-8">
            <button
              type="button"
              onClick={() => setProperty('home')}
              className={`py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${
                property === 'home'
                  ? 'bg-[var(--ink)] text-[var(--white)]'
                  : 'text-[var(--soft)] hover:text-[var(--ink)]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => setProperty('business')}
              className={`py-2 rounded-full font-medium text-sm transition-all cursor-pointer ${
                property === 'business'
                  ? 'bg-[var(--ink)] text-[var(--white)]'
                  : 'text-[var(--soft)] hover:text-[var(--ink)]'
              }`}
            >
              Business
            </button>
          </div>

          {/* Slabs / Input sliders */}
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-baseline mb-2.5">
                <label htmlFor="units-input" className="font-medium text-sm text-[var(--ink)]">
                  Monthly Electricity Used (Units)
                </label>
                <input
                  id="units-input"
                  type="number"
                  min={50}
                  max={2000}
                  value={unitsDraft ?? units}
                  onChange={(e) => setUnitsDraft(e.target.value)}
                  onBlur={commitUnitsDraft}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitUnitsDraft()
                  }}
                  className="w-20 text-right px-2 py-1 rounded border border-[var(--line)] font-mono text-sm focus:outline-none focus:border-[var(--ink)]"
                />
              </div>
              <input
                type="range"
                min="50"
                max="2000"
                step="10"
                value={units}
                onChange={(e) => handleUnitsChange(parseInt(e.target.value))}
                className="w-full accent-[var(--ink)] h-1 cursor-pointer bg-[var(--line)] rounded-lg appearance-none"
              />
            </div>

            {/* Plan 11.3: the bill input stays hidden until the tariff is verified */}
            {solarConfig.tariffVerified && (
              <div>
                <div className="flex justify-between items-baseline mb-2.5">
                  <label htmlFor="bill-input" className="font-medium text-sm text-[var(--ink)]">
                    Monthly Electricity Bill (₹)
                  </label>
                  <input
                    id="bill-input"
                    type="number"
                    min={200}
                    max={20000}
                    value={billDraft ?? bill}
                    onChange={(e) => setBillDraft(e.target.value)}
                    onBlur={commitBillDraft}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') commitBillDraft()
                    }}
                    className="w-24 text-right px-2 py-1 rounded border border-[var(--line)] font-mono text-sm focus:outline-none focus:border-[var(--ink)]"
                  />
                </div>
                <input
                  type="range"
                  min="200"
                  max="20000"
                  step="100"
                  value={bill}
                  onChange={(e) => handleBillChange(parseInt(e.target.value))}
                  className="w-full accent-[var(--ink)] h-1 cursor-pointer bg-[var(--line)] rounded-lg appearance-none"
                />
              </div>
            )}

            {/* Editable system size selection adjustment */}
            <div className="pt-4 border-t border-[var(--line)] flex justify-between items-center">
              <div>
                <p className="font-medium text-sm text-[var(--ink)]">Adjust System Size</p>
                <p className="font-mono text-xs text-[var(--soft)]">Suggested size: {sKw} kW</p>
              </div>
              <div className="flex items-center gap-2 border border-[var(--line)] rounded-full p-1 bg-[var(--paper)]">
                <button
                  type="button"
                  onClick={() => handleSizeAdjust('prev')}
                  disabled={currentKw <= 1}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[var(--white)] border border-[var(--line)] hover:bg-[var(--line)] disabled:opacity-45 transition-colors font-semibold"
                >
                  −
                </button>
                <span className="font-mono text-sm px-2.5 min-w-[50px] text-center font-semibold">
                  {currentKw.toFixed(1)} kW
                </span>
                <button
                  type="button"
                  onClick={() => handleSizeAdjust('next')}
                  disabled={currentKw >= 10}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[var(--white)] border border-[var(--line)] hover:bg-[var(--line)] disabled:opacity-45 transition-colors font-semibold"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Output results with leader lines */}
        <div className="lg:pl-6">
          <h3 className="font-bricolage text-2xl font-bold tracking-tight mb-8">
            Suggested Solar Solution
          </h3>

          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-dashed border-[var(--line)] pb-2">
              <span className="text-[var(--soft)] text-sm">Suggested system size</span>
              <span className="font-mono text-lg font-medium text-[var(--ink)]">
                {currentKw.toFixed(1)} kW
              </span>
            </div>

            <div className="flex justify-between items-end border-b border-dashed border-[var(--line)] pb-2">
              <span className="text-[var(--soft)] text-sm">Roof space required</span>
              <span className="font-mono text-lg font-medium text-[var(--ink)]">
                about {res.roofArea} sq ft
              </span>
            </div>

            {property === 'home' && showSavings && (
              <div className="flex justify-between items-end border-b border-dashed border-[var(--line)] pb-2">
                <span className="text-[var(--soft)] text-sm">Estimated savings</span>
                <span className="font-mono text-lg font-medium text-[var(--ink)]">
                  about ₹{roundDownTo10(res.savingPerMonth).toLocaleString('en-IN')}/month
                </span>
              </div>
            )}

            {property === 'home' && showSubsidy && res.subsidyAmount > 0 && (
              <div className="flex justify-between items-end border-b border-dashed border-[var(--line)] pb-2">
                <span className="text-[var(--soft)] text-sm">Central government subsidy</span>
                <span className="font-mono text-lg font-medium text-[var(--ink)]">
                  ₹{res.subsidyAmount.toLocaleString('en-IN')}
                </span>
              </div>
            )}
          </div>

          <div className="mt-8">
            <a href="#contact" data-quote data-service="solar" data-source="calculator" data-message={`Calculator Estimate: ${units} units/month, ${currentKw} kW system size.`} className={buttonVariants({ className: "w-full" })}>
              Get an exact quote
            </a>
          </div>

          {/* Informational footnotes messages */}
          <div className="mt-8 space-y-3 font-instrument text-xs text-[var(--soft)] leading-relaxed">
            <p>
              * Estimate only, based on energy charges. Your actual figure depends on your bill, roof, sanctioned load and eligibility.
            </p>
            {property === 'home' && units <= 200 && (
              <p className="p-3 bg-[#FCFDFB] border border-[var(--line)] rounded-xl text-[var(--soft)]">
                If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide.
              </p>
            )}
            {property === 'business' && (
              <p className="p-3 bg-[#FCFDFB] border border-[var(--line)] rounded-xl text-[var(--soft)]">
                Business tariffs differ. We will work out your saving.
              </p>
            )}
            {units > 1000 && (
              <p className="p-3 bg-[#FCFDFB] border border-[var(--line)] rounded-xl text-[var(--soft)]">
                For larger systems, talk to us.
              </p>
            )}
            {property === 'home' && showSubsidy && solarConfig.subsidyCheckedOn && (
              <p>
                * For eligible homes, installed by a registered vendor with Indian-made (DCR) panels. Checked {solarConfig.subsidyCheckedOn}.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
