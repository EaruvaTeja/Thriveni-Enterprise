'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  SERVICES,
  SERVICE_FIT,
  SERVICE_ITEM_NOTES,
  SERVICES_COPY as COPY,
  SERVICE_ACTIONS,
  START_LINES,
  type ServiceId,
} from '@/content/services'
import { openPriceTab } from '@/lib/prices'
import { ArrowIcon, ServiceIcon } from '@/components/v4/icons'
import { prefersReducedMotion, useMedia } from '@/components/v4/use-media'

// T11 (design/services.html): "Start from what you want" opens a service in "What we do".
// Wide screens: tabs on the left, detail on the right. Narrow screens: a list; the detail opens under the chosen row.

const scrollToTop = (el: Element | null | undefined) =>
  el?.scrollIntoView({ block: 'start', behavior: prefersReducedMotion() ? 'auto' : 'smooth' })

const nameOf = (id: ServiceId) => SERVICES.find((s) => s.id === id)?.name ?? id

export const ServicesSection: React.FC = () => {
  const [active, setActive] = useState<ServiceId>('solar')
  // Phones only: the solar panel starts open (folded starts as false) and can be closed by tapping the row again.
  const [folded, setFolded] = useState(false)
  const narrow = useMedia('(max-width:900px)')
  const wwd = useRef<HTMLDivElement>(null)
  const rail = useRef<HTMLDivElement>(null)

  const open = useCallback(
    (id: ServiceId) => {
      setFolded(false)
      setActive(id)
      // wait for the panel to move under the row (narrow) before scrolling to it
      requestAnimationFrame(() => {
        const tab = rail.current?.querySelector<HTMLElement>(`[data-k="${id}"]`)
        tab?.focus({ preventScroll: true })
        scrollToTop(narrow ? tab : wwd.current)
      })
    },
    [narrow],
  )

  // Links elsewhere on the page (the About cards) carry data-go="<service>": open that service here.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[data-go]')
      const id = link?.dataset.go as ServiceId | undefined
      if (!link || !id || !SERVICES.some((x) => x.id === id)) return
      e.preventDefault()
      open(id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [open])

  const onRailKey = (e: React.KeyboardEvent) => {
    const step = ({ ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 } as Record<string, number>)[e.key]
    if (!step || narrow) return
    e.preventDefault()
    const i = (SERVICES.findIndex((s) => s.id === active) + step + SERVICES.length) % SERVICES.length
    setActive(SERVICES[i].id)
    requestAnimationFrame(() => rail.current?.querySelector<HTMLElement>(`[data-k="${SERVICES[i].id}"]`)?.focus())
  }

  const service = SERVICES.find((s) => s.id === active) ?? SERVICES[0]
  const fit = SERVICE_FIT[active]

  const panel = (
    <div
      key={active}
      className="dp card sw"
      id="dp"
      role={narrow ? 'region' : 'tabpanel'}
      aria-labelledby={`t-${active}`}
      tabIndex={0}
    >
      <h3>{service.name}</h3>
      <p>{service.line}</p>
      <div className="inc">
        {SERVICE_ITEM_NOTES[active].map(([title, note]) => (
          <div key={title}>
            <b>{title}</b>
            <span>{note}</span>
          </div>
        ))}
      </div>
      <div className="meta">
        <div>
          <small>{COPY.goodFor}</small>
          <div className="cl">
            {fit.goodFor.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <div>
          <small>{COPY.pairsWith}</small>
          <div className="cl">
            {fit.pairsWith.map((id) => (
              <button key={id} type="button" data-go={id} onClick={() => open(id)}>
                {nameOf(id)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <ol className="flow" aria-label={COPY.flowLabel}>
        {COPY.flow.map((step) => (
          <li key={step}>
            <b>{step}</b>
          </li>
        ))}
      </ol>
      <div className="acts">
        <a className="btn btn-p" href="#contact" data-quote data-service={active} data-source="services">
          {SERVICE_ACTIONS.askAbout}
        </a>
        <a className="btn btn-s" href="#pricing" data-price={active} onClick={() => openPriceTab(active)}>
          {SERVICE_ACTIONS.seePrices}
        </a>
        {active === 'solar' && (
          <a className="btn btn-s" href="#calculator">
            {SERVICE_ACTIONS.estimateSavings}
          </a>
        )}
      </div>
    </div>
  )

  return (
    <>
      <section id="start">
        <div className="hd">
          <div>
            <h2>{COPY.startTitle}</h2>
            <p className="lead">{COPY.startLead}</p>
          </div>
        </div>
        <div className="gg" id="gg">
          {START_LINES.map((g) => (
            <button key={g.service} className="gb" type="button" data-go={g.service} onClick={() => open(g.service)}>
              <span className="ic">
                <ServiceIcon k={g.service} />
              </span>
              <span className="tx">
                <q>{g.text}</q>
                <small>{nameOf(g.service)}</small>
              </span>
              <ArrowIcon />
            </button>
          ))}
          <a className="gb more" href="#contact" data-quote data-service="other" data-source="services">
            <span className="ic">
              <ServiceIcon k="other" />
            </span>
            <span className="tx">
              <q>{COPY.somethingElse}</q>
              <small>{COPY.somethingElseSmall}</small>
            </span>
            <ArrowIcon />
          </a>
        </div>
      </section>
      <div className="dash" role="separator" />

      <section id="services">
        <div className="hd">
          <div>
            <h2>{COPY.title}</h2>
            <p className="lead">{COPY.lead}</p>
          </div>
        </div>
        <div className="sx" id="wwd" ref={wwd}>
          <div
            className="rail"
            id="rail"
            ref={rail}
            role={narrow ? 'group' : 'tablist'}
            aria-label="Services"
            aria-orientation={narrow ? undefined : 'vertical'}
            onKeyDown={onRailKey}
          >
            {SERVICES.map((s) => {
              const on = s.id === active
              return (
                <React.Fragment key={s.id}>
                  <button
                    className="rb"
                    id={`t-${s.id}`}
                    data-k={s.id}
                    data-on={on}
                    type="button"
                    role={narrow ? undefined : 'tab'}
                    aria-selected={narrow ? undefined : on}
                    aria-expanded={narrow ? on && !folded : undefined}
                    aria-controls="dp"
                    tabIndex={narrow || on ? 0 : -1}
                    onClick={() => {
                      if (narrow && on && !folded) {
                        setFolded(true)
                        return
                      }
                      setFolded(false)
                      setActive(s.id)
                      if (narrow) requestAnimationFrame(() => scrollToTop(rail.current?.querySelector(`[data-k="${s.id}"]`)))
                    }}
                  >
                    <span className="ic">
                      <ServiceIcon k={s.id} />
                    </span>
                    <span>
                      <b>{s.name}</b>
                      <small>{s.line}</small>
                    </span>
                    <svg className="chev" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {narrow && on && !folded && panel}
                </React.Fragment>
              )
            })}
          </div>
          {!narrow && panel}
        </div>
      </section>
    </>
  )
}
