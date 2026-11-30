import React from 'react'
import './hero.css'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_HERO_URL } from '@/content/site'
import { Eraser, HouseDrawing } from './house-drawing'
import { ContourMap } from './contour-map'
import { MapCuts } from './map-cuts'
import { HeroMotion } from './hero-motion'
import { HeroHeader } from './hero-header'
import { ClickRing } from '@/components/effects/click-ring'

// Markup copied from design/hero.html (plan 7.1): same tags, ids and class names.
// The drawing, contour map and motion are filled in by T3.1.2, T3.1.3 and T3.2.
// The initial state is the design's state after its first selection: "Construction".

const TABS = [
  { label: 'Solar', line: 'Rooftop solar designed around your roof.' },
  { label: 'Construction', line: 'Homes and buildings, floor by floor.' },
  { label: 'Drawings', line: 'Plans and AutoCAD drawings, ready to build from.' },
  { label: 'Accounts', line: 'Tally accounting, kept in order.' },
  { label: 'Websites', line: 'Fast websites that turn visits into enquiries.' },
]
const INITIAL_TAB = 1

const STEPS = ['Tell us what you need', 'Site visit or call', 'Clear written quote', 'Build and support']

export const Hero: React.FC = () => {
  const initial = TABS[INITIAL_TAB]

  return (
    <header className="hero" id="home">
      <div className="mapbox" aria-hidden="true">
        <ContourMap />
        <Eraser />
        <MapCuts />
      </div>
      <ClickRing />

      <div className="navholder">
        <div className="navbar" data-sticky>
      <div className="nav wrap">
        <a className="brand" href="#home">
          <i />
          Thriveni
        </a>
        <nav className="pill" id="pill" aria-label="Main">
          <span className="ind" id="ind" />
          {/* Work is not shown until the section has 3 real photos (plan 8.1, F9). */}
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nr">
          <a className="btn btn-secondary btn-sm" href={PHONE_TEL}>
            Call us
          </a>
          <a className="btn btn-primary btn-sm" href="#contact" data-quote data-service="other" data-source="header">
            Get a quote
          </a>
          <button className="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="sheet">
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="sheet" id="sheet">
        <a href="#services">Services</a>
        <a href="#pricing">Pricing</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>
        </div>
      </div>

      <div className="main wrap">
        <h1>
          <span>Build well.</span>
          <span>Use the sun.</span>
        </h1>
        <p className="sub">Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team. Tally accounting and websites too.</p>
        <div className="cta">
          <a className="btn btn-primary" href="#contact" data-quote data-service="other" data-source="hero">
            Get a free quote
          </a>
          <a className="btn btn-secondary" href={WHATSAPP_HERO_URL} target="_blank" rel="noopener noreferrer">
            WhatsApp us
          </a>
        </div>
        <div className="cmd">
          <code>
            <b>$</b> call{' '}
            {/* F13: the number is a tel link; it looks the same as the design. */}
            <a href={PHONE_TEL} data-fix>
              {PHONE_DISPLAY}
            </a>
          </code>
          <button id="copy" type="button">
            Copy
          </button>
        </div>
      </div>

      <div className="stagebox" id="stagebox">
        <HouseDrawing />
        <button className="mo" id="motion" type="button" aria-label="Pause animation">
          <i aria-hidden="true" />
          <b>Pause</b>
        </button>
      </div>

      <div className="dock">
        <p id="desc" aria-live="polite">
          <strong>{initial.label}</strong>
          <span>{initial.line}</span>
        </p>
        <div className="tabs" role="group" aria-label="Services">
          {TABS.map((tab, i) => (
            <button key={tab.label} className="tab" type="button" aria-pressed={i === INITIAL_TAB}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="steps" id="steps">
        <i className="track" aria-hidden="true" />
        <ol className="wrap" aria-label="How a job works">
          {STEPS.map((step, i) => (
            <li key={step} className={i === 0 ? 'on' : undefined}>
              <b aria-hidden="true">{i + 1}</b>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>
      <HeroMotion />
      <HeroHeader />
    </header>
  )
}
