import { describe, it, expect } from 'vitest'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, relative } from 'node:path'
import { quoteFromLink } from '../../lib/quote'
import { SERVICE_IDS, SOURCE_IDS } from '../../lib/lead-schema'

// F2 gap (M10): a quote link without a source must send 'direct', and the three values must come from the
// link's own data attributes. Plain objects stand in for the anchor, so no DOM is needed.
const link = (dataset: Record<string, string>) => ({ dataset }) as unknown as HTMLAnchorElement

describe('quote link values', () => {
  it('reads service, message and source from the data attributes', () => {
    expect(quoteFromLink(link({ service: 'solar', message: 'Plan: Alpha', source: 'pricing' }))).toEqual({
      service: 'solar',
      message: 'Plan: Alpha',
      source: 'pricing',
    })
  })

  it("defaults the source to 'direct' when the link has none (M10)", () => {
    expect(quoteFromLink(link({ service: 'solar', message: 'Plan: Alpha' })).source).toBe('direct')
  })

  it('uses empty strings when service or message are missing', () => {
    expect(quoteFromLink(link({}))).toEqual({ service: '', message: '', source: 'direct' })
  })
})

// F14 (plan 15.4): every quote link in the code names its service and its source explicitly, and the source is one
// the server accepts. Reading the files keeps this true when a new link is added. Mutation check (M10): remove a
// data-source from any link, or add a source the schema does not know, and this test fails.
describe('every quote link in the code', () => {
  const ROOTS = ['components', 'app']
  const files = (dir: string): string[] =>
    readdirSync(dir).flatMap((name) => {
      const path = join(dir, name)
      if (statSync(path).isDirectory()) return files(path)
      return name.endsWith('.tsx') ? [path] : []
    })
  const links = ROOTS.flatMap((root) => files(join(process.cwd(), root))).flatMap((path) => {
    const text = readFileSync(path, 'utf8')
    return [...text.matchAll(/<a\b[^>]*?\sdata-quote\b[^>]*>/g)].map((m) => ({ file: relative(process.cwd(), path), tag: m[0] }))
  })

  it('finds the quote links (guards against a scan that matches nothing)', () => {
    expect(links.length).toBeGreaterThanOrEqual(8)
  })

  it('each one names a source, and the source is one the server accepts', () => {
    for (const link of links) {
      const source = /data-source="([^"]+)"/.exec(link.tag)?.[1]
      expect(source, `${link.file} has no data-source: ${link.tag}`).toBeDefined()
      expect(SOURCE_IDS as readonly string[], `${link.file} source "${source}"`).toContain(source)
    }
  })

  it('each static service is one the form knows', () => {
    for (const link of links) {
      const service = /data-service="([^"]+)"/.exec(link.tag)?.[1]
      if (service === undefined) continue // a dynamic value (checked in the browser test)
      expect(SERVICE_IDS as readonly string[], `${link.file} service "${service}"`).toContain(service)
    }
  })
})
