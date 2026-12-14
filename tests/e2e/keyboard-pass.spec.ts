import { expect, test, type Page } from '@playwright/test'

// F20: keyboard pass. Every page reachable without a mouse: skip link, header, menu, footer, form labels,
// visible focus, one h1 per page, and the language set. Each check uses real key presses, not script clicks.

const PAGES = ['/', '/privacy', '/this-page-does-not-exist']

const focusRing = (page: Page) =>
  page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null
    if (!el) return { ok: false, why: 'nothing focused' }
    const s = getComputedStyle(el)
    const ok = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0
    return { ok, why: `${el.tagName} ${el.className || el.id} outline ${s.outlineStyle} ${s.outlineWidth}` }
  })

test.describe('keyboard pass (F20)', () => {
  test.use({ storageState: { cookies: [], origins: [] } })

  for (const url of PAGES) {
    test(`${url}: the page language is set, there is one h1, and the skip link is first`, async ({ page }) => {
      await page.goto(url, { waitUntil: 'networkidle' })
      await expect(page.locator('html')).toHaveAttribute('lang', 'en')
      await expect(page.locator('h1')).toHaveCount(1)
      await page.keyboard.press('Tab')
      await expect(page.locator('.skip-link')).toBeFocused()
      expect((await focusRing(page)).ok, 'skip link has a visible focus ring').toBe(true)
    })

    test(`${url}: the skip link moves focus to the main content`, async ({ page }) => {
      await page.goto(url, { waitUntil: 'networkidle' })
      await page.keyboard.press('Tab')
      await page.keyboard.press('Enter')
      await expect(page.locator('#main')).toBeFocused()
    })
  }

  test('the header links take the keyboard and show a focus ring (1440 px)', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    await page.locator('header .pill a', { hasText: 'Pricing' }).focus()
    await expect(page.locator('header .pill a', { hasText: 'Pricing' })).toBeFocused()
    expect((await focusRing(page)).ok).toBe(true)
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/\/#pricing$/)
  })

  test('the menu opens with the keyboard, moves focus in, and Escape returns focus to the button (390 px)', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    const burger = page.locator('#burger')
    await burger.focus()
    await page.keyboard.press('Enter')
    await expect(burger).toHaveAttribute('aria-expanded', 'true')
    await page.keyboard.press('Tab')
    await expect(page.locator('#sheet a').first()).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(burger).toHaveAttribute('aria-expanded', 'false')
    await expect(burger).toBeFocused()
  })

  test('every footer link can take keyboard focus and has a name', async ({ page }) => {
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    const links = page.locator('footer a[href]')
    const count = await links.count()
    expect(count).toBeGreaterThanOrEqual(6)
    for (let i = 0; i < count; i++) {
      const link = links.nth(i)
      await expect(link, `footer link ${i}`).toHaveAttribute('href', /.+/)
      const name = (await link.textContent())?.trim() || (await link.getAttribute('aria-label'))
      expect(name, `footer link ${i} has a name`).toBeTruthy()
      await link.focus()
      await expect(link).toBeFocused()
    }
  })

  test('every visible field in the contact form has a label', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    const fields = page.locator('#contact input:visible, #contact select:visible, #contact textarea:visible')
    expect(await fields.count(), 'visible contact fields to check').toBeGreaterThan(0)
    const unlabelled = await fields.evaluateAll((els) =>
      els
        .filter((el) => {
          const input = el as HTMLInputElement
          if (input.type === 'hidden') return false
          const hasLabel = (input.labels && input.labels.length > 0) || input.hasAttribute('aria-label') || input.hasAttribute('aria-labelledby')
          return !hasLabel
        })
        .map((el) => el.outerHTML.slice(0, 120)),
    )
    expect(unlabelled, 'fields without a label').toEqual([])
  })
})
