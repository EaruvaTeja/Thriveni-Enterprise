import { expect, test } from '@playwright/test'

// F8.8: the footer's top edge lands on a whole pixel on the built page (components/effects/footer-snap.tsx), so the
// click ring is drawn from the same pixel grid as in design/footer.html, where the footer top is 0. The spacer that
// does this is less than 1 px tall. Checked at the four widths of tests/e2e/footer-ring.spec.ts and after a resize,
// because the spacer is measured again when the page changes size.

const footerTop = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.getElementById('site-footer')!.getBoundingClientRect().top + window.scrollY)

const spacerHeight = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.querySelector<HTMLElement>('.foot-snap')!.getBoundingClientRect().height)

for (const width of [1440, 1024, 390, 320]) {
  test(`at ${width}px the footer top is a whole pixel, with a spacer under 1 px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(300)
    const top = await footerTop(page)
    expect(Number.isInteger(top), `footer top ${top}`).toBe(true)
    const spacer = await spacerHeight(page)
    expect(spacer).toBeGreaterThanOrEqual(0)
    expect(spacer).toBeLessThan(1)
  })
}

test('after the window changes width the footer top is a whole pixel again', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.setViewportSize({ width: 1024, height: 900 })
  await page.waitForTimeout(400)
  expect(Number.isInteger(await footerTop(page))).toBe(true)
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(400)
  expect(Number.isInteger(await footerTop(page))).toBe(true)
})
