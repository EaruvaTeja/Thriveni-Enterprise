import { expect, test } from '@playwright/test'

// T4.2.4 (plan 15.4): quote links keep their values in data attributes, not in the address.

test('no link address has the old "#contact?" form that carried values', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const hrefs = await page.locator('a[href]').evaluateAll((links) => links.map((a) => a.getAttribute('href') ?? ''))
  expect(hrefs.filter((href) => href.includes('#contact?'))).toEqual([])
})

test('a quote link saves its values and sends te:prefill, then reaches the contact section', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => {
    ;(window as unknown as { prefill: unknown }).prefill = null
    window.addEventListener('te:prefill', (e) => {
      ;(window as unknown as { prefill: unknown }).prefill = (e as CustomEvent).detail
    })
  })
  const link = page.locator('a[data-quote][data-source="services"]').first()
  const service = await link.getAttribute('data-service')
  await link.click()
  await expect(page).toHaveURL(/#contact$/)
  const saved = await page.evaluate(() => sessionStorage.getItem('te.quote.v1'))
  expect(JSON.parse(saved ?? 'null')).toMatchObject({ service, source: 'services' })
  const event = await page.evaluate(() => (window as unknown as { prefill: unknown }).prefill)
  expect(event).toMatchObject({ service, source: 'services' })
  // Wait for the smooth scroll to settle at the contact section.
  await expect
    .poll(() => page.locator('#contact').evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
    .toBeLessThan(200)
})
