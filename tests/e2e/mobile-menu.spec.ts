import { expect, test } from '@playwright/test'

// T4.2.3 (F12): the menu closes on a link, on Escape and on a tap outside; focus goes back to
// the menu button after a link or Escape.

test.use({ viewport: { width: 390, height: 844 } })

test('a link closes the menu, puts focus back on the button and keeps the section in view', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const burger = page.locator('#burger')
  const sheet = page.locator('#sheet')
  await burger.click()
  await expect(sheet).toHaveClass(/\bopen\b/)
  await sheet.locator('a', { hasText: 'Pricing' }).click()
  await expect(sheet).not.toHaveClass(/\bopen\b/)
  await expect(burger).toBeFocused()
  await expect(page).toHaveURL(/#pricing$/)
  // Wait for the smooth scroll to settle at the section.
  await expect
    .poll(() => page.locator('#pricing').evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
    .toBeLessThan(200)
})

test('Escape closes the menu and returns focus to the button', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const burger = page.locator('#burger')
  await burger.click()
  await page.keyboard.press('Escape')
  await expect(page.locator('#sheet')).not.toHaveClass(/\bopen\b/)
  await expect(burger).toBeFocused()
})

test('a tap outside closes the menu', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#burger').click()
  await expect(page.locator('#sheet')).toHaveClass(/\bopen\b/)
  await page.mouse.click(200, 520)
  await expect(page.locator('#sheet')).not.toHaveClass(/\bopen\b/)
})
