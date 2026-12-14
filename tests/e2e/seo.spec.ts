import { expect, test } from '@playwright/test'
import { POPUP_MAX_DELAY_MS } from '../../lib/popup'
import { PRIVACY_SECTIONS } from '../../content/privacy'

// F19 (plan 19.1 to 19.4): the test build is not production, so it must be hidden from search engines, and the
// production-only parts (sitemap, analytics ID) must stay off. Also: redirects, the 404 page, the privacy page,
// one h1, the JSON-LD, and the analytics events (a gtag stub records what the page sends).

test.describe('search and privacy (F19)', () => {
  test('the staging build is hidden from search engines', async ({ request }) => {
    const page = await request.get('/')
    expect(page.headers()['x-robots-tag']).toMatch(/noindex/)
    const robots = await request.get('/robots.txt')
    expect(await robots.text()).toMatch(/^Disallow: \/$/m)
    const sitemap = await request.get('/sitemap.xml')
    expect(await sitemap.text()).not.toMatch(/<loc>/)
  })

  test('the old addresses redirect to the right place', async ({ request, baseURL }) => {
    const map: Array<[string, string]> = [
      ['/about', '/#about'],
      ['/about.html', '/#about'],
      ['/services', '/#services'],
      ['/services.html', '/#services'],
      ['/contact', '/#contact'],
      ['/contact.html', '/#contact'],
      ['/index.html', '/'],
    ]
    for (const [from, to] of map) {
      const res = await request.get(from, { maxRedirects: 0 })
      expect(res.status(), from).toBeGreaterThanOrEqual(300)
      expect(res.status(), from).toBeLessThan(400)
      const target = new URL(res.headers()['location'], baseURL)
      const want = new URL(to, baseURL)
      expect(target.pathname, from).toBe(want.pathname)
      expect(target.hash, from).toBe(want.hash)
    }
  })

  test('the home page has one h1 and the local business data', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.locator('h1')).toHaveCount(1)
    const json = await page.locator('script[type="application/ld+json"]').first().textContent()
    const data = JSON.parse(json ?? '{}')
    expect(data['@type']).toBe('LocalBusiness')
    expect(data.name).toBe('Thriveni Enterprise')
    expect(data.address?.streetAddress).toBeUndefined()
  })

  test('the 404 page has the new wording, three buttons, and the home header and footer', async ({ page }) => {
    const res = await page.goto('/this-page-does-not-exist', { waitUntil: 'networkidle' })
    expect(res?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'Oops, this page is not here' })).toBeVisible()
    await expect(page.locator('#main').getByRole('link', { name: 'Go to the home page', exact: true })).toHaveAttribute('href', '/')
    await expect(page.locator('#main').getByRole('link', { name: 'See our services', exact: true })).toHaveAttribute('href', '/#services')
    await expect(page.locator('#main').getByRole('link', { name: 'Contact us', exact: true })).toHaveAttribute('href', '/#contact')
    await expect(page.locator('header')).toHaveCount(1)
    await expect(page.locator('footer')).toHaveCount(1)
  })

  test('the privacy page has the policy, no open [CONFIRM] marker, the draft note, and links back to the home sections', async ({ page }) => {
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1, name: 'Privacy Policy' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Your rights' })).toBeVisible()
    await expect(page.getByText('[CONFIRM', { exact: false })).toHaveCount(0)
    await expect(page.getByText('Draft: this page is not approved yet')).toHaveCount(0) // approved (PRIVACY.approved)
    await expect(page.locator('h2')).toHaveCount(PRIVACY_SECTIONS.length)
    await expect(page.locator('header a[href="/#services"]').first()).toBeVisible()
    await expect(page.locator('footer a[href^="/#"]').first()).toBeVisible()
    await expect(page.locator('footer')).toHaveCount(1)
  })

  test('the privacy page and the 404 page use the same header and footer as the home page', async ({ page }) => {
    const size = async (url: string, width: number) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto(url, { waitUntil: 'networkidle' })
      return page.evaluate(() => {
        const nav = document.querySelector('.navbar .nav') as HTMLElement
        const foot = document.getElementById('site-footer') as HTMLElement
        const pick = (el: HTMLElement) => {
          const s = getComputedStyle(el)
          return { h: Math.round(el.getBoundingClientRect().height), w: Math.round(el.getBoundingClientRect().width), bg: s.backgroundColor, font: s.fontFamily }
        }
        const brand = document.querySelector('.navbar .brand') as HTMLElement
        const btn = document.querySelector('.navbar .btn-p') as HTMLElement
        return {
          nav: pick(nav),
          brand: pick(brand),
          navBtn: pick(btn),
          foot: pick(foot),
          ring: !!document.getElementById('ring'),
        }
      })
    }
    for (const width of [390, 1440]) {
      const home = await size('/', width)
      for (const url of ['/privacy', '/this-page-does-not-exist']) {
        const other = await size(url, width)
        expect(other.nav, `${url} header at ${width}`).toEqual(home.nav)
        expect(other.brand, `${url} brand at ${width}`).toEqual(home.brand)
        expect(other.navBtn, `${url} header button at ${width}`).toEqual(home.navBtn)
        expect(other.foot.h, `${url} footer height at ${width}`).toBe(home.foot.h)
        expect(other.foot.bg, `${url} footer colour at ${width}`).toBe(home.foot.bg)
        expect(other.ring, `${url} ring at ${width}`).toBe(home.ring)
      }
    }
  })

  test('the privacy page sets its own canonical address', async ({ page }) => {
    await page.goto('/privacy', { waitUntil: 'networkidle' })
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/privacy$/)
  })
})

test.describe('analytics events (F19)', () => {
  // The popup test needs the popup to open, so it starts without the "already shown" mark.
  test.use({ storageState: { cookies: [], origins: [] } })

  test.beforeEach(async ({ page }) => {
    // Stub gtag: records every event. The test build is not production, so the real script never loads.
    await page.addInitScript(() => {
      const w = window as unknown as { __events: unknown[][]; gtag: (...a: unknown[]) => void }
      w.__events = []
      w.gtag = (...args: unknown[]) => { w.__events.push(args) }
      // Keep wa.me and tel: clicks from leaving the page; the document listener still sees them.
      document.addEventListener('click', (e) => {
        if ((e.target as Element | null)?.closest?.('a[href^="https://wa.me/"], a[href^="tel:"]')) e.preventDefault()
      }, true)
    })
  })

  const events = (page: import('@playwright/test').Page) =>
    page.evaluate(() => (window as unknown as { __events: unknown[][] }).__events.map((e) => ({ name: e[1], params: e[2] })))

  test('a quote button, the WhatsApp link and the call link send events with the source', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.locator('#services a[data-quote]').first().evaluate((el) => (el as HTMLElement).click())
    await page.locator('a[href^="https://wa.me/"]').first().evaluate((el) => (el as HTMLElement).click())
    await page.locator('a[href^="tel:"]').first().evaluate((el) => (el as HTMLElement).click())
    const sent = await events(page)
    expect(sent.map((e) => e.name)).toEqual(expect.arrayContaining(['quote_click', 'whatsapp_click', 'call_click']))
    for (const e of sent) {
      expect(JSON.stringify(e.params)).not.toMatch(/@|\+91|\d{10}/) // no personal data in events
    }
  })

  test('each click on a pricing tab sends one pricing_tab event', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.locator('#pt .pt-b').nth(1).evaluate((el) => (el as HTMLElement).click())
    await page.locator('#pt .pt-b').nth(2).evaluate((el) => (el as HTMLElement).click())
    const names = (await events(page)).map((e) => e.name)
    expect(names.filter((n) => n === 'pricing_tab')).toHaveLength(2)
  })

  test('closing the popup with Escape sends popup_closed', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    // The popup opens by its latest delay (lib/popup.ts POPUP_MAX_DELAY_MS, popup.spec.ts); wait for it with 5 s to spare, then close it from the keyboard.
    const dialog = page.getByRole('dialog').first()
    await dialog.waitFor({ state: 'visible', timeout: POPUP_MAX_DELAY_MS + 5_000 })
    await page.keyboard.press('Escape')
    await expect.poll(async () => (await events(page)).map((e) => e.name)).toEqual(expect.arrayContaining(['popup_shown', 'popup_closed']))
  })
})
