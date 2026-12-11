import { expect, test } from '@playwright/test'

// F9: the ASCII rain behind "Tell us what you need" must keep moving after it leaves the screen and comes
// back. The audit saw it stop for good on some page loads. Each test loads the page fresh and checks the
// canvas pixels, so a stopped rain shows as an unchanged picture.

test.use({ viewport: { width: 1280, height: 800 } })

const band = (page: import('@playwright/test').Page) => page.locator('#cta canvas.rain')

const picture = (page: import('@playwright/test').Page) =>
  band(page).evaluate((c: HTMLCanvasElement) => {
    const data = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
    let hash = 0
    for (let i = 0; i < data.length; i += 4) hash = (hash * 31 + data[i] + data[i + 1]) | 0
    return hash
  })

async function movesWithin(page: import('@playwright/test').Page, ms: number) {
  const first = await picture(page)
  await page.waitForTimeout(ms)
  return (await picture(page)) !== first
}

test('the rain moves while the band is on screen', async ({ page }) => {
  await page.goto('/')
  await band(page).scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  expect(await movesWithin(page, 600)).toBe(true)
})

test('the rain moves again after the band leaves the screen and comes back', async ({ page }) => {
  await page.goto('/')
  await band(page).scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  expect(await movesWithin(page, 400)).toBe(true)

  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(400)
  expect(await band(page).evaluate((el) => { const r = el.getBoundingClientRect(); return r.bottom <= 0 || r.top >= window.innerHeight }), 'the band has left the screen').toBe(true) // F21 E-B22
  await band(page).scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  expect(await movesWithin(page, 600)).toBe(true)
})
