import { test } from '@playwright/test'

// Saves pictures into proof/ so a person can look at them. It checks nothing by itself.
for (const path of ['/', '/styleguide']) {
  for (const width of [1440, 1024, 390, 320]) {
    test(`picture of ${path} at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
      const response = await page.goto(path, { waitUntil: 'networkidle' })
      test.skip(response?.status() === 404, 'page not built')
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(800)
      const name = path === '/' ? 'home' : path.slice(1)
      await page.screenshot({ path: `proof/${name}-${width}-first-screen.png` })
      await page.screenshot({ path: `proof/${name}-${width}-full.png`, fullPage: true })
    })
  }
}
