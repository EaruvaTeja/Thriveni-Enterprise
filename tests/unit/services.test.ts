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

  it('includes unique keys and includes lists', () => {
    SERVICES.forEach((s) => {
      expect(s.includes.length).toBeGreaterThan(2)
      expect(s.line.length).toBeGreaterThan(10)
    })
  })
})
