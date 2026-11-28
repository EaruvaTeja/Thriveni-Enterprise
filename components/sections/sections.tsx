'use client'

import React from 'react'
import { ServicesSection } from './services'
import { CalculatorSection } from './calculator'

export const Sections: React.FC = () => {
  return (
    <>
      <ServicesSection />
      <CalculatorSection />
    </>
  )
}
export { ServicesSection, CalculatorSection }
