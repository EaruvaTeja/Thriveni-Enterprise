'use client'

import { useEffect } from 'react'
import { KEYS, STACK } from '@/lib/iso'
import { serviceByIsoKey } from '@/content/services'

// Port of the design script (design/hero.html, plan 7.1 item 6, 9.2, 9.3 and 9.6): the layer
// pick() with its tab, layer and sun listeners, Pause/Play, and the step strip. It moves and
// highlights what the server rendered; it draws nothing. Timers and animation stop while the
// tab is hidden or the hero is off screen (fix F8). Everything is removed on unmount.

const STAGE_KEYS = [...STACK, 'web', 'sun'] as const
const LAYOUT_EVENT = 'hero:layout' // the cut-outs and the Pause position follow (map-cuts.tsx)

export function HeroMotion(): null {
  useEffect(() => {
    const hero = document.getElementById('home')
    const desc = document.getElementById('desc')
    const motion = document.getElementById('motion')
    const strip = document.getElementById('steps')
    const track = strip?.querySelector<HTMLElement>('.track')
    if (!hero || !desc || !motion || !strip || !track) return

    const stageGroup = (key: string) => document.querySelector<SVGGElement>(`#house .ly[data-k="${key}"]`)
    const eraserGroup = (key: string) => document.querySelector<SVGGElement>(`#eraser .ly[data-k="${key}"]`)
    const G: Record<string, SVGGElement> = {}
    const E: Record<string, SVGGElement> = {}
    for (const k of STAGE_KEYS) {
      const g = stageGroup(k)
      const e = eraserGroup(k)
      if (!g || !e) return
      G[k] = g
      E[k] = e
    }
    const house = document.getElementById('house')
    const eraser = document.getElementById('eraser')
    const tabs = Array.from(hero.querySelectorAll<HTMLButtonElement>('.tab'))
    const items = Array.from(strip.querySelectorAll<HTMLLIElement>('li'))

    const reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches
    let mo = !reduce // motion on: the Pause/Play state
    let auto = !reduce // the auto-cycle; a visitor's choice switches it off
    let cur = -1
    let onScreen = true
    let step = 0
    let held = false

    const visible = () => onScreen && !document.hidden

    // Bobbing stops with the motion control, and also while the hero is not visible (F8).
    const applyMotion = () => {
      const running = mo && visible()
      house?.classList.toggle('nomo', !running)
      eraser?.classList.toggle('nomo', !running)
    }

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

      const { name, line } = serviceByIsoKey(key)
      const strong = document.createElement('strong')
      strong.textContent = name
      const span = document.createElement('span')
      span.textContent = line
      desc.replaceChildren(strong, span)
      sync()
      window.dispatchEvent(new Event(LAYOUT_EVENT))
    }

    // The track ends at the middle of the current step's circle, in pixels (design go()).
    const go = (n: number) => {
      step = n
      items.forEach((l, j) => {
        l.classList.toggle('on', j === n)
        l.classList.toggle('done', j < n)
      })
      const circle = items[n].querySelector('b')
      if (!circle) return
      const d = circle.getBoundingClientRect()
      track.style.width = `${d.left + d.width / 2 - strip.getBoundingClientRect().left}px`
    }

    const showLabel = () => {
      const b = motion.querySelector<HTMLElement>('b')
      const word = mo ? 'Pause' : 'Play'
      if (b) b.textContent = word
      motion.classList.toggle('play', !mo)
      motion.setAttribute('aria-label', `${word} animation`)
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

    // Pause/Play: stops the auto-cycle, the bobbing and the steps (design click handler).
    listen(motion, 'click', () => {
      mo = !mo
      auto = mo
      applyMotion()
      showLabel()
      window.dispatchEvent(new Event(LAYOUT_EVENT))
    })

    items.forEach((l, n) => {
      listen(l, 'pointerenter', () => {
        held = true
        go(n)
      })
      listen(l, 'pointerleave', () => {
        held = false
      })
    })

    const onResize = () => go(step)
    listen(window, 'resize', onResize)
    listen(document, 'visibilitychange', applyMotion)
    // Fonts change the text width, so the track is measured again once they are ready.
    void document.fonts?.ready.then(() => go(step))

    // The design starts on Construction after 450 ms (at once with reduced motion).
    // A visitor's choice made before that wins, so the start is skipped then.
    const start = window.setTimeout(() => {
      if (auto) pick(1, false)
    }, reduce ? 0 : 450)
    const cycle = window.setInterval(() => {
      if (auto && visible()) pick((cur + 1) % KEYS.length, false)
    }, 5200)
    const stepper = window.setInterval(() => {
      if (mo && !held && visible()) go((step + 1) % items.length)
    }, 2600)

    const watcher = new IntersectionObserver((entries) => {
      onScreen = entries.some((e) => e.isIntersecting)
      applyMotion()
    })
    watcher.observe(hero)

    applyMotion()
    showLabel()
    go(0)

    return () => {
      window.clearTimeout(start)
      window.clearInterval(cycle)
      window.clearInterval(stepper)
      watcher.disconnect()
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn)
    }
  }, [])

  return null
}
