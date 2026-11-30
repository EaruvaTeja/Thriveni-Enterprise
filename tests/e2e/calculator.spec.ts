import { expect, test } from '@playwright/test'

// Plan 11.3: with the tariff and the subsidy not yet verified, the calculator shows no savings,
// no subsidy and no bill input. These tests run against the settings as they are in content/solar.ts.

test.use({ viewport: { width: 1440, height: 900 } })

test('unverified tariff and subsidy: no savings and no subsidy', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#units-input')).toBeVisible()

  await expect(page.getByText('Estimated savings')).toHaveCount(0)
  await expect(page.getByText('Central government subsidy')).toHaveCount(0)
  await expect(page.getByText('Registered vendor', { exact: false })).toHaveCount(0)

  // The size and roof figures still show, because they do not depend on the tariff.
  await expect(page.getByText('Suggested system size')).toBeVisible()
  await expect(page.getByText('Roof space required')).toBeVisible()
})
