import { describe, it, expect } from 'vitest'
import { roofPanelCount, buildSolarRoof } from '../../lib/iso'

// Plan 11.1 and T6.2.2: panels are round(kW × 2), at most 20.
describe('solar calculator roof', () => {
  it('has round(kW × 2) panels, at most 20', () => {
    expect(roofPanelCount(1)).toBe(2)
    expect(roofPanelCount(1.5)).toBe(3)
    expect(roofPanelCount(2.5)).toBe(5)
    expect(roofPanelCount(3)).toBe(6)
    expect(roofPanelCount(5)).toBe(10)
    expect(roofPanelCount(10)).toBe(20)
    expect(roofPanelCount(12)).toBe(20)
    expect(roofPanelCount(0)).toBe(0)
  })

  it.each([0, 2, 6, 20])('draws exactly %i panels', (count) => {
    const panels = buildSolarRoof(count).filter(
      (node) => node.tag === 'polygon' && node.props.fill === '#8AA297',
    )
    expect(panels).toHaveLength(count)
  })

  it('never draws more than 20 panels, even when asked', () => {
    const panels = buildSolarRoof(40).filter((node) => node.props.fill === '#8AA297')
    expect(panels).toHaveLength(20)
  })
})
