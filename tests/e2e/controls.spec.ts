import { expect, test } from '@playwright/test'

// A link that looks like a button is one <a>. Nothing clickable sits inside something else clickable.
for (const path of ['/', '/styleguide']) {
  test(`no link or button inside another on ${path}`, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    test.skip(response?.status() === 404, 'page not built')
    const nested = await page.evaluate(() =>
      [...document.querySelectorAll('a button, button a, a a, button button')].map((el) => el.textContent?.trim()),
    )
    expect(nested).toEqual([])
  })
}
