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
