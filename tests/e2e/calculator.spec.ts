import { expect, test } from '@playwright/test'

// Plan 11.3: with the tariff and the subsidy not yet verified, the calculator shows no savings,
// no subsidy and no bill input. These tests run against the settings as they are in content/solar.ts.
// The subsidy date rule is tested as pure functions in tests/unit/estimate.test.ts (both sides of midnight).

test.use({ viewport: { width: 1440, height: 900 } })

test('unverified tariff and subsidy: no savings, no subsidy, no bill input', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#units-input')).toBeVisible()

  await expect(page.locator('#bill-input')).toHaveCount(0)
  await expect(page.getByText('Estimated savings')).toHaveCount(0)
  await expect(page.getByText('Central government subsidy')).toHaveCount(0)
  await expect(page.getByText('Registered vendor', { exact: false })).toHaveCount(0)

  // The size and roof figures still show, because they do not depend on the tariff.
  await expect(page.getByText('Suggested system size')).toBeVisible()
  await expect(page.getByText('Roof space required')).toBeVisible()
})

test('typing 300 in the units box gives 300', async ({ page }) => {
  await page.goto('/')
  const units = page.locator('#units-input')
  await expect(units).toBeVisible()

  await units.fill('')
  await units.pressSequentially('300')
  // Mid-typing the box keeps what was typed; it is not clamped on each key.
  await expect(units).toHaveValue('300')

  await units.press('Enter')
  await expect(units).toHaveValue('300')
  await expect(page.locator('#calculator input[type="range"]').first()).toHaveValue('300')
  await expect(page.getByText('Suggested size: 3 kW')).toBeVisible()
})

test('a units value below the minimum is limited when the box is left', async ({ page }) => {
  await page.goto('/')
  const units = page.locator('#units-input')
  await units.fill('5')
  await expect(units).toHaveValue('5')
  await units.press('Tab')
  await expect(units).toHaveValue('50')
})

test('the calculator renders without a hydration error', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('#units-input')).toBeVisible()
  const hydration = problems.filter((text) => /hydrat|did not match|#418|#423|#425/i.test(text))
  expect(hydration).toEqual([])
})
