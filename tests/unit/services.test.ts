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

  // F6 fix: the earlier test had this name but checked no uniqueness. Each id and each drawing key must be used once,
  // or two services would share a drawing.
  it('uses each id and each drawing key (isoKey) once', () => {
    const ids = SERVICES.map((s) => s.id)
    const keys = SERVICES.map((s) => s.isoKey)
    expect(new Set(ids).size).toBe(ids.length)
    expect(new Set(keys).size).toBe(keys.length)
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
