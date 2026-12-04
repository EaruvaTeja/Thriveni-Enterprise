'use client'

import React, { useEffect, useRef, useState } from 'react'
import { PRICES_UPDATED, PRICE_COPY as COPY, type ServiceId } from '@/content/pricing'
import { SERVICES } from '@/content/services'
import { canShowPrice, plansFor } from '@/lib/pricing'
import { PRICES_EVENT } from '@/lib/prices'
import { TopicSelect } from '@/components/v4/topic-select'

// T11 (design/pricing.html, lower half). Plan 12 still rules: a figure shows only for a confirmed plan with GST
// stated; every other plan reads "Quote after a call". The finals' sample prices are not in the site.

const TABS = SERVICES.map((s) => ({ key: s.id as ServiceId, label: s.name }))
const inr = (n: number) => '₹' + n.toLocaleString('en-IN')

export const PricingSection: React.FC = () => {
  const [tab, setTab] = useState<ServiceId>('solar')
  const tabs = useRef<HTMLDivElement>(null)

  // "See prices" in a service panel opens its tab.
  useEffect(() => {
    const open = (event: Event) => {
      const id = (event as CustomEvent<string>).detail as ServiceId
      if (TABS.some((t) => t.key === id)) setTab(id)
    }
    window.addEventListener(PRICES_EVENT, open)
    return () => window.removeEventListener(PRICES_EVENT, open)
  }, [])

  const plans = plansFor(tab)
  const anyConfirmed = plans.some(canShowPrice)

  return (
    <section id="pricing">
      <div className="hd">
        <div>
          <h2>{COPY.title}</h2>
          <p className="lead">{COPY.lead}</p>
        </div>
      </div>
      <TopicSelect items={TABS} value={tab} onPick={(k) => setTab(k as ServiceId)} label="Service" />
      <div className="seg" id="pt" role="group" aria-label="Service" ref={tabs} style={{ marginBottom: 22 }}>
        {TABS.map((t) => (
          <button key={t.key} type="button" className="pt-b" data-k={t.key} aria-pressed={t.key === tab} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="pg" id="pg" aria-live="polite">
        {plans.map((p) => {
          const show = canShowPrice(p)
          return (
            <article key={p.id} className={`pc${p.popular ? ' pop' : ''}`}>
              {p.popular && <span className="tag">{COPY.popularTag}</span>}
              <h3>{p.name}</h3>
              {show ? (
                <div className="pr">
                  {p.prefix === 'from' && <small>From</small>}
                  {inr(p.price as number)}
                </div>
              ) : (
                <div className="pr q">{COPY.quoteAfterCall}</div>
              )}
              <div className="un">
                {p.unit}
                {show && p.gst ? (p.gst === 'included' ? ', GST included' : ', plus GST') : ''}
              </div>
              {(p.includes.length > 0 || (p.excludes?.length ?? 0) > 0) && (
                <ul>
                  {p.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                  {p.excludes?.map((i) => (
                    <li key={i} className="x">
                      {i}, not included
                    </li>
                  ))}
                </ul>
              )}
              <a
                className={`btn ${p.popular ? 'btn-p' : 'btn-s'}`}
                href="#contact"
                data-quote
                data-service={tab}
                data-source="pricing"
                data-message={`Pricing: ${TABS.find((t) => t.key === tab)?.label}, ${p.name}`}
              >
                {COPY.get}
              </a>
            </article>
          )
        })}
        <article className="pc cu">
          <h3>{COPY.customTitle}</h3>
          <p>{COPY.customLead}</p>
          <ul>
            {COPY.customPoints.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <a className="btn btn-s" href="#contact" data-quote data-service="other" data-source="pricing">
            {COPY.customCta}
          </a>
        </article>
      </div>
      {anyConfirmed && PRICES_UPDATED && <p className="snote">Prices updated {PRICES_UPDATED}</p>}
      <div className="how card">
        <h3>{COPY.howTitle}</h3>
        <ol className="stp">
          {COPY.how.map(([b, s]) => (
            <li key={b}>
              <b>{b}</b>
              <span>{s}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
