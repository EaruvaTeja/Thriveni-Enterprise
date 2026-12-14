import { expect, test } from '@playwright/test'

// Plan section 17: only the characters of the word react; the plain word shows without JavaScript.

test.use({ viewport: { width: 1440, height: 900 } })

test('without JavaScript the plain word shows and the drawing is hidden', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('.wordmark-fallback')).toBeVisible()
  await expect(page.locator('#fcv')).toBeHidden()
  await context.close()
})
