import { describe, it, expect } from 'vitest'
import type { Review } from '../../content/reviews'
import { publishedReviews, reviewsVisible, REVIEWS_MAX } from '../../lib/reviews'

// Plan 13.3: real quotes with written permission only; up to three; hidden if none.
const review = (id: string, over: Partial<Review> = {}): Review => ({
  id,
  quote: 'Good work.',
  name: 'Test Person',
  area: 'Test area',
  service: 'solar',
  permissionOnFile: true,
  ...over,
})

describe('reviews', () => {
  it('hides the section when there are no reviews', () => {
    expect(reviewsVisible([])).toBe(false)
  })

  it('drops a review without written permission', () => {
    expect(publishedReviews([review('a', { permissionOnFile: false })])).toEqual([])
  })

  it('drops a review with a blank quote, name or area', () => {
    const list = [review('a', { quote: '  ' }), review('b', { name: '' }), review('c', { area: ' ' })]
    expect(publishedReviews(list)).toEqual([])
  })

  it('keeps at most three reviews, in order', () => {
    const list = ['a', 'b', 'c', 'd'].map((id) => review(id))
    expect(publishedReviews(list).map((r) => r.id)).toEqual(['a', 'b', 'c'])
    expect(REVIEWS_MAX).toBe(3)
  })
})
