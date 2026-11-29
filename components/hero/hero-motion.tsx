'use client'

import { useEffect } from 'react'
import { KEYS, LAYER_INFOS, STACK } from '@/lib/iso'

// Port of the design script's pick(), tab, layer and sun listeners, and its timers
// (design/hero.html, plan 7.1 item 6 and 9.2). It moves and highlights the drawing that the
// server rendered; it does not draw anything. Pause/Play and the step strip come in T3.2.2.

const STAGE_KEYS = [...STACK, 'web', 'sun'] as const
const PICK_EVENT = 'hero:layout' // the cut-outs follow the description text (map-cuts.tsx)

export function HeroMotion(): null {
  useEffect(() => {
    const hero = document.getElementById('home')
    const desc = document.getElementById('desc')
    if (!hero || !desc) return

    const stageGroup = (key: string) =>
      document.querySelector<SVGGElement>(`#house .ly[data-k="${key}"]`)
    const eraserGroup = (key: string) =>
      document.querySelector<SVGGElement>(`#eraser .ly[data-k="${key}"]`)
    const G: Record<string, SVGGElement> = {}
    const E: Record<string, SVGGElement> = {}
    for (const k of STAGE_KEYS) {
      const g = stageGroup(k)
      const e = eraserGroup(k)
      if (!g || !e) return
      G[k] = g
      E[k] = e
    }
    const tabs = Array.from(hero.querySelectorAll<HTMLButtonElement>('.tab'))

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let auto = !reduce
    let cur = -1

    const setLayer = (el: SVGGElement, transform: string, selected: boolean) => {
      el.style.transform = transform
      el.classList.toggle('on', selected)
      el.classList.toggle('dim', !selected)
    }

    // The eraser copies the stage's transforms, as the design's sync() does.
    const sync = () => {
      for (const k of STAGE_KEYS) E[k].style.transform = G[k].style.transform
    }

    const pick = (n: number, user: boolean) => {
      if (user) auto = false
      if (n === cur) return
      cur = n
      const key = KEYS[n]
      const ai = STACK.indexOf(key)
      STACK.forEach((k, j) => {
        setLayer(G[k], `translateY(${-j * 20 - (ai >= 0 && j > ai ? 50 : 0)}px)`, k === key)
      })
      setLayer(G.web, `translateY(${key === 'web' ? -30 : -6}px)`, key === 'web')
      setLayer(G.sun, `translateY(${key === 'solar' ? -30 : -6}px)`, key === 'solar')
      tabs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === n)))

      const [name, line] = LAYER_INFOS[key]
      const strong = document.createElement('strong')
      strong.textContent = name
      const span = document.createElement('span')
      span.textContent = line
      desc.replaceChildren(strong, span)
      sync()
      window.dispatchEvent(new Event(PICK_EVENT))
    }

    const listeners: Array<[EventTarget, string, EventListener]> = []
    const listen = (target: EventTarget, type: string, fn: EventListener) => {
      target.addEventListener(type, fn)
      listeners.push([target, type, fn])
    }

    tabs.forEach((b, n) => {
      listen(b, 'pointerenter', (e) => {
        if ((e as PointerEvent).pointerType === 'mouse') pick(n, true)
      })
      listen(b, 'focus', () => pick(n, true))
      listen(b, 'click', () => pick(n, true))
    })

    for (const k of KEYS) {
      const n = KEYS.indexOf(k)
      listen(G[k], 'pointerenter', (e) => {
        if ((e as PointerEvent).pointerType === 'mouse') pick(n, true)
      })
      listen(G[k], 'click', () => pick(n, true))
    }
    // The sun belongs to Solar.
    listen(G.sun, 'pointerenter', (e) => {
      if ((e as PointerEvent).pointerType === 'mouse') pick(0, true)
    })
    listen(G.sun, 'click', () => pick(0, true))

    // The design starts on Construction after 450 ms (at once with reduced motion).
    // A visitor's choice made before that wins, so the start is skipped then.
    const start = window.setTimeout(() => {
      if (auto) pick(1, false)
    }, reduce ? 0 : 450)
    const cycle = window.setInterval(() => {
      if (auto && !document.hidden) pick((cur + 1) % KEYS.length, false)
    }, 5200)

    return () => {
      window.clearTimeout(start)
      window.clearInterval(cycle)
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn)
    }
  }, [])

  return null
}
