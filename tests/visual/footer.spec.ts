import { expect, test, type Page } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle, visibleControls } from './compare'

// Final footer (T21): the picture of the whole footer, built page against design/footer.html, at four widths.
//
// What changed from the first version of this check, and why:
// - Nothing is added to the design page any more. The first version added `.foot{min-height:0!important}` and
//   hid a Work link to make the design match. The design's min-height (100svh) exists only to fill its preview
//   screen, so the design window is made short (300 px) instead; its own rule then does nothing. The Work link
//   no longer exists in the design.
// - The only thing hidden is the floating Contact/WhatsApp pill, on both sides (the built one is data-added, the
//   design's is .fc), the same as tests/visual/hero.spec.ts. The pill has its own tests (final-designs.spec.ts,
//   floating-icons-layout.spec.ts).
// - The built footer is moved to a whole-pixel position on its page before the picture is taken (wholePixel
//   below). The footer sits at the end of a long page, at a fractional position that changes whenever a section
//   above it changes height. At some fractions the browser draws every line of the footer one pixel lower, which
//   shows as a difference of 5% to 9% although the footer is identical (aligned by one row, the two pictures differ
//   by 0.00%). The design page has its footer at the top, at position 0. Where the footer stands on the page must
//   not decide the result; the last test proves it.
// The limit stays 0.3% (compare.ts).

async function prepare(design: Page, built: Page, width: number) {
  await openBoth(design, built, 'design/footer.html', width)
  await design.setViewportSize({ width, height: 300 }) // see the note above
  await design.addStyleTag({ content: '.fc{display:none!important}' })
  await built.addStyleTag({ content: '[data-added]{display:none!important}' })
  await settle(design, built)
  await wholePixel(built)
}

/** Move the built footer to a whole-pixel position by adding the missing fraction below the page's main part. */
async function wholePixel(built: Page) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const missing = await built.evaluate(() => {
      const top = document.querySelector('#site-footer')!.getBoundingClientRect().top + window.scrollY
      return Math.ceil(top - 0.0005) - top
    })
    if (Math.abs(missing) < 0.0005) return
    await built.evaluate((extra) => {
      const main = document.querySelector<HTMLElement>('#main')!
      main.style.paddingBottom = `${(parseFloat(getComputedStyle(main).paddingBottom) || 0) + extra}px`
    }, missing)
    await built.waitForTimeout(150)
  }
  throw new Error('wholePixel: the footer did not land on a whole pixel after 3 tries') // F22 T2-16: no silent pass
}

for (const width of WIDTHS) {
  test(`footer matches the design at ${width}px`, async ({ context }, info) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await prepare(design, built, width)

    await expect(built.locator('#site-footer'), 'the page needs an element with id site-footer').toHaveCount(1)
    // soft: report a link difference, and still take the pictures
    expect
      .soft(await visibleControls(built, '#site-footer a'), 'visible footer links')
      .toEqual(await visibleControls(design, '.foot a'))
    const a = await design.locator('.foot').screenshot()
    const b = await built.locator('#site-footer').screenshot()
    await expectSameLook(a, b, `footer-${width}`, await context.newPage(), info)
  })
}

// Where the footer stands on the page must not change the result: move the built page down by a fraction of a
// pixel (the footer's position changes with every section above it), bring the footer back to a whole pixel the
// way every run does, and compare again.
for (const width of [1440, 390, 320]) {
  test(`footer at ${width}px still matches when the page above it is a fraction of a pixel taller`, async ({ context }, info) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await prepare(design, built, width)
    const a = await design.locator('.foot').screenshot()
    for (const shift of [0.21, 0.5, 0.79]) {
      await built.addStyleTag({ content: `#main{padding-top:${shift}px!important}` })
      await built.evaluate(() => window.dispatchEvent(new Event('resize')))
      await built.waitForTimeout(400)
      await wholePixel(built)
      const b = await built.locator('#site-footer').screenshot()
      await expectSameLook(a, b, `footer-${width}-shift-${shift}`, await context.newPage(), info)
    }
  })
}
