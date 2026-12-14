import { expect, test, type Page, type Route } from '@playwright/test'

// T10.1.2 (plan 15.3 and 15.4): every state of the form, with /api/lead mocked. Test data only.

test.use({ viewport: { width: 1440, height: 900 } })

test.beforeEach(async ({ page }) => {
  await mockTurnstile(page, 'pass')
})

const SUBMISSION_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

// A stand-in for Cloudflare's script: "pass" returns a token, "refuse" returns an error (plan 15.3).
async function mockTurnstile(page: Page, mode: 'pass' | 'refuse' = 'pass') {
  await page.route('**/challenges.cloudflare.com/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.turnstile = {
        render: function (el, opts) { window.__ts = opts; return 'w1' },
        execute: function () {
          var o = window.__ts;
          setTimeout(function () {
            ${mode === 'pass' ? "o.callback('fake-turnstile-token')" : "o['error-callback']('fake')"};
          }, 5)
        },
        reset: function () {}
      };`,
    }),
  )
}

// The widget loads when the form is near the screen (plan 15.3), so scroll there and wait for it.
async function readyForm(page: Page) {
  await page.locator('#contact form').scrollIntoViewIfNeeded()
  await page.waitForFunction(() => typeof (window as unknown as { turnstile?: unknown }).turnstile !== 'undefined')
}

async function fillValid(page: Page) {
  await readyForm(page)
  const form = page.locator('#contact form')
  await form.locator('#lead-name').fill('Test Person')
  await form.locator('#lead-phone').fill('9000000000')
  await form.locator('.tl', { hasText: 'Solar' }).click()
  return form
}

async function mockApi(page: Page, reply: (route: Route) => void | Promise<void>, bodies: unknown[] = []) {
  await page.route('**/api/lead', async (route) => {
    bodies.push(route.request().postDataJSON())
    await reply(route)
  })
}

const ok = (route: Route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' })
const fail = (route: Route) => route.fulfill({ status: 502, contentType: 'application/json', body: '{"ok":false,"code":"UPSTREAM"}' })

test('idle: the heading, the button and the consent line, with no privacy link yet', async ({ page }) => {
  await page.goto('/')
  const section = page.locator('#contact')
  await expect(section.getByRole('heading', { name: 'Tell us what you need' })).toBeVisible()
  await expect(section.getByRole('button', { name: 'Request a callback' })).toBeEnabled()
  await expect(section.getByText('By sending, you agree that we may contact you about your enquiry.')).toBeVisible()
  await expect(section.locator('a[href="/privacy"]')).toHaveCount(0)
})

test('checking: empty submit shows the errors and moves focus to the first field', async ({ page }) => {
  await page.goto('/')
  const form = page.locator('#contact form')
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(form.getByText('Enter your name')).toBeVisible()
  await expect(form.getByText('Enter a 10-digit mobile number')).toBeVisible()
  await expect(form.locator('#lead-service-error')).toHaveText('Choose a service')
  await expect(form.locator('input[name="svc"]').first()).toBeFocused()
})

test('checking: a bad email shows its message and nothing is sent', async ({ page }) => {
  const bodies: unknown[] = []
  await mockApi(page, ok, bodies)
  await page.goto('/')
  const form = await fillValid(page)
  await form.locator('#lead-email').fill('not-an-email')
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(form.getByText('Check the email address')).toBeVisible()
  expect(bodies).toEqual([])
})

test('sending: the button says Sending…, is locked, and a double click sends once', async ({ page }) => {
  const bodies: unknown[] = []
  let release: () => void = () => {}
  const gate = new Promise<void>((resolve) => (release = resolve))
  await mockApi(page, async (route) => {
    await gate
    await ok(route)
  }, bodies)
  await page.goto('/')
  const form = await fillValid(page)
  const button = form.getByRole('button', { name: 'Request a callback' })
  await button.click()
  const sending = form.getByRole('button', { name: 'Sending…' })
  await expect(sending).toBeDisabled()
  await sending.click({ force: true })
  release()
  await expect(page.getByText('Thank you, Test. We have your request.')).toBeVisible()
  expect(bodies.length).toBe(1)
})

test('success: shown only for ok true, with Call and WhatsApp', async ({ page }) => {
  await mockApi(page, ok)
  await page.goto('/')
  await (await fillValid(page)).getByRole('button', { name: 'Request a callback' }).click()
  const thanks = page.locator('#contact .ok')
  await expect(thanks).toHaveText(/Thank you, Test\. We have your request\./)
  await expect(thanks.getByRole('link', { name: /Call \+91/ })).toHaveAttribute('href', 'tel:+919704618853')
  await expect(thanks.getByRole('link', { name: 'WhatsApp' })).toBeVisible()
})

test('failure: a server error shows the message, keeps the details and offers Try again and WhatsApp', async ({ page }) => {
  await mockApi(page, fail)
  await page.goto('/')
  const form = await fillValid(page)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ferr')).toContainText("We couldn\u2019t send that. Your details are still here.")
  await expect(form.locator('#lead-name')).toHaveValue('Test Person')
  await expect(form.getByRole('button', { name: 'Try again' })).toBeVisible()
  const wa = form.getByRole('link', { name: 'Send it on WhatsApp' })
  await expect(wa).toHaveAttribute('href', /^https:\/\/wa\.me\/919704618853\?text=/)
  expect(decodeURIComponent((await wa.getAttribute('href')) ?? '')).toContain('Name: Test Person')
})

test('failure: a 200 answer without ok true is still a failure', async ({ page }) => {
  await mockApi(page, (route) => route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":false}' }))
  await page.goto('/')
  await (await fillValid(page)).getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ferr')).toBeVisible()
  await expect(page.locator('#contact .ok')).toHaveCount(0)
})

test('Try again reuses the same submission ID, and success follows it', async ({ page }) => {
  const bodies: Array<{ submissionId: string }> = []
  let attempt = 0
  await mockApi(page, (route) => {
    attempt += 1
    return attempt === 1 ? fail(route) : ok(route)
  }, bodies)
  await page.goto('/')
  const form = await fillValid(page)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await page.getByRole('button', { name: 'Try again' }).click()
  await expect(page.getByText('Thank you, Test. We have your request.')).toBeVisible()
  expect(bodies.length).toBe(2)
  expect(bodies[0].submissionId).toMatch(SUBMISSION_RE)
  expect(bodies[1].submissionId).toBe(bodies[0].submissionId)
})

test('a refused Turnstile token sends nothing and shows the failure state', async ({ page }) => {
  const bodies: unknown[] = []
  await page.unroute('**/challenges.cloudflare.com/**')
  await mockTurnstile(page, 'refuse')
  await mockApi(page, ok, bodies)
  await page.goto('/')
  await (await fillValid(page)).getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ferr')).toContainText('send that')
  expect(bodies).toEqual([])
})

test('the request carries the Turnstile token, the form values and a source', async ({ page }) => {
  const bodies: Array<Record<string, string>> = []
  await mockApi(page, ok, bodies)
  await page.goto('/')
  const form = await fillValid(page)
  await form.locator('#lead-phone').fill('+91 90000 00000')
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ok')).toBeVisible()
  // The phone is sent as the 10 digits the schema saves (plan 15.2).
  expect(bodies[0]).toMatchObject({ name: 'Test Person', phone: '9000000000', service: 'solar', source: 'direct', company_website: '', turnstileToken: 'fake-turnstile-token' })
})

test('a filled trap field stops the send in the browser', async ({ page }) => {
  const bodies: unknown[] = []
  await mockApi(page, ok, bodies)
  await page.goto('/')
  const form = await fillValid(page)
  // A form-filling bot types into the hidden field.
  await form.locator('input[name="company_website"]').fill('https://spam.example', { force: true })
  // F21 E-A07: listen for the request before clicking; no request within 1.5 s means nothing was sent.
  const sent = page.waitForRequest('**/api/lead', { timeout: 1500 }).then(() => true, () => false)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  expect(await sent, 'the trap-filled form sends no request').toBe(false)
  expect(bodies).toEqual([])
})

test('"Get a quote" on the Accounts tab selects Accounts, adds its message once, and sends source pricing', async ({ page }) => {
  const bodies: Array<Record<string, string>> = []
  await mockApi(page, ok, bodies)
  await page.goto('/')
  await page.locator('#pricing').getByRole('button', { name: 'Accounts', exact: true }).click()
  await page.locator('#pricing').getByRole('link', { name: 'Get a quote' }).first().click()
  await readyForm(page)
  const form = page.locator('#contact form')
  await expect(form.locator('#lead-service')).toHaveValue('accounts')
  await expect(form.locator('#lead-message')).toHaveValue('Plan: Tally set-up and audit')
  await form.locator('#lead-name').fill('Test Person')
  await form.locator('#lead-phone').fill('9000000000')
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ok')).toBeVisible()
  expect(bodies[0]).toMatchObject({ service: 'accounts', message: 'Plan: Tally set-up and audit', source: 'pricing' })
})

test('"Ask about this" on a service selects that service', async ({ page }) => {
  await page.goto('/')
  await page.locator('#services').getByRole('tab', { name: /Accounts/ }).first().click()
  await page.locator('#services a', { hasText: 'Ask about this' }).click()
  await expect(page.locator('#contact form #lead-service')).toHaveValue('accounts')
})

test('typed values are kept for the tab after a reload', async ({ page }) => {
  await page.goto('/')
  await page.locator('#contact form #lead-name').fill('Test Person')
  // F21 E-A09: wait until the draft is in session storage, so the reload cannot beat the save.
  await expect.poll(() => page.evaluate(() => sessionStorage.getItem('te.lead.draft.v1') ?? '')).toContain('Test Person')
  await page.reload()
  await expect(page.locator('#contact form #lead-name')).toHaveValue('Test Person')
})

test('the contact section fits a 320 px phone with no horizontal scroll', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/')
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
  expect(overflow).toBe(false)
  await expect(page.locator('#contact form #lead-name')).toBeVisible()
})

// F14: keyboard focus after each state change. A keyboard or screen reader user must land on the next useful control.
test('focus: after a failure, focus goes to "Try again" so the user does not start again from the top', async ({ page }) => {
  await mockApi(page, fail)
  await page.goto('/')
  const form = await fillValid(page)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(form.getByRole('button', { name: 'Try again' })).toBeFocused()
})

test('focus: after a refused Turnstile token, focus goes to "Try again"', async ({ page }) => {
  await page.unroute('**/challenges.cloudflare.com/**')
  await mockTurnstile(page, 'refuse')
  await mockApi(page, ok)
  await page.goto('/')
  const form = await fillValid(page)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ferr')).toBeVisible()
  await expect(form.getByRole('button', { name: 'Try again' })).toBeFocused()
})

test('focus: after success, focus goes to the thank-you message', async ({ page }) => {
  await mockApi(page, ok)
  await page.goto('/')
  const form = await fillValid(page)
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(page.locator('#contact .ok')).toBeFocused()
})

test('focus: with a service chosen and the name empty, focus goes to the name field', async ({ page }) => {
  await page.goto('/')
  await readyForm(page)
  const form = page.locator('#contact form')
  await form.locator('.tl', { hasText: 'Solar' }).click()
  await form.locator('#lead-phone').fill('9000000000')
  await form.getByRole('button', { name: 'Request a callback' }).click()
  await expect(form.locator('#lead-name')).toBeFocused()
  await expect(form.locator('#lead-name-error')).toBeVisible()
})
