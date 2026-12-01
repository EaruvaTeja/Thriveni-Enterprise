import React from 'react'
import { ABOUT_FACTS, ABOUT_HEADING, ABOUT_TEXT } from '@/content/about'
import { verifiedFacts } from '@/lib/about'
import { LeaderLine } from '@/components/ui/leader-line'

// Plan 13.2: two columns on desktop, text only (no team photo yet), verified facts on leader lines.
export const AboutSection: React.FC = () => {
  const facts = verifiedFacts(ABOUT_FACTS)

  return (
    <section id="about" className="relative py-24 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10">
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0">
              {ABOUT_HEADING}
            </h2>
          </div>
          <div>
            <p className="font-instrument text-lg leading-[1.6] text-[var(--ink)] max-w-[60ch] m-0">{ABOUT_TEXT}</p>
            {facts.length > 0 && (
              <ul className="list-none p-0 mt-10 flex flex-col gap-4">
                {facts.map((fact) => (
                  <li key={fact.id}>
                    <LeaderLine label={`${fact.value} · ${fact.label}`} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
