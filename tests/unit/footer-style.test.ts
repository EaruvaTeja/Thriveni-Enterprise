import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

// Final footer (T21): the built footer must carry every style rule of design/footer.html with the same
// numbers. The pixel compare sees the footer at rest in one state; hover, press, focus, transitions and
// the phone rules can drift without it noticing. This reads both files and compares declaration by
// declaration. Differences that are on purpose are listed below, each with the reason.
//
// The design defines some selectors twice (for example `.fpriv`); the later block wins in the browser.
// `collect` therefore merges rules per selector and media context, later declarations replacing earlier
// ones, so the comparison is on the final value and not on every raw declaration.

const designHtml = readFileSync('design/footer.html', 'utf8').replace(/\r\n/g, '\n')
const designCss = [...designHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')

// Where the built page keeps the footer's styles: components/footer/footer.css, plus the brand-name rules
// (.bn-full, .bn-short) that the hero, the header and the footer share in hero.css. The other rules of those
// shared files (the header's own .brand, for example) are left out so they cannot hide a footer difference.
const footerCss = readFileSync('components/footer/footer.css', 'utf8')
const brandNameCss = (() => {
  const root = postcss.parse(readFileSync('components/hero/hero.css', 'utf8'))
  root.walkRules((rule) => {
    if (!/\.bn-(full|short)/.test(rule.selector)) rule.remove()
  })
  root.walkAtRules((rule) => {
    if (rule.nodes && rule.nodes.length === 0) rule.remove()
  })
  return root.toString()
})()
// F5 fix: the footer's two floating-button animations (fc-in, fc-rp, fc-ping) are defined in floating.css, which
// the design keeps in footer.html. Only their keyframes are taken here; the button rules stay with F4's tests.
const floatingKeyframesCss = (() => {
  const root = postcss.parse(readFileSync('components/floating/floating.css', 'utf8'))
  root.walkRules((rule) => {
    const parent = rule.parent
    if (!(parent?.type === 'atrule' && /keyframes/.test((parent as postcss.AtRule).name))) rule.remove()
  })
  root.walkAtRules((rule) => {
    if (!/keyframes/.test(rule.name)) rule.remove()
  })
  return root.toString()
})()
const builtCss = footerCss + '\n' + brandNameCss + '\n' + floatingKeyframesCss

// The built CSS puts :where(...) in front of every rule so it cannot reach other sections.
const selector = (s: string) => {
  const t = s.trim()
  if (/^:where\(\.foot\)$/.test(t)) return '.foot'
  return t
    .replace(/:where\([^)]*\)\s*/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([>+~,])\s*/g, '$1')
    .trim()
}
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
        props.set(d.prop.toLowerCase(), value(d.value))
      })
      rules.set(key, props)
    }
  })
  return rules
}

// The page's base styles (variables, reset, body) live in app/globals.css and are shared by every section.
const SHARED_BASE = new Set([' | :root', ' | *', ' | *::before', ' | *::after', ' | html', ' | body', ' | ::selection'])

// The floating Contact and WhatsApp buttons of the design (.fc and everything inside it). Teja approved a
// different layout (T11.1.3: two separate circles, contact above and WhatsApp below, labels to the left of
// each icon). It lives in components/floating/floating.css and is covered by
// tests/e2e/floating-icons-layout.spec.ts, so it is not compared rule by rule here.
const isFloating = (key: string) => /\| \.fc(\b|-)/.test(key) || /\.fc \*/.test(key) || /\.fc,/.test(key)

// Declarations that differ on purpose.
const INTENDED: Record<string, string> = {
  ' | .foot|min-height': 'design preview only: the file says to remove that line when the footer joins the full page (plan fix F4)',
}

describe('built footer styles against design/footer.html', () => {
  const design = collect(designCss)
  const built = collect(builtCss)

  it('reads a sensible amount of rules from both files', () => {
    expect(design.size).toBeGreaterThan(30)
    expect(built.size).toBeGreaterThan(30)
  })

  it('sees the rules the design defines twice as one rule with the last value', () => {
    // .fpriv has two blocks in the design; the second adds the transition.
    const priv = design.get(' | .fpriv')
    expect(priv?.get('transition')).toContain('box-shadow')
    expect(priv?.get('padding')).toBe('9px 17px 9px 13px')
  })

  it('has every rule and every declaration of the design, with the same values', () => {
    const problems: string[] = []
    for (const [key, props] of design) {
      if (SHARED_BASE.has(key) || isFloating(key)) continue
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

  it('has the design keyframes the footer uses', () => {
    expect(designCss).toMatch(/@keyframes dash\s*\{\s*to\s*\{\s*background-position:\s*0 8px/)
    expect(builtCss).toMatch(/@keyframes dash\s*\{\s*to\s*\{\s*background-position:\s*0 8px/)
  })

  it('uses the same colours as the design: the site variables equal the design variables', () => {
    const designRoot = design.get(' | :root')
    const siteRoot = collect(readFileSync('app/globals.css', 'utf8')).get('@layer base | :root')
    expect(designRoot, 'a :root rule in the design').toBeTruthy()
    expect(siteRoot, 'a :root rule in app/globals.css').toBeTruthy()
    for (const name of ['--bg', '--white', '--paper', '--ink', '--soft', '--line', '--green', '--hot']) {
      expect(designRoot?.get(name), `${name} in the design`).toBeDefined()
      expect(siteRoot?.get(name), name).toBe(designRoot?.get(name))
    }
  })

  it('moves with the design\'s easing curve, not the site\'s shared one', () => {
    // The site's :root --ease is a different curve, so the footer sets the design's own on itself.
    const designEase = design.get(' | :root')?.get('--ease')
    expect(designEase).toBe('cubic-bezier(.22,1,.36,1)')
    expect(built.get(' | .foot')?.get('--ease')).toBe(designEase)
  })

  it('does not make the footer as tall as the screen (plan fix F7)', () => {
    expect(built.get(' | .foot')?.has('min-height')).toBe(false)
    expect(design.get(' | .foot')?.has('min-height')).toBe(true) // the design keeps it for its preview file
  })

  it('keeps the timings that make the links, the privacy button and the brand feel the same as the design', () => {
    expect(built.get(' | .brand')?.get('transition')).toBe('transform .2s cubic-bezier(.22,1,.36,1)')
    expect(built.get(' | .flinks a')?.get('transition')).toBe('color .3s var(--ease),transform .4s var(--ease),border-color .3s var(--ease)')
    expect(built.get(' | .fpriv')?.get('transition')).toBe('color .3s var(--ease),border-color .3s var(--ease),transform .4s var(--ease),box-shadow .4s var(--ease)')
  })

  it('only lets the drawn word pan up and down on touch screens', () => {
    expect(built.get(' | #fcv')?.get('touch-action')).toBe('pan-y')
  })
})
