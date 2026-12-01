'use client'

import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

// Plan 15.3: the token is requested at submit time, used once, and reset after every attempt.
// The script loads only when the form is near the screen (plan 15.3). The site key is public (plan 22).
export interface TurnstileHandle {
  execute(): Promise<string | null>
  reset(): void
}

type Turnstile = {
  render(el: HTMLElement, options: Record<string, unknown>): string
  execute(id: string): void
  reset(id: string): void
}
declare global {
  interface Window {
    turnstile?: Turnstile
  }
}

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ''
const TOKEN_WAIT_MS = 20_000

let scriptPromise: Promise<void> | null = null

function loadScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'))
  if (window.turnstile) return Promise.resolve()
  if (!scriptPromise) {
    scriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      script.onload = () => resolve()
      script.onerror = () => {
        scriptPromise = null
        reject(new Error('turnstile failed to load'))
      }
      document.head.appendChild(script)
    })
  }
  return scriptPromise
}

export const Turnstile = forwardRef<TurnstileHandle>(function Turnstile(_props, ref) {
  const container = useRef<HTMLDivElement>(null)
  const widgetId = useRef<string | null>(null)
  const waiting = useRef<((token: string | null) => void) | null>(null)

  useEffect(() => {
    // The script loads even without a site key: Cloudflare then reports an error, no token comes back,
    // and the form fails closed. That keeps the CI build (no key) and the live site behaving the same way.
    if (!container.current) return
    const target = container.current
    let cancelled = false

    const render = () => {
      if (cancelled || widgetId.current || !window.turnstile) return
      widgetId.current = window.turnstile.render(target, {
        sitekey: SITE_KEY,
        appearance: 'execute',
        callback: (token: string) => {
          waiting.current?.(token)
          waiting.current = null
        },
        'error-callback': () => {
          waiting.current?.(null)
          waiting.current = null
        },
        'expired-callback': () => {
          waiting.current?.(null)
          waiting.current = null
        },
        'timeout-callback': () => {
          waiting.current?.(null)
          waiting.current = null
        },
      })
    }

    const start = () => loadScript().then(render).catch(() => undefined)

    if (typeof IntersectionObserver === 'undefined') {
      start()
      return () => {
        cancelled = true
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect()
          start()
        }
      },
      { rootMargin: '400px' },
    )
    observer.observe(target)
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [])

  useImperativeHandle(ref, () => ({
    execute() {
      if (!window.turnstile || !widgetId.current) return Promise.resolve(null)
      return new Promise<string | null>((resolve) => {
        const finish = (token: string | null) => {
          clearTimeout(timer)
          resolve(token)
        }
        const timer = setTimeout(() => {
          waiting.current = null
          finish(null)
        }, TOKEN_WAIT_MS)
        waiting.current = finish
        window.turnstile?.execute(widgetId.current as string)
      })
    },
    reset() {
      waiting.current = null
      if (window.turnstile && widgetId.current) window.turnstile.reset(widgetId.current)
    },
  }))

  return <div ref={container} className="min-h-0" />
})
