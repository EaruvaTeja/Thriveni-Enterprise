import { expect, test } from '@playwright/test'

// T8.1.4 (plan 14), F12: the live site shows the FAQ, with the confirmed answers (the subsidy answer while the
// subsidy is shown). Answers stay closed until opened. /styleguide shows the layout with sample text: one tab for
// each topic (a dropdown on phones) and native details and summary.

test.use({ viewport: { width: 1440, height: 900 } })

test('the live site shows the FAQ, Solar first, with every answer closed', async ({ page }) => {
  await page.goto('/')
  const faq = page.locator('#faq')
  await expect(faq).toBeVisible()
  await expect(faq.getByRole('heading', { name: 'Common questions' })).toBeVisible()
  await expect(faq.getByRole('button', { name: 'Solar', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(faq.locator('details').first().locator('summary')).toContainText('Is there a subsidy for solar?')
  await expect(faq.locator('details[open]')).toHaveCount(0)
})

test('the live site shows the Work and Reviews sections hidden until they have real content', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#work')).toHaveCount(0)
  await expect(page.locator('#reviews')).toHaveCount(0)
})

test('the FAQ answers open from their summary, and each topic tab shows its own questions', async ({ page }) => {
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

test('on a phone the FAQ topic dropdown replaces the tab row, so only one topic control shows', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const faq = page.locator('#faq')
  await expect(faq.locator('.tsel')).toBeVisible()
  await expect(faq.locator('.seg')).toBeHidden()
  await expect(faq.locator('.tsel-btn')).toContainText('Solar')
})

