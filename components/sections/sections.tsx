import React from 'react'

export const Sections: React.FC = () => {
  return (
    <>
      <section id="services" className="min-h-[50vh] border-b border-[var(--line)] py-20 px-[clamp(16px,4vw,40px)] max-w-[1360px] mx-auto">
        <h2 className="text-3xl font-bold font-bricolage text-[var(--ink)] mb-4">What we do</h2>
        <p className="text-[var(--soft)] text-lg">Five services from one team. Pick the one you need.</p>
      </section>

      <section id="pricing" className="min-h-[50vh] border-b border-[var(--line)] py-20 px-[clamp(16px,4vw,40px)] max-w-[1360px] mx-auto">
        <h2 className="text-3xl font-bold font-bricolage text-[var(--ink)] mb-4">Prices</h2>
        <p className="text-[var(--soft)] text-lg">Clear starting points. Your written quote follows a call or site visit.</p>
      </section>

      <section id="work" className="min-h-[50vh] border-b border-[var(--line)] py-20 px-[clamp(16px,4vw,40px)] max-w-[1360px] mx-auto">
        <h2 className="text-3xl font-bold font-bricolage text-[var(--ink)] mb-4">Our work</h2>
        <p className="text-[var(--soft)] text-lg">Real projects built in Hyderabad and surrounding areas.</p>
      </section>

      <section id="about" className="min-h-[50vh] border-b border-[var(--line)] py-20 px-[clamp(16px,4vw,40px)] max-w-[1360px] mx-auto">
        <h2 className="text-3xl font-bold font-bricolage text-[var(--ink)] mb-4">A Hyderabad team you can call</h2>
        <p className="text-[var(--soft)] text-lg">Rooftop solar, construction, drawings, accounting and websites from one trusted team.</p>
      </section>

      <section id="contact" className="min-h-[50vh] border-b border-[var(--line)] py-20 px-[clamp(16px,4vw,40px)] max-w-[1360px] mx-auto">
        <h2 className="text-3xl font-bold font-bricolage text-[var(--ink)] mb-4">Tell us what you need</h2>
        <p className="text-[var(--soft)] text-lg">Three details are enough. We will call you.</p>
      </section>
    </>
  )
}
