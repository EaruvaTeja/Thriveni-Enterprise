'use client'

import React from 'react'
import { SECTIONS } from '@/content/site'
import { ServicesSection } from './services'
import { CalculatorSection } from './calculator'
import { PricingSection } from './pricing'
import { WorkSection } from './work'
import { AboutSection } from './about'
import { ReviewsSection } from './reviews'
import { FaqSection } from './faq'
import { ContactSection } from './contact'

export const Sections: React.FC = () => {
  return (
    <>
      {SECTIONS.services && <ServicesSection />}
      {SECTIONS.calculator && <CalculatorSection />}
      {SECTIONS.pricing && <PricingSection />}
      {SECTIONS.work && <WorkSection />}
      {SECTIONS.about && <AboutSection />}
      {SECTIONS.reviews && <ReviewsSection />}
      {SECTIONS.faq && <FaqSection />}
      {SECTIONS.contact && <ContactSection />}
    </>
  )
}
export { ServicesSection, CalculatorSection, PricingSection, AboutSection, ContactSection }
