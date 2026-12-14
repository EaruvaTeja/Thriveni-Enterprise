import type { AboutFact } from '@/content/about'

// Plan 13.2: at most three facts, and only verified ones are shown.
export const ABOUT_MAX_FACTS = 3

export function verifiedFacts(facts: AboutFact[]): AboutFact[] {
  return facts
    .filter((fact) => fact.verified && fact.value.trim() !== '')
    .slice(0, ABOUT_MAX_FACTS)
}
