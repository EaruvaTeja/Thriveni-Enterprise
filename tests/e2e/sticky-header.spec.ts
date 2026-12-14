import { expect, test, type Page } from '@playwright/test'

// T4.2.2: the sticky bar (plan 8.2 and F11): fixed after the hero, hides going down, shows going up,
// marks the section in view, and the skip link is the first focusable item.

// F8.4: the bar decides on an animation frame after each scroll. Wait for the scroll to land and for two frames,
// instead of a fixed 250 ms that a loaded machine can miss.
async function scrollTo(page: Page, y: number) {
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
  await page.waitForFunction((top) => Math.abs(window.scrollY - top) < 1, y)
  await page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))))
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
  // F8.4: the bar slides back in over a short transition; wait for it to land instead of reading it mid-slide.
  await expect.poll(() => bar.evaluate((el) => Math.abs(el.getBoundingClientRect().top))).toBeLessThan(1)
})

test('the bar hides going down and shows going up', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const bar = page.locator('.navbar')
  await scrollTo(page, 1200)
  // F8.4: the bar starts listening once the page has hydrated. If the scrolls came before that, it would start from the
  // scroll position it found and never see a move down. Wait until it has reacted to the first scroll.
  await expect(bar).toHaveAttribute('data-stuck', '')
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
