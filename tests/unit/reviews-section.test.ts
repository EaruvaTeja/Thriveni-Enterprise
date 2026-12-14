import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { Review } from '../../content/reviews'
import { ReviewsSection } from '../../components/sections/reviews'

// Plan 13.3 (F11): the Reviews section is hidden until a real review has written permission. These tests
// render the section with made-up review records (test text, not reviews) to prove the hidden and shown states.

const review = (id: string, over: Partial<Review> = {}): Review => ({
  id,
  quote: `Test quote ${id}.`,
  name: `Test name ${id}`,
  area: 'Test area',
  service: 'solar',
  permissionOnFile: true,
  ...over,
})

const render = (reviews: Review[]) => renderToStaticMarkup(createElement(() => ReviewsSection({ reviews })))
const itemCount = (html: string) => html.split('<li').length - 1

describe('Reviews section hidden state (plan 13.3)', () => {
  it('renders nothing with no reviews', () => {
    expect(render([])).toBe('')
  })

  it('renders nothing when every review lacks written permission', () => {
    expect(render([review('a', { permissionOnFile: false })])).toBe('')
  })

  it('renders nothing when the only review has a blank quote, name or area', () => {
    expect(render([review('a', { quote: '  ' })])).toBe('')
    expect(render([review('a', { name: '' })])).toBe('')
    expect(render([review('a', { area: ' ' })])).toBe('')
  })
})

describe('Reviews section shown state (plan 13.3)', () => {
  it('shows the heading and each permitted review', () => {
    const html = render([review('a'), review('b')])
    expect(html).toContain('id="reviews"')
    expect(html).toContain('Reviews')
    expect(itemCount(html)).toBe(2)
    expect(html).toContain('Test quote a.')
    expect(html).toContain('Test quote b.')
  })

  it('never renders a review without permission, even when the section shows', () => {
    const html = render([review('a'), review('b', { permissionOnFile: false, quote: 'Unpermitted quote.' })])
    expect(itemCount(html)).toBe(1)
    expect(html).not.toContain('Unpermitted quote.')
  })

  it('shows at most three reviews, in order', () => {
    const html = render(['a', 'b', 'c', 'd'].map((id) => review(id)))
    expect(itemCount(html)).toBe(3)
    expect(html).not.toContain('Test quote d.')
    expect(html.indexOf('Test quote a.')).toBeLessThan(html.indexOf('Test quote c.'))
  })

  it('uses a ruled layout with no image, button or carousel', () => {
    const html = render([review('a'), review('b')])
    expect(html).toContain('border-t')
    expect(html).not.toContain('<img')
    expect(html).not.toContain('<svg')
    expect(html).not.toContain('<button')
    expect(html).not.toMatch(/carousel/i)
  })
})
