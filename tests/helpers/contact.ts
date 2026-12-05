import type { BrowserContext, Page } from '@playwright/test'
import { openBoth } from '../visual/compare'

// Helpers for the contact tests (T20): open design/contact.html and the built page side by side, give both the
// same answers from "the server", and read the same facts from both. Nothing here changes the design file.

/** A stand-in for Cloudflare's Turnstile script (always passes) and for /api/lead. The design file has no
 *  Turnstile and sends nothing: its demo mode (?demo=1) shows the success screen, and without it the failure screen. */
export async function mockServer(context: BrowserContext, reply: 'ok' | 'fail') {
  await context.route('**/challenges.cloudflare.com/**', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: `window.turnstile = { render: function (el, o) { window.__ts = o; return 'w1' },
        execute: function () { setTimeout(function () { window.__ts.callback('fake-turnstile-token') }, 5) }, reset: function () {} };`,
    }),
  )
  await context.route('**/api/lead', (route) =>
    route.fulfill(
      reply === 'ok'
        ? { status: 200, contentType: 'application/json', body: '{"ok":true}' }
        : {
            status: 502,
            contentType: 'application/json',
            body: '{"ok":false,"code":"UPSTREAM"}',
          },
    ),
  )
}

export async function openContact(context: BrowserContext, width: number, reply: 'ok' | 'fail' = 'ok') {
  await mockServer(context, reply)
  const design = await context.newPage()
  const built = await context.newPage()
  await openBoth(design, built, 'design/contact.html', width)
  if (reply === 'ok') {
    await design.goto(`${design.url().split('?')[0]}?demo=1`, {
      waitUntil: 'networkidle',
    })
    await design.evaluate(() => document.fonts.ready)
  }
  // the built form loads Turnstile when it is near the screen
  await built.locator('#contact form').scrollIntoViewIfNeeded()
  await built.waitForFunction(() => typeof (window as unknown as { turnstile?: unknown }).turnstile !== 'undefined')
  await design.locator('#contact form').scrollIntoViewIfNeeded()
  return { design, built }
}

export const field = (page: Page, name: 'name' | 'mobile' | 'location' | 'email' | 'message') =>
  page.locator('#contact form').getByLabel(
    {
      name: 'Your name',
      mobile: 'Mobile number',
      location: /^Location/,
      email: /^Email/,
      message: /^Anything else/,
    }[name],
  )

export const sendButton = (page: Page) =>
  page.locator('#contact form').getByRole('button', { name: /Request a callback|Sending|Try again/ })

/** Pick a service the way the screen offers it: a pill on wide screens, the dropdown on phones. */
export async function pickService(page: Page, label: string) {
  const dropdown = page.locator('#contact .sp-btn')
  if (await dropdown.isVisible()) {
    await dropdown.click()
    await page.locator('#contact [role="option"]', { hasText: label }).click()
  } else {
    await page.locator('#contact .tl', { hasText: label }).click()
  }
}

/** Everything about the contact section that a visitor, a screen reader or the keyboard can notice. */
export const snapContact = (page: Page) =>
  page.evaluate(() => {
    const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim()
    const root = document.querySelector('#contact')!
    const shown = (el: Element | null) => !!el && (el as HTMLElement).checkVisibility({ visibilityProperty: true })
    // target and rel are not compared: the built page opens WhatsApp in a new tab (and the tests check rel=noopener)
    // On the thank-you and failure screens the WhatsApp message is not compared: the built page keeps the richer
    // message of plan 15.3 (name, phone, service, location, message); the design writes one sentence. The tests check
    // that the built message carries the details.
    const link = (a: Element) => {
      const href = a.getAttribute('href') ?? ''
      return [text(a), a.closest('.ok, .ferr') && href.startsWith('https://wa.me/') ? href.split('?')[0] : href]
    }
    const describe = (el: Element | null) => {
      // the built page's <main tabindex=-1> is the skip link's target and takes the focus when plain text is clicked
      if (!el || el === document.body || el.tagName === 'MAIN') return null
      if (el.tagName === 'BUTTON' && el.getAttribute('type') === 'submit' && text(el) === 'Try again') return 'Request a callback'
      const input = el as HTMLInputElement
      return (
        el.getAttribute('aria-label') ||
        input.labels?.[0]?.textContent?.replace(/\s+/g, ' ').trim() ||
        el.closest('label')?.textContent?.replace(/\s+/g, ' ').trim() ||
        ((el as HTMLElement).innerText ?? text(el)).replace(/\s+/g, ' ').trim().slice(0, 40)
      )
    }
    const controls = (scope: Element) =>
      [...scope.querySelectorAll<HTMLInputElement>('input:not([type=radio]):not([type=hidden]), textarea')].map((c) => [
        c.tagName,
        c.getAttribute('type'),
        c.getAttribute('autocomplete'),
        c.getAttribute('maxlength'),
        // The built page also gives the email box inputmode="email" (a better phone keyboard). It is not compared.
        c.getAttribute('type') === 'tel' ? c.getAttribute('inputmode') : null,
        c.getAttribute('placeholder'),
        c.tabIndex,
      ])
    const form = root.querySelector('form')
    const formShown = shown(form)
    // the design hides the form after sending, the built page removes it: only compare it while it is there
    const fieldBlocks =
      !form || !formShown
        ? []
        : [...form.querySelectorAll('.f')].map((f) => ({
            legend: text(f.querySelector('legend')),
            labels: [...f.querySelectorAll(':scope > label')].map(text),
            prefix: text(f.querySelector('.ph em')),
            controls: controls(f),
            error: text(f.querySelector('.er')),
            errorRole: text(f.querySelector('.er')) ? f.querySelector('.er')?.getAttribute('role') : null,
            bad: f.hasAttribute('data-bad'),
          }))
    const ok = root.querySelector<HTMLElement>('.ok')
    const ferr = root.querySelector<HTMLElement>('.ferr')
    const sp = root.querySelector<HTMLElement>('.sp-btn')
    const list = root.querySelector<HTMLElement>('[role="listbox"]')
    const options = [...root.querySelectorAll<HTMLElement>('[role="option"]')]
    const send = formShown ? form!.querySelector<HTMLButtonElement>('button[type=submit]') : null
    return {
      heading: text(root.querySelector('.ch > :first-child')),
      lead: text(root.querySelector('.ch .lead')),
      info: [...root.querySelectorAll('.ci > *')].map((a) => [a.tagName, ...link(a)]),
      steps: [...root.querySelectorAll('.nx li')].map(text),
      pills: !formShown
        ? []
        : [...root.querySelectorAll('.tl')].map((l) => [text(l), (l.querySelector('input') as HTMLInputElement).checked]),
      pillsShown: formShown && shown(root.querySelector('.tg')),
      dropdown: !formShown
        ? null
        : {
            shown: shown(sp),
            // innerText: the design keeps its hidden placeholder in the button, the built page does not render it
            text: shown(sp) ? (sp?.innerText ?? '').replace(/\s+/g, ' ').trim() : '',
            expanded: sp?.getAttribute('aria-expanded') ?? null,
            popup: sp?.getAttribute('aria-haspopup') ?? null,
            listShown: shown(list),
            options: options.map((o) => [text(o), o.getAttribute('aria-selected'), o.getAttribute('role')]),
            long: !!root.querySelector('.sp-val.long'),
          },
      fields: fieldBlocks,
      honeypot: formShown ? [text(form!.querySelector('.hp')), form!.querySelector('.hp')?.getAttribute('aria-hidden')] : null,
      // after a failure the built button says "Try again" (plan 15.3, tested in lead-form.spec); the design repeats its first label
      send: send ? [text(send) === 'Try again' ? 'Request a callback' : text(send), send.disabled, send.type] : null,
      fine: formShown ? text(form!.querySelector('.fine')) : null,
      // the design keeps its failure message in the page, hidden; the built page adds it only when sending fails
      ferr: shown(ferr)
        ? [true, text(ferr), ferr?.getAttribute('role') ?? null, [...(ferr?.querySelectorAll('a') ?? [])].map(link)]
        : [false],
      okShown: shown(ok),
      // like the failure message, the design keeps this in the page hidden and the built page adds it after sending
      ok:
        shown(ok) && ok
          ? [
              text(ok.querySelector('h3')),
              text(ok.querySelector('p')),
              ok.getAttribute('role'),
              ok.tabIndex,
              [...ok.querySelectorAll('.acts a')].map(link),
            ]
          : null,
      formShown,
      focus: describe(document.activeElement),
    }
  })

export type ContactSnap = Awaited<ReturnType<typeof snapContact>>
