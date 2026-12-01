import { expect, test } from '@playwright/test'

// T8.1.4 (plan 14): the live site has no FAQ until four answers are confirmed. /styleguide shows
// the accordion with sample text.

test.use({ viewport: { width: 1440, height: 900 } })

test('the live site has no FAQ section yet', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#faq')).toHaveCount(0)
})

test('the FAQ accordion opens one answer at a time from the summary, with Solar and General groups', async ({ page }) => {
  await page.goto('/styleguide')
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'FAQ layout (sample)' }) })
  await expect(section.locator('details')).toHaveCount(4)
  await expect(section.getByRole('heading', { name: 'Solar', exact: true })).toBeVisible()
  await expect(section.getByRole('heading', { name: 'General', exact: true })).toBeVisible()
  const first = section.locator('details').first()
  await expect(first.locator('p')).toBeHidden()
  await first.locator('summary').click()
  await expect(first.locator('p')).toBeVisible()
  await expect(first.locator('summary')).toContainText('Sample question one?')
})

test('the FAQ list is no wider than 760 px', async ({ page }) => {
  await page.goto('/styleguide')
  const list = page.locator('section', { has: page.getByRole('heading', { name: 'FAQ layout (sample)' }) }).locator('details').first()
  const width = await list.evaluate((el) => el.getBoundingClientRect().width)
  expect(width).toBeLessThanOrEqual(760)
})
