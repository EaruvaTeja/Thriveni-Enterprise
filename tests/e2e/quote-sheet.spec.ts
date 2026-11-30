import { expect, test } from '@playwright/test'

// T7.1.2 (plan 12, 15.4): the quote sheet is shown on /styleguide with plainly fake sample plans.
// The live site shows no sheet while no price is confirmed.

const sheetName = 'Sample quote sheet, not prices'

test('desktop: a ruled table with one column per plan and a Get this quote link each', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/styleguide', { waitUntil: 'networkidle' })
  const table = page.getByRole('table', { name: sheetName })
  await expect(table).toBeVisible()
  await expect(table.getByRole('columnheader', { name: 'Sample plan A' })).toBeVisible()
  await expect(table.getByRole('columnheader', { name: 'Sample plan C' })).toBeVisible()

  const links = page.locator('a:visible', { hasText: 'Get this quote' })
  await expect(links).toHaveCount(3)
  await expect(links.nth(1)).toHaveAttribute('href', '#contact')
  await expect(links.nth(1)).toHaveAttribute('data-source', 'pricing')
  await expect(links.nth(1)).toHaveAttribute('data-message', 'Plan: Sample plan B')
})

test('phone: each plan is a stacked ruled block, and the table is hidden', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/styleguide', { waitUntil: 'networkidle' })
  await expect(page.getByRole('table', { name: sheetName })).toBeHidden()
  for (const name of ['Sample plan A', 'Sample plan B', 'Sample plan C']) {
    await expect(page.getByRole('region', { name })).toBeVisible()
  }
  await expect(page.locator('a:visible', { hasText: 'Get this quote' })).toHaveCount(3)
})

test('the live site shows no quote sheet while no price is confirmed', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#pricing table')).toHaveCount(0)
  await expect(page.locator('#pricing', { hasText: 'Prices updated' })).toHaveCount(0)
})
