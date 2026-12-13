import { expect, test, type Page, type Route } from '@playwright/test'
import { POPUP_DELAY_MS } from '../../lib/popup'

// F15 (plan 16.1): the enquiry popup. These tests clear the "already shown" mark that the other tests use, and move the
// page's clock with Playwright (no real waiting). Mocks: /api/lead and Turnstile. Test data only.

test.use({ storageState: { cookies: [], origins: [] } })

const POPUP = '.enq[role="dialog"]'
const DELAY_MS = POPUP_DELAY_MS

async function mockTurnstile(page: Page) {
  await page.route('**/challenges.cloudflare.com/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.turnstile = {
        render: function (el, opts) { window.__ts = opts; return 'w1' },
        execute: function () { var o = window.__ts; setTimeout(function () { o.callback('fake-turnstile-token') }, 5) },
        reset: function () {}
      };`,
    }),
  )
}

async function start(page: Page) {
  await mockTurnstile(page)
  await page.clock.install()
  await page.goto('/', { waitUntil: 'networkidle' })
}

// Time passes on the page's clock: the popup's timer and its 5 s checks use it.
async function passTime(page: Page, ms: number) {
  await page.clock.fastForward(ms)
}

const ok = (route: Route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })

test('opens once, after 15 s on the page, and never again on reload', async ({ page }) => {
  await start(page)
  await passTime(page, DELAY_MS - 1_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
  await passTime(page, 1_500)
  await expect(page.locator(POPUP)).toBeVisible()

  // It does not take focus: the focused element is not inside the popup.
  expect(await page.evaluate(() => !!document.activeElement?.closest('.enq'))).toBe(false)
  // While it is open the floating buttons are hidden, and the page still scrolls.
  await expect(page.locator('.fc').first()).toHaveCSS('visibility', 'hidden')
  const before = await page.evaluate(() => window.scrollY)
  await page.mouse.wheel(0, 300)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before)

  // Reload: shown once in this browser, so it does not come back.
  await page.reload({ waitUntil: 'networkidle' })
  await passTime(page, DELAY_MS + 10_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
})

test('closes with its button, and not by a tap outside it', async ({ page }) => {
  await start(page)
  await passTime(page, DELAY_MS + 500)
  await expect(page.locator(POPUP)).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('data-popup-open', '') // F21 E-A04: set while open
  await page.mouse.click(4, 4) // a tap outside: the popup stays
  await passTime(page, 300)
  await expect(page.locator(POPUP)).toBeVisible()
  await page.getByRole('button', { name: 'Close' }).click()
  await expect(page.locator(POPUP)).toHaveCount(0)
  await expect(page.locator('html')).not.toHaveAttribute('data-popup-open', '')
})

test('closes with Escape', async ({ page }) => {
  await start(page)
  await passTime(page, DELAY_MS + 500)
  await expect(page.locator(POPUP)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.locator(POPUP)).toHaveCount(0)
})

test('"Add more details" closes it, goes to the form, and keeps what was typed', async ({ page }) => {
  await start(page)
  await passTime(page, DELAY_MS + 500)
  const popup = page.locator(POPUP)
  await expect(popup).toBeVisible()
  await popup.locator('#pop-name').fill('Popup Person')
  await popup.getByRole('button', { name: 'Add more details' }).click()
  await expect(popup).toHaveCount(0)
  await expect(page.locator('#contact form #lead-name')).toHaveValue('Popup Person')
  await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.2 })
})

test('an enquiry from the popup is sent with source popup, and the thank-you shows in the popup', async ({ page }) => {
  const bodies: Array<Record<string, string>> = []
  await page.route('**/api/lead', async (route) => {
    bodies.push(route.request().postDataJSON())
    await ok(route)
  })
  await start(page)
  await passTime(page, DELAY_MS + 500)
  const popup = page.locator(POPUP)
  await popup.locator('#pop-name').fill('Popup Person')
  await popup.locator('#pop-phone').fill('9000000001')
  await popup.locator('.pop-form .sp-btn').click()
  await popup.locator('.pop-form .so[data-v="solar"]').click()
  await popup.getByRole('button', { name: 'Request a callback' }).click()
  await expect(popup.locator('.ok')).toBeVisible()
  expect(bodies[0]).toMatchObject({ name: 'Popup Person', phone: '9000000001', service: 'solar', source: 'popup' })
})

test('a quote button pressed before 15 s stops the popup for this visit', async ({ page, browser }) => {
  // F21 E-A05: a control page in its own browser context, with no click, must show the popup at the same time.
  // Then the empty result below is caused by the click, not by a popup that never opens.
  const other = await browser.newContext()
  const control = await other.newPage()
  await start(control)
  await passTime(control, DELAY_MS + 500)
  await expect(control.locator(POPUP)).toBeVisible()
  await other.close()
  await start(page)
  await page.locator('a[data-quote]:visible').first().click()
  await passTime(page, DELAY_MS + 10_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
})

test('reaching the form before 15 s stops the popup', async ({ page }) => {
  await start(page)
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await passTime(page, DELAY_MS + 10_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
})

test('typing in a form before 15 s stops the popup', async ({ page }) => {
  await start(page)
  await page.locator('#contact form #lead-name').scrollIntoViewIfNeeded()
  await page.locator('#contact form #lead-name').fill('Typed first')
  await passTime(page, DELAY_MS + 10_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
})

test('a time in a hidden tab does not count', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (window as unknown as { __hidden?: boolean }).__hidden ? 'hidden' : 'visible' })
  })
  await start(page)
  await passTime(page, 5_000)
  await page.evaluate(() => {
    ;(window as unknown as { __hidden?: boolean }).__hidden = true
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await passTime(page, 30_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
  await page.evaluate(() => {
    ;(window as unknown as { __hidden?: boolean }).__hidden = false
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await passTime(page, 9_000) // 14 s visible in total: not yet
  await expect(page.locator(POPUP)).toHaveCount(0)
  await passTime(page, 2_000)
  await expect(page.locator(POPUP)).toBeVisible()
})

test('waits while the menu is open, then opens within 5 s of it closing (phone)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await start(page)
  await page.locator('#burger').click()
  await passTime(page, DELAY_MS + 3_000)
  await expect(page.locator(POPUP)).toHaveCount(0)
  await page.keyboard.press('Escape')
  await passTime(page, 6_000)
  await expect(page.locator(POPUP)).toBeVisible()
})

test('phone: a bottom sheet of at most 60% of the screen, fitting 320 px, and it closes when swiped down', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await start(page)
  await passTime(page, DELAY_MS + 500)
  const popup = page.locator(POPUP)
  await expect(popup).toBeVisible()
  // The entrance animation (16 px up) is finished before the position is read.
  await popup.evaluate((el) => el.getAnimations().forEach((animation) => animation.finish()))
  const box = await popup.boundingBox()
  expect(box, 'the popup has a box').not.toBeNull()
  expect(box!.height).toBeLessThanOrEqual(640 * 0.6 + 1)
  expect(box!.y + box!.height).toBeCloseTo(640, 0)
  expect(box!.x).toBeGreaterThanOrEqual(0)
  expect(box!.x + box!.width).toBeLessThanOrEqual(320)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)

  const grip = await popup.locator('.pop-grip').boundingBox()
  expect(grip).not.toBeNull()
  await page.mouse.move(grip!.x + grip!.width / 2, grip!.y + grip!.height / 2)
  await page.mouse.down()
  await page.mouse.move(grip!.x + grip!.width / 2, grip!.y + 140, { steps: 6 })
  await page.mouse.up()
  await expect(popup).toHaveCount(0)
})

test('the popup stays within the screen at 1440 px, and the close button is 44 px', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await start(page)
  await passTime(page, DELAY_MS + 500)
  const popup = page.locator(POPUP)
  await expect(popup).toBeVisible()
  const box = await popup.boundingBox()
  expect(box!.x + box!.width).toBeLessThanOrEqual(1440)
  expect(box!.y + box!.height).toBeLessThanOrEqual(900)
  const close = await page.getByRole('button', { name: 'Close' }).boundingBox()
  expect(close!.width).toBeGreaterThanOrEqual(44)
  expect(close!.height).toBeGreaterThanOrEqual(44)
})

test('after the popup closes, the floating form button says "Form is here", then "Contact us" about 4.5 s later', async ({ page }) => {
  await start(page)
  await passTime(page, DELAY_MS + 500)
  await page.keyboard.press('Escape')
  const tip = page.locator('.fc-item').first().locator('.fc-tip')
  await expect(tip).toHaveText('Form is here')
  await passTime(page, 4_500)
  await expect(tip).toHaveText('Contact us')
})

test('if browser storage is blocked, it is shown once per page load, not on every visit', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      get() {
        throw new Error('storage blocked')
      },
    })
  })
  await start(page)
  await passTime(page, DELAY_MS + 500)
  await expect(page.locator(POPUP)).toBeVisible()
  await page.reload({ waitUntil: 'networkidle' })
  await passTime(page, DELAY_MS + 500)
  await expect(page.locator(POPUP)).toBeVisible() // a new page load may show it again
})
