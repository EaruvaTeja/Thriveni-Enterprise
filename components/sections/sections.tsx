'use client'

import React from 'react'
import { ServicesSection } from './services'
import { CalculatorSection } from './calculator'
import { PricingSection } from './pricing'

export const Sections: React.FC = () => {
  return (
    <>
      <ServicesSection />
      <CalculatorSection />
      <PricingSection />
    </>
  )
}
export { ServicesSection, CalculatorSection, PricingSection }
