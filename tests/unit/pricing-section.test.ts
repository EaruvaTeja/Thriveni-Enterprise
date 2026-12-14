import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Plan } from '../../content/pricing'

// The page ships with nothing confirmed, so the browser tests only ever see "Quote after a call".
// These tests render the section with confirmed plans (made-up test figures) to prove what happens the day
// the client confirms prices: figures, GST wording, the label and the lists. Nothing here is a real price.

const base = {
  service: 'solar',
  prefix: 'from',
  unit: 'per system',
  includes: [] as string[],
  gst: null,
  confirmed: false,
  price: null,
} satisfies Omit<Plan, 'id' | 'name'>

async function render(plans: Plan[], updated: string | null) {
  vi.resetModules()
  vi.doMock('@/content/pricing', async (orig) => ({
    ...(await orig<typeof import('../../content/pricing')>()),
    PRICING_PLANS: plans,
    PRICES_UPDATED: updated,
  }))
  const { PricingSection } = await import('../../components/sections/pricing')
  return renderToStaticMarkup(createElement(PricingSection))
}

afterEach(() => {
  vi.doUnmock('@/content/pricing')
})

const four: Plan[] = [
  {
    ...base,
    id: 'a',
    name: 'Alpha',
    price: 65000,
    gst: 'included',
    confirmed: true,
    popular: true,
    includes: ['Panels', 'Wiring'],
    excludes: ['Fees'],
  },
  { ...base, id: 'b', name: 'Beta', price: 170000, gst: 'extra', prefix: 'fixed', confirmed: true },
  // not confirmed: no figure, but its card points and "Most asked" label are printed, as in the design
  { ...base, id: 'c', name: 'Gamma', popular: true, includes: ['Shown as in the design'] },
  { ...base, id: 'd', name: 'Delta' },
]

describe('Prices section with confirmed plans', () => {
  it('prints the figure, "From", GST wording, label and lists of a confirmed plan', async () => {
    const html = await render(four, 'December 2026')
    expect(html).toContain('₹65,000')
    expect(html).toContain('<small>From</small>')
    expect(html).toContain('per system, GST included')
    expect(html).toContain('Most asked')
    expect(html).toContain('<li>Panels</li>')
    expect(html).toContain('Fees, not included')
  })

  it('prints a fixed price without "From" and with "plus GST"', async () => {
    const html = await render(four, null)
    expect(html).toContain('₹1,70,000')
    expect(html).toContain('per system, plus GST')
    expect(html.match(/<small>From<\/small>/g)).toHaveLength(1)
  })

  it('keeps an unconfirmed plan at "Quote after a call", and still shows its points and label', async () => {
    const html = await render(four, null)
    expect(html.match(/Quote after a call/g)).toHaveLength(2)
    expect(html).toContain('Shown as in the design')
    expect(html.match(/Most asked/g)).toHaveLength(2)
  })

  it('shows "Prices updated" only with a date and at least one confirmed plan', async () => {
    expect(await render(four, 'December 2026')).toContain('Prices updated December 2026')
    expect(await render(four, null)).not.toContain('Prices updated')
    expect(
      await render(
        four.map((p) => ({ ...p, confirmed: false })),
        'December 2026',
      ),
    ).not.toContain('Prices updated')
  })

  it("keeps the design's own grid: no forced column count and no wide last card, for any number of plans", async () => {
    for (const count of [2, 3, 4]) {
      const html = await render(four.slice(0, count), null)
      expect(html, `${count} plans`).not.toContain('data-n=')
      expect(html, `${count} plans`).toContain('class="pc cu"')
      expect(html, `${count} plans`).not.toContain(' wide')
    }
  })

  it('has no scope note: the design does not show one', async () => {
    const html = await render(four, null)
    expect(html).not.toContain('pc-scope-note')
    expect(html).not.toContain('Scope is confirmed')
  })

  // F2-17: check every card, not the page. A page-wide match would still pass if one plan card sent the wrong service.
  it('sends each plan card to the form with its own service, message and source', async () => {
    const html = await render(four, null)
    const chunks = html.split('<article ').slice(1)
    const planCards = chunks.filter((c) => c.startsWith('class="pc"') || c.startsWith('class="pc pop"'))
    expect(planCards).toHaveLength(four.length)
    for (const [i, card] of planCards.entries()) {
      expect(card, four[i].name).toContain(`data-message="Plan: ${four[i].name}"`)
      expect(card, four[i].name).toContain('data-service="solar"')
      expect(card, four[i].name).toContain('data-source="pricing"')
    }
  })

  it('sends the "Something else?" card to the form as "other", not as a plan', async () => {
    const html = await render(four, null)
    const custom = html.split('<article ').find((c) => c.startsWith('class="pc cu"'))
    expect(custom).toBeDefined()
    expect(custom).toContain('data-service="other"')
    expect(custom).not.toContain('data-message="Plan:')
  })
})
