import { expect, test, type Page } from '@playwright/test'
import { openBoth } from '../visual/compare'

// F8 (F2-32): the 0.3% picture limit can hide a small break in one plan card, such as a border or shadow that is a few
// shades off. This test compares every plan card element by element with the design, the way the look is written:
// computed colours, borders, shadows, spacing, type and position inside the card. Measured positions are relative to
// the card, so the two pages' scroll positions do not matter.
//
// Two things are normalised, and both draw the same on screen: a zero-width border shows as "solid" on one page and
// "none" on the other, and a gradient stop of 0px is the same as 0%. The built page also adds a fallback name to each
// font stack ("Instrument Sans Fallback"); the font itself is the same file, so that name is dropped.

const PROPS = [
  'display', 'color', 'background-color', 'background-image', 'border-top-width', 'border-top-color', 'border-top-style',
  'border-right-width', 'border-bottom-width', 'border-left-width', 'border-radius', 'box-shadow', 'padding-top',
  'padding-right', 'padding-bottom', 'padding-left', 'margin-top', 'margin-bottom', 'font-family', 'font-size',
  'font-weight', 'line-height', 'letter-spacing', 'text-transform', 'opacity', 'outline-color', 'text-decoration-line',
  'width', 'height',
]

const SERVICES = ['solar', 'construction', 'drawings', 'accounts', 'websites'] as const

function normal(style: Record<string, string>, prop: string): string {
  if (prop.startsWith('border') && prop.endsWith('-style') && style[prop.replace('-style', '-width')] === '0px') return 'none'
  if (prop === 'font-family') return style[prop].replace(/, "[^"]* Fallback"/g, '')
  if (prop === 'background-image') return style[prop].replace(/ 0px([,)])/g, ' 0%$1')
  return style[prop]
}

async function cards(page: Page) {
  return page.evaluate((props) => {
    const grid = document.querySelector('#pricing #pg, section#pricing #pg')
    if (!grid) throw new Error('plan grid not found')
    return [...grid.querySelectorAll('article.pc')].map((card) => {
      const box = card.getBoundingClientRect()
      return [card, ...card.querySelectorAll('*')].map((el) => {
        const cs = getComputedStyle(el)
        const r = el.getBoundingClientRect()
        const out: Record<string, string> = { tag: el.tagName.toLowerCase(), cls: String(el.getAttribute('class') ?? '') }
        for (const p of props) out[p] = cs.getPropertyValue(p)
        out.x = String(Math.round((r.left - box.left) * 10) / 10)
        out.y = String(Math.round((r.top - box.top) * 10) / 10)
        return out
      })
    })
  }, PROPS)
}

async function choose(page: Page, key: string) {
  const picker = page.locator('#pricing .pricing-list .tsel-btn, section#pricing:not(.pricing-experience) .tsel-btn').first()
  if (await picker.isVisible()) {
    await picker.click()
    await page.locator('.tsel-o[data-k="' + key + '"]').first().click()
  } else {
    await page.locator('#pt button[data-k="' + key + '"]').first().click()
  }
  await page.waitForTimeout(200)
}

for (const width of [1440, 390]) {
  test(`every plan card has the design's look, element by element, for every service at ${width}px`, async ({ context }) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await openBoth(design, built, 'design/pricing.html', width)
    await built.addStyleTag({ content: '[data-added],[data-sticky],.fc{display:none!important}' })

    const differences: string[] = []
    for (const key of SERVICES) {
      for (const page of [design, built]) await choose(page, key)
      const d = await cards(design)
      const b = await cards(built)
      expect(d.length, `${key}: the design has cards to compare`).toBeGreaterThan(0)
      expect(b.length, `${key}: card count`).toBe(d.length)
      for (let c = 0; c < d.length; c++) {
        expect(b[c].length, `${key} card ${c}: element count`).toBe(d[c].length)
        for (let e = 0; e < d[c].length; e++) {
          const label = `${key} card ${c} element ${e} (${d[c][e].tag}.${d[c][e].cls})`
          for (const p of [...PROPS, 'x', 'y']) {
            const same =
              p === 'x' || p === 'y' ? d[c][e][p] === b[c][e][p] : normal(d[c][e], p) === normal(b[c][e], p)
            if (!same) differences.push(`${label} ${p}: design=${normal(d[c][e], p)} built=${normal(b[c][e], p)}`)
          }
        }
      }
    }
    expect(differences.slice(0, 40), `${differences.length} differences`).toEqual([])
  })
}
