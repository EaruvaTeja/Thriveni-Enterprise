import React from 'react'
import { generateContours } from '@/lib/contour'

// The pencil contour map behind the hero (plan 9.4, design/hero.html "#map").
// The lines are made on the server by lib/contour.ts from the design's terrain.
// The wrapper and the fade are in hero.css (.mapbox and #map).

export const ContourMap: React.FC = () => (
  <svg id="map" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMid slice">
    <defs>
      <filter id="pc" x="-2%" y="-2%" width="104%" height="104%">
        <feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
      </filter>
    </defs>
    {/* Only numbers generated above go in here, never user input. */}
    <g filter="url(#pc)" dangerouslySetInnerHTML={{ __html: generateContours() }} />
  </svg>
)
