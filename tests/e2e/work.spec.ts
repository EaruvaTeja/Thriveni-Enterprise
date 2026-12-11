import { expect, test } from '@playwright/test'

// T8.1.1 (plan 13.1): hidden on the live site until three real photos exist. The grid and lightbox
// are shown on /styleguide with plain placeholder boxes.

test('the live site has no Work section yet', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#work')).toHaveCount(0)
  await expect(page.getByRole('heading', { name: 'Our work' })).toHaveCount(0)
})

test('the placeholder grid opens a lightbox, moves with arrows and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/styleguide', { waitUntil: 'networkidle' })
  const grid = page.getByRole('list').filter({ has: page.getByText('Placeholder photo').first() }).first()
  await expect(grid.getByRole('button', { name: /Open photo: Placeholder 1/ })).toBeVisible()

  await grid.getByRole('button', { name: /Open photo: Placeholder 1/ }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await expect(dialog.getByText('1 of 4')).toBeVisible()

  await page.keyboard.press('ArrowRight')
  await expect(dialog.getByText('2 of 4')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await expect(dialog.getByText('1 of 4')).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
})

test('the filter pills narrow the grid to one service', async ({ page }) => {
  await page.goto('/styleguide', { waitUntil: 'networkidle' })
  const solarPill = page.locator('section', { has: page.getByRole('button', { name: /Open photo/ }) }).getByRole('button', { name: 'Solar', exact: true }).first()
  await expect(page.getByRole('button', { name: /Open photo: Placeholder 2/ }).first()).toBeAttached() // F21 E-B23
  await solarPill.click()
  await expect(solarPill).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: /Open photo: Placeholder 2/ })).toHaveCount(0)
  await expect(page.getByRole('button', { name: /Open photo: Placeholder 1/ })).toBeVisible()
})
