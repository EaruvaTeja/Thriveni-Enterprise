import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { SiteFooter } from '../../components/footer/site-footer'

// Plan fix F10: both © lines take their year from the date the page is built, never from a typed number.
// design/footer.html has "2026" typed in; the site must not, or the footer would say 2026 for ever.
// The clock is faked here so the test says the same thing in any year.

// F5 fix: the expected years are written out, and the time zone is pinned to India (the business's zone),
// so the test does not depend on the machine it runs on. The component reads the year on the visitor's clock;
// pinning here makes the literal years below the right answer everywhere.
process.env.TZ = 'Asia/Kolkata'

afterEach(() => {
  vi.useRealTimers()
})

function footerAt(date: string) {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(date))
  return renderToStaticMarkup(createElement(SiteFooter))
}

describe('the years in the footer', () => {
  it.each([
    ['2026-12-05T10:00:00+05:30', '2026'],
    ['2027-01-01T00:30:00+05:30', '2027'], // 31 Dec 2026 19:00 UTC: the IST year is already 2027
    ['2031-06-15T12:00:00Z', '2031'],
  ])('show %s as %s on every © line', (date, year) => {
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
