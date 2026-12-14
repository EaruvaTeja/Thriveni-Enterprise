import { expect, test } from '@playwright/test'
import { ABOUT_PHOTOS_SHOWN } from '../../content/about'
import { PHONE_TEL } from '../../content/site'

// T8.1.2 (plan 13.2): the About layout with the draft text, no numbers, no leader-line facts yet.

test.use({ viewport: { width: 1440, height: 900 } })

test('About shows the heading and the draft text, with no [CONFIRM] marker', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#about')
  await expect(section.getByRole('heading', { name: 'A Hyderabad team you can call' })).toBeVisible()
  await expect(section.getByText('works on rooftop solar, home construction and AutoCAD drawings in Hyderabad')).toBeVisible()
  await expect(section.getByText(/CONFIRM/)).toHaveCount(0)
  // F18: the four About pictures are shown (ABOUT_PHOTOS_SHOWN is true). The count is checked against the flag.
  await expect(section.locator('img')).toHaveCount(ABOUT_PHOTOS_SHOWN ? 4 : 0)
  for (const img of await section.locator('img').all()) await expect(img).toHaveAttribute('alt', /.+/)
})

test('About shows no leader-line facts while none are verified', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#about .border-dashed')).toHaveCount(0)
  await expect(page.locator('#about .at li')).toHaveCount(3)
})

test('About has the five services, the three-step plan and the closing band with Call and WhatsApp', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#help .hc')).toHaveCount(5)
  await expect(page.locator('#how .stp3 li')).toHaveCount(3)
  const band = page.locator('#cta')
  await expect(band.getByRole('link', { name: /Call/ })).toHaveAttribute('href', PHONE_TEL)
  await expect(band.getByRole('link', { name: 'WhatsApp' })).toBeVisible()
})

test('About stacks to one column on a phone without horizontal scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const section = page.locator('#about')
  await expect(section.getByRole('heading', { name: 'A Hyderabad team you can call' })).toBeVisible()
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  expect(overflow).toBe(false)
})
