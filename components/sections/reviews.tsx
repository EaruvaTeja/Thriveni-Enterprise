import React from 'react'
import { REVIEWS } from '@/content/reviews'
import { publishedReviews, reviewsVisible } from '@/lib/reviews'
import type { Review } from '@/content/reviews'

// Plan 13.3: ruled layout, up to three across, no carousel. Hidden until a real review exists.
export const ReviewList: React.FC<{ reviews: Review[] }> = ({ reviews }) => (
  <ul className="list-none p-0 m-0 grid gap-10 md:grid-cols-3 md:gap-8">
    {reviews.map((review) => (
      <li key={review.id}>
        <figure className="m-0 border-t border-[var(--ink)] pt-6">
          <blockquote className="m-0 font-instrument text-lg leading-[1.6] text-[var(--ink)]">
            <p className="m-0">{review.quote}</p>
          </blockquote>
          <figcaption className="mt-6 font-mono text-xs text-[var(--soft)]">
            <span className="block text-[var(--ink)] font-bricolage text-base font-semibold">{review.name}</span>
            {review.area}
          </figcaption>
        </figure>
      </li>
    ))}
  </ul>
)

// The reviews come from content/reviews.ts; the prop lets a test render the shown state.
export const ReviewsSection: React.FC<{ reviews?: Review[] }> = ({ reviews: source = REVIEWS }) => {
  if (!reviewsVisible(source)) return null
  const reviews = publishedReviews(source)

  return (
    <section id="reviews" className="relative py-24 border-b border-[var(--line)] bg-[var(--paper)]">
      <div className="max-w-[1360px] mx-auto px-4 md:px-10">
        <h2 className="font-bricolage text-[clamp(2.4rem,5vw,4rem)] font-bold tracking-tight text-[var(--ink)] mb-12 m-0">
          Reviews
        </h2>
        <ReviewList reviews={reviews} />
      </div>
    </section>
  )
}
