import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

// T19.2: keep every style of the live pricing page tied to the approved, read-only design/pricing.html: the solar
// calculator (top half: .cg .lc .in .row2 .lbl .big .tk .step .rst .rs .kwr .kw .ku .sg .tiles .pn .df .sv .sb .mg
// .how-sz .how-sz-t .fine .gv .bd .sl .el .ub .dash .sgw .sgc .gsgo .lf .sf .frame .vh ...) and the Prices (bottom half).
// Nothing is filtered by selector: every rule of the file is read, so a style added to the design cannot be missed.
// Differences that are on purpose are listed in SHARED_BASE and INTENDED, each with the reason.

const designHtml = readFileSync('design/pricing.html', 'utf8').replace(/\r\n/g, '\n')
const designCss = [...designHtml.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n')
const builtCss = readFileSync('components/v4/te4.css', 'utf8')
const pricingSectionCss = readFileSync('components/sections/pricing.css', 'utf8')

const selector = (s: string) =>
  s
    .replace(/:where\([^)]*\)\s*/g, '')
    .replace(/^\.te4\s+/, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([>+~,])\s*/g, '$1')
    .trim()

type Rules = Map<string, Map<string, string>>

function collect(css: string): Rules {
  const rules: Rules = new Map()
  postcss.parse(css).walkRules((rule) => {
    const parent = rule.parent
    if (parent?.type === 'atrule' && /keyframes/.test((parent as postcss.AtRule).name)) return
    const context =
      parent?.type === 'atrule'
        ? '@' + (parent as postcss.AtRule).name + ' ' + (parent as postcss.AtRule).params.replace(/\s+/g, '')
        : ''
    for (const raw of rule.selectors) {
      const clean = selector(raw)
      const key = context + ' | ' + clean
      const props = rules.get(key) ?? new Map<string, string>()
      rule.walkDecls((declaration) => {
        props.set(declaration.prop.toLowerCase(), declaration.value.replace(/\s+/g, ' ').trim().toLowerCase())
      })
      rules.set(key, props)
    }
  })
  return rules
}

// Rules the page takes from somewhere else on purpose: the site's own base styles and colour tokens (app/globals.css).
const SHARED_BASE = new Set([' | :root', ' | html', ' | body', '@media (prefers-reduced-motion:reduce) | html', ' | *', ' | *::before', ' | *::after'])
// F8.8, approved deviation 15 (CHECKS 8c): "For" and "Enter by" sit side by side at every width. On phones the design
// stacks them; the built page keeps them in one row, with the captions above, smaller button text and no wrapping, so
// "Charges (₹)" fits on one line. Checked by tests/e2e/calculator-connection-load.spec.ts at 320 to 1440 px.
const SWITCH_ROW = 'F8.8 deviation 15: the For and Enter by groups stay side by side on phones too'
const INTENDED: Record<string, string> = {
  ' | .row2|flex-wrap': SWITCH_ROW,
  '@media (max-width:560px) | .row2|flex-direction': SWITCH_ROW,
  '@media (max-width:560px) | .row2|gap': SWITCH_ROW,
  '@media (max-width:560px) | .row2 .seg button|padding': SWITCH_ROW,
  '@media (max-width:560px) | .row2 .seg button|font-size': SWITCH_ROW,
  '@media (max-width:360px) | .row2 .seg button|padding': SWITCH_ROW,
  '@media (max-width:360px) | .row2 .seg button|font-size': SWITCH_ROW,
  '@media (max-width:560px) | .row2 .seg|flex': SWITCH_ROW,
  '@media (max-width:560px) | .row2 .seg|width': SWITCH_ROW,
  '@media (max-width:560px) | .row2 .seg button|flex': SWITCH_ROW,
  '@media (max-width:560px) | .sgw|display': SWITCH_ROW,
  '@media (max-width:560px) | .sgw|gap': SWITCH_ROW,
  '@media (max-width:560px) | .sgc|display': SWITCH_ROW,
  '@media (max-width:560px) | .sgc|font': SWITCH_ROW,
  '@media (max-width:560px) | .sgc|letter-spacing': SWITCH_ROW,
  '@media (max-width:560px) | .sgc|text-transform': SWITCH_ROW,
  '@media (max-width:560px) | .sgc|color': SWITCH_ROW,
}
const globals = readFileSync('app/globals.css', 'utf8')

describe('Pricing styles (calculator and Prices) against design/pricing.html', () => {
  const design = collect(designCss)
  const built = collect(builtCss)

  it('reads the styles of the whole design file and of the live stylesheet', () => {
    expect(design.size).toBeGreaterThan(150)
    expect(built.size).toBeGreaterThan(200)
  })

  it('keeps every declaration and responsive rule of the approved design, calculator and Prices', () => {
    const problems: string[] = []
    for (const [key, properties] of design) {
      if (SHARED_BASE.has(key)) continue
      const actual = built.get(key)
      for (const [property, expected] of properties) {
        if (INTENDED[key + '|' + property]) continue
        if (!actual) problems.push('rule missing: ' + key + ' { ' + property + ': ' + expected + ' }')
        else if (!actual.has(property)) problems.push('declaration missing: ' + key + ' { ' + property + ': ' + expected + ' }')
        else if (actual.get(property) !== expected) {
          problems.push('value differs: ' + key + ' { ' + property + ': design ' + expected + ', built ' + actual.get(property) + ' }')
        }
      }
    }
    expect(problems, problems.join('\n')).toEqual([])
  })

  it('does not override the approved paragraph typography for unconfirmed plan notes', () => {
    const typography = new Set(['font', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing'])
    const overrides: string[] = []
    postcss.parse(pricingSectionCss).walkRules((rule) => {
      if (!rule.selectors.some((value) => value.includes('.pc-scope-note'))) return
      rule.walkDecls((declaration) => {
        if (typography.has(declaration.prop.toLowerCase())) {
          overrides.push(rule.selector + ' { ' + declaration.prop + ': ' + declaration.value + ' }')
        }
      })
    })
    expect(overrides, overrides.join('\\n')).toEqual([])
  })

  it('turns smooth scrolling off for people who ask for less motion (the site does it in globals.css)', () => {
    expect(collect(globals).get('@media (prefers-reduced-motion:reduce) | html')?.get('scroll-behavior')).toBe('auto')
  })

  it('covers the calculator half: every selector the design uses for it is present in the design rules read here', () => {
    const wanted = ['.cg', '.lc', '.in', '.row2', '.lbl', '.big', '.tk', '.step', '.rst', '.rs', '.kwr', '.kw', '.ku', '.sg', '.tiles', '.pn', '.df', '.sv', '.sb', '.mg', '.how-sz', '.how-sz-t', '.fine', '.gv', '.bd', '.sl', '.el', '.ub', '.dash', '.sgw', '.sgc', '.gsgo', '.lf', '.sf', '.frame', '.vh']
    const keys = [...design.keys()].join(' ')
    const missing = wanted.filter((w) => !new RegExp('(^|[^\\w-])' + w.replace('.', '\\.') + '([^\\w-]|$)').test(keys))
    expect(missing, 'selectors the design file does not style: ' + missing.join(' ')).toEqual([])
  })
})
