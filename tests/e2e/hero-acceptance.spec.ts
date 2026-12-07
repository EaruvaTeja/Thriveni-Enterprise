import { expect, test } from '@playwright/test'

// T3.3.1: the checks in plan 9.7 that the other hero tests do not cover.
// Test data is generic; no business data is used here.

test.describe('JavaScript off', () => {
  test.use({ javaScriptEnabled: false })
  test('the headline, drawing and tabs render, and the page does not scroll sideways', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' })
    await expect(page.locator('#home h1')).toBeVisible()
    await expect(page.locator('#house .ly')).toHaveCount(6)
    await expect(page.locator('#home .tab')).toHaveCount(5)
    const sideways = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(sideways).toBeLessThanOrEqual(0)
  })
})

test('the keyboard can reach the tabs, Pause, the links and Copy', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const reached: string[] = []
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press('Tab')
    const label = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null
      return el ? (el.id || el.textContent || el.tagName).trim().replace(/\s+/g, ' ') : ''
    })
    reached.push(label)
  }
  // F3 fix: exact labels (case-insensitive). A substring match let "Solar" or "copy" inside other text pass.
  for (const want of ['Get a quote', 'Solar', 'Accounts', 'motion', 'copy']) {
    expect(reached.some((r) => r.toLowerCase() === want.toLowerCase()), `keyboard reaches "${want}"`).toBe(true)
  }
})

test('the page logs no console errors or hydration warnings', async ({ page }) => {
  const problems: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') problems.push(`${msg.type()}: ${msg.text()}`)
  })
  page.on('pageerror', (err) => problems.push(`pageerror: ${err.message}`))
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  expect(problems).toEqual([])
})
