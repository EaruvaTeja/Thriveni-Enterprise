'use client'

import React, { useState, useEffect, useRef } from 'react'
import { SERVICES, SERVICE_ACTIONS, ServiceItem } from '@/content/services'
import { buttonVariants } from '@/components/ui/button'
import { LayerDrawing } from './services-drawing'
import { openPriceTab } from '@/lib/prices'

// Plan 10: ruled rows on the left; on desktop a sticky drawing of the layer in view on the right;
// on phones every row has its own drawing. The row in the middle of the screen is active; hover or
// focus overrides it.
export const ServicesSection: React.FC = () => {
  const [activeService, setActiveService] = useState<ServiceItem>(SERVICES[0])
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace('service-', '')
            const service = SERVICES.find((s) => s.id === id)
            if (service) setActiveService(service)
          }
        })
      },
      {
        root: null,
        rootMargin: '-30% 0px -40% 0px',
        threshold: 0.2,
      }
    )

    const rows = document.querySelectorAll('.service-row-obs')
    rows.forEach((row) => observer.observe(row))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative border-b border-[var(--line)] bg-[var(--paper)] px-[clamp(16px,4vw,40px)] py-[clamp(48px,8vh,96px)]"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_48%] gap-12 items-start">
        {/* Left side: service rows */}
        <div className="flex flex-col gap-4">
          <div className="mb-8">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold font-bricolage tracking-tight text-[var(--ink)] m-0">
              What we do
            </h2>
            <p className="text-[var(--soft)] text-lg mt-2 font-instrument leading-normal">
              Five services from one team. Pick the one you need.
            </p>
          </div>

          <div className="flex flex-col">
            {SERVICES.map((service) => {
              const isActive = activeService.id === service.id
              return (
                <div
                  key={service.id}
                  id={`service-${service.id}`}
                  className="service-row-obs border-t border-[var(--line)] py-8 first:border-t-0 flex flex-col gap-4 transition-opacity duration-300"
                  style={{ opacity: isActive ? 1 : 0.65 }}
                  onMouseEnter={() => setActiveService(service)}
                  onFocus={() => setActiveService(service)}
                >
                  {/* Phones: each row has its own drawing (desktop shows the sticky one instead). */}
                  <LayerDrawing layer={service.isoKey} className="md:hidden w-full max-w-[360px]" />

                  <div>
                    <h3 className="text-2xl font-bold font-bricolage text-[var(--ink)] m-0">
                      {service.name}
                    </h3>
                    <p className="text-[var(--soft)] text-base mt-1.5 font-instrument leading-relaxed">
                      {service.line}
                    </p>
                  </div>

                  {/* Included items */}
                  <ul className="list-none m-0 p-0 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[var(--soft)] font-instrument">
                    {service.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  {/* Actions: the price link opens the matching tab; the quote link saves the service (15.4). */}
                  <div className="flex flex-wrap gap-3 mt-2">
                    <a
                      href="#pricing"
                      onClick={() => openPriceTab(service.id)}
                      className={buttonVariants({ variant: "secondary", size: "header" })}
                    >
                      {SERVICE_ACTIONS.seePrices}
                    </a>
                    <a href="#contact" data-quote data-service={service.id} data-source="services" className={buttonVariants({ variant: "primary", size: "header" })}>
                      {SERVICE_ACTIONS.askAbout}
                    </a>
                    {/* Only Solar has a savings estimate (plan 10). */}
                    {service.id === 'solar' && (
                      <a href="#calculator" className={buttonVariants({ variant: "secondary", size: "header" })}>
                        {SERVICE_ACTIONS.estimateSavings}
                      </a>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right side (desktop): one enlarged layer, sticky; the layer in view is shown. */}
        <div className="hidden md:block" aria-hidden="true">
          <div className="sticky top-[104px] relative h-[min(560px,calc(100svh-140px))]">
            {SERVICES.map((service) => {
              const on = activeService.id === service.id
              return (
                <div
                  key={service.id}
                  className={`absolute inset-0 flex items-center transition-[opacity,transform] duration-700 ${
                    on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                >
                  <LayerDrawing layer={service.isoKey} labels className="w-full h-auto" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
