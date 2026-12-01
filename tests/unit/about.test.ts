import { describe, it, expect } from 'vitest'
import type { AboutFact } from '../../content/about'
import { verifiedFacts, ABOUT_MAX_FACTS } from '../../lib/about'

// Plan 13.2: facts appear only when verified, at most three.
const fact = (id: string, verified: boolean, value = '10'): AboutFact => ({ id, label: 'Label', value, verified })

describe('verifiedFacts', () => {
  it('shows nothing while no fact is verified', () => {
    expect(verifiedFacts([fact('a', false), fact('b', false)])).toEqual([])
  })

  it('drops facts with a blank value even when marked verified', () => {
    expect(verifiedFacts([fact('a', true, '   ')])).toEqual([])
  })

  it('keeps only verified facts, in order, and at most three', () => {
    const facts = [fact('a', true), fact('b', false), fact('c', true), fact('d', true), fact('e', true)]
    const shown = verifiedFacts(facts).map((f) => f.id)
    expect(shown).toEqual(['a', 'c', 'd'])
    expect(ABOUT_MAX_FACTS).toBe(3)
  })
})
