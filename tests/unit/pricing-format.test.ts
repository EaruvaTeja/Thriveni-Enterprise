import { describe, it, expect } from 'vitest'
import type { Plan } from '../../content/pricing'
import { PRICE_COPY } from '../../content/pricing'
import { extrasVisible, formatInr, gstNote } from '../../lib/pricing'

// Pricing finalisation: money text, and the rule that extras and GST wording follow a confirmed plan.

const plan = (over: Partial<Plan> = {}): Plan => ({
  id: 'x', service: 'solar', name: 'x', price: 1000, prefix: 'from',
  unit: 'per system', includes: ['a'], gst: 'included', confirmed: true, ...over,
})

describe('formatInr (Indian digit grouping)', () => {
  it.each([
    [0, '₹0'],
    [999, '₹999'],
    [1000, '₹1,000'],
    [1550, '₹1,550'],
    [25000, '₹25,000'],
    [170000, '₹1,70,000'],
    [1234567, '₹12,34,567'],
    [100000000, '₹10,00,00,000'],
  ])('writes %i as %s', (amount, text) => {
    expect(formatInr(amount)).toBe(text)
  })

  it('rounds to whole rupees and keeps a minus sign', () => {
    expect(formatInr(1999.6)).toBe('₹2,000')
    expect(formatInr(-1500)).toBe('-₹1,500')
  })
})

describe('extras and GST follow the confirmed state', () => {
  it('shows inclusions, exclusions and the label only for a confirmed plan', () => {
    expect(extrasVisible(plan())).toBe(true)
    expect(extrasVisible(plan({ confirmed: false }))).toBe(false)
  })

  it('names GST only when the price itself can show', () => {
    expect(gstNote(plan({ gst: 'included' }))).toBe('included')
    expect(gstNote(plan({ gst: 'extra' }))).toBe('extra')
    expect(gstNote(plan({ gst: null }))).toBeNull()
    expect(gstNote(plan({ price: null }))).toBeNull()
    expect(gstNote(plan({ confirmed: false }))).toBeNull()
  })
})

describe('price wording lives in content', () => {
  it('has every phrase the section prints, with no number or rupee sign', () => {
    for (const key of ['from', 'gstIncluded', 'gstExtra', 'notIncluded', 'updated'] as const) {
      expect(PRICE_COPY[key], key).toBeTruthy()
      expect(PRICE_COPY[key], key).not.toMatch(/₹|\d/)
    }
  })
})
