import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Plan } from '../../content/pricing'

// The page ships with nothing confirmed, so the browser tests only ever see "Quote after a call".
// These tests render the section with confirmed plans (made-up test figures) to prove what happens the day
// the client confirms prices: figures, GST wording, the label and the lists. Nothing here is a real price.

const base = { service: 'solar', prefix: 'from', unit: 'per system', includes: [] as string[], gst: null, confirmed: false, price: null } satisfies Omit<Plan, 'id' | 'name'>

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
  { ...base, id: 'a', name: 'Alpha', price: 65000, gst: 'included', confirmed: true, popular: true, includes: ['Panels', 'Wiring'], excludes: ['Fees'] },
  { ...base, id: 'b', name: 'Beta', price: 170000, gst: 'extra', prefix: 'fixed', confirmed: true },
  // not confirmed, but data carries extras: the section must not print them
  { ...base, id: 'c', name: 'Gamma', popular: true, includes: ['Should stay hidden'] },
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

  it('keeps an unconfirmed plan at "Quote after a call", with no label and no list', async () => {
    const html = await render(four, null)
    expect(html.match(/Quote after a call/g)).toHaveLength(2)
    expect(html).not.toContain('Should stay hidden')
    expect(html.match(/Most asked/g)).toHaveLength(1)
  })

  it('shows "Prices updated" only with a date and at least one confirmed plan', async () => {
    expect(await render(four, 'December 2026')).toContain('Prices updated December 2026')
    expect(await render(four, null)).not.toContain('Prices updated')
    expect(await render(four.map((p) => ({ ...p, confirmed: false })), 'December 2026')).not.toContain('Prices updated')
  })

  it('keeps the design\'s own grid: no forced column count and no wide last card, for any number of plans', async () => {
    for (const count of [2, 3, 4]) {
      const html = await render(four.slice(0, count), null)
      expect(html, `${count} plans`).not.toContain('data-n=')
      expect(html, `${count} plans`).toContain('class="pc cu"')
      expect(html, `${count} plans`).not.toContain(' wide')
    }
  })

  it('reads the scope note from content/pricing.ts, not from the component', async () => {
    const { PRICE_COPY } = await import('../../content/pricing')
    const html = await render(four, null)
    expect(PRICE_COPY.scopeNote).toBe('Scope is confirmed before we prepare your written quote.')
    expect(html).toContain('<p class="pc-scope-note">' + PRICE_COPY.scopeNote + '</p>')
    // shown on the plans whose lists stay hidden (not confirmed), and not on a confirmed plan
    expect(html.match(/pc-scope-note/g)).toHaveLength(2)
  })

  it('sends each plan to the form with its service and a message', async () => {
    const html = await render(four, null)
    expect(html).toContain('data-message="Plan: Alpha"')
    expect(html).toContain('data-source="pricing"')
    expect(html).toContain('data-service="other"')
  })
})
