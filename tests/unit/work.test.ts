import { describe, it, expect } from 'vitest'
import type { WorkPhoto } from '../../content/work'
import { confirmedWork, workVisible, workServices, WORK_MIN_PHOTOS } from '../../lib/work'

// Plan 13.1: the Work section stays hidden until three real, confirmed photos exist.
const photo = (id: string, extra: Partial<WorkPhoto> = {}): WorkPhoto => ({
  id, service: 'solar', alt: id, src: `/work/${id}.jpg`, area: 'Area', size: '3 kW', year: '2026', confirmed: true, ...extra,
})

describe('Work section rules (plan 13.1)', () => {
  it('needs three confirmed photos', () => {
    expect(WORK_MIN_PHOTOS).toBe(3)
    expect(workVisible([])).toBe(false)
    expect(workVisible([photo('a'), photo('b')])).toBe(false)
    expect(workVisible([photo('a'), photo('b'), photo('c')])).toBe(true)
  })

  it('does not count unconfirmed photos or photos without a file', () => {
    const photos = [photo('a'), photo('b'), photo('c', { confirmed: false }), photo('d', { src: null })]
    expect(confirmedWork(photos).map((p) => p.id)).toEqual(['a', 'b'])
    expect(workVisible(photos)).toBe(false)
  })

  it('lists each service once, for the filter pills', () => {
    const photos = [photo('a'), photo('b', { service: 'construction' }), photo('c')]
    expect(workServices(photos)).toEqual(['solar', 'construction'])
  })
})
