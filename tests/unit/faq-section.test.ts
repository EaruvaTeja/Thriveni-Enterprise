import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { FaqItem } from '../../content/faq'
import { FAQ_ITEMS } from '../../content/faq'
import { FaqSection } from '../../components/sections/faq'
import { faqVisible, shownFaq } from '../../lib/faq'

// Plan 14 (F12): the FAQ shows when at least four answers are confirmed. Only confirmed answers render. The
// subsidy answer follows the subsidy state. These tests use made-up records (test text), except the last block,
// which pins the real content.

const item = (id: string, over: Partial<FaqItem> = {}): FaqItem => ({
  id,
  group: 'solar',
  question: `Test question ${id}?`,
  answer: `Test answer ${id}.`,
  confirmed: true,
  ...over,
})

const render = (items: FaqItem[], subsidyOk: boolean) =>
  renderToStaticMarkup(createElement(() => FaqSection({ items, subsidyOk })))
const detailsCount = (html: string) => html.split('<details').length - 1

describe('FAQ hidden state (plan 14)', () => {
  it('renders nothing with no answers', () => {
    expect(render([], true)).toBe('')
  })

  it('renders nothing with three confirmed answers', () => {
    expect(render(['a', 'b', 'c'].map((id) => item(id)), true)).toBe('')
  })

  it('renders nothing when the fourth answer is not confirmed', () => {
    const items = [item('a'), item('b'), item('c'), item('d', { confirmed: false })]
    expect(render(items, true)).toBe('')
  })

  it('does not count the subsidy answer while the subsidy is not shown', () => {
    const items = [item('a'), item('b'), item('c'), item('sub', { subsidy: true })]
    expect(render(items, false)).toBe('')
  })
})

describe('FAQ shown state (plan 14)', () => {
  it('shows the heading and every confirmed answer, closed', () => {
    const html = render(['a', 'b', 'c', 'd'].map((id) => item(id)), true)
    expect(html).toContain('id="faq"')
    expect(html).toContain('Common questions')
    expect(detailsCount(html)).toBe(4)
    expect(html).toContain('Test question a?')
    expect(html).toContain('Test answer a.')
    expect(html).not.toMatch(/<details[^>]*open/)
  })

  it('never renders an unconfirmed answer, even when the section shows', () => {
    const items = [item('a'), item('b'), item('c'), item('d'), item('e', { confirmed: false, answer: 'Hidden answer.' })]
    const html = render(items, true)
    expect(detailsCount(html)).toBe(4)
    expect(html).not.toContain('Hidden answer.')
  })

  it('shows the subsidy answer only while the subsidy is shown', () => {
    const items = [item('a'), item('b'), item('c'), item('d'), item('sub', { subsidy: true, question: 'Subsidy?' })]
    expect(render(items, true)).toContain('Subsidy?')
    expect(render(items, false)).not.toContain('Subsidy?')
  })

  it('shows the topic tabs for the groups that have answers, with Solar selected first', () => {
    const items = [item('a'), item('b'), item('c'), item('d', { group: 'pricing' })]
    const html = render(items, true)
    expect(html).toContain('aria-label="Topic"')
    expect(html).toContain('>Solar<')
    expect(html).toContain('>Pricing<')
    expect(html).not.toContain('>Working with us<')
    expect(html).toMatch(/aria-pressed="true"[^>]*>Solar</)
  })
})

describe('FAQ content (plan 14, pinned)', () => {
  it('shows every real answer except the subsidy answer when the subsidy is not shown', () => {
    expect(shownFaq(FAQ_ITEMS, false)).toHaveLength(FAQ_ITEMS.length - 1)
    expect(faqVisible(FAQ_ITEMS, true)).toBe(true)
  })
})
