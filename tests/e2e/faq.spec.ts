import { expect, test } from '@playwright/test'

// T8.1.4 (plan 14), updated in T16: the live site has no FAQ until four answers are confirmed. /styleguide shows
// the list with sample text: one tab for each topic (a dropdown on phones) and native details and summary.

test.use({ viewport: { width: 1440, height: 900 } })

test('the live site has no FAQ section yet', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#faq')).toHaveCount(0)
})

test('the FAQ opens one answer at a time from the summary, with a tab for each topic', async ({ page }) => {
  await page.goto('/styleguide')
  const section = page.locator('section', { has: page.getByRole('heading', { name: 'FAQ layout (sample)' }) })
  await expect(section.locator('details')).toHaveCount(2)
  await expect(section.getByRole('button', { name: 'Solar', exact: true })).toHaveAttribute('aria-pressed', 'true')
  const first = section.locator('details').first()
  await expect(first.locator('p')).toBeHidden()
  await first.locator('summary').click()
  await expect(first.locator('p')).toBeVisible()
  await expect(first.locator('summary')).toContainText('Sample question one?')
  await section.getByRole('button', { name: 'Working with us', exact: true }).click()
  await expect(section.locator('details')).toHaveCount(2)
  await expect(section.locator('details').first().locator('summary')).toContainText('Sample question three?')
})

test('the FAQ answers are no wider than 760 px', async ({ page }) => {
  await page.goto('/styleguide')
  const answer = page.locator('section', { has: page.getByRole('heading', { name: 'FAQ layout (sample)' }) }).locator('details').first()
  await answer.locator('summary').click()
  const width = await answer.locator('p').evaluate((el) => el.getBoundingClientRect().width)
  expect(width).toBeLessThanOrEqual(760)
})
