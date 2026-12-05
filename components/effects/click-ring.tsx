'use client'

import { useEffect, useRef } from 'react'

// The ring of dark "+" characters that grows from a press (design/hero.html, plan 9.5).
// Follows the approved HTML's 25-frame loop, including its immediate first increment on press.
// Not shown with reduced motion. Used by the hero and by the footer (plan section 5).
// `area` is the section whose presses start the ring; the canvas sits inside it.

const CW = 7 // grid cell, px
const CH = 12
const RING_MAX_FALLBACK = 120
const INK = '15, 29, 24'

export function ClickRing({ id = 'ascii', area = '#home' }: { id?: string; area?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest<HTMLElement>(area) ?? canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !hero || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return

    let width = 0
    let height = 0
    let origin = { x: 0, y: 0 }
    let radius = -1 // -1 means no ring is showing
    let ringMax = RING_MAX_FALLBACK // radius in px: 84 on phones up to 130 on desktop, as the final designs do
    let frame = 0

    const paint = () => {
      ctx.clearRect(0, 0, width, height)
      if (radius < 0) return
      const n = Math.max(10, Math.round(radius * 0.5))
      ctx.fillStyle = `rgba(${INK}, ${Math.max(0, 1 - Math.pow(radius / ringMax, 2.4)).toFixed(2)})`
      for (let j = 0; j < n; j++) {
        const an = (j / n) * 6.2832
        const px = Math.round((origin.x + Math.cos(an) * radius) / CW) * CW
        const py = Math.round((origin.y + Math.sin(an) * radius) / CH) * CH
        ctx.fillText('+', px, py)
        ctx.fillText('+', px + 0.5, py) // drawn twice, half a pixel apart, as the design does
      }
    }

    // next/font serves the mono face under its generated family name. Resolve the
    // site's actual --mono stack instead of asking canvas for an unloaded Google name.
    const monoFamily = () => {
      const probe = document.createElement('span')
      probe.style.cssText = 'position:absolute;visibility:hidden;font-family:var(--mono)'
      hero.appendChild(probe)
      const family = getComputedStyle(probe).fontFamily
      probe.remove()
      return family || '"IBM Plex Mono", monospace'
    }

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      ringMax = Math.round(Math.min(130, Math.max(84, width * 0.13)))
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      ctx.font = `500 11px ${monoFamily()}`
      ctx.textBaseline = 'top'
      paint()
    }

    // Match design/hero.html exactly: 25 requestAnimationFrame increments, with the
    // first increment and paint performed synchronously in the pointerdown handler.
    const step = () => {
      radius += ringMax / 25
      paint()
      if (radius < ringMax) {
        frame = requestAnimationFrame(step)
      } else {
        radius = -1
        frame = 0
        paint()
      }
    }

    const onPress = (e: PointerEvent) => {
      if ((e.target as Element).closest('a,button,.ly')) return
      const box = hero.getBoundingClientRect()
      const alreadyRunning = radius >= 0
      origin = { x: e.clientX - box.left, y: e.clientY - box.top }
      radius = 0
      // A second press moves the active ring's origin and restarts its radius without
      // creating a second animation loop, just as the standalone design does.
      if (!alreadyRunning) step()
    }

    layout()
    hero.addEventListener('pointerdown', onPress)
    window.addEventListener('resize', layout)
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            // Other hero controls can resize without changing the canvas. Do not reset
            // an in-flight ring unless the canvas itself actually needs new dimensions.
            if (canvas.clientWidth !== width || canvas.clientHeight !== height) layout()
          })
        : null
    resizeObserver?.observe(hero)
    // The design asks for the mono face by name (document.fonts.load) as well as waiting for fonts.ready: nothing
    // on a page has to use the face for it to be loaded. Do the same for the site's resolved face.
    // A failed font load must not surface as a page error.
    void document.fonts?.ready.then(layout, () => undefined)
    void document.fonts?.load(`500 12px ${monoFamily()}`).then(layout, () => undefined)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver?.disconnect()
      hero.removeEventListener('pointerdown', onPress)
      window.removeEventListener('resize', layout)
    }
  }, [area])

  return <canvas ref={ref} id={id} aria-hidden="true" />
}
