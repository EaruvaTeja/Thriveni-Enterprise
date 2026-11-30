import { expect, test } from '@playwright/test'

// T8.1.3 (plan 13.3): the live site has no Reviews section until a real review has written permission.
// The layout is shown on /styleguide with sample text.

test.use({ viewport: { width: 1440, height: 900 } })

test('the live site has no Reviews section yet', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#reviews')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Reviews', exact: true })).toHaveCount(0)
})

test('the review layout shows its three sample quotes on /styleguide, ruled, without a carousel', async ({ page }) => {
  await page.goto('/styleguide')
  const list = page
    .locator('section', { has: page.getByRole('heading', { name: 'Review layout (sample)' }) })
    .locator('figure')
  await expect(list).toHaveCount(3)
  await expect(page.getByText('Sample quote one, for layout only.')).toBeVisible()
  await expect(page.locator('[class*="embla"], [aria-roledescription="carousel"]')).toHaveCount(0)
})
