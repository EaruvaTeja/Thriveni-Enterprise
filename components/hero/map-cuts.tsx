'use client'

import React, { useEffect, useRef, useState } from 'react'

// Places the eraser, the Pause button and the cut-outs in the hero, as design/hero.html does
// (its place(), placeMotion() and cuts()). Cut-outs are blank rectangles behind text controls,
// so no contour line crosses a control. Plan 9.4.

const PAD = 3
const CONTROLS = '.btn,.cmd,.pill,.burger,.tab,.mo,.dock p strong,.dock p span'

interface Cut {
  key: number
  left: number
  top: number
  width: number
  height: number
  radius: string
}

export const MapCuts: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [cuts, setCuts] = useState<Cut[]>([])

  useEffect(() => {
    const hero = ref.current?.closest<HTMLElement>('#home')
    const stage = document.getElementById('stagebox')
    const eraser = document.getElementById('eraser')
    const motion = document.getElementById('motion')
    if (!hero || !stage || !eraser || !motion) return

    const relative = (el: Element) => {
      const h = hero.getBoundingClientRect()
      const r = el.getBoundingClientRect()
      return { x: r.left - h.left, y: r.top - h.top, w: r.width, h: r.height }
    }

    // Keeps Pause/Play under the "Accounts" label. Beside the ledger on small screens,
    // where the labels are hidden. Only the position: the button's behaviour is in T3.2.2.
    const placeMotion = () => {
      const w = stage.clientWidth
      const h = stage.clientHeight
      const s = Math.min(w / 760, h / 560)
      const small = window.matchMedia('(max-width:900px)').matches
      const x = (w - 760 * s) / 2 + (small ? 556 : 584) * s
      const y = (h - 560 * s) / 2 + (small ? 482 : 458) * s
      const label = motion.querySelector<HTMLElement>('b')
      const labelLeft = label ? label.offsetLeft : 0
      motion.style.left = `${Math.min(x - labelLeft, w - motion.offsetWidth - 4)}px`
      motion.style.top = `${y - motion.offsetHeight / 2}px`
    }

    const layout = () => {
      const r = relative(stage)
      eraser.style.left = `${r.x}px`
      eraser.style.top = `${r.y}px`
      eraser.style.width = `${r.w}px`
      eraser.style.height = `${r.h}px`
      eraser.style.visibility = 'visible'
      placeMotion()

      const next: Cut[] = []
      hero.querySelectorAll<HTMLElement>(CONTROLS).forEach((el) => {
        const c = relative(el)
        if (!c.w || !c.h) return
        const br = parseFloat(getComputedStyle(el).borderRadius) || 6
        next.push({
          key: next.length,
          left: c.x - PAD,
          top: c.y - PAD,
          width: c.w + 2 * PAD,
          height: c.h + 2 * PAD,
          radius: br >= 20 ? '999px' : `${br + PAD}px`,
        })
      })
      setCuts(next)
    }

    layout()
    window.addEventListener('resize', layout)
    window.addEventListener('hero:layout', layout) // a tab changes the description's size
    const observer = new ResizeObserver(layout)
    observer.observe(hero)
    observer.observe(stage)
    void document.fonts?.ready.then(layout)

    return () => {
      window.removeEventListener('resize', layout)
      window.removeEventListener('hero:layout', layout)
      observer.disconnect()
    }
  }, [])

  return (
    <div id="cuts" ref={ref}>
      {cuts.map((c) => (
        <i
          key={c.key}
          className="cut"
          style={{ left: c.left, top: c.top, width: c.width, height: c.height, borderRadius: c.radius }}
        />
      ))}
    </div>
  )
}
