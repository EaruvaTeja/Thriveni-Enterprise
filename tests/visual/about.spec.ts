import { test } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle } from './compare'

// F9 About: the built "About" section against design/about.html, at four widths. The four pictures are
// not final (Teja's photos are not in yet, so the design has no pictures and the built page shows drawings)
// and the closing band's rain is animated in both, so pictures and rain are hidden on both pages for this
// compare only. Layout, words, spacing and colours are compared. Limit 0.3%, as for the other sections.

for (const width of WIDTHS) {
  test(`about matches the design at ${width}px`, async ({ context }, info) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await openBoth(design, built, 'design/about.html', width)
    // hide what later tasks add on purpose: the sticky header and the floating pill
    await built.addStyleTag({ content: '[data-added],[data-sticky]{display:none!important}' })
    // pictures and rain: hidden on both pages for this compare (see the note above)
    const hideArt = '#about img,#about canvas{visibility:hidden!important}'
    await design.addStyleTag({ content: hideArt })
    await built.addStyleTag({ content: hideArt })
    await settle(design, built)

    for (const page of [design, built]) {
      await page.mouse.move(0, 0)
      await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
    }

    // The design's About page runs from its header to the closing band; the built page keeps all of it
    // inside #about. Both are compared over that same range.
    const range = (page: typeof design) =>
      page.evaluate(() => {
        const top = document.querySelector('header.pghd')!.getBoundingClientRect()
        const end = document.getElementById('cta')!.getBoundingClientRect()
        const x = Math.min(top.left, end.left)
        const right = Math.max(top.right, end.right)
        return { x, y: top.top + window.scrollY, width: right - x, height: end.bottom - top.top }
      })
    const want = await range(design)
    const fraction = (value: number) => value - Math.floor(value)
    await built.evaluate(() => {
      const el = document.getElementById('about')!
      el.style.position = 'relative'
      el.style.top = '0px'
    })
    const haveTop = await built.evaluate(() => document.getElementById('about')!.getBoundingClientRect().top + window.scrollY)
    await built.evaluate((shift) => {
      document.getElementById('about')!.style.top = `${shift}px`
    }, fraction(want.y) - fraction(haveTop))

    const scratch = await context.newPage()
    const a = await design.screenshot({ fullPage: true, clip: want })
    const b = await built.locator('#about').screenshot()
    await expectSameLook(a, b, `about-${width}`, scratch, info)
  })
}
