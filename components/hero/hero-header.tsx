'use client'

import { useEffect } from 'react'
import { PHONE_DISPLAY } from '@/content/site'

// Port of the design script's header parts (design/hero.html, plan 8.2 and fix F12): the sliding
// highlight under the links, the menu button and its sheet, the press ripple and Copy → Copied.
// Listeners and timers are removed on unmount.

const RIPPLE_MS = 650
const COPIED_MS = 1600

export function HeroHeader(): null {
  useEffect(() => {
    const hero = document.getElementById('home')
    const pill = document.getElementById('pill')
    const ind = document.getElementById('ind')
    const burger = document.getElementById('burger')
    const sheet = document.getElementById('sheet')
    const copy = document.getElementById('copy')
    if (!hero || !pill || !ind || !burger || !sheet || !copy) return

    const listeners: Array<[EventTarget, string, EventListener]> = []
    const listen = (target: EventTarget, type: string, fn: EventListener) => {
      target.addEventListener(type, fn)
      listeners.push([target, type, fn])
    }
    const timers = new Set<number>()
    const later = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        timers.delete(id)
        fn()
      }, ms)
      timers.add(id)
    }

    // The white highlight slides under the link that has the pointer or the keyboard.
    const slide = (a: HTMLElement) => {
      if (ind.style.opacity !== '1') {
        ind.style.transition = 'none'
        ind.style.width = `${a.offsetWidth}px`
        ind.style.transform = `translateX(${a.offsetLeft}px)`
        ind.getBoundingClientRect() // apply the position before the slide starts
        ind.style.transition = ''
      }
      ind.style.opacity = '1'
      ind.style.width = `${a.offsetWidth}px`
      ind.style.transform = `translateX(${a.offsetLeft}px)`
    }
    pill.querySelectorAll<HTMLElement>('a').forEach((a) => {
      listen(a, 'pointerenter', () => slide(a))
      listen(a, 'focus', () => slide(a))
    })
    listen(pill, 'pointerleave', () => {
      ind.style.opacity = '0'
    })
    listen(pill, 'focusout', () => {
      ind.style.opacity = '0'
    })

    // Menu: closes on a link, on Escape and on a tap outside (F12). Escape returns focus to the
    // button; a followed link moves on to its section, so focus is not forced back to the button.
    const setMenu = (open: boolean) => {
      sheet.classList.toggle('open', open)
      burger.setAttribute('aria-expanded', String(open))
    }
    listen(burger, 'click', () => setMenu(!sheet.classList.contains('open')))
    listen(sheet, 'click', () => setMenu(false))
    listen(window, 'keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape' && sheet.classList.contains('open')) {
        setMenu(false)
        burger.focus()
      }
    })
    listen(document, 'pointerdown', (e) => {
      const target = e.target as Node
      if (sheet.classList.contains('open') && !sheet.contains(target) && !burger.contains(target)) {
        setMenu(false)
      }
    })

    // A press ripple from the press point on buttons, tabs and pill links inside the hero.
    listen(hero, 'pointerdown', (e) => {
      const pointer = e as PointerEvent
      const target = (pointer.target as Element).closest<HTMLElement>('.btn,.tab,.pill a')
      if (!target || !hero.contains(target)) return
      const box = target.getBoundingClientRect()
      const size = Math.max(box.width, box.height) * 2
      const dot = document.createElement('span')
      dot.className = 'rp'
      dot.style.cssText = `width:${size}px;height:${size}px;left:${pointer.clientX - box.left - size / 2}px;top:${pointer.clientY - box.top - size / 2}px`
      target.appendChild(dot)
      later(RIPPLE_MS, () => dot.remove())
    })

    // Copy: the phone number goes to the clipboard; the label reads "Copied" for a moment.
    const copyLabel = copy.textContent ?? 'Copy'
    const done = () => {
      copy.textContent = 'Copied'
      later(COPIED_MS, () => {
        copy.textContent = copyLabel
      })
    }
    listen(copy, 'click', () => {
      if (navigator.clipboard) navigator.clipboard.writeText(PHONE_DISPLAY).then(done, done)
      else done()
    })

    return () => {
      for (const id of timers) window.clearTimeout(id)
      timers.clear()
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn)
    }
  }, [])

  return null
}
