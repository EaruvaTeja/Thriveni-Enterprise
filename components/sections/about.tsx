import React from 'react'

// Plan 8.1 and T4.2.1: heading only until the About content is confirmed (T8).
export const AboutSection: React.FC = () => (
  <section id="about" className="relative py-24 border-b border-[var(--line)] bg-[var(--paper)]">
    <div className="max-w-[1360px] mx-auto px-4 md:px-10">
      <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0">
        About
      </h2>
    </div>
  </section>
)
