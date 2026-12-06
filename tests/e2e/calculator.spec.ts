import { expect, test } from '@playwright/test'

// Plan 11.3: with the tariff and the subsidy not yet verified, the calculator shows no savings,
// no subsidy and no bill input. These tests run against the settings as they are in content/solar.ts
// (both flags false: Teja alone switches them on, see Docs/PROGRESS.md T19.2).
// The ON state is proved without changing the flags: tests/unit/calculator-gates.test.ts mocks the content module.
// The subsidy date rule is tested as pure functions in tests/unit/estimate.test.ts (both sides of midnight).

test.use({ viewport: { width: 1440, height: 900 } })

test('unverified tariff and subsidy: no savings, no subsidy, no bill input', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#units-input')).toBeVisible()

  await expect(page.locator('#bill-input')).toHaveCount(0)
  await expect(page.locator('#calculator').getByText(/saves about|Energy charges now/)).toHaveCount(0)
  await expect(page.locator('#calculator').getByText(/subsidy|Government support/i)).toHaveCount(0)

  // The size and roof figures still show, because they do not depend on the tariff.
  await expect(page.getByText('Suggested system', { exact: true })).toBeVisible()
  await expect(page.getByText(/sq ft of roof/)).toBeVisible()
})

test('unverified: Business mode shows no savings and no government panel; its bill option stays off', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#calculator')
  await section.getByRole('button', { name: 'Business', exact: true }).click()
  await expect(section.locator('#gvh')).toHaveCount(0)
  await expect(section.locator('#gvb')).toHaveCount(0)
  await expect(section.locator('#sbr')).toHaveCount(0)
  // the switch is shown as in the design; a business roof keeps the units option only (approved deviation 8)
  await expect(section.getByRole('button', { name: 'Bill in ₹' })).toBeDisabled()
  await expect(section.getByText(/saves about|Energy charges now|subsidy/i)).toHaveCount(0)
  await expect(section.getByText('Suggested system', { exact: true })).toBeVisible()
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
  await expect(page.locator('#rg')).toHaveValue('300')
  await expect(page.locator('#calculator').getByText(/Suggested size:/)).toHaveCount(0)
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

test('the solar estimate sits inside the single Pricing section, with the same service separator', async ({ page }) => {
  await page.goto('/')
  const structure = await page.locator('#pricing').evaluate((section) => ({
    calculator: section.querySelector('#calculator')?.tagName ?? null,
    calculatorIsSection: section.querySelector('section#calculator') !== null,
    pricingList: section.querySelector('.pricing-list') !== null,
    divider: section.querySelector(':scope > .dash') !== null,
  }))
  expect(structure).toEqual({
    calculator: 'DIV',
    calculatorIsSection: false,
    pricingList: true,
    divider: true,
  })
  await expect(page.locator('section#calculator')).toHaveCount(0)
  await expect(page.locator('#pricing #calculator')).toBeVisible()
})

test('the heading, the size and the roof space show', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#calculator')
  await expect(section.getByRole('heading', { name: 'How much solar does your roof need?' })).toBeVisible()
  await expect(section.locator('.kw')).toHaveText('3.0')
  await expect(section.getByText('about 6 panels and 324 sq ft of roof')).toBeVisible()
})

test('the quote link carries the calculator values as data, not in the address', async ({ page }) => {
  await page.goto('/')
  const link = page.getByRole('link', { name: 'Get an exact quote' })
  await expect(link).toHaveAttribute('href', '#contact')
  await expect(link).toHaveAttribute('data-quote', 'true')
  await expect(link).toHaveAttribute('data-service', 'solar')
  await expect(link).toHaveAttribute('data-source', 'calculator')
  await expect(link).toHaveAttribute('data-message', 'Solar estimate: 3.0 kW for about 300 units a month.')
})

test('on a phone the inputs come before the results', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const inputs = await page.locator('#units-input').boundingBox()
  const results = await page.locator('#res').boundingBox()
  expect(inputs && results && inputs.y < results.y).toBe(true)
})

test('the size buttons work from the keyboard', async ({ page }) => {
  await page.goto('/')
  const larger = page.getByRole('button', { name: 'Larger system' })
  await larger.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByText('3.5 kW', { exact: true }).first()).toBeVisible()
})

test('the panel tiles show round(kW × 2) panels and follow the size', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('#calculator .pn.on')).toHaveCount(6)
  await page.getByRole('button', { name: 'Larger system' }).click()
  await expect(page.locator('#calculator .pn.on')).toHaveCount(7)
})

test('a home can switch to Bill in ₹ and type a bill, as in the design', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#calculator')
  const bill = section.getByRole('button', { name: 'Bill in ₹' })
  await expect(bill).toBeEnabled()
  await bill.click()
  await expect(bill).toHaveAttribute('aria-pressed', 'true')
  await expect(section.getByText('Monthly electricity bill')).toBeVisible()
  await expect(section.locator('#units-input')).toHaveValue(/₹?[\d,]+/)
  await expect(section.getByText(/That is about [\d,]+ units a month\./)).toBeVisible()
  await section.getByRole('button', { name: 'Units', exact: true }).click()
  await expect(section.getByText('Monthly electricity used')).toBeVisible()
})
