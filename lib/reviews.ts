import type { Review } from '@/content/reviews'

// Plan 13.3: up to three reviews, each with a quote, name, area and service, and written permission.
export const REVIEWS_MAX = 3

export function publishedReviews(reviews: Review[]): Review[] {
  return reviews
    .filter(
      (r) =>
        r.permissionOnFile &&
        r.quote.trim() !== '' &&
        r.name.trim() !== '' &&
        r.area.trim() !== '',
    )
    .slice(0, REVIEWS_MAX)
}

// Plan 13.3: the whole section is hidden when there are no reviews.
export function reviewsVisible(reviews: Review[]): boolean {
  return publishedReviews(reviews).length > 0
}
