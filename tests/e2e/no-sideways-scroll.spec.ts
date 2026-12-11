import { expect, test } from '@playwright/test'

// F20: no sideways scrolling on any page at the widths in plan section 20, plus phone landscape.
const SIZES: Array<[number, number]> = [
  [320, 640], [360, 740], [390, 844], [768, 1024], [901, 900], [1024, 768], [1366, 768], [1440, 900], [1920, 1080],
  [844, 390], // phone landscape
]
const PAGES = ['/', '/privacy', '/this-page-does-not-exist']

for (const [w, h] of SIZES) {
  for (const url of PAGES) {
    test(`${url} does not scroll sideways at ${w}x${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h })
      await page.goto(url, { waitUntil: 'networkidle' })
      const over = await page.evaluate(() => ({
        page: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        body: document.body.scrollWidth - document.documentElement.clientWidth,
      }))
      expect(over.page, `page wider than the screen by ${over.page}px`).toBeLessThanOrEqual(0)
      expect(over.body).toBeLessThanOrEqual(0)
    })
  }
}
