import { expect, test, type Page } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle } from './compare'

// F21 (R-01, R-05). footer.spec.ts and compare.ts are protected and are not changed. This file adds two checks they lack:
// 1. The footer pictures must be the same size before their pixels are compared. compare.ts allows a 1 px height
//    difference; this file requires the exact size (toEqual), read from the PNG header.
// 2. The footer's fractional-position check also runs at 1024 px, which footer.spec.ts leaves out.
// The footer setup is the same as in footer.spec.ts.

const pngSize = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) })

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
  // F22 T2-21: check once more after the last adjustment; throw only if the footer still is not on a whole pixel.
  const left = await built.evaluate(() => {
    const top = document.querySelector('#site-footer')!.getBoundingClientRect().top + window.scrollY
    return Math.ceil(top - 0.0005) - top
  })
  if (Math.abs(left) >= 0.0005) throw new Error('wholePixel: the footer did not land on a whole pixel after 3 tries') // F21 R-06: no silent pass
}

async function prepare(design: Page, built: Page, width: number) {
  await openBoth(design, built, 'design/footer.html', width)
  await design.setViewportSize({ width, height: 300 })
  await design.addStyleTag({ content: '.fc{display:none!important}' })
  await built.addStyleTag({ content: '[data-added]{display:none!important}' })
  await settle(design, built)
  await wholePixel(built)
}

for (const width of WIDTHS) {
  test(`footer pictures are the same size at ${width}px before their pixels are compared`, async ({ context }) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await prepare(design, built, width)
    const a = await design.locator('.foot').screenshot()
    const b = await built.locator('#site-footer').screenshot()
    expect(pngSize(b), `built footer size at ${width}px`).toEqual(pngSize(a))
  })
}

test('the footer still matches when the page above it is a fraction of a pixel taller, at 1024px', async ({ context }, info) => {
  const width = 1024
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
    expect(pngSize(b), `footer size with shift ${shift}`).toEqual(pngSize(a))
    await expectSameLook(a, b, `footer-1024-shift-${shift}`, await context.newPage(), info)
  }
})
