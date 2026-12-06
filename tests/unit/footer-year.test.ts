import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SiteFooter } from '../../components/footer/site-footer'

// Plan fix F10: both © lines take their year from the date the page is built, never from a typed number.
// design/footer.html has "2026" typed in; the site must not, or the footer would say 2026 for ever.
// The clock is faked here so the test says the same thing in any year.

afterEach(() => {
  vi.useRealTimers()
})

function footerAt(date: string) {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(date))
  return renderToStaticMarkup(createElement(SiteFooter))
}

describe('the years in the footer', () => {
  it.each(['2026-12-05T10:00:00+05:30', '2027-01-01T00:30:00+05:30', '2031-06-15T12:00:00Z'])('are %s\'s year on every © line', (date) => {
    const year = String(new Date(date).getFullYear())
    const html = footerAt(date)
    expect(html).toContain(`© ${year} Thriveni</span>`) // the short line
    expect(html).toContain(`aria-label="Thriveni. © ${year} Thriveni enterprise all rights reserved"`) // the drawing's label
    expect(html).toContain(`<small>© ${year} Thriveni enterprise all rights reserved</small>`) // the plain word for JavaScript off
    expect(html.match(/©/g)).toHaveLength(3)
  })

  it('keeps the rest of the wording and casing exactly as the design has it', () => {
    const html = footerAt('2026-12-05T10:00:00+05:30')
    expect(html).toContain('Thriveni enterprise all rights reserved') // lower-case "enterprise", as in the design
    expect(html).toContain('<span class="bn-full">Thriveni Enterprise</span><span class="bn-short">Thriveni</span>')
  })
})
