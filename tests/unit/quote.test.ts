import { describe, it, expect } from 'vitest'
import { quoteFromLink } from '../../lib/quote'

// F2 gap (M10): a quote link without a source must send 'direct', and the three values must come from the
// link's own data attributes. Plain objects stand in for the anchor, so no DOM is needed.
const link = (dataset: Record<string, string>) => ({ dataset }) as unknown as HTMLAnchorElement

describe('quote link values', () => {
  it('reads service, message and source from the data attributes', () => {
    expect(quoteFromLink(link({ service: 'solar', message: 'Plan: Alpha', source: 'pricing' }))).toEqual({
      service: 'solar',
      message: 'Plan: Alpha',
      source: 'pricing',
    })
  })

  it("defaults the source to 'direct' when the link has none (M10)", () => {
    expect(quoteFromLink(link({ service: 'solar', message: 'Plan: Alpha' })).source).toBe('direct')
  })

  it('uses empty strings when service or message are missing', () => {
    expect(quoteFromLink(link({}))).toEqual({ service: '', message: '', source: 'direct' })
  })
})
