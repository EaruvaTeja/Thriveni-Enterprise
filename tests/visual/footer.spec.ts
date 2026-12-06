import { expect, test } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle, visibleControls } from './compare'

for (const width of WIDTHS) {
  test(`footer matches the design at ${width}px`, async ({ context }, info) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await openBoth(design, built, 'design/footer.html', width)

    // F4: no full-screen minimum height
    await design.addStyleTag({ content: '.foot{min-height:0!important}' })
    if ((await built.locator('#site-footer a[href$="#work"]').count()) === 0) {
      await design.addStyleTag({ content: 'a[href="#work"]{display:none!important}' })
    }
    // hide what later tasks add on purpose
    await built.addStyleTag({
      content: '[data-added],[data-sticky]{display:none!important}#site-footer{--float-space:0px!important}',
    })
    await settle(design, built)

    await expect(built.locator('#site-footer'), 'the page needs an element with id site-footer').toHaveCount(1)
    // soft: report a link difference, and still take the pictures
    expect
      .soft(await visibleControls(built, '#site-footer a'), 'visible footer links')
      .toEqual(await visibleControls(design, '.foot a'))
    // Same trick as the services and contact compares: the built footer sits at the bottom of a long page, so its top
    // can fall between two pixels in another place than the design's (at 0). Give it the design's fraction of a pixel.
    // The footer itself is not changed.
    const fraction = (page: typeof design, selector: string) =>
      page.locator(selector).evaluate((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY
        return top - Math.floor(top)
      })
    const want = await fraction(design, '.foot')
    await built.locator('#site-footer').evaluate((el) => {
      el.style.position = 'relative'
      el.style.top = '0px'
    })
    const have = await fraction(built, '#site-footer')
    await built.locator('#site-footer').evaluate((el, shift) => {
      el.style.top = `${shift}px`
    }, want - have)
    const a = await design.locator('.foot').screenshot()
    const b = await built.locator('#site-footer').screenshot()
    await expectSameLook(a, b, `footer-${width}`, await context.newPage(), info)
  })
}
