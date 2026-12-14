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
    // F19.4: other pages have the header only (no copy button, and the page-top wrapper instead of the hero).
    if (!hero || !pill || !ind || !burger || !sheet) return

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
    // The section in view keeps its highlight when the pointer or focus leaves the links (8.2).
    let current: HTMLElement | null = null
    const restore = () => {
      if (current) slide(current)
      else ind.style.opacity = '0'
    }
    listen(pill, 'pointerleave', restore)
    listen(pill, 'focusout', restore)
    const pillLinks = [...pill.querySelectorAll<HTMLElement>('a')]
    let inView: string | null = null
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inView = e.target.id
          else if (inView === e.target.id) inView = null
        }
        const link = pillLinks.find((a) => a.getAttribute('href') === (inView ? `#${inView}` : '')) ?? null
        current = link
        pillLinks.forEach((a) => a.removeAttribute('aria-current'))
        if (link) link.setAttribute('aria-current', 'true')
        restore()
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    document.querySelectorAll('#services, #pricing, #about, #contact').forEach((el) => sectionObserver.observe(el))

    // Sticky bar (8.2): fixed after the hero's top 160 px leave the screen; hides going down,
    // shows going up. It never hides while a link has focus or the menu is open.
    const navbar = document.querySelector<HTMLElement>('.navbar')
    let lastY = window.scrollY
    let frame = 0
    const updateBar = () => {
      frame = 0
      if (!navbar) return
      const y = window.scrollY
      const stuck = hero.dataset.page !== undefined ? window.scrollY > 160 : hero.getBoundingClientRect().top <= -160
      navbar.toggleAttribute('data-stuck', stuck)
      const busy = sheet.classList.contains('open') || navbar.contains(document.activeElement)
      if (!stuck || busy) navbar.removeAttribute('data-hidden')
      else if (y > lastY + 2) navbar.setAttribute('data-hidden', '')
      else if (y < lastY - 2) navbar.removeAttribute('data-hidden')
      lastY = y
    }
    listen(window, 'scroll', () => {
      if (!frame) frame = window.requestAnimationFrame(updateBar)
    })
    updateBar()

    // Menu (F12): closes on a link, on Escape and on a tap outside, and focus goes back to the
    // menu button after a link or Escape. preventScroll keeps the page at the section just followed.
    const setMenu = (open: boolean) => {
      sheet.classList.toggle('open', open)
      burger.setAttribute('aria-expanded', String(open))
    }
    listen(burger, 'click', () => setMenu(!sheet.classList.contains('open')))
    listen(sheet, 'click', () => {
      setMenu(false)
      // The link's own navigation runs after this click, so focus is set once it has finished.
      later(0, () => burger.focus({ preventScroll: true }))
    })
    listen(window, 'keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape' && sheet.classList.contains('open')) {
        setMenu(false)
        burger.focus({ preventScroll: true })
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
    const copyLabel = copy?.textContent ?? 'Copy'
    const done = (ok: boolean) => {
      if (copy) copy.textContent = ok ? 'Copied' : 'Failed'
      later(COPIED_MS, () => {
        if (copy) copy.textContent = copyLabel
      })
    }
    // Clipboard API when the page is secure; otherwise a hidden textarea (older phones, plain http).
    const fallback = () => {
      const ta = document.createElement('textarea')
      ta.value = PHONE_DISPLAY
      ta.setAttribute('readonly', '')
      ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'
      document.body.appendChild(ta)
      ta.select()
      ta.setSelectionRange(0, PHONE_DISPLAY.length)
      let ok = false
      try {
        ok = document.execCommand('copy')
      } catch {
        ok = false
      }
      ta.remove()
      done(ok)
    }
    if (copy) listen(copy, 'click', () => {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(PHONE_DISPLAY).then(() => done(true), fallback)
      } else fallback()
    })

    return () => {
      sectionObserver.disconnect()
      if (frame) window.cancelAnimationFrame(frame)
      for (const id of timers) window.clearTimeout(id)
      timers.clear()
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn)
    }
  }, [])

  return null
}
