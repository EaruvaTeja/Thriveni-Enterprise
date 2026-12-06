import { expect, test } from '@playwright/test'

// Plan section 17: only the characters of the word react; the plain word shows without JavaScript.

test.use({ viewport: { width: 1440, height: 900 } })

test('only the letters of the word react to the pointer', async ({ page }) => {
  await page.goto('/')
  const canvas = page.locator('#fcv')
  await expect(canvas).toBeVisible()
  await canvas.scrollIntoViewIfNeeded()

  const info = await canvas.evaluate((c: HTMLCanvasElement) => {
    const ctx = c.getContext('2d')
    if (!ctx) throw new Error('no 2d context')
    const { width, height } = c
    const data = ctx.getImageData(0, 0, width, height).data
    // Letters are drawn in the ink colour (15,29,24), the dots in a light grey-green (128,152,139). Take a letter
    // pixel from the middle of the word, not the first one found: the first is often a thin edge pixel.
    const letters: [number, number][] = []
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4
        if (data[i + 3] > 60 && data[i] < 100 && data[i + 1] < 110 && data[i + 2] < 105) letters.push([x, y])
      }
    }
    const letter = letters.length ? letters[Math.floor(letters.length / 2)] : null
    const rect = c.getBoundingClientRect()
    return { letter, scale: width / rect.width, x: rect.x, y: rect.y, cssWidth: rect.width }
  })
  expect(info.letter, 'the drawn word has a dark letter pixel').not.toBeNull()
  const [lx, ly] = info.letter as [number, number]

  const snapshot = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL())
  const empty = { x: info.x + info.cssWidth - 4, y: info.y + 4 } // top-right corner: no letter there
  const onLetter = { x: info.x + lx / info.scale, y: info.y + ly / info.scale }

  const before = await snapshot()

  await page.mouse.move(empty.x, empty.y)
  await page.waitForTimeout(500)
  expect(await snapshot(), 'the empty corner does not react').toBe(before)

  await page.mouse.move(onLetter.x, onLetter.y)
  await page.waitForTimeout(500)
  expect(await snapshot(), 'a letter reacts').not.toBe(before)

  await page.mouse.move(empty.x, empty.y)
  await page.waitForTimeout(1200)
  expect(await snapshot(), 'the word settles back after leaving the letters').toBe(before)
})

test('without JavaScript the plain word shows and the drawing is hidden', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto('/')
  await expect(page.locator('.wordmark-fallback')).toBeVisible()
  await expect(page.locator('#fcv')).toBeHidden()
  await context.close()
})
