import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { PRICING_PLANS, type ServiceId } from '../../content/pricing'

// T19.2: the plan names, units and card counts of the live Prices come from the design, not from memory.
// The design's own tables (PL and U in design/pricing.html) are read from the file as it is on disk and compared with
// content/pricing.ts. Anything that differs must be listed in ALLOWED with its reason; nothing is listed, so any
// difference fails. The design's sample prices, included and excluded items and "Most asked" tags are NOT compared:
// they are sample text, hidden on the site until the client confirms them (plan 12, locked rule: never invent).

const html = readFileSync('design/pricing.html', 'utf8')

// The two tables are plain data (strings, arrays, numbers), so the text between "const U=" / "const PL=" and the
// closing semicolon is evaluated on its own.
const table = (name: string) => {
  const start = html.indexOf(`const ${name}=`)
  expect(start, `const ${name}= not found in design/pricing.html`).toBeGreaterThan(-1)
  const from = start + `const ${name}=`.length
  const end = html.indexOf('};', from) + 1 // the table ends at its closing brace
  return new Function(`return (${html.slice(from, end)})`)()
}

const U = table('U') as Record<string, string>
const PL = table('PL') as Record<string, [string, string, string[], string[], number, string][]>

// plan name -> reason it may differ ('' means: nothing may differ)
const ALLOWED: Record<string, string> = {}

describe('Prices content against design/pricing.html', () => {
  const services = Object.keys(PL) as ServiceId[]

  it('reads the five services and every plan of the design', () => {
    expect(services).toEqual(['solar', 'construction', 'drawings', 'accounts', 'websites'])
    expect(services.flatMap((s) => PL[s]).length).toBe(12)
    expect(Object.keys(U).length).toBeGreaterThan(5)
  })

  it.each(['solar', 'construction', 'drawings', 'accounts', 'websites'] as const)(
    '%s: same plan names, units and card count',
    (service) => {
      const design = PL[service].map((p) => ({ name: p[0], unit: U[p[1]] }))
      const built = PRICING_PLANS.filter((p) => p.service === service).map((p) => ({ name: p.name, unit: p.unit }))
      const differences = [
        ...(design.length !== built.length ? [`card count: design ${design.length}, built ${built.length}`] : []),
        ...design.flatMap((d, i) => {
          const b = built[i]
          if (!b) return [`missing plan: ${d.name}`]
          return [
            ...(b.name !== d.name && !(d.name in ALLOWED) ? [`name: design "${d.name}", built "${b.name}"`] : []),
            ...(b.unit !== d.unit && !(d.name in ALLOWED) ? [`unit of "${d.name}": design "${d.unit}", built "${b.unit}"`] : []),
          ]
        }),
        ...built.slice(design.length).map((b) => `extra plan: ${b.name}`),
      ]
      expect(differences, differences.join('\n')).toEqual([])
    },
  )

  it('keeps every plan unconfirmed: no price, GST, inclusion, exclusion or "most asked" copied from the design', () => {
    for (const plan of PRICING_PLANS) {
      expect(plan.price, plan.id).toBeNull()
      expect(plan.gst, plan.id).toBeNull()
      expect(plan.confirmed, plan.id).toBe(false)
      expect(plan.includes, plan.id).toEqual([])
      expect(plan.excludes ?? [], plan.id).toEqual([])
      expect(plan.popular ?? false, plan.id).toBe(false)
    }
  })

  it('has unique, stable ids', () => {
    const ids = PRICING_PLANS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids).toEqual([
      'solar-1kw',
      'solar-3kw',
      'solar-5kw',
      'cons-basic',
      'cons-standard',
      'cons-premium',
      'draw-floor',
      'draw-full',
      'acc-setup',
      'acc-monthly',
      'web-one-page',
      'web-business',
    ])
  })
})
