'use client'

import React from 'react'
import { SECTIONS } from '@/content/site'
import '@/components/v4/te4.css'
import { ServicesSection } from './services'
import { CalculatorSection } from './calculator'
import { PricingSection } from './pricing'
import { WorkSection } from './work'
import { AboutSection } from './about'
import { ReviewsSection } from './reviews'
import { FaqSection } from './faq'
import { ContactSection } from './contact'

const Dash = () => <div className="dash" role="separator" />

// T11: every section sits in one .te4 frame (design tokens and styles are scoped to it, components/v4/te4.css).
export const Sections: React.FC = () => {
  return (
    <div className="te4">
      <div className="frame">
        {SECTIONS.services && <ServicesSection />}
        {SECTIONS.calculator && (
          <>
            <Dash />
            <CalculatorSection />
          </>
        )}
        {SECTIONS.pricing && (
          <>
            <Dash />
            <PricingSection />
          </>
        )}
        {SECTIONS.work && <WorkSection />}
        {SECTIONS.about && (
          <>
            <Dash />
            <AboutSection />
          </>
        )}
        {SECTIONS.reviews && <ReviewsSection />}
        {SECTIONS.contact && (
          <>
            <Dash />
            <ContactSection />
          </>
        )}
        {SECTIONS.faq && <FaqSection />}
      </div>
    </div>
  )
}
export { ServicesSection, CalculatorSection, PricingSection, AboutSection, ContactSection }
