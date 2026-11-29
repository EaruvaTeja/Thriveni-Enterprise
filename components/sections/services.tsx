'use client'

import React, { useState, useEffect, useRef } from 'react'
import { SERVICES, ServiceItem } from '@/content/services'
import { HouseStage } from '@/components/hero/house-stage'
import { buttonVariants } from '@/components/ui/button'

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
      className="relative border-b border-[var(--line)] bg-[var(--bg)] px-[clamp(16px,4vw,40px)] py-[clamp(48px,8vh,96px)]"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_48%] gap-12 items-start">
        {/* Left Side: Service Rows */}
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
                >
                  <div>
                    <h3 className="text-2xl font-bold font-bricolage text-[var(--ink)] m-0">
                      {service.name}
                    </h3>
                    <p className="text-[var(--soft)] text-base mt-1.5 font-instrument leading-relaxed">
                      {service.line}
                    </p>
                  </div>

                  {/* Included Items list */}
                  <ul className="list-none m-0 p-0 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-[var(--soft)] font-instrument">
                    {service.includes.map((inc) => (
                      <li key={inc} className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--green)]" />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  {/* Action triggers */}
                  <div className="flex flex-wrap gap-3 mt-2">
                    <a href="#pricing" className={buttonVariants({ variant: "secondary", size: "header" })}>
                      See prices
                    </a>
                    <a href={`#contact?service=${service.id}`} className={buttonVariants({ variant: "primary", size: "header" })}>
                      Ask about this
                    </a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Side: Sticky Drawing Frame */}
        <div className="sticky top-[100px] h-[480px] hidden md:block border border-[var(--line)] rounded-2xl bg-[var(--white)]/50 p-6 shadow-sm">
          <HouseStage
            activeLayer={activeService.isoKey}
            onSelectLayer={(key) => {
              const found = SERVICES.find((s) => s.isoKey === key)
              if (found) setActiveService(found)
            }}
            isPaused={true}
            onTogglePause={() => {}}
          />
        </div>
      </div>
    </section>
  )
}
