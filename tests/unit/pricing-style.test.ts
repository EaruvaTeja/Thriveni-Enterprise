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
// The live Prices half has its own stylesheet, so both are read (F22 T1-26).
const builtCss = readFileSync('components/v4/te4.css', 'utf8') + '\n' + readFileSync('components/sections/pricing.css', 'utf8')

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
// F8.8, approved deviation 15 (CHECKS 8c): from 561 to 1260 px "For" and "Enter by" stay in one row, and the buttons
// use 12 px side padding (not 18) so "Charges (₹)" fits. Phones keep the design's stacked layout (PR 53).
const SWITCH_ROW = 'F8.8 deviation 15: For and Enter by share one row from 561 px, with smaller side padding there'
// F8.9, approved deviation 16 (CHECKS): the government card keeps its own height. The design stretches it to the height of
// the column, which left empty space inside the card once the key-line blocks were added; the card now ends with its content.
const GOV_CARD = 'F8.9 deviation 16: the government card keeps its own height (no stretch, so no empty space inside it)'
const INTENDED: Record<string, string> = {
  ' | .row2|flex-wrap': SWITCH_ROW,
  ' | .lc .gv|flex': GOV_CARD,
}
const globals = readFileSync('app/globals.css', 'utf8')

// Keyframes are not in collect() (it skips @keyframes), so each design keyframe is compared here by name and steps (F22 T1-25).
function keyframeSteps(css: string): Map<string, string> {
  const out = new Map<string, string>()
  postcss.parse(css).walkAtRules(/^(-webkit-)?keyframes$/, (at) => {
    const steps = (at.nodes ?? []).flatMap((node) => (node.type === 'rule' ? [node as postcss.Rule] : []))
    const text = steps
      .map((rule) => {
        const decls: string[] = []
        rule.walkDecls((d) => {
          decls.push(`${d.prop.toLowerCase()}:${d.value.replace(/\s+/g, ' ').trim().toLowerCase()}${d.important ? '!important' : ''}`)
        })
        return `${rule.selectors.join(',')}{${decls.sort().join(';')}}`
      })
      .join('|')
    out.set(at.params.trim(), text)
  })
  return out
}

describe('Pricing keyframes against design/pricing.html', () => {
  const designFrames = keyframeSteps(designCss)
  const builtFrames = keyframeSteps(builtCss)
  it('the design has the keyframes it uses (gvf and tsi)', () => {
    expect([...designFrames.keys()].sort()).toEqual(['gvf', 'tsi'])
  })
  it.each([...designFrames.keys()])('%s has the same steps and values in the built styles', (name) => {
    expect(builtFrames.get(name), name).toBe(designFrames.get(name))
  })
})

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
