import { expect, test } from '@playwright/test'

// T7.1.1 (plan 12), names as in design/pricing.html (T19.2): nothing is confirmed yet, so each tab shows plan names and units, one "Get a quote"
// button, and no price, inclusion or "popular" label.

test.use({ viewport: { width: 1440, height: 900 } })

const tabs: Record<string, string[]> = {
  Solar: ['1 kW system', '3 kW system', '5 kW and above'],
  Construction: ['Basic structure', 'Standard turnkey', 'Premium villa'],
  Drawings: ['Floor plan', 'Full ready-to-build set'],
  Accounts: ['Tally set-up and audit', 'Monthly bookkeeping'],
  Websites: ['Business landing page', 'Full business site'],
}

for (const [tab, names] of Object.entries(tabs)) {
  test(`${tab} tab: plan names, card points, one "Most asked", one "Get a quote" button, no prices`, async ({ page }) => {
    await page.goto('/')
    const section = page.locator('.pricing-list')
    await section.getByRole('button', { name: tab, exact: true }).click()
    await expect(section.getByRole('button', { name: tab, exact: true })).toHaveAttribute('aria-pressed', 'true')

    for (const name of names) {
      await expect(section.getByText(name, { exact: true })).toBeVisible()
    }
    // one "Get a quote" for each plan, plus "Tell us about it" on the last card
    await expect(section.getByRole('link', { name: 'Get a quote' })).toHaveCount(names.length)
    await expect(section.getByText('Quote after a call')).toHaveCount(names.length)
    // one "Most asked" card per service, as in the design; the card points are shown
    await expect(section.getByText('Most asked')).toHaveCount(1)
    await expect(section.getByText('Includes')).toHaveCount(0)
    await expect(section.getByText(/₹/)).toHaveCount(0)
  })
}

test('the pricing tabs can be reached and opened from the keyboard', async ({ page }) => {
  await page.goto('/')
  const construction = page.locator('.pricing-list').getByRole('button', { name: 'Construction', exact: true })
  await construction.focus()
  await page.keyboard.press('Enter')
  await expect(construction).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.pricing-list').getByText('Premium villa', { exact: true })).toBeVisible()
})

test('"Get a quote" on a tab saves that tab for the enquiry form (plan 15.4)', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('.pricing-list')
  await section.getByRole('button', { name: 'Accounts', exact: true }).click()
  const button = section.getByRole('link', { name: 'Get a quote' }).first()
  await expect(button).toHaveAttribute('data-service', 'accounts')
  await expect(button).toHaveAttribute('href', '#contact')
  await button.click()
  const saved = await page.evaluate(() => JSON.parse(sessionStorage.getItem('te.quote.v1') ?? 'null'))
  expect(saved).toEqual({ service: 'accounts', message: 'Plan: Tally set-up and audit', source: 'pricing' })
})
