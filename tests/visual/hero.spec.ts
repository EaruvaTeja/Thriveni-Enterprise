import { expect, test, type Page } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle, visibleControls } from './compare'

// The approved fixes of PLAN section 7 that change how the hero looks.
const FIXES = `
#house .lb{paint-order:stroke;stroke:var(--bg);stroke-width:4px}
@media (max-width:360px){h1{font-size:3rem}.cmd code{font-size:.8rem;padding-left:12px;padding-right:8px}.cmd button{padding:0 12px}}
`

const shapes = (page: Page) =>
  page.evaluate(() => {
    const count = (selector: string) => document.querySelectorAll(selector).length
    const parts = 'polygon, polyline, line, circle, text'
    return {
      house: count(`#house :is(${parts})`),
      eraser: count(`#eraser :is(${parts})`),
      mapLabels: count('#map text'),
      mapLines: [...document.querySelectorAll('#map path')].map((p) => p.getAttribute('d')).join('|'),
      tabs: count('#home .tab'),
      steps: count('#home .steps li'),
    }
  })

// F16: every tab is a state of the hero (the drawing, the map and the steps change), so each tab is compared
// at every width, in the design's own order. The tab is clicked on both pages before the pictures are taken.
const TABS = [0, 1, 2, 3, 4]

for (const width of WIDTHS) {
  for (const tab of TABS) {
    test(`hero matches the design at ${width}px, tab ${tab + 1}`, async ({ context }, info) => {
      const design = await context.newPage()
      const built = await context.newPage()
      await openBoth(design, built, 'design/hero.html', width)

      await design.addStyleTag({ content: FIXES })
      if ((await built.locator('a[href$="#work"]').count()) === 0) {
        await design.addStyleTag({ content: 'a[href="#work"]{display:none!important}' })
      }
      await built.addStyleTag({ content: '[data-added]{display:none!important}' })
      // T16: the final hero design has its own Contact and WhatsApp pill. The built one is hidden above
      // (it is checked by tests/e2e/final-designs.spec.ts), so hide the design's too and compare the rest.
      await design.addStyleTag({ content: '.fc{display:none!important}' })
      // A DOM click, not a mouse click: Playwright would scroll the page to reach a tab, and the sticky header then
      // shows in the built page only. The tabs do not need scrolling to be clicked.
      await design.locator('#home .tab').nth(tab).evaluate((el: HTMLElement) => el.click())
      await built.locator('#home .tab').nth(tab).evaluate((el: HTMLElement) => el.click())
      await settle(design, built)

      // soft: report every difference, and still take the pictures
      expect.soft(await shapes(built), 'shapes in the drawing and map').toEqual(await shapes(design))

      const height = Math.ceil((await design.locator('#home').boundingBox())!.height)
      const clip = { x: 0, y: 0, width, height }
      expect
        .soft(await visibleControls(built, 'a, button', height), 'visible links and buttons')
        .toEqual(await visibleControls(design, 'a, button', height))
      const a = await design.screenshot({ fullPage: true, clip })
      const b = await built.screenshot({ fullPage: true, clip })
      await expectSameLook(a, b, `hero-${width}-tab${tab + 1}`, await context.newPage(), info)
    })
  }
}
