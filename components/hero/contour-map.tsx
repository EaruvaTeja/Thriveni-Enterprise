import React from 'react'
import { generateContours } from '@/lib/contour'

export const ContourMap: React.FC = () => {
  const contourMarkup = generateContours()

  return (
    <div className="absolute inset-0 z-[-2] overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        id="map"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMaxYMid slice"
        className="block w-full h-full"
        style={{
          maskImage:
            'linear-gradient(90deg, rgba(0,0,0,0.16) 0, rgba(0,0,0,0.16) 18%, #000 46%)',
          WebkitMaskImage:
            'linear-gradient(90deg, rgba(0,0,0,0.16) 0, rgba(0,0,0,0.16) 18%, #000 46%)',
        }}
      >
        <defs>
          <filter id="pc" x="-2%" y="-2%" width="104%" height="104%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" />
          </filter>
        </defs>
        <g filter="url(#pc)" dangerouslySetInnerHTML={{ __html: contourMarkup }} />
      </svg>
    </div>
  )
}
