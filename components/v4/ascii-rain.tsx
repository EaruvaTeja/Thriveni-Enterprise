'use client'

import { useEffect, useRef } from 'react'

// Slow ASCII rain behind the "Tell us what you need" band (final About design).
// Paused while off screen, still when reduced motion is on.

const CHARS = ".,:;'`|+*-"
const FONT_PX = 15
const TAIL = 7

type Drop = { y: number; s: number; t: number }

export function AsciiRain() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const g = canvas?.getContext('2d')
    if (!canvas || !g) return
    const reduced = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let W = 0
    let H = 0
    let cols: Drop[] = []
    let tick = 0
    let raf = 0
    let last = 0
    let resizeTimer = 0
    let lastWidth = window.innerWidth
    const seed = (): Drop => ({ y: Math.random() * H, s: 16 + Math.random() * 30, t: 3 + Math.floor(Math.random() * 5) })

    const draw = () => {
      g.clearRect(0, 0, W, H)
      cols.forEach((d, i) => {
        for (let k = 0; k < TAIL; k++) {
          const y = d.y - k * FONT_PX
          if (y < -FONT_PX || y > H) continue
          g.fillStyle = `rgba(98,206,143,${(k ? 0.42 : 0.95) * (1 - k / TAIL)})`
          g.fillText(CHARS[(i * 5 + k * 3 + (tick >> d.t)) % CHARS.length], i * FONT_PX, y)
        }
      })
    }
    const size = () => {
      const r = canvas.getBoundingClientRect()
      const d = Math.min(window.devicePixelRatio || 1, 2)
      W = r.width
      H = r.height
      canvas.width = Math.round(W * d)
      canvas.height = Math.round(H * d)
      g.setTransform(d, 0, 0, d, 0, 0)
      g.font = `500 ${FONT_PX}px "IBM Plex Mono",ui-monospace,monospace`
      g.textBaseline = 'top'
      cols = Array.from({ length: Math.ceil(W / FONT_PX) }, seed)
      draw()
    }
    const frame = (t: number) => {
      const dt = Math.min(0.05, Math.max(0, (t - last) / 1000 || 0))
      last = t
      tick++
      cols.forEach((d) => {
        d.y += d.s * dt
        if (d.y - TAIL * FONT_PX > H) {
          Object.assign(d, seed())
          d.y = -Math.random() * H * 0.4
        }
      })
      draw()
      raf = requestAnimationFrame(frame)
    }
    const watcher = new IntersectionObserver((entries) => {
      // act on the newest notice (the last entry), not the first one that came in
      const e = entries[entries.length - 1]
      if (!e) return
      if (e.isIntersecting && !reduced) {
        if (!raf) {
          last = performance.now()
          raf = requestAnimationFrame(frame)
        }
      } else {
        cancelAnimationFrame(raf)
        raf = 0
      }
    })
    watcher.observe(canvas)
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(() => {
        if (Math.abs(window.innerWidth - lastWidth) > 1) {
          lastWidth = window.innerWidth
          size()
        }
      }, 200)
    }
    window.addEventListener('resize', onResize)
    size()
    document.fonts?.ready.then(size)
    return () => {
      watcher.disconnect()
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas className="rain" ref={ref} aria-hidden="true" />
}
