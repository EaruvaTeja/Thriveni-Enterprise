'use client'

import { useEffect, useRef } from 'react'

// The ring of dark "+" characters that grows from a press (design/hero.html, plan 9.5).
// Driven by time (fix F7): it reaches its full size in 420 ms on any screen rate.
// Not shown with reduced motion. Used by the hero and by the footer (plan section 5).
// `area` is the section whose presses start the ring; the canvas sits inside it.

const CW = 7 // grid cell, px
const CH = 12
const RING_MS = 420
const RING_MAX = 200 // radius, px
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
    let startedAt = 0
    let radius = -1 // -1 means no ring is showing
    let frame = 0
    let running = false

    const paint = () => {
      ctx.clearRect(0, 0, width, height)
      if (radius < 0) return
      const n = Math.max(10, Math.round(radius * 0.5))
      ctx.fillStyle = `rgba(${INK}, ${(1 - Math.pow(radius / RING_MAX, 2.4)).toFixed(2)})`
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
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = '500 11px "IBM Plex Mono", monospace'
      ctx.textBaseline = 'top'
      paint()
    }

    const step = (now: number) => {
      radius = Math.min(RING_MAX, ((now - startedAt) / RING_MS) * RING_MAX)
      if (radius >= RING_MAX) {
        radius = -1
        running = false
        paint()
        return
      }
      paint()
      frame = requestAnimationFrame(step)
    }

    const onPress = (e: PointerEvent) => {
      if ((e.target as Element).closest('a,button,.ly')) return
      const box = hero.getBoundingClientRect()
      origin = { x: e.clientX - box.left, y: e.clientY - box.top }
      startedAt = performance.now()
      radius = 0
      paint()
      if (!running) {
        running = true
        frame = requestAnimationFrame(step)
      }
    }

    layout()
    hero.addEventListener('pointerdown', onPress)
    window.addEventListener('resize', layout)
    void document.fonts?.ready.then(layout, () => undefined) // a failed font load must not surface as a page error

    return () => {
      cancelAnimationFrame(frame)
      running = false
      hero.removeEventListener('pointerdown', onPress)
      window.removeEventListener('resize', layout)
    }
  }, [area])

  return <canvas ref={ref} id={id} aria-hidden="true" />
}
