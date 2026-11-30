import { expect, test } from '@playwright/test'

// T5.1.2 (plan 10): drawings. Phones: every row has its own drawing. Desktop: one sticky drawing
// shows the layer in view.

test('on a phone every service row has its own visible drawing', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const rows = page.locator('.service-row-obs')
  await expect(rows).toHaveCount(5)
  for (let i = 0; i < 5; i++) {
    const drawing = rows.nth(i).locator('svg.svc-drawing')
    await drawing.scrollIntoViewIfNeeded()
    await expect(drawing).toBeVisible()
    const box = await drawing.boundingBox()
    expect(box?.width ?? 0).toBeGreaterThan(120)
  }
})

test('on desktop one sticky drawing is shown, the one for the row in view', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#service-websites').scrollIntoViewIfNeeded()
  await page.locator('#service-websites').hover()
  await page.waitForTimeout(900)
  const shown = page.locator('#services .hidden.md\\:block svg.svc-drawing')
  await expect(shown).toHaveCount(5)
  const visibleCount = await page.locator('#services .hidden.md\\:block > div > div').evaluateAll(
    (nodes) => nodes.filter((n) => getComputedStyle(n).opacity === '1').length,
  )
  expect(visibleCount).toBe(1)
})

// T5.1.3 (plan 10): rows and links.

test('See prices opens the matching pricing tab', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#service-websites a', { hasText: 'See prices' }).click()
  await expect(page.getByRole('tab', { name: 'Websites' })).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tab', { name: 'Solar' })).toHaveAttribute('aria-selected', 'false')
})

test('Ask about this saves the right service for the quote form', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#service-accounts a', { hasText: 'Ask about this' }).click()
  const saved = await page.evaluate(() => sessionStorage.getItem('te.quote.v1'))
  expect(JSON.parse(saved ?? 'null')).toMatchObject({ service: 'accounts', source: 'services' })
})

test('Solar has the savings estimate, and it leads to the calculator', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const link = page.locator('#service-solar a', { hasText: 'Estimate your savings' })
  await expect(link).toHaveAttribute('href', '#calculator')
  await expect(page.locator('#service-construction a', { hasText: 'Estimate your savings' })).toHaveCount(0)
  await link.click()
  await expect
    .poll(() => page.locator('#calculator').evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
    .toBeLessThan(200)
})

test('keyboard focus on a row shows that row\'s drawing on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#service-websites a', { hasText: 'See prices' }).focus()
  // The drawing fades in over 700 ms; wait for the end of the fade.
  const opacities = () =>
    page.locator('#services .hidden.md\\:block > div > div').evaluateAll((nodes) => nodes.map((n) => getComputedStyle(n).opacity))
  await expect.poll(async () => (await opacities())[4], { timeout: 5000 }).toBe('1')
  const settled = await opacities()
  expect(settled.filter((o) => o === '1')).toHaveLength(1)
})
