import { expect, test } from '@playwright/test'

// T16: checks for the parts of the six final designs that have no other test:
// floating buttons, footer links, the phone controls, and no sideways scroll at four widths.

for (const width of [1440, 1024, 390, 320]) {
  test(`the page does not scroll sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/', { waitUntil: 'networkidle' })
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(over).toBeLessThanOrEqual(0)
  })
}

test.describe('floating buttons', () => {
  for (const width of [1440, 390]) {
    test(`Contact and WhatsApp stay on screen at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/', { waitUntil: 'networkidle' })
      await page.evaluate(() => window.scrollTo(0, 1500))
      const box = page.getByRole('group', { name: 'Quick links' })
      await expect(box).toBeVisible()
      const r = await box.boundingBox()
      expect(r).not.toBeNull()
      expect(r!.x + r!.width).toBeLessThanOrEqual(width)
      expect(r!.y + r!.height).toBeLessThanOrEqual(800)
    })
  }

  test('WhatsApp opens wa.me in a new tab, safely', async ({ page }) => {
    await page.goto('/')
    const wa = page.getByRole('link', { name: 'Chat on WhatsApp' })
    await expect(wa).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+\?text=/)
    await expect(wa).toHaveAttribute('target', '_blank')
    await expect(wa).toHaveAttribute('rel', /noopener/)
  })

  test('Contact saves source "floating" and reaches the form', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.getByRole('link', { name: 'Contact us: open the enquiry form' }).click()
    await expect(page).toHaveURL(/#contact$/)
    const saved = await page.evaluate(() => sessionStorage.getItem('te.quote.v1'))
    expect(JSON.parse(saved ?? 'null')).toMatchObject({ service: 'other', source: 'floating' })
    await expect
      .poll(() => page.locator('#contact').evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
      .toBeLessThan(200)
  })
})

test.describe('footer links', () => {
  test('has a Contact us link to the form and a Privacy Policy link', async ({ page }) => {
    await page.goto('/')
    const foot = page.locator('footer')
    await expect(foot.getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '#contact')
    await expect(foot.getByRole('link', { name: /Privacy Policy/ })).toHaveAttribute('href', '/privacy')
  })
})

test.describe('phone controls', () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test('the contact form picks a service from a dropdown and keeps the value', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const btn = page.locator('#contact .sp-btn')
    await btn.scrollIntoViewIfNeeded()
    await expect(btn).toBeVisible()
    await expect(page.locator('#contact .tg')).toBeHidden()
    await btn.click()
    const option = page.locator('#contact #spl [role="option"]').nth(2)
    await option.click()
    await expect(page.locator('#lead-service')).not.toHaveValue('')
    await btn.click()
    await expect(page.locator('#contact #spl [role="option"][aria-selected="true"]')).toHaveCount(1)
  })

  test('the price topic dropdown works with the keyboard', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const btn = page.locator('#pricing .tsel-btn')
    await btn.scrollIntoViewIfNeeded()
    const before = await btn.innerText()
    await btn.focus()
    await page.keyboard.press('ArrowDown')
    await expect(btn).toHaveAttribute('aria-expanded', 'true')
    // The list moves focus to the chosen option on the next frame; wait for it, as a person would.
    await expect(page.locator('#pricing .tsel-o[aria-selected="true"]')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(btn).toHaveAttribute('aria-expanded', 'false')
    expect(await btn.innerText()).not.toBe(before)
    await btn.press('ArrowDown')
    await page.keyboard.press('Escape')
    await expect(btn).toHaveAttribute('aria-expanded', 'false')
    await expect(btn).toBeFocused()
  })
})

test('the About band links to the form and to the phone and WhatsApp', async ({ page }) => {
  await page.goto('/')
  const band = page.locator('#about #cta')
  await expect(band.getByRole('link', { name: 'Send your details' })).toHaveAttribute('href', '#contact')
  await expect(band.locator('a[href^="tel:"]')).toHaveCount(1)
  await expect(band.locator('a[href^="https://wa.me/"]')).toHaveCount(1)
})
