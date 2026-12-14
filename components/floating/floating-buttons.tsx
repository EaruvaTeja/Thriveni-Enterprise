'use client'

import { useEffect, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { WHATSAPP_NUMBER } from '@/content/site'
import { POPUP_CLOSED_EVENT, POPUP_HINT_MS } from '@/lib/popup'
import './floating.css'

// Contact/chat sits above WhatsApp in a vertical floating stack at the bottom right (T11).
// "Contact us" is a normal quote link: it scrolls to the form and tells the lead form where it came from.

const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Thriveni, I'd like a free quote.")}`
const RIPPLE_MS = 650

// F19.4: on other pages (/privacy, 404) prefix is "/", so the form link goes to "/#contact".
export function FloatingButtons({ prefix = '' }: { prefix?: string } = {}) {
  const timers = useRef<number[]>([])
  // Plan 16.1: after the popup closes, the form button says "Form is here" for a few seconds.
  const [formHint, setFormHint] = useState(false)

  useEffect(() => {
    let hide: number | undefined
    const onClosed = () => {
      setFormHint(true)
      window.clearTimeout(hide)
      hide = window.setTimeout(() => setFormHint(false), POPUP_HINT_MS)
    }
    window.addEventListener(POPUP_CLOSED_EVENT, onClosed)
    return () => {
      window.removeEventListener(POPUP_CLOSED_EVENT, onClosed)
      window.clearTimeout(hide)
      timers.current.forEach((id) => window.clearTimeout(id))
      timers.current = []
    }
  }, [])

  const ripple = (e: PointerEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const btn = e.currentTarget
    const r = btn.getBoundingClientRect()
    const s = Math.max(r.width, r.height) * 2
    const dot = document.createElement('span')
    dot.className = 'fc-rp'
    dot.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`
    btn.appendChild(dot)
    const id = window.setTimeout(() => {
      dot.remove()
      timers.current = timers.current.filter((t) => t !== id)
    }, RIPPLE_MS)
    timers.current.push(id)
  }

  return (
    <div className="fc" role="group" aria-label="Quick links" data-added>
      <div className="fc-item">
        <a
          className="fc-btn fc-chat"
          href={`${prefix}#contact`}
          data-quote
          data-service="other"
          data-source="floating"
          aria-label="Contact us: open the enquiry form"
          onPointerDown={ripple}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
          </svg>
        </a>
        <span className="fc-tip" aria-hidden="true" data-show={formHint || undefined}>
          {formHint ? 'Form is here' : 'Contact us'}
        </span>
      </div>
      <div className="fc-item">
        <span className="fc-ping" aria-hidden="true" />
        <a className="fc-btn fc-wa" href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp (opens in a new tab)" onPointerDown={ripple}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
        <span className="fc-tip" aria-hidden="true">
          WhatsApp us
        </span>
      </div>
    </div>
  )
}
