'use client'

import React from 'react'
import { SECTIONS } from '@/content/site'
import { ServicesSection } from './services'
import { CalculatorSection } from './calculator'
import { PricingSection } from './pricing'
import { AboutSection } from './about'
import { ContactSection } from './contact'

export const Sections: React.FC = () => {
  return (
    <>
      {SECTIONS.services && <ServicesSection />}
      {SECTIONS.calculator && <CalculatorSection />}
      {SECTIONS.pricing && <PricingSection />}
      {SECTIONS.about && <AboutSection />}
      {SECTIONS.contact && <ContactSection />}
    </>
  )
}
export { ServicesSection, CalculatorSection, PricingSection, AboutSection, ContactSection }
