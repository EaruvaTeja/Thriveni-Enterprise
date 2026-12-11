'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { track } from '@/lib/analytics'
import { LeadForm } from '@/components/lead/lead-form'
import { DRAFT_EVENT } from '@/lib/lead-form'
import {
  POPUP_CLOSED_EVENT, POPUP_DELAY_MS, POPUP_TICK_MS, clampPopupDelay, markPopupShown, popupStep, wasPopupShown,
} from '@/lib/popup'
import './popup.css'

// Plan 16.1 (F15): the enquiry popup. It opens once, after 15 s of visible time, and never takes focus.
// It uses the same enquiry form as the contact section (plan D9), in its short variant.

// Phones use a bottom sheet; the swipe-down distance that closes it.
const SWIPE_CLOSE_PX = 60
const PHONE_QUERY = '(max-width:767px)'

export function PopupHost({ enabled, delayMs = POPUP_DELAY_MS }: { enabled: boolean; delayMs?: number }) {
  if (!enabled) return null
  return <Popup delayMs={clampPopupDelay(delayMs)} />
}

// Something in the way: a focused field, the menu, an open dialog (the photo lightbox) or a held calculator slider.
function somethingInTheWay(): boolean {
  const el = document.activeElement
  if (el instanceof HTMLElement && (el.matches('input, textarea, select') || el.isContentEditable)) return true
  if (document.querySelector('#sheet.open')) return true
  if (document.querySelector('dialog[open]')) return true
  try {
    return document.querySelector('input[type=range]:active') !== null
  } catch {
    return false
  }
}

function Popup({ delayMs }: { delayMs: number }) {
  const [open, setOpen] = useState(false)
  const openRef = useRef(false)
  const swipeStart = useRef<number | null>(null)

  const close = useCallback(() => {
    if (!openRef.current) return
    openRef.current = false
    setOpen(false)
    track('popup_closed')
    document.documentElement.removeAttribute('data-popup-open')
    window.dispatchEvent(new Event(POPUP_CLOSED_EVENT))
  }, [])

  // The timer, the cancel rules and the close listeners. The timer stops once the popup has opened or been cancelled.
  useEffect(() => {
    if (wasPopupShown()) return

    let visibleMs = 0
    let last = Date.now()
    let wasVisible = document.visibilityState === 'visible'
    let holdUntilMs = 0
    let cancelled = false
    let stopped = false

    // Counts visible time only: a hidden tab does not count (plan 16.1). The time since the last check is added only
    // when the page was visible for that time, so a hidden stretch is never counted when the tab comes back.
    const account = () => {
      const now = Date.now()
      if (wasVisible) visibleMs += now - last
      last = now
      wasVisible = document.visibilityState === 'visible'
    }
    const stop = () => {
      stopped = true
      window.clearInterval(timer)
    }
    const onVisibility = () => account()

    // The form section counts as reached once 30% of it is on screen (plan 16.1). Checked on each tick.
    const reachedForm = () => {
      const contact = document.getElementById('contact')
      if (!contact) return false
      const r = contact.getBoundingClientRect()
      if (r.height <= 0) return false
      const shown = Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)
      return shown / r.height >= 0.3
    }

    const tick = () => {
      if (stopped) return
      account()
      if (reachedForm()) cancelled = true
      const step = popupStep({ visibleMs, delayMs, holdUntilMs, shown: false, cancelled, blocked: somethingInTheWay() })
      holdUntilMs = step.holdUntilMs
      if (step.action === 'stop') stop()
      else if (step.action === 'open') {
        stop()
        markPopupShown()
        openRef.current = true
        document.documentElement.setAttribute('data-popup-open', '')
        setOpen(true)
        track('popup_shown')
      }
    }

    // Cancel for good (plan 16.1): a quote or form button is pressed, or a form is typed in. (The form section
    // being 30% on screen is checked on each tick, in tick().)
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null
      if (!target) return
      if (target.closest('a[data-quote]')) {
        cancelled = true
        close() // a quote link leads to the contact form, so the popup gets out of the way
      } else if (target.closest('#contact form button, #contact form a')) {
        cancelled = true
      }
    }
    const onInput = (e: Event) => {
      if ((e.target as Element | null)?.closest('#contact form')) cancelled = true
    }
    const onKey = (e: KeyboardEvent) => {
      if (openRef.current && e.key === 'Escape' && !e.defaultPrevented) close()
    }

    document.addEventListener('click', onClick, true)
    document.addEventListener('input', onInput, true)
    document.addEventListener('keydown', onKey)
    document.addEventListener('visibilitychange', onVisibility)
    const timer = window.setInterval(tick, POPUP_TICK_MS)

    return () => {
      stop()
      document.removeEventListener('click', onClick, true)
      document.removeEventListener('input', onInput, true)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('visibilitychange', onVisibility)
      if (openRef.current) {
        openRef.current = false
        document.documentElement.removeAttribute('data-popup-open')
      }
    }
  }, [delayMs, close])

  // Phones: drag the sheet's grip down to close it. The page is not blocked either way.
  const onSwipeStart = (e: React.PointerEvent) => {
    if (!window.matchMedia(PHONE_QUERY).matches) return
    swipeStart.current = e.clientY
  }
  const onSwipeMove = (e: React.PointerEvent) => {
    if (swipeStart.current !== null && e.clientY - swipeStart.current > SWIPE_CLOSE_PX) {
      swipeStart.current = null
      close()
    }
  }
  const onSwipeEnd = () => {
    swipeStart.current = null
  }

  // "Add more details": close, scroll to the contact form, and show the typed values there (plan 16.1).
  const addMore = () => {
    close()
    const reduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    document.getElementById('contact')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    window.dispatchEvent(new Event(DRAFT_EVENT))
  }

  if (!open) return null

  return (
    <div className="te4 pop-host">
      <div
        className="enq"
        role="dialog"
        aria-labelledby="pop-title"
        aria-describedby="pop-lead"
        aria-live="polite"
        data-added
        onPointerDown={onSwipeStart}
        onPointerMove={onSwipeMove}
        onPointerUp={onSwipeEnd}
        onPointerCancel={onSwipeEnd}
      >
        <span className="pop-grip" aria-hidden="true" />
        <button type="button" className="pop-x" aria-label="Close" onClick={close}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <h2 id="pop-title">Tell us what you need</h2>
        <p id="pop-lead" className="lead">
          We will call you back.
        </p>
        <LeadForm variant="short" idPrefix="pop" source="popup" />
        <button type="button" className="pop-more" onClick={addMore}>
          Add more details
        </button>
      </div>
    </div>
  )
}
