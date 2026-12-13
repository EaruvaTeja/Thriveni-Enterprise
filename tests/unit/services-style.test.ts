import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

// Final services (T18): components/v4/te4.css must carry every style rule of design/services.html with the
// same numbers. The pixel compare sees one resting state; hover, press, focus, motion and the phone rules
// can drift without it noticing. This reads both files and compares declaration by declaration.
// Differences that are on purpose are listed in INTENDED, each with the reason.

const designHtml = readFileSync('design/services.html', 'utf8').replace(/\r\n/g, '\n')
const designCss = [...designHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')
const builtCss = ['components/v4/te4.css']
  .map((f) => readFileSync(f, 'utf8'))
  .join('\n')

const selector = (s: string) =>
  s
    .replace(/:where\([^)]*\)\s*/g, '')
    .replace(/^\.te4\s+/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([>+~,])\s*/g, '$1')
    .trim()
const value = (v: string) =>
  v
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ',')
    .replace(/\s*\/\s*/g, '/')
    .replace(/(^|[^\d])0\./g, '$1.')
    .trim()
    .toLowerCase()

type Rules = Map<string, Map<string, string>>

function collect(css: string): Rules {
  const rules: Rules = new Map()
  postcss.parse(css).walkRules((rule) => {
    const parent = rule.parent
    const context =
      parent?.type === 'atrule' ? `@${(parent as postcss.AtRule).name} ${(parent as postcss.AtRule).params.replace(/\s+/g, '')}` : ''
    for (const sel of rule.selectors) {
      const key = `${context} | ${selector(sel)}`
      const props = rules.get(key) ?? new Map<string, string>()
      rule.walkDecls((d) => {
        // keep !important in the value, so a rule that drops it is a difference (F22 T1-29)
        props.set(d.prop.toLowerCase(), value(d.value) + (d.important ? ' !important' : ''))
      })
      rules.set(key, props)
    }
  })
  return rules
}

// Rules the page takes from somewhere else on purpose (the site's base styles and the shared button theme).
const SHARED_BASE = new Set(['@media (prefers-reduced-motion:reduce) | html', ' | :root', ' | *', ' | *::before', ' | *::after', ' | html', ' | body', ' | a', ' | button'])
const INTENDED: Record<string, string> = {}
const globals = readFileSync('app/globals.css', 'utf8')

describe('built services styles against design/services.html', () => {
  const design = collect(designCss)
  const built = collect(builtCss)

  it('reads a sensible amount of rules from both files', () => {
    expect(design.size).toBeGreaterThan(60)
    expect(built.size).toBeGreaterThan(200)
  })

  it('has every rule and every declaration of the design, with the same values', () => {
    const problems: string[] = []
    for (const [key, props] of design) {
      if (SHARED_BASE.has(key)) continue
      const have = built.get(key)
      for (const [prop, want] of props) {
        if (INTENDED[`${key}|${prop}`]) continue
        if (!have) problems.push(`rule missing: ${key} { ${prop}: ${want} }`)
        else if (!have.has(prop)) problems.push(`declaration missing: ${key} { ${prop}: ${want} }`)
        else if (have.get(prop) !== want) problems.push(`value differs: ${key} { ${prop}: design ${want}, built ${have.get(prop)} }`)
      }
    }
    expect(problems, problems.join('\n')).toEqual([])
  })

  it('turns smooth scrolling off for people who ask for less motion (the design does it in its own file; the site does it in globals.css)', () => {
    const base = collect(globals)
    expect(base.get('@media (prefers-reduced-motion:reduce) | html')?.get('scroll-behavior')).toBe('auto')
  })

  it('keeps the browser\'s bold on h3 (the design relies on it; the site\'s base styles reset headings to normal weight)', () => {
    expect(built.get(' | h3')?.get('font-weight')).toBe('700')
  })
})
