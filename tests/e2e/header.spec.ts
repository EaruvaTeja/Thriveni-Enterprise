import { expect, test, type Page } from '@playwright/test'
import { PHONE_DISPLAY, PHONE_TEL } from '../../content/site'

// T3.2.3: the menu button and sheet, the press ripple, Copy → Copied, and the call box.
// Test data is generic; the phone number is the public one from content/site.ts.

async function openHome(page: Page) {
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('#desc strong')).toHaveText('Construction')
}

test('the menu opens with the burger and closes on a link', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openHome(page)
  const burger = page.locator('#burger')
  const sheet = page.locator('#sheet')
  await expect(sheet).not.toHaveClass(/\bopen\b/)
  await burger.click()
  await expect(sheet).toHaveClass(/\bopen\b/)
  await expect(burger).toHaveAttribute('aria-expanded', 'true')
  await sheet.locator('a', { hasText: 'Pricing' }).click()
  await expect(sheet).not.toHaveClass(/\bopen\b/)
  await expect(burger).toHaveAttribute('aria-expanded', 'false')
  await expect(page).toHaveURL(/#pricing$/)
})

test('Escape closes the menu and returns focus to the burger', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openHome(page)
  await page.locator('#burger').click()
  await expect(page.locator('#sheet')).toHaveClass(/\bopen\b/)
  await page.keyboard.press('Escape')
  await expect(page.locator('#sheet')).not.toHaveClass(/\bopen\b/)
  await expect(page.locator('#burger')).toBeFocused()
})

test('a tap outside closes the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await openHome(page)
  await page.locator('#burger').click()
  await expect(page.locator('#sheet')).toHaveClass(/\bopen\b/)
  // F3 fix: the tap point is computed from the open sheet's box and must lie below it, so it can never hit a menu link.
  const sheet = await page.locator('#sheet').boundingBox()
  const tap = { x: 200, y: sheet!.y + sheet!.height + 40 }
  expect(tap.y, 'the tap is below the open menu').toBeLessThan(844)
  await page.mouse.click(tap.x, tap.y)
  await expect(page.locator('#sheet')).not.toHaveClass(/\bopen\b/)
})

test('the pill highlight slides under the link that has the pointer', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await openHome(page)
  const ind = page.locator('#ind')
  await expect(ind).toHaveCSS('opacity', '0')
  await page.locator('#pill a', { hasText: 'About' }).hover()
  await expect(ind).toHaveCSS('opacity', '1')
  await page.mouse.move(700, 600)
  await expect(ind).toHaveCSS('opacity', '0')
})

test('Copy puts the number on the clipboard and reads Copied for a moment', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:3100' })
  await openHome(page)
  const copy = page.locator('#copy')
  await copy.click()
  await expect(copy).toHaveText('Copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(PHONE_DISPLAY)
  await expect(copy).toHaveText('Copy', { timeout: 3000 })
})

test('a press on a button makes a ripple that is removed afterwards', async ({ page }) => {
  await openHome(page)
  const cta = page.locator('#home .cta a', { hasText: 'Get a free quote' })
  await cta.dispatchEvent('pointerdown', { clientX: 10, clientY: 10, bubbles: true })
  await expect(cta.locator('span.rp')).toHaveCount(1)
  await expect(cta.locator('span.rp')).toHaveCount(0, { timeout: 2000 })
})

test('a press on the hero draws the ring of plus signs on the canvas', async ({ page }) => {
  await openHome(page)
  const ring = page.locator('#ascii')
  const box = await page.locator('#home').boundingBox()
  if (!box) throw new Error('hero has no box')
  const blank = await ring.evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0))
  expect(blank).toBe(false)
  await page.mouse.move(box.x + 120, box.y + 300)
  await page.mouse.down()
  await page.mouse.up()
  await expect
    .poll(() => ring.evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0)), { timeout: 1000 })
    .toBe(true)
})

test('the call box shows the number as a tel link', async ({ page }) => {
  await openHome(page)
  await expect(page.locator('#home .cmd a[data-fix]')).toHaveAttribute('href', PHONE_TEL)
  await expect(page.locator('#home .cmd a[data-fix]')).toHaveText(PHONE_DISPLAY)
})
