import { expect, test, type Page } from '@playwright/test'

// T4.2.2: the sticky bar (plan 8.2 and F11): fixed after the hero, hides going down, shows going up,
// marks the section in view, and the skip link is the first focusable item.

async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForTimeout(250)
}

test.use({ viewport: { width: 1440, height: 900 } })

test('the bar is not sticky at the top and becomes fixed after the hero', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const bar = page.locator('.navbar')
  await expect(bar).not.toHaveAttribute('data-stuck', '')
  await scrollTo(page, 1200)
  await expect(bar).toHaveAttribute('data-stuck', '')
  await expect(bar).toHaveCSS('position', 'fixed')
  // A jump down slides it away (8.2); scrolling up brings it back at the top of the screen.
  await scrollTo(page, 1000)
  await expect(bar).not.toHaveAttribute('data-hidden', '')
  const top = await bar.evaluate((el) => el.getBoundingClientRect().top)
  expect(Math.abs(top)).toBeLessThan(1)
})

test('the bar hides going down and shows going up', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const bar = page.locator('.navbar')
  await scrollTo(page, 1200)
  await scrollTo(page, 1600)
  await expect(bar).toHaveAttribute('data-hidden', '')
  await scrollTo(page, 1400)
  await expect(bar).not.toHaveAttribute('data-hidden', '')
})

test('the link of the section in view is marked current', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const pricingTop = await page.locator('#pricing').evaluate((el) => el.getBoundingClientRect().top + window.scrollY)
  await scrollTo(page, pricingTop - 200)
  await expect(page.locator('#pill a[href="#pricing"]')).toHaveAttribute('aria-current', 'true')
  await expect(page.locator('#pill a[href="#services"]')).not.toHaveAttribute('aria-current', 'true')
})

test('the skip link is the first focusable item and goes to the main content', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#main')).toBeFocused()
})
