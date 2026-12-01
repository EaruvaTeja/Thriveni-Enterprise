import React from 'react'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_HERO_URL, EMAIL_ADDRESS } from '@/content/site'
import { LeadForm } from '@/components/lead/lead-form'
import { LeaderLine } from '@/components/ui/leader-line'

// Plan 15.1: heading and line, the form on a white sheet, and contact lines as leader lines.
// Hours and address stay hidden until confirmed (plan 27).
export const ContactSection: React.FC = () => (
  <section id="contact" className="relative py-24 border-b border-[var(--line)] bg-[var(--bg)]">
    <div className="max-w-[1360px] mx-auto px-4 md:px-10">
      <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0">
        Tell us what you need
      </h2>
      <p className="mt-3 font-instrument text-lg text-[var(--soft)] max-w-xl">
        Three details are enough. We will call you.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="bg-[var(--white)] border border-[var(--line)] rounded-[20px] p-6 md:p-8">
          <LeadForm />
        </div>

        <ul className="list-none p-0 m-0 flex flex-col gap-5 self-start">
          <li>
            <a href={PHONE_TEL} className="font-bricolage text-2xl font-semibold text-[var(--ink)] underline underline-offset-4">
              Call {PHONE_DISPLAY}
            </a>
          </li>
          <li>
            <a href={WHATSAPP_HERO_URL} target="_blank" rel="noopener noreferrer" className="font-instrument text-lg text-[var(--ink)] underline underline-offset-4">
              WhatsApp us
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL_ADDRESS}`} className="font-instrument text-lg text-[var(--ink)] underline underline-offset-4 break-all">
              {EMAIL_ADDRESS}
            </a>
          </li>
          <li>
            <LeaderLine label="Hyderabad, Telangana" />
          </li>
        </ul>
      </div>
    </div>
  </section>
)
