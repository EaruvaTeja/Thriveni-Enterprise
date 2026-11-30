import { expect, test } from '@playwright/test'

// T7.1.1 (plan 12): nothing is confirmed yet, so each tab shows plan names and units, one "Get a quote"
// button, and no price, inclusion or "popular" label.

test.use({ viewport: { width: 1440, height: 900 } })

const tabs: Record<string, string[]> = {
  Solar: ['1 kW', '2 kW', '3 kW', '5 kW or more'],
  Construction: ['Basic', 'Standard', 'Premium'],
  Drawings: ['Floor plan', 'Plan and elevation', 'Full set'],
  Accounts: ['Setup', 'Monthly bookkeeping', 'Training'],
  Websites: ['One page', 'Business site', 'Custom'],
}

for (const [tab, names] of Object.entries(tabs)) {
  test(`${tab} tab: plan names, one "Get a quote" button, no prices`, async ({ page }) => {
    await page.goto('/')
    const section = page.locator('#pricing')
    await section.getByRole('tab', { name: tab }).click()
    await expect(section.getByRole('tab', { name: tab })).toHaveAttribute('aria-selected', 'true')

    for (const name of names) {
      await expect(section.getByText(name, { exact: true })).toBeVisible()
    }
    await expect(section.getByRole('link', { name: 'Get a quote' })).toHaveCount(1)
    await expect(section.getByText('Popular', { exact: false })).toHaveCount(0)
    await expect(section.getByText('Includes')).toHaveCount(0)
    await expect(section.getByText(/₹/)).toHaveCount(0)
  })
}

test('the pricing tabs can be reached and opened from the keyboard', async ({ page }) => {
  await page.goto('/')
  const construction = page.locator('#pricing').getByRole('tab', { name: 'Construction' })
  await construction.focus()
  await page.keyboard.press('Enter')
  await expect(construction).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('#pricing').getByText('Premium', { exact: true })).toBeVisible()
})

test('"Get a quote" on a tab saves that tab for the enquiry form (plan 15.4)', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#pricing')
  await section.getByRole('tab', { name: 'Accounts' }).click()
  const button = section.getByRole('link', { name: 'Get a quote' })
  await expect(button).toHaveAttribute('data-service', 'accounts')
  await expect(button).toHaveAttribute('href', '#contact')
  await button.click()
  const saved = await page.evaluate(() => JSON.parse(sessionStorage.getItem('te.quote.v1') ?? 'null'))
  expect(saved).toEqual({ service: 'accounts', message: 'Pricing: Accounts', source: 'pricing' })
})
