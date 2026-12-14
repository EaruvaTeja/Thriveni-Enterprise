'use client'

import { useEffect, useRef } from 'react'

// The ring of dark "+" characters that grows from a press. It follows the click effect of
// design/footer.html and design/hero.html line by line (both files use the same code):
//  - 25 animation frames, `radius += max / 25` on each one;
//  - the first increment is painted at once, inside the press handler;
//  - a press while a ring is growing moves the origin and starts the radius again, without a
//    second loop and without an immediate paint;
//  - presses on links and buttons do not start a ring.
// Not shown with reduced motion. Used by the hero and by the footer (plan section 5).
// `area` is the section whose presses start the ring; the canvas sits inside it.

const CW = 7 // grid cell, px
const CH = 12
const FRAMES = 25
const INK = '15, 29, 24'
const FALLBACK_FAMILY = '"IBM Plex Mono", ui-monospace, Menlo, monospace'

/** The mono family that next/font really loaded. A canvas cannot read CSS variables, so read it here. */
function monoFamily(): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--mono').trim()
  return value || FALLBACK_FAMILY
}

export function ClickRing({ id = 'ascii', area = '#home' }: { id?: string; area?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const hero = canvas?.closest<HTMLElement>(area) ?? canvas?.parentElement
    const ctx = canvas?.getContext('2d')
    if (!canvas || !hero || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion:reduce)')
    let width = 0
    let height = 0
    let origin = { x: 0, y: 0 }
    let radius = -1 // -1 means no ring is showing
    let ringMax = 120 // 84 on phones up to 130 on desktop, set by layout()
    let frame = 0
    let family = monoFamily()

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

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      ringMax = Math.round(Math.min(130, Math.max(84, width * 0.13)))
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = `500 11px ${family}`
      ctx.textBaseline = 'top'
      paint()
    }

    const go = () => {
      radius += ringMax / FRAMES
      paint()
      if (radius < ringMax) {
        frame = requestAnimationFrame(go)
      } else {
        radius = -1
        frame = 0
        paint()
      }
    }

    const onPress = (e: PointerEvent) => {
      if ((e.target as Element).closest('a,button,.ly') || reducedMotion.matches) return
      const box = hero.getBoundingClientRect()
      const running = radius >= 0
      origin = { x: e.clientX - box.left, y: e.clientY - box.top }
      radius = 0
      if (!running) go()
    }

    // Redraw when the canvas changes size without a window resize (the footer grows when its word is built).
    const onBoxChange = () => {
      if (canvas.clientWidth !== width || canvas.clientHeight !== height) layout()
    }
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(onBoxChange)

    layout()
    hero.addEventListener('pointerdown', onPress)
    window.addEventListener('resize', layout)
    observer?.observe(hero)

    // Ask for the mono face with the character the ring draws, then lay out again once it is there.
    // A failed font load must not surface as a page error.
    let alive = true
    void document.fonts?.load(`500 11px ${family}`, '+').then(
      () => {
        if (!alive) return
        family = monoFamily()
        layout()
      },
      () => undefined,
    )

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      radius = -1
      hero.removeEventListener('pointerdown', onPress)
      window.removeEventListener('resize', layout)
      observer?.disconnect()
    }
  }, [area])

  return <canvas ref={ref} id={id} aria-hidden="true" />
}
