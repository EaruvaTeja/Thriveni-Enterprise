'use client'

import React, { useRef, useState, useSyncExternalStore } from 'react'
import { track } from '@/lib/analytics'
import { suggestedKw, estimate, energy, unitsFromBill, subsidyStillShown, tariffStillValid, billEstimate, parseConnectionLoad, fixedChargeRatePerKw } from '@/lib/estimate'
import { SOLAR_GOV as GOV, SOLAR_NOTES as NOTES, solarConfig } from '@/content/solar'

// T11 (design/pricing.html, top half). The rules are the same as before: lib/estimate.ts does every sum.
// Plan 11.3: savings, the bill input and the government panel stay hidden until the client confirms the tariff
// and the subsidy (content/solar.ts). Size, roof space and panels never depend on them. Business mode never uses
// the home tariff (no bill input, no savings), even when the flags are on: see the approved deviations in CHECKS.

const noSubscribe = () => () => {}
const IN = (n: number) => Math.round(n).toLocaleString('en-IN')
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))
const PANEL_TILES = 20

const RANGE = {
  units: { min: 50, max: 2000, step: 10 },
  bill: { min: 200, max: 20000, step: 100 },
} as const

const TICKS = {
  units: [
    ['50', '50'],
    ['500', '500'],
    ['1,000', '1k'],
    ['1,500', '1.5k'],
    ['2,000', '2k'],
  ],
  bill: [
    ['₹200', '₹200'],
    ['₹5,000', '₹5k'],
    ['₹10,000', '₹10k'],
    ['₹15,000', '₹15k'],
    ['₹20,000', '₹20k'],
  ],
} as const

export const CalculatorSection: React.FC = () => {
  const [who, setWho] = useState<'home' | 'business'>('home')
  const [by, setBy] = useState<'units' | 'bill'>('units')
  const [units, setUnits] = useState(300)
  const [bill, setBill] = useState(1800)
  const [customKw, setCustomKw] = useState<number | null>(null)
  const usedRef = useRef(false)
  // F8.7: the connection (contracted) load the visitor types in, in kW. Independent of units, solar size and subsidy.
  // Starts empty. Empty or invalid means no fixed-charge figure is shown.
  const [loadText, setLoadText] = useState('')
  // Typed text is a draft until the box is left or Enter is pressed (T6.1.2): "3" on the way to "300" is not clamped to 50.
  const [draft, setDraft] = useState<string | null>(null)
  const [flash, setFlash] = useState(false)

  const subsidyOpen = useSyncExternalStore(
    noSubscribe,
    () => subsidyStillShown(new Date(), solarConfig.subsidyExpiryDate),
    // The server cannot know the visitor's date: it shows the panel (as the design does) and the browser decides after load.
    () => true,
  )
  // The tariff applies only in its tariff year (report section 4). Same rule as the subsidy: the browser decides after load.
  const tariffOpen = useSyncExternalStore(
    noSubscribe,
    () => tariffStillValid(new Date(), solarConfig.tariffValidFrom, solarConfig.tariffValidThrough),
    () => true,
  )
  const showSavings = solarConfig.tariffVerified && tariffOpen
  const showSubsidy = solarConfig.subsidyVerified && subsidyOpen

  if (!solarConfig.enabled) return null

  const home = who === 'home'
  // F22 C-01: savings wording and the energy-charge note are for home only (business is not modelled here).
  const showSavingsHome = showSavings && home
  // A home can enter its bill, as in the design. Business stays on units (approved deviation 8): a business roof must not be sized from the home tariff.
  // The bill input works with the tariff year's rates: it is off once that year has ended. The flag itself does not turn it off (unit test: flags off).
  const allowBillInput = home && tariffOpen
  const effectiveBy = allowBillInput ? by : 'units'
  const u = effectiveBy === 'units' ? units : unitsFromBill(bill)
  const sKw = suggestedKw(u)
  const kw = customKw ?? sKw
  const res = estimate(u, kw, who)
  const panels = Math.round(kw * 2)
  const loadKw = parseConnectionLoad(loadText)
  const loadInvalid = loadText.trim() !== '' && loadKw === null
  const be = billEstimate(u, kw, home ? loadKw : null)
  const before = be.energyNow
  const after = be.energyWithSolar
  const month = be.totalSaving

  const r = RANGE[effectiveBy]
  const value = effectiveBy === 'units' ? units : bill
  const setValue = (n: number) => {
    if (!usedRef.current) {
      usedRef.current = true
      track('calculator_use')
    }
    const v = clamp(n, r.min, r.max)
    if (effectiveBy === 'units') setUnits(v)
    else setBill(v)
    setCustomKw(null)
  }
  const commit = () => {
    if (draft !== null) {
      const n = parseInt(draft.replace(/\D/g, ''), 10)
      if (!Number.isNaN(n)) setValue(n)
    }
    setDraft(null)
  }

  const switchBy = (next: 'units' | 'bill') => {
    if (next === by) return
    if (next === 'bill') setBill(clamp(Math.round(energy(units) / 100) * 100 || 200, 200, 20000))
    else setUnits(clamp(Math.round(unitsFromBill(bill) / 10) * 10, 50, 2000))
    setBy(next)
    setCustomKw(null)
    setDraft(null)
  }

  const step = (d: number) => setCustomKw(clamp(kw + d, 1, 10))
  const slab = kw <= 1 ? 0 : kw <= 2 ? 1 : 2
  // Plan 11.5: each note shows on its own conditions, so more than one can show together.
  // The design shows one note for a home, the first that applies: free power, then larger systems, then the subsidy line.
  let note: string | null = null
  if (home) {
    if (u <= 200) note = NOTES.freePower
    else if (Math.ceil((u / solarConfig.unitsPerKwPerMonth) * 2) / 2 > 10) note = NOTES.larger
    else if (showSubsidy) note = NOTES.subsidyLine
  }

  const goGov = () => {
    setFlash(false)
    requestAnimationFrame(() => setFlash(true))
  }

  return (
    <div id="calculator" className="pricing-subsection calculator-subsection">
      <div className="hd">
        <div>
          <h2>How much solar does your roof need?</h2>
          <p className="lead">
            {showSavingsHome
              ? 'Tell us how much power you use. We will suggest a size and show what it could save.'
              : 'Tell us how much power you use. We will suggest a size for your roof.'}
          </p>
        </div>
      </div>
      <div className="cg">
        <div className="lc">
          <div className="in card">
            <div className="row2">
              <div className="sgw">
                <span className="sgc" aria-hidden="true">
                  Who is it for
                </span>
                <div className="seg" role="group" aria-label="Who is it for">
                  {(['home', 'business'] as const).map((v) => (
                    <button key={v} type="button" aria-pressed={who === v} onClick={() => setWho(v)}>
                      {v === 'home' ? 'Home' : 'Business'}
                    </button>
                  ))}
                </div>
              </div>
              <div className="sgw">
                <span className="sgc" aria-hidden="true">
                  Enter as
                </span>
                <div className="seg" role="group" aria-label="Enter by">
                  <button type="button" aria-pressed={effectiveBy === 'units'} onClick={() => switchBy('units')}>
                    Units
                  </button>
                  {/* Business: the bill option is off (approved deviation 8). Home: on, as in the design. */}
                  <button
                    type="button"
                    aria-pressed={effectiveBy === 'bill'}
                    disabled={!allowBillInput}
                    onClick={() => switchBy('bill')}
                  >
                    Charges (₹)
                  </button>
                </div>
              </div>
            </div>
            <label className="lbl" htmlFor="units-input" id="ll">
              {effectiveBy === 'units' ? 'Monthly electricity used' : 'Monthly energy charges'}
            </label>
            <div className="big">
              <input
                id="units-input"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                value={draft ?? IN(value)}
                onChange={(e) => {
                  const text = e.target.value.replace(/\D/g, '')
                  setDraft(text)
                  const n = parseInt(text, 10)
                  if (!Number.isNaN(n) && n >= r.min && n <= r.max) {
                    if (effectiveBy === 'units') setUnits(n)
                    else setBill(n)
                    setCustomKw(null)
                  }
                }}
                onBlur={commit}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commit()
                }}
              />
              <span>{effectiveBy === 'units' ? 'units' : '₹ a month'}</span>
            </div>
            {effectiveBy === 'bill' && (
              <>
                <p className="ub">That is about {IN(u)} units a month.</p>
                <p className="ub">
                  Enter the energy charges shown on your bill. Exclude fixed charges, customer charges, electricity duty,
                  FSA/FCA and other additional charges.
                </p>
              </>
            )}
            <input
              id="rg"
              type="range"
              aria-label={effectiveBy === 'bill' ? '₹ a month' : 'Electricity use'}
              aria-describedby="ll"
              min={r.min}
              max={r.max}
              step={r.step}
              value={value}
              style={{
                ['--p' as string]: `${((value - r.min) / (r.max - r.min)) * 100}%`,
              }}
              onChange={(e) => {
                setDraft(null)
                setValue(parseInt(e.target.value, 10))
              }}
            />
            <div className="tk" aria-hidden="true">
              {TICKS[effectiveBy].map(([long, short]) => (
                <span key={long}>
                  <i className="lf">{long}</i>
                  <i className="sf">{short}</i>
                </span>
              ))}
            </div>
            <div className="step">
              <span>System size</span>
              <div>
                <button type="button" aria-label="Smaller system" onClick={() => step(-0.5)}>
                  &minus;
                </button>
                <output className="kwv" aria-live="polite">
                  {kw.toFixed(1)} kW
                </output>
                <button type="button" aria-label="Larger system" onClick={() => step(0.5)}>
                  +
                </button>
              </div>
            </div>
            {customKw !== null && (
              <button className="rst" type="button" onClick={() => setCustomKw(null)}>
                Back to our suggestion
              </button>
            )}
          </div>

          {showSubsidy && home && (
            <div className={`gv${flash ? ' flash' : ''}`} id="gvh" onAnimationEnd={() => setFlash(false)}>
              <span className="bd">{GOV.badge}</span>
              <h3>{GOV.title}</h3>
              <div className="sl">
                {GOV.slabs.map((slabItem, i) => (
                  <div key={slabItem.label} className={i === slab ? 'on' : undefined}>
                    <small>{slabItem.label}</small>
                    <b>
                      <i className="lf">{slabItem.long}</i>
                      <i className="sf">{slabItem.short}</i>
                    </b>
                  </div>
                ))}
              </div>
              <ul>
                {GOV.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <div className="el">
                {GOV.eligible.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <p>
                {GOV.source}{' '}
                <a href={GOV.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {GOV.sourceLabel}
                </a>
                .{solarConfig.subsidyCheckedOn ? ` Checked ${solarConfig.subsidyCheckedOn}.` : ''} {GOV.farmers}
              </p>
              {/* F8.8: key lines from the two official PDFs, each with its own link (the labels are in content/solar.ts). Not in the design (approved deviation 16). */}
              <div className="gvd" data-deviation="gov-pdfs">
                {GOV.documents.map((doc) => (
                  <div key={doc.file} className="gvd-doc">
                    <h4>{doc.heading}</h4>
                    <ul>
                      {doc.lines.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                    <a href={`/documents/${doc.file}`} target="_blank" rel="noopener noreferrer">
                      {doc.linkLabel}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
          {showSubsidy && !home && (
            <div className="gv" id="gvb">
              <span className="bd">{GOV.businessBadge}</span>
              <h3>{GOV.businessTitle}</h3>
              <ul>
                {GOV.businessPoints.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rs card" id="res">
          <h3>Suggested system</h3>
          <div className="kwr">
            <span className="kw">{kw.toFixed(1)}</span>
            <span className="ku">kW</span>
          </div>
          <p className="sg">{`about ${panels} panels and ${IN(res.roofArea)} sq ft of roof`}</p>
          <div className="tiles" aria-hidden="true">
            {Array.from({ length: PANEL_TILES }, (_, i) => (
              <i key={i} className={i < panels ? 'pn on' : 'pn'} />
            ))}
          </div>
          {showSavings && home && (
            <div className="df">
              <div className="m">
                <span>Energy charges now</span>
                <b>about ₹{IN(before)}</b>
              </div>
              <div className="p">
                <span>With solar</span>
                <b>about ₹{IN(after)}</b>
              </div>
            </div>
          )}
          {showSavings && home && (
            <section className="fcharge" data-deviation="fixed-charge" aria-labelledby="fc-t">
              <h4 id="fc-t">Fixed monthly charge</h4>
              <label htmlFor="load-input">Connection load (kW)</label>
              <div className="fcharge-in">
                <input
                  id="load-input"
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  placeholder="e.g. 2.0"
                  value={loadText}
                  aria-describedby="load-help"
                  aria-invalid={loadInvalid}
                  onChange={(e) => setLoadText(e.target.value.slice(0, 12))}
                />
                <span>kW</span>
              </div>
              <p id="load-help" className={loadInvalid ? 'fcharge-help is-error' : 'fcharge-help'} aria-live="polite">
                {loadInvalid
                  ? 'Enter a load from 0.1 to 100 kW, with up to two decimals.'
                  : 'Enter the connected/contracted load shown on your electricity bill or connection agreement. This is different from your monthly electricity units and solar system size.'}
              </p>
              <p className="fcharge-where">On your bill, look for “Contracted load” in kW.</p>
              {loadKw === null ? (
                <p className="fcharge-empty">
                  Enter your connection load to estimate the fixed charge on your electricity bill. Until then, the saving
                  below is for energy charges only.
                </p>
              ) : (
                <>
                  <dl className="fcharge-rows">
                    <div>
                      <dt>Fixed charge before solar</dt>
                      <dd>about ₹{IN(be.fixedNow)}</dd>
                    </div>
                    <div>
                      <dt>Fixed charge with solar</dt>
                      <dd>about ₹{IN(be.fixedWithSolar)}</dd>
                    </div>
                    <div>
                      <dt>Fixed-charge saving</dt>
                      <dd>about ₹{IN(be.fixedSaving)}</dd>
                    </div>
                  </dl>
                </>
              )}
              <p className="fcharge-rate">
                The rate is ₹{fixedChargeRatePerKw(1)} per kW a month up to 800 units and ₹{fixedChargeRatePerKw(801)} per kW a month
                above 800 units (LT-I domestic, FY 2026–27).
              </p>
            </section>
          )}
          {(showSavings || !home) && (
            <p className="sv">
              {home ? `That saves about ₹${IN(month)} a month, or ₹${IN(month * 12)} a year.` : NOTES.business}
            </p>
          )}
          {showSubsidy && home && res.subsidyAmount > 0 && (
            <div className="sb">
              <span>Central subsidy for eligible homes</span>
              <b>{`up to ₹${IN(res.subsidyAmount)}`}</b>
            </div>
          )}
          {showSubsidy && home && (
            <a className="gsgo" href="#gvh" onClick={goGov}>
              See government support
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 5v14M5 12l7 7 7-7" />
              </svg>
            </a>
          )}
          {note && <p className="mg">{note}</p>}
          <h4 className="how-sz-t">How we worked this out</h4>
          <ul className="how-sz">
            <li>
              <span>Size</span>
              <b>Units a month ÷ {solarConfig.unitsPerKwPerMonth}, in half-kW steps</b>
            </li>
            <li>
              <span>Roof</span>
              <b>{solarConfig.roofAreaPerKwSqFt} sq ft for each kW</b>
            </li>
            <li>
              <span>Panels</span>
              <b>2 for each kW</b>
            </li>
          </ul>
          <a
            className="btn btn-g"
            id="cq"
            href="#contact"
            data-quote
            data-service="solar"
            data-source="calculator"
            data-message={`Solar estimate: ${kw.toFixed(1)} kW for about ${IN(u)} units a month.`}
          >
            Get an exact quote
          </a>
          <p className="fine">{showSavingsHome ? (loadKw === null ? NOTES.estimateOnly : NOTES.estimateOnlyWithFixed) : NOTES.estimateOnlySize}</p>
          <p className="fine" data-deviation="checked-date">{NOTES.infoChecked}</p>
        </div>
      </div>
    </div>
  )
}
