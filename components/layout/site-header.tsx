import React from 'react'
import '@/components/hero/hero.css'
import { HeroHeader } from '@/components/hero/hero-header'
import { PHONE_TEL } from '@/content/site'

// F19.4: the home page header, for the other pages (/privacy, 404). Same markup and classes as the navbar in
// components/hero/hero.tsx, so the styles and the menu script match. Links to home sections start with the prefix ("/").
// The wrapper has data-page, so the bar sticks after 160 px instead of after the hero.
export function SiteHeader({ prefix = '/' }: { prefix?: string }) {
  return (
    <header className="page-top" id="home" data-page="">
      <div className="navholder">
        <div className="navbar" data-sticky>
          <div className="nav wrap">
            <a className="brand" href={`${prefix}#home`}>
              <i />
              <span className="bn-full">Thriveni Enterprise</span>
              <span className="bn-short">Thriveni</span>
            </a>
            <nav className="pill" id="pill" aria-label="Main">
              <span className="ind" id="ind" />
              <a href={`${prefix}#services`}>Services</a>
              <a href={`${prefix}#pricing`}>Pricing</a>
              <a href={`${prefix}#about`}>About</a>
              <a href={`${prefix}#contact`}>Contact</a>
            </nav>
            <div className="nr">
              <a className="btn btn-s sm" href={PHONE_TEL}>
                Call us
              </a>
              <a className="btn btn-p sm" href={`${prefix}#contact`} data-quote data-service="other" data-source="header">
                Get a quote
              </a>
              <button className="burger" id="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="sheet">
                <span />
                <span />
              </button>
            </div>
          </div>
          <div className="sheet" id="sheet">
            <a href={`${prefix}#services`}>Services</a>
            <a href={`${prefix}#pricing`}>Pricing</a>
            <a href={`${prefix}#about`}>About</a>
            <a href={`${prefix}#contact`}>Contact</a>
          </div>
        </div>
      </div>
      <HeroHeader />
    </header>
  )
}
