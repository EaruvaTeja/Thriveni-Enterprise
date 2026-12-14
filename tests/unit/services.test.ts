import { describe, it, expect } from 'vitest'
import { SERVICES } from '../../content/services'

describe('services content schema', () => {
  it('has exactly 5 correct services', () => {
    expect(SERVICES).toHaveLength(5)
    expect(SERVICES.map((s) => s.id)).toEqual([
      'solar',
      'construction',
      'drawings',
      'accounts',
      'websites',
    ])
  })

  it('has three or more "includes" points and a real line for every service', () => {
    SERVICES.forEach((s) => {
      expect(s.includes.length).toBeGreaterThanOrEqual(3)
      expect(s.line.length).toBeGreaterThan(10)
    })
  })

  it('draws each service with its own drawing key (solar, cons, plan, acc, web)', () => {
    expect(SERVICES.map((s) => [s.id, s.isoKey])).toEqual([
      ['solar', 'solar'],
      ['construction', 'cons'],
      ['drawings', 'plan'],
      ['accounts', 'acc'],
      ['websites', 'web'],
    ])
  })
})
