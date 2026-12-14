import { describe, expect, it } from 'vitest'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { WorkPhoto } from '../../content/work'
import { WorkSection } from '../../components/sections/work'

// Plan 13.1 (F10): the Work section is hidden until three real, confirmed photos exist. These tests render
// the section with made-up photo records (test paths, not real pictures) to prove the hidden and shown states.

const photo = (id: string, extra: Partial<WorkPhoto> = {}): WorkPhoto => ({
  id,
  service: 'solar',
  alt: `Test photo ${id}`,
  src: `/work/test-${id}.jpg`,
  area: 'Test area',
  size: '3 kW',
  year: '2026',
  confirmed: true,
  ...extra,
})

const render = (photos: WorkPhoto[]) => renderToStaticMarkup(createElement(() => WorkSection({ photos })))
const itemCount = (html: string) => html.split('<li').length - 1

describe('Work section hidden state (plan 13.1)', () => {
  it('renders nothing with no photos', () => {
    expect(render([])).toBe('')
  })

  it('renders nothing with two confirmed photos', () => {
    expect(render([photo('a'), photo('b')])).toBe('')
  })

  it('renders nothing when the third photo is unconfirmed or has no file', () => {
    expect(render([photo('a'), photo('b'), photo('c', { confirmed: false })])).toBe('')
    expect(render([photo('a'), photo('b'), photo('c', { src: null })])).toBe('')
  })
})

describe('Work section shown state (plan 13.1)', () => {
  it('shows the heading and every confirmed photo once three exist', () => {
    const html = render([photo('a'), photo('b'), photo('c')])
    expect(html).toContain('id="work"')
    expect(html).toContain('Our work')
    expect(itemCount(html)).toBe(3)
    expect(html).not.toContain('Placeholder photo')
  })

  it('never renders an unconfirmed photo, even when the section shows', () => {
    const html = render([photo('a'), photo('b'), photo('c'), photo('d', { confirmed: false, alt: 'Hidden photo' })])
    expect(itemCount(html)).toBe(3)
    expect(html).not.toContain('Hidden photo')
  })

  it('makes the first photo large on desktop (two columns, two rows)', () => {
    const html = render([photo('a'), photo('b'), photo('c')])
    expect(html).toContain('col-span-2 lg:row-span-2')
  })

  it('shows the caption with service, area, size and year', () => {
    const html = render([photo('a', { area: 'Gachibowli', size: '5 kW', year: '2027' }), photo('b'), photo('c')])
    expect(html).toContain('Gachibowli, 5 kW, 2027')
    expect(html).toContain('Solar')
  })

  it('shows the filter pills only when two or more services have photos', () => {
    const one = render([photo('a'), photo('b'), photo('c')])
    expect(one).not.toContain('Filter photos by service')

    const two = render([photo('a'), photo('b'), photo('c', { service: 'construction' })])
    expect(two).toContain('Filter photos by service')
    expect(two).toContain('>All<')
    expect(two).toContain('>Construction<')
  })
})
