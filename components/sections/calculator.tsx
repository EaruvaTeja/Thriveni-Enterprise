'use client'

import React, { useRef, useState, useSyncExternalStore } from 'react'
import { suggestedKw, estimate, energy, unitsFromBill, roundDownTo10, subsidyStillShown } from '@/lib/estimate'
import { solarConfig } from '@/content/solar'

// T11 (design/pricing.html, top half). The rules are the same as before: lib/estimate.ts does every sum.
// Plan 11.3: savings, the bill input and the government panel stay hidden until the client confirms the tariff
// and the subsidy (content/solar.ts). Size, roof space and panels never depend on them.

const noSubscribe = () => () => {}
const IN = (n: number) => Math.round(n).toLocaleString('en-IN')
const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n))
const PANEL_TILES = 20

const RANGE = {
  units: { min: 50, max: 2000, step: 10 },
  bill: { min: 200, max: 20000, step: 100 },
} as const

const TICKS = {
  units: [['50', '50'], ['500', '500'], ['1,000', '1k'], ['1,500', '1.5k'], ['2,000', '2k']],
  bill: [['₹200', '₹200'], ['₹5,000', '₹5k'], ['₹10,000', '₹10k'], ['₹15,000', '₹15k'], ['₹20,000', '₹20k']],
} as const

export const CalculatorSection: React.FC = () => {
  const [who, setWho] = useState<'home' | 'business'>('home')
  const [by, setBy] = useState<'units' | 'bill'>('units')
  const [units, setUnits] = useState(300)
  const [bill, setBill] = useState(1800)
  const [customKw, setCustomKw] = useState<number | null>(null)
  // Typed text is a draft until the box is left or Enter is pressed (T6.1.2): "3" on the way to "300" is not clamped to 50.
  const [draft, setDraft] = useState<string | null>(null)
  const [flash, setFlash] = useState(false)
  const gvh = useRef<HTMLDivElement>(null)

  const subsidyOpen = useSyncExternalStore(
    noSubscribe,
    () => subsidyStillShown(new Date(), solarConfig.subsidyExpiryDate),
    () => false,
  )
  const showSavings = solarConfig.tariffVerified
  const showSubsidy = solarConfig.subsidyVerified && subsidyOpen

  if (!solarConfig.enabled) return null

  const home = who === 'home'
  const effectiveBy = showSavings ? by : 'units'
  const u = effectiveBy === 'units' ? units : unitsFromBill(bill)
  const sKw = suggestedKw(u)
  const kw = customKw ?? sKw
  const res = estimate(u, kw, who)
  const panels = Math.round(kw * 2)
  const before = roundDownTo10(energy(u))
  const after = roundDownTo10(energy(Math.max(0, u - kw * 100)))
  const month = Math.max(0, before - after)

  const r = RANGE[effectiveBy]
  const value = effectiveBy === 'units' ? units : bill
  const setValue = (n: number) => {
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
  const note = !home
    ? ''
    : u <= 200
      ? 'If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide.'
      : u > 1000
        ? 'For larger systems, talk to us.'
        : showSubsidy
          ? 'Subsidy applies to eligible homes with a registered vendor.'
          : ''

  const goGov = () => {
    setFlash(false)
    requestAnimationFrame(() => setFlash(true))
  }

  return (
    <section id="calculator">
      <div className="hd">
        <div>
          <h2>How much solar does your roof need?</h2>
          <p className="lead">
            {showSavings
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
                <div className="seg" role="group" aria-label="For">
                  {(['home', 'business'] as const).map((v) => (
                    <button key={v} type="button" aria-pressed={who === v} onClick={() => setWho(v)}>
                      {v === 'home' ? 'Home' : 'Business'}
                    </button>
                  ))}
                </div>
              </div>
              {showSavings && (
                <div className="sgw">
                  <span className="sgc" aria-hidden="true">
                    Enter as
                  </span>
                  <div className="seg" role="group" aria-label="Enter by">
                    <button type="button" aria-pressed={by === 'units'} onClick={() => switchBy('units')}>
                      Units
                    </button>
                    <button type="button" aria-pressed={by === 'bill'} onClick={() => switchBy('bill')}>
                      Bill in ₹
                    </button>
                  </div>
                </div>
              )}
            </div>
            <label className="lbl" htmlFor="units-input" id="ll">
              {effectiveBy === 'units' ? 'Monthly electricity used' : 'Monthly electricity bill'}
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
            {effectiveBy === 'bill' && <p className="ub">That is about {IN(u)} units a month.</p>}
            <input
              id="rg"
              type="range"
              aria-label="Electricity use"
              aria-describedby="ll"
              min={r.min}
              max={r.max}
              step={r.step}
              value={value}
              style={{ ['--p' as string]: `${((value - r.min) / (r.max - r.min)) * 100}%` }}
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
                <button type="button" aria-label="Smaller system" disabled={kw <= 1} onClick={() => step(-0.5)}>
                  &minus;
                </button>
                <span className="kwv" aria-live="polite">
                  {kw.toFixed(1)} kW
                </span>
                <button type="button" aria-label="Larger system" disabled={kw >= 10} onClick={() => step(0.5)}>
                  +
                </button>
              </div>
            </div>
            <p className="sugg">Suggested size: {sKw} kW</p>
            {customKw !== null && (
              <button className="rst" type="button" onClick={() => setCustomKw(null)}>
                Back to our suggestion
              </button>
            )}
          </div>

          {showSubsidy && home && (
            <div className={`gv${flash ? ' flash' : ''}`} id="gvh" ref={gvh} onAnimationEnd={() => setFlash(false)}>
              <span className="bd">Government support</span>
              <h3>Your government gives you money to go solar</h3>
              <div className="sl">
                {[['1 kW', '₹30,000', '₹30k'], ['2 kW', '₹60,000', '₹60k'], ['3 kW and above', '₹78,000', '₹78k']].map(
                  ([label, long, short], i) => (
                    <div key={label} className={i === slab ? 'on' : undefined}>
                      <small>{label}</small>
                      <b>
                        <i className="lf">{long}</i>
                        <i className="sf">{short}</i>
                      </b>
                    </div>
                  ),
                )}
              </div>
              <ul>
                <li>Up to 300 units of free electricity a month from your own roof</li>
                <li>Low-interest loans, around 7%, with no collateral, for systems up to 3 kW</li>
                <li>We help with the application, approval and net metering</li>
              </ul>
              <div className="el">
                <span>You own the house</span>
                <span>Valid electricity connection</span>
                <span>No other solar subsidy</span>
              </div>
              <p>
                This is the central PM Surya Ghar: Muft Bijli Yojana. Amounts can change, so check{' '}
                <a href="https://pmsuryaghar.gov.in" target="_blank" rel="noopener noreferrer">
                  pmsuryaghar.gov.in
                </a>
                .{solarConfig.subsidyCheckedOn ? ` Checked ${solarConfig.subsidyCheckedOn}.` : ''} Farmers can look at PM-KUSUM for solar pumps.
              </p>
            </div>
          )}
          {showSubsidy && !home && (
            <div className="gv" id="gvb">
              <span className="bd">For businesses</span>
              <h3>The home subsidy does not cover business roofs</h3>
              <ul>
                <li>Net metering can still bring your bill down</li>
                <li>We size the system to your sanctioned load and your roof</li>
                <li>We work out the best option for your site and put it in writing</li>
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
          <p className="sg">
            about {panels} panels and {IN(res.roofArea)} sq ft of roof
          </p>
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
          {showSavings && (
            <p className="sv">
              {home
                ? `That saves about ₹${IN(month)} a month, or ₹${IN(month * 12)} a year.`
                : 'Business tariffs differ. We will work out your saving with you.'}
            </p>
          )}
          {showSubsidy && home && res.subsidyAmount > 0 && (
            <div className="sb">
              <span>Central subsidy for eligible homes</span>
              <b>up to ₹{IN(res.subsidyAmount)}</b>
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
          {!showSavings && !home && <p className="mg">Business tariffs differ. We will work out your saving with you.</p>}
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
            data-message={`Calculator: ${u} units a month, ${kw} kW.`}
          >
            Get an exact quote
          </a>
          <p className="fine">
            Estimate only{showSavings ? ', based on energy charges' : ''}. Your actual figure depends on your bill, roof, sanctioned load and
            eligibility.
          </p>
        </div>
      </div>
    </section>
  )
}
