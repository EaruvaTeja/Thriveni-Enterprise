import { readFileSync } from 'node:fs'
import postcss from 'postcss'
import { describe, expect, it } from 'vitest'

// T19.2: keep the live Prices styles tied to the approved, read-only HTML.
// Only the shared section header, controls, pricing cards and quote steps are in scope;
// the solar calculator styles earlier in design/pricing.html belong to T6.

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

const priceRoots = [
  'section',
  'h1',
  'h2',
  'h3',
  '.hd',
  '.lead',
  '.card',
  '.btn',
  '.seg',
  '.pg',
  '.pc',
  '.tag',
  '.pr',
  '.un',
  '.sw2',
  '.how',
  '.stp',
  '.snote',
  '.tsel',
]

function isPricingSelector(value: string) {
  return priceRoots.some((root) =>
    value === root ||
    value.startsWith(root + ' ') ||
    value.startsWith(root + '.') ||
    value.startsWith(root + ':') ||
    value.startsWith(root + '[') ||
    ((root === '.btn' || root === '.tsel') && value.startsWith(root + '-')) ||
    value.startsWith(root + '#')
  )
}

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
      if (!isPricingSelector(clean)) continue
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

describe('Prices styles against design/pricing.html', () => {
  const design = collect(designCss)
  const built = collect(builtCss)

  it('reads the pricing styles from both the reference and the live stylesheet', () => {
    expect(design.size).toBeGreaterThan(35)
    expect(built.size).toBeGreaterThan(35)
  })

  it('keeps every pricing declaration and responsive rule from the approved design', () => {
    const problems: string[] = []
    for (const [key, properties] of design) {
      const actual = built.get(key)
      for (const [property, expected] of properties) {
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
})
