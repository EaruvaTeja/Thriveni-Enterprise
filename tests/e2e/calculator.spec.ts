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

test('no small label above the heading, and the leader rows show the figures', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#calculator')
  await expect(section.getByRole('heading', { name: 'How much solar does your roof need?' })).toBeVisible()
  await expect(section.getByText('Calculate your system')).toHaveCount(0)

  await expect(section.getByText('Suggested system size')).toBeVisible()
  await expect(section.getByText('3.0 kW', { exact: true }).first()).toBeVisible()
  await expect(section.getByText('about 324 sq ft')).toBeVisible()
})

test('the quote link carries the calculator values as data, not in the address', async ({ page }) => {
  await page.goto('/')
  const link = page.getByRole('link', { name: 'Get an exact quote' })
  await expect(link).toHaveAttribute('href', '#contact')
  await expect(link).toHaveAttribute('data-quote', 'true')
  await expect(link).toHaveAttribute('data-service', 'solar')
  await expect(link).toHaveAttribute('data-source', 'calculator')
  await expect(link).toHaveAttribute('data-message', 'Calculator: 300 units a month, 3 kW.')
})

test('on a phone the inputs come before the results', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const inputs = await page.locator('#units-input').boundingBox()
  const results = await page.getByRole('heading', { name: 'Suggested solar solution' }).boundingBox()
  expect(inputs && results && inputs.y < results.y).toBe(true)
})

test('the size buttons work from the keyboard', async ({ page }) => {
  await page.goto('/')
  const larger = page.getByRole('button', { name: 'Larger system' })
  await larger.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('3.5 kW', { exact: true }).first()).toBeVisible()
})

test('the roof shows round(kW × 2) panels and follows the size', async ({ page }) => {
  await page.goto('/')
  const roof = page.getByRole('img', { name: /Roof with \d+ panels/ })
  await expect(roof).toHaveAttribute('aria-label', 'Roof with 6 panels')
  await expect(page.locator('#calculator figcaption')).toHaveText('Drawing is illustrative. 6 panels.')
  await page.getByRole('button', { name: 'Larger system' }).click()
  await expect(roof).toHaveAttribute('aria-label', 'Roof with 7 panels')
})
