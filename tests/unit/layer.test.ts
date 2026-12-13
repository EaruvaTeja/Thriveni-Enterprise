import { describe, it, expect } from 'vitest'
import { KEYS, layerNodes, nodesBounds } from '../../lib/iso'

describe('one drawing layer', () => {
  for (const key of KEYS) {
    it(`${key} has shapes, a finite box and no text`, () => {
      const nodes = layerNodes(key)
      expect(nodes.length).toBeGreaterThan(0)
      const b = nodesBounds(nodes)
      expect(Number.isFinite(b.x0) && Number.isFinite(b.x1)).toBe(true)
      expect(b.x1 - b.x0).toBeGreaterThan(10)
      expect(b.y1 - b.y0).toBeGreaterThan(10)
      const json = JSON.stringify(nodes)
      expect(json).not.toContain('"tag":"text"')
      expect(json).not.toContain('"hit"')
    })
  }

  it('the solar drawing includes the sun, and no other layer does', () => {
    expect(JSON.stringify(layerNodes('solar'))).toContain('"data-k":"sun"')
    expect(JSON.stringify(layerNodes('cons'))).not.toContain('"data-k":"sun"')
  })

  it('no layer other than the solar layer draws the sun (F22 T1-09: every other key is checked)', () => {
    for (const key of KEYS.filter((k) => k !== 'solar')) {
      expect(JSON.stringify(layerNodes(key)), key).not.toContain('"data-k":"sun"')
    }
  })
})
