import { expect, test } from '@playwright/test'

// T4.2.1: no header, menu or footer link points to a missing section; the 404 page shows.

test('every header and footer link to a section points to a section that exists', async ({ page }) => {
  await page.goto('/')
  const hrefs = await page.locator('header a[href^="#"], footer a[href^="#"]').evaluateAll((links) =>
    links.map((a) => a.getAttribute('href') ?? ''),
  )
  expect(hrefs.length, 'the header and footer have section links').toBeGreaterThan(0)
  for (const href of new Set(hrefs)) {
    const id = href.slice(1)
    expect(await page.locator(`[id="${id}"]`).count(), `section #${id} exists`).toBeGreaterThan(0)
  }
})

test('the menu links on a narrow screen point to sections that exist', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const hrefs = await page.locator('.sheet a[href^="#"], .navbar a[href^="#"]').evaluateAll((links) =>
    links.map((a) => a.getAttribute('href') ?? ''),
  )
  expect(hrefs.length, 'menu links found on a narrow screen').toBeGreaterThan(0)
  for (const href of new Set(hrefs)) {
    expect(await page.locator(`[id="${href.slice(1)}"]`).count(), `section ${href} exists`).toBeGreaterThan(0)
  }
})

test('an unknown page shows the moved message with links home', async ({ page }) => {
  const response = await page.goto('/this-page-does-not-exist')
  expect(response?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Oops, this page is not here' })).toBeVisible()
  await expect(page.locator('#main').getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
  await expect(page.locator('#main').getByRole('link', { name: 'See our services' })).toHaveAttribute('href', '/#services')
  await expect(page.locator('#main').getByRole('link', { name: 'Contact us' })).toHaveAttribute('href', '/#contact')
})
