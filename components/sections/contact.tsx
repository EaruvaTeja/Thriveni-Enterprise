import React from 'react'
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_HERO_URL } from '@/content/site'
import { buttonVariants } from '@/components/ui/button'

// Plan 8.1 and T4.2.1: heading with the Call and WhatsApp links. The form arrives in T10.
export const ContactSection: React.FC = () => (
  <section id="contact" className="relative py-24 border-b border-[var(--line)] bg-[var(--bg)]">
    <div className="max-w-[1360px] mx-auto px-4 md:px-10">
      <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] m-0">
        Contact
      </h2>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={PHONE_TEL} className={buttonVariants({ variant: 'primary' })}>
          Call {PHONE_DISPLAY}
        </a>
        <a href={WHATSAPP_HERO_URL} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: 'secondary' })}>
          WhatsApp
        </a>
      </div>
    </div>
  </section>
)
