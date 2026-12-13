import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { solarConfig as real } from '../../content/solar'

// T19.2 (plan 11.3): the calculator's savings, bill input and government panel appear only when the client has
// confirmed the tariff and the subsidy. Both states are rendered here from the same component; the ON state is made
// by mocking the content module, never by changing the flags in content/solar.ts (Teja alone does that).

async function render(flags: { tariffVerified: boolean; subsidyVerified: boolean }, now = new Date('2026-12-07T12:00:00+05:30')) {
  vi.resetModules()
  // F2 fix: the subsidy panel closes on 31 March 2027. Pin the clock so the tests do not change over time.
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(now)
  vi.doMock('@/content/solar', async (orig) => {
    const actual = await orig<typeof import('../../content/solar')>()
    return { ...actual, solarConfig: { ...actual.solarConfig, ...flags } }
  })
  // The subsidy panel depends on today's date, so the page decides it in the browser (the server snapshot is "closed").
  // Use the browser's snapshot here, as a visitor's page would.
  vi.doMock('react', async (orig) => {
    const actual = await orig<typeof import('react')>()
    return {
      ...actual,
      useSyncExternalStore: (_subscribe: unknown, getSnapshot: () => unknown) => getSnapshot(),
    }
  })
  const { CalculatorSection } = await import('../../components/sections/calculator')
  return renderToStaticMarkup(createElement(CalculatorSection))
}

afterEach(() => {
  vi.useRealTimers()
  vi.doUnmock('@/content/solar')
  vi.doUnmock('react')
})

describe('the shipped settings', () => {
  it('have the tariff and the subsidy confirmed by Teja, with no checked-on date', () => {
    expect(real.tariffVerified).toBe(true)
    expect(real.subsidyVerified).toBe(true)
    expect(real.subsidyCheckedOn).toBeNull()
  })

  it('carry their verification dates, the tariff year and the official sources (report of 8 December 2026)', () => {
    expect(real.tariffVerifiedAt).toBe('2026-12-08')
    expect(real.tariffValidFrom).toBe('2026-04-01')
    expect(real.tariffValidThrough).toBe('2027-03-31')
    expect(real.tariffSource).toBe('https://tgsouthernpower.org/resources/PDF/Tariffs/69tarifffile.pdf')
    expect(real.subsidyVerifiedAt).toBe('2026-12-08')
    expect(real.subsidySource).toBe('https://pmsuryaghar.gov.in')
    expect(real.subsidyGuidelineSource).toMatch(/^https:\/\/mnre\.gov\.in\//)
  })
})

describe('the shipped page (the real settings, nothing mocked)', () => {
  it('shows the savings, the bill switch and the government panel, as in design/pricing.html', async () => {
    vi.resetModules()
    vi.doUnmock('@/content/solar')
    const { renderToStaticMarkup: render2 } = await import('react-dom/server')
    const { CalculatorSection } = await import('../../components/sections/calculator')
    const html = render2(createElement(CalculatorSection))
    expect(html).toContain('Energy charges now')
    expect(html).toContain('That saves about ₹1,790 a month, or ₹21,480 a year.')
    expect(html).toContain('Charges (₹)')
    expect(html).toContain('Government support')
  })
})

describe('the subsidy stops after its expiry date (F7)', () => {
  // Local-time dates, so the cut-off is the visitor's own midnight, as in lib/estimate.ts.
  it('shows the subsidy row and the government panel on 31 March 2027, and hides both from 1 April 2027', async () => {
    const lastDay = await render({ tariffVerified: true, subsidyVerified: true }, new Date(2027, 2, 31, 23, 0, 0))
    expect(lastDay).toContain('Central subsidy for eligible homes')
    expect(lastDay).toContain('id="gvh"')
    expect(lastDay).toContain('See government support')

    const after = await render({ tariffVerified: true, subsidyVerified: true }, new Date(2027, 3, 1, 0, 0, 0))
    expect(after).not.toContain('Central subsidy for eligible homes')
    expect(after).not.toContain('id="gvh"')
    expect(after).not.toContain('See government support')
    // The tariff year ends on the same day, so the savings go too.
    expect(after).not.toContain('Energy charges now')
  })

  it('shows the savings and the bill input only inside the tariff year (1 April 2026 to 31 March 2027)', async () => {
    // The opening tag of the "Charges (₹)" button: it is disabled outside the tariff year and enabled inside it.
    const billTag = (html: string) => {
      const at = html.indexOf('Charges (₹)')
      return html.slice(html.lastIndexOf('<button', at), at)
    }

    const before = await render({ tariffVerified: true, subsidyVerified: true }, new Date(2026, 2, 31, 12, 0, 0))
    expect(before).not.toContain('Energy charges now')
    expect(before).toContain('id="gvh"')
    expect(billTag(before)).toContain('disabled')

    const inside = await render({ tariffVerified: true, subsidyVerified: true }, new Date(2027, 2, 31, 12, 0, 0))
    expect(inside).toContain('Energy charges now')
    expect(billTag(inside)).not.toContain('disabled')
  })
})

describe('calculator with the tariff and the subsidy unverified (what the page shows if Teja turns the flags off)', () => {
  it('shows the size and the roof space but no savings, no bill input and no government panel', async () => {
    const html = await render({
      tariffVerified: false,
      subsidyVerified: false,
    })
    expect(html).toContain('Suggested system')
    expect(html).toContain('sq ft of roof')
    expect(html).not.toMatch(/saves about|Energy charges now|With solar/)
    // The switch is shown as in the design, and a home can enter its bill (no money figure is shown while unverified).
    expect(html).not.toMatch(/<button[^>]*disabled=""[^>]*>Charges \(₹\)<\/button>/)
    expect(html).toContain('>Units<')
    expect(html).not.toContain('id="gvh"')
    expect(html).not.toContain('Government support')
    expect(html).toContain('We will suggest a size for your roof.')
  })
})

describe('calculator with both confirmed (made by mocking the content module)', () => {
  it("shows the savings sentence, the bill toggle and the government panel, with the design's wording", async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('Charges (₹)')
    expect(html).toContain('Energy charges now')
    expect(html).toMatch(/That saves about ₹[\d,]+ a month, or ₹[\d,]+ a year\./)
    expect(html).toContain('id="gvh"')
    expect(html).toContain('Government support')
    // verbatim from design/pricing.html (F22: the loan point was removed on Teja's instruction, 13 December 2026)
    expect(html).not.toContain('Low-interest loans')
    expect(html).not.toContain('with no collateral')
    expect(html).toContain('We help with the application, approval and net metering')
    expect(html).toContain('Amounts can change, so check')
    expect(html).toContain('We will suggest a size and show what it could save.')
  })

  it("prints the design's exact figures for 300 units and 3 kW (the user's example)", async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('Energy charges now')
    expect(html).toContain('about ₹1,790')
    expect(html).toContain('With solar')
    expect(html).toContain('about ₹0')
    expect(html).toContain('That saves about ₹1,790 a month, or ₹21,480 a year.')
    expect(html).toContain('Central subsidy for eligible homes')
    expect(html).toContain('up to ₹78,000')
    expect(html).toContain('See government support')
    expect(html).toContain('Subsidy applies to eligible homes with a registered vendor.')
  })

  it('shows the tariff alone without the government panel, and the other way round', async () => {
    const tariffOnly = await render({
      tariffVerified: true,
      subsidyVerified: false,
    })
    expect(tariffOnly).toContain('Energy charges now')
    expect(tariffOnly).not.toContain('id="gvh"')
    expect(tariffOnly).not.toContain('See government support')
    const subsidyOnly = await render({
      tariffVerified: false,
      subsidyVerified: true,
    })
    expect(subsidyOnly).not.toContain('Energy charges now')
    expect(subsidyOnly).toContain('id="gvh"')
  })
})

describe('the checked-date note (F8.5, Teja decision 8 December 2026)', () => {
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  it('is shown under the calculator whatever the flags say', async () => {
    const { SOLAR_NOTES, solarConfig: config } = await import('../../content/solar')
    const [y, m, d] = config.infoCheckedOn.split('-').map(Number)
    const note = `Tariff and subsidy information last checked: ${d} ${MONTHS[m - 1]} ${y}`
    expect(SOLAR_NOTES.infoChecked).toBe(note)
    for (const flags of [
      { tariffVerified: true, subsidyVerified: true },
      { tariffVerified: false, subsidyVerified: false },
    ]) {
      expect(await render(flags)).toContain(note)
    }
  })

  it('the check date is a real calendar day in the form YYYY-MM-DD', async () => {
    const { solarConfig: config } = await import('../../content/solar')
    expect(config.infoCheckedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    const [y, m, d] = config.infoCheckedOn.split('-').map(Number)
    const back = new Date(y, m - 1, d)
    expect([back.getFullYear(), back.getMonth() + 1, back.getDate()]).toEqual([y, m, d])
  })
})

// F8.7 (Teja's corrections, 8 December 2026): the connection load is an optional input, empty at first, and only for a
// home when the savings show. It is a separate section ("Fixed monthly charge"), not part of the solar sizing.
describe('connection load section (F8.7)', () => {
  it('shows for a home in the shipped state, with an empty input and no invented amount', async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('data-deviation="fixed-charge"')
    expect(html).toContain('Fixed monthly charge')
    expect(html).toContain('Connection load (kW)')
    expect(html).toContain('placeholder="e.g. 2.0"')
    expect(html).toMatch(/<input[^>]*id="load-input"[^>]*value=""/)
    expect(html).toContain('Enter your connection load to estimate the fixed charge')
    expect(html).not.toContain('Fixed charge before solar')
    expect(html).not.toContain('Fixed charge with solar')
    expect(html).not.toContain('Billed load')
    expect(html).not.toContain('Fixed charge for')
  })

  it('states that the load is contracted load from the bill and not the solar size', async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('connected/contracted load shown on your electricity bill')
    expect(html).toContain('This is different from your monthly electricity units and solar system size.')
    expect(html).toContain('Contracted load')
  })

  it('states the official Rs 10 and Rs 50 rates for LT-I domestic', async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('₹10 per kW a month up to 800 units')
    expect(html).toContain('₹50 per kW a month')
  })

  it('does not reuse the class of the floating quick-links bar (the section must not be fixed to the screen)', async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).not.toMatch(/class="fc"/)
    expect(html).not.toMatch(/class="[^"]*\bfc\b[^"]*"/)
  })

  it('is not shown while the tariff is unconfirmed (F21 U-B04: Business mode is not tested here)', async () => {
    const unconfirmed = await render({ tariffVerified: false, subsidyVerified: false })
    expect(unconfirmed).not.toContain('data-deviation="fixed-charge"')
    expect(unconfirmed).not.toContain('Connection load (kW)')
  })

  it('labels the bill mode as energy charges, not a full bill', async () => {
    const html = await render({ tariffVerified: true, subsidyVerified: true })
    expect(html).toContain('Charges (₹)')
    expect(html).not.toContain('Bill in ₹')
    expect(html).toContain('Monthly electricity used')
  })
})
