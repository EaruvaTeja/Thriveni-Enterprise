import { expect, test, type Browser, type Page, type Route } from '@playwright/test'

// F14 (plan 15.4): every visible quote link on the page fills the enquiry form with its own service and message,
// and the request sends its own source. /api/lead and Turnstile are mocked; test data only.

import { SERVICE_IDS } from '../../lib/lead-schema'

const SERVICES: readonly string[] = SERVICE_IDS
const ok = (route: Route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })

// The popup (F15) is marked as shown, so it cannot open in these short pages (see playwright.config.ts).
async function suppressPopup(page: Page) {
  await page.addInitScript(() => {
    try {
      localStorage.setItem('te.popup.v1', '1')
    } catch {
      // storage blocked: nothing to suppress
    }
  })
}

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

type QuoteLink = { index: number; service: string | null; message: string | null; source: string | null; label: string }

for (const width of [1440, 390]) {
  test.describe(`${width} px`, () => {
    // Reduced motion makes the smooth scroll after a link click instant, so the button is still when it is clicked.
    test.use({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })

    test('each visible quote link fills the form and sends its own service, message and source', async ({ browser }) => {
      test.setTimeout(240_000)
      const links = await visibleQuoteLinks(browser, width)
      // The home page has about ten visible quote links; a shorter list means the test is not looking at the page.
      expect(links.length, 'visible quote links on the page').toBeGreaterThanOrEqual(8)

      for (const link of links) {
        // A new browser context per link: no saved values or typed draft can carry over from the link before.
        const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
        const page = await context.newPage()
        await suppressPopup(page)
        await mockTurnstile(page)
        const bodies: Array<Record<string, string>> = []
        await page.route('**/api/lead', async (route) => {
          bodies.push(route.request().postDataJSON())
          await ok(route)
        })
        await page.goto('/', { waitUntil: 'networkidle' })

        // The page must have finished rendering, or the list read above no longer matches the page.
        await page.waitForLoadState('networkidle')
        const target = page.locator('a[data-quote]:visible').nth(link.index)
        await target.scrollIntoViewIfNeeded()
        await target.click()
        await page.waitForFunction(() => typeof (window as unknown as { turnstile?: unknown }).turnstile !== 'undefined')

        const form = page.locator('#contact form')
        // F22 T2-08: a link must name a real service (or none) and must carry a source; no silent fallback to '' or 'direct'.
        expect(link.service === null || SERVICES.includes(link.service), `${link.label}: service is a real one`).toBe(true)
        expect(link.source, `${link.label}: has a source`).not.toBeNull()
        const expectedService = link.service ?? ''
        // F21 E-B01: no 'if' here. A link with no service or message must leave that field empty, and this says so.
        await expect(form.locator('#lead-service'), `${link.label}: service`).toHaveValue(expectedService)
        await expect(form.locator('#lead-message'), `${link.label}: message`).toHaveValue(link.message ?? '')

        await form.locator('#lead-name').fill('Test Person')
        await form.locator('#lead-phone').fill('9000000000')
        await form.getByRole('button', { name: 'Request a callback' }).click()
        await expect(page.locator('#contact .ok'), `${link.label}: enquiry sent`).toBeVisible()

        const sent = bodies[0]
        expect(sent.source, `${link.label}: source`).toBe(link.source)
        expect(sent.service ?? '', `${link.label}: sent service`).toBe(expectedService)
        expect(sent.message ?? '', `${link.label}: sent message`).toBe(link.message ?? '')
        await context.close()
      }
    })
  })
}

// The links as the page has them, read once: service, message, source and a name for error messages.
async function visibleQuoteLinks(browser: Browser, width: number): Promise<QuoteLink[]> {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce' })
  const page = await context.newPage()
  await suppressPopup(page)
  await mockTurnstile(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  const links = await page.locator('a[data-quote]:visible').evaluateAll((els) =>
    els.map((el, index) => {
      const a = el as HTMLAnchorElement
      return {
        index,
        service: a.getAttribute('data-service'),
        message: a.getAttribute('data-message'),
        source: a.getAttribute('data-source'),
        label: (a.textContent ?? '').trim().slice(0, 40) || a.getAttribute('aria-label') || '',
      }
    }),
  )
  await context.close()
  return links
}
