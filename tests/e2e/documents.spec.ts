import { expect, test } from '@playwright/test'

// F8.8: the government card has key lines from two official PDFs, each with a PDF link ("Read the MNRE guideline (PDF)" and "Read the TGERC tariff (PDF)"). The links
// open the served copies (app/documents/[file]/route.ts). Checked on the built site: the links, the PDF bytes and
// the 404 for anything that is not on the list.

test('the government card has two key-line blocks, each with a PDF link that serves the PDF', async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const card = page.locator('#calculator #gvh')
  await card.scrollIntoViewIfNeeded()
  const blocks = card.locator('.gvd-doc')
  await expect(blocks).toHaveCount(2)
  const links = card.getByRole('link', { name: /\(PDF\)$/ })
  await expect(links).toHaveCount(2)
  const hrefs = await links.evaluateAll((els) => els.map((el) => el.getAttribute('href')))
  expect(hrefs).toEqual(['/documents/pm-surya-ghar-guidelines.pdf', '/documents/tgerc-tariff-fy-2026-27.pdf'])
  for (const block of await blocks.all()) {
    const lines = await block.locator('li').count()
    expect(lines, 'one or two key lines per document').toBeGreaterThanOrEqual(1)
    expect(lines).toBeLessThanOrEqual(2)
  }
  for (const href of hrefs) {
    const res = await request.get(href!)
    expect(res.status(), href!).toBe(200)
    expect(res.headers()['content-type'], href!).toBe('application/pdf')
    expect((await res.body()).subarray(0, 4).toString('latin1'), href!).toBe('%PDF')
  }
})

test('the link opens in a new tab with safe relations', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const link = page.locator('#calculator #gvh').getByRole('link', { name: 'Read the MNRE guideline (PDF)' })
  await link.scrollIntoViewIfNeeded()
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer')
})

test('the PDF route answers 404 for anything that is not on the list', async ({ request }) => {
  for (const path of ['/documents/unknown.pdf', '/documents/..%2Fpackage.json', '/documents/pm-surya-ghar-guidelines']) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(404)
  }
})
