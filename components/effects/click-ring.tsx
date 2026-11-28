'use client'

import React, { useEffect, useRef } from 'react'

export const ClickRing: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let rr = -1
    let rcx = 0
    let rcy = 0

    const updateSize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = parent.clientWidth
      const h = parent.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.font = '500 11px "IBM Plex Mono", monospace'
      ctx.textBaseline = 'top'
    }

    updateSize()
    window.addEventListener('resize', updateSize)

    const paint = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      if (rr < 0) return
      const n = Math.max(10, Math.round(rr * 0.5))
      const opacity = Math.max(0, 1 - Math.pow(rr / 200, 2.4))
      ctx.fillStyle = `rgba(15, 29, 24, ${opacity.toFixed(2)})`

      const cw = 7
      const ch = 12

      for (let j = 0; j < n; j++) {
        const an = (j / n) * 6.2832
        const px = Math.round((rcx + Math.cos(an) * rr) / cw) * cw
        const py = Math.round((rcy + Math.sin(an) * rr) / ch) * ch
        ctx.fillText('+', px, py)
        ctx.fillText('+', px + 0.5, py)
      }
    }

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, .ly') || window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
        return
      }
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      rcx = e.clientX - rect.left
      rcy = e.clientY - rect.top
      rr = 0

      let lastTime = performance.now()
      const animateRing = (currentTime: number) => {
        const delta = currentTime - lastTime
        lastTime = currentTime
        // Speed scaling (F7: ~420ms duration to reach radius 200)
        rr += (200 / 420) * delta
        paint()
        if (rr < 200) {
          animationId = requestAnimationFrame(animateRing)
        } else {
          rr = -1
          paint()
        }
      }
      animationId = requestAnimationFrame(animateRing)
    }

    const parent = canvas.parentElement
    if (parent) {
      parent.addEventListener('pointerdown', handlePointerDown)
    }

    return () => {
      window.removeEventListener('resize', updateSize)
      if (parent) {
        parent.removeEventListener('pointerdown', handlePointerDown)
      }
      cancelAnimationFrame(animationId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  )
}
