import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

// Final hero (T17): the built hero must carry every style rule of design/hero.html, with the same
// numbers. The pixel compare only sees the page at rest, so hover, press, focus, timing and phone
// rules can drift without it noticing. This test reads both files and compares declaration by
// declaration. Rules that live somewhere else on purpose, or differ on purpose, are listed below
// with the reason. Anything else that is missing or different fails the test.

const designHtml = readFileSync('design/hero.html', 'utf8').replace(/\r\n/g, '\n')
const designCss = [...designHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')

// Where the built page keeps the hero's styles. globals.css holds the shared base (plan 7.1 item 4).
const BUILT_FILES = ['components/hero/hero.css', 'components/floating/floating.css', 'app/globals.css']
const builtCss = BUILT_FILES.map((f) => readFileSync(f, 'utf8')).join('\n')

// The design scopes nothing; the built CSS puts :where(.hero, .navbar, .foot) in front (plan 7.1 item 3).
const selector = (s: string) =>
  s
    .replace(/:where\([^)]*\)\s*/g, '')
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
    if (parent?.type === 'atrule' && /keyframes/.test((parent as postcss.AtRule).name)) return
    const context =
      parent?.type === 'atrule' ? `@${(parent as postcss.AtRule).name} ${(parent as postcss.AtRule).params.replace(/\s+/g, '')}` : ''
    for (const sel of rule.selectors) {
      const key = `${context} | ${selector(sel)}`
      const props = rules.get(key) ?? new Map<string, string>()
      rule.walkDecls((d) => {
        props.set(d.prop.toLowerCase(), value(d.value))
      })
      rules.set(key, props)
    }
  })
  return rules
}

// Selectors that the built page does not take from the design's <style> block, and why.
const SHARED_BASE = new Set([
  ' | :root', // variables and colour scheme: app/globals.css (some names are also used by the other sections)
  ' | *',
  ' | *::before',
  ' | *::after',
  ' | html', // height, text-size-adjust: set by the page frame
  ' | body',
  ' | a',
  ' | button',
])
// Teja-approved T11.1.3 override: the live floating group no longer uses the old
// capsule from design/hero.html. The dedicated floating-icons-layout E2E test verifies
// the transparent wrapper, vertical order, right/bottom insets and labels at responsive viewport widths.
const OWNER_APPROVED_OVERRIDES = new Set([' | .fc'])
// Declarations that differ on purpose.
const INTENDED: Record<string, string> = {
  ' | .track|width': 'starts at the first step in CSS so the line is right before the script runs (JavaScript off)',
  ' | ::selection|background': 'app/globals.css keeps the same colours; checked by the page test',
  ' | .fc-tip|right': 'T11.1.3: the tooltip sits to the left of its own floating icon',
  ' | .fc-tip|bottom': 'T11.1.3: the tooltip is vertically centred on its icon, not positioned above it',
  ' | .fc-tip|transform': 'T11.1.3: the hidden tooltip enters horizontally while staying vertically centred',
  '@media (hover:hover) | .fc-item:hover .fc-tip|transform': 'T11.1.3: the visible tooltip finishes beside its icon, horizontally aligned',
}

describe('built hero styles against design/hero.html', () => {
  const design = collect(designCss)
  const built = collect(builtCss)

  it('reads a sensible amount of rules from both files', () => {
    expect(design.size).toBeGreaterThan(150)
    expect(built.size).toBeGreaterThan(150)
  })

  it('has every rule and every declaration of the design, with the same values', () => {
    const problems: string[] = []
    for (const [key, props] of design) {
      if (SHARED_BASE.has(key) || OWNER_APPROVED_OVERRIDES.has(key)) continue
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

  it('keeps the timings that make buttons and the brand feel the same as the design', () => {
    expect(built.get(' | .btn')?.get('transition')).toBe('background .2s,border-color .2s,box-shadow .2s,transform .15s var(--ease)')
    expect(built.get(' | .brand')?.get('transition')).toBe('transform .2s cubic-bezier(.22,1,.36,1)')
  })

  it('only lets the hero pan up and down on touch screens', () => {
    expect(built.get(' | .hero')?.get('touch-action')).toBe('pan-y')
  })
})
