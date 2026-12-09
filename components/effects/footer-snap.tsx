'use client'

import { useLayoutEffect, useRef } from 'react'

// F8.8: the footer's click ring is drawn from the footer's own pixel grid. On the built page the footer top is
// often fractional (the page above it is sized in rem, so its height is e.g. 9812.46875 px at 1024 px wide), and a
// press at a whole-pixel point lands at a different place inside the footer than the same press in the design file,
// where the footer top is 0. This empty spacer, placed between <main> and the footer, adds the fraction the footer
// needs so its top lands on a whole pixel (less than 1 px). The footer itself is not changed.
// It is measured before paint (useLayoutEffect), so the page never shows the unsnapped position. It runs again when
// <main> changes size (text reflow, fonts, the viewport width) and on resize. Renders nothing visible.
export function FooterSnap() {
  const spacer = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const el = spacer.current
    const main = document.getElementById('main')
    const footer = document.getElementById('site-footer')
    if (!el || !footer) return

    const snap = () => {
      el.style.height = '0px' // measure the footer without the spacer
      const top = footer.getBoundingClientRect().top + window.scrollY
      const rest = top - Math.floor(top)
      el.style.height = rest === 0 ? '0px' : `${1 - rest}px`
    }

    snap()
    const observer = new ResizeObserver(snap)
    if (main) observer.observe(main)
    window.addEventListener('resize', snap)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', snap)
    }
  }, [])

  return <div ref={spacer} className="foot-snap" aria-hidden="true" />
}
