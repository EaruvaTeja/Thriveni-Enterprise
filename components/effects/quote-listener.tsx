'use client'

import { useEffect } from 'react'
import { initQuote } from '@/lib/quote'

// Starts the quote-link listener once (plan 15.4). Renders nothing.
export function QuoteListener(): null {
  useEffect(() => {
    initQuote()
  }, [])
  return null
}
