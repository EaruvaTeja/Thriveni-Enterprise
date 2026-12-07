import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

// F4 (PLAN 16.0 and 16.2): the two floating buttons are frozen. These checks verify them and must never
// weaken the look. Test data is generic; the WhatsApp number is the public business number.

const QUOTE_KEY = 'te.quote.v1'

// The WhatsApp text the design carries (design/footer.html). Compared decoded, so %27 and ' are the same.
const designWhatsApp = (() => {
  const html = readFileSync('design/footer.html', 'utf8')
  const match = html.match(/class="fc-btn fc-wa"[^>]*href="([^"]+)"/)
  if (!match) throw new Error('design/footer.html has no WhatsApp floating button')
  return match[1]
})()

test('Contact scrolls to the form and saves the source "floating"', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('.fc-chat').click()
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.2 })
  const saved = await page.evaluate((key) => sessionStorage.getItem(key), QUOTE_KEY)
  expect(saved, 'the quote values are saved for the form').not.toBeNull()
  expect(JSON.parse(saved!).source).toBe('floating')
})

test('WhatsApp opens the chat in a new tab with the agreed text', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const link = page.locator('.fc-wa')
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(link).toHaveAttribute('rel', /noopener/)
  const href = (await link.getAttribute('href')) ?? ''
  expect(href.startsWith('https://wa.me/919704618853?text=')).toBe(true)
  // Same words as the design, after decoding (the built page leaves the apostrophe unencoded).
  expect(decodeURIComponent(href)).toBe(decodeURIComponent(designWhatsApp))
})

test('at 320 px the floating buttons never cover the footer copyright line', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(400)
  const group = page.locator('.fc')
  // The group can be hidden in some states (for example while the form is on screen). Then there is nothing to cover.
  if (!(await group.isVisible())) test.skip(true, 'the floating group is hidden at the page end in this state')
  const groupBox = await group.boundingBox()
  const copyright = await page.locator('.fcopy').boundingBox()
  expect(copyright).not.toBeNull()
  const overlaps =
    groupBox!.x < copyright!.x + copyright!.width &&
    groupBox!.x + groupBox!.width > copyright!.x &&
    groupBox!.y < copyright!.y + copyright!.height &&
    groupBox!.y + groupBox!.height > copyright!.y
  expect(overlaps, 'the copyright line is clear of the floating buttons').toBe(false)
})

test('at 320 px no footer link or text is covered by the floating buttons at the page end', async ({ page }) => {
  // PLAN 16.2: the buttons must not cover any link or the footer's copyright line. Checks every footer link and text box.
  await page.setViewportSize({ width: 320, height: 640 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await page.waitForTimeout(400)
  const group = page.locator('.fc')
  if (!(await group.isVisible())) test.skip(true, 'the floating group is hidden at the page end in this state')
  const hits = await page.evaluate(() => {
    const g = document.querySelector('.fc')!.getBoundingClientRect()
    const boxes = [...document.querySelectorAll('footer a, footer .fcopy')]
    return boxes
      .map((el) => ({ text: (el.textContent ?? '').trim(), r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && r.height > 0 && g.left < r.right && g.right > r.left && g.top < r.bottom && g.bottom > r.top)
      .map((h) => h.text)
  })
  expect(hits, 'footer links or text under the floating buttons').toEqual([])
})
