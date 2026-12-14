import { describe, it, expect } from 'vitest'
import type { FaqItem } from '../../content/faq'
import { shownFaq, faqVisible, FAQ_MIN_CONFIRMED } from '../../lib/faq'

// Plan 14: only confirmed answers show; the section needs at least four; the subsidy answer follows its flag.
const item = (id: string, over: Partial<FaqItem> = {}): FaqItem => ({
  id, group: 'working', question: 'Q?', answer: 'A.', confirmed: true, ...over,
})

describe('faq visibility', () => {
  it('hides the section while no answer is confirmed', () => {
    const items = ['a', 'b', 'c', 'd'].map((id) => item(id, { confirmed: false }))
    expect(faqVisible(items, true)).toBe(false)
  })

  it('needs at least four confirmed answers', () => {
    expect(FAQ_MIN_CONFIRMED).toBe(4)
    expect(faqVisible(['a', 'b', 'c'].map((id) => item(id)), true)).toBe(false)
    expect(faqVisible(['a', 'b', 'c', 'd'].map((id) => item(id)), true)).toBe(true)
  })

  it('shows only confirmed answers', () => {
    const items = [item('a'), item('b', { confirmed: false }), item('c')]
    expect(shownFaq(items, true).map((i) => i.id)).toEqual(['a', 'c'])
  })

  it('hides the subsidy answer when the subsidy is not shown', () => {
    const items = [item('a'), item('sub', { subsidy: true })]
    expect(shownFaq(items, false).map((i) => i.id)).toEqual(['a'])
    expect(shownFaq(items, true).map((i) => i.id)).toEqual(['a', 'sub'])
  })
})
