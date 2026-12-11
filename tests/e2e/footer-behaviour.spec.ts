import { expect, test, type Page } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

// Final footer (T21): how the footer behaves for the person using it, and how it behaves over time.
// - the drawn word reacts only on its letters (stricter than footer.spec.ts: several points of each kind)
// - the keyboard reaches every link in order and shows the design's focus ring
// - repeated resizing, leaving the page and coming back, a hidden tab, reduced motion switched on and off:
//   nothing keeps running, nothing is added twice, no error appears
// - nothing scrolls sideways, even at 320 px

// A clock for requestAnimationFrame that the test moves by hand, and counters for the things a leak would add.
const INSTRUMENT = `(() => {
  const queue = []
  let next = 0
  window.requestAnimationFrame = (cb) => { queue.push([++next, cb]); return next }
  window.cancelAnimationFrame = (id) => { const i = queue.findIndex((x) => x[0] === id); if (i >= 0) queue.splice(i, 1) }
  window.__pending = () => queue.length
  window.__step = () => { const now = queue.splice(0); now.forEach(([, cb]) => cb(0)) }
  const live = { resize: 0, observers: 0 }
  window.__live = live
  const add = window.addEventListener.bind(window)
  const remove = window.removeEventListener.bind(window)
  window.addEventListener = (type, ...rest) => { if (type === 'resize') live.resize++; return add(type, ...rest) }
  window.removeEventListener = (type, ...rest) => { if (type === 'resize') live.resize--; return remove(type, ...rest) }
  const RO = window.ResizeObserver
  window.ResizeObserver = class extends RO {
    constructor(cb) { super(cb); this.__n = 0 }
    observe(target, o) { this.__n++; live.observers++; return super.observe(target, o) }
    unobserve(target) { if (this.__n > 0) { this.__n--; live.observers-- } return super.unobserve(target) }
    disconnect() { live.observers -= this.__n; this.__n = 0; return super.disconnect() }
  }
})()`

const pending = (page: Page) => page.evaluate(() => (window as unknown as { __pending: () => number }).__pending())
const step = (page: Page) => page.evaluate(() => (window as unknown as { __step: () => void }).__step())
// F8.4: the footer's listeners and observers are counted once four reads in a row agree.
async function stableLive(page: Page) {
  let last = ''
  let same = 0
  await expect
    .poll(
      async () => {
        const now = JSON.stringify(await live(page))
        same = now === last ? same + 1 : 1
        last = now
        return same >= 4
      },
      { timeout: 15_000, intervals: [200] },
    )
    .toBe(true)
  return JSON.parse(last) as { resize: number; observers: number }
}

const live = (page: Page) => page.evaluate(() => (window as unknown as { __live: { resize: number; observers: number } }).__live)

async function drain(page: Page) {
  for (let i = 0; i < 60 && (await pending(page)) > 0; i++) await step(page)
}

// ---------------------------------------------------------------- the drawn word

test('the drawn word reacts on its letters and not on the empty space around them', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const canvas = page.locator('#fcv')
  await canvas.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)

  // From the drawn picture: points that are on a letter, and points that are far from every mark.
  const points = await canvas.evaluate((c: HTMLCanvasElement) => {
    const g = c.getContext('2d')!
    const { width, height } = c
    const scale = width / c.getBoundingClientRect().width
    const data = g.getImageData(0, 0, width, height).data
    const body = height - Math.round(30 * scale) // leave out the dotted line and the © line at the bottom
    // Letters are drawn in the ink colour (15,29,24), the dots in a light grey-green (128,152,139): a mark that is
    // clearly darker than the dots is a letter, whatever font the browser ends up drawing it with.
    const dark = (x: number, y: number) => {
      const i = (y * width + x) * 4
      return data[i + 3] > 60 && data[i] < 100 && data[i + 1] < 110 && data[i + 2] < 105
    }
    const marked = (x: number, y: number) => data[(y * width + x) * 4 + 3] > 20
    const onLetter: number[][] = []
    const marks: number[][] = []
    for (let y = 0; y < body; y += 3) {
      for (let x = 0; x < width; x += 3) {
        if (marked(x, y)) marks.push([x, y])
        if (y >= 4 && x >= 4 && y % 5 === 4 && x % 5 === 4 && dark(x, y)) onLetter.push([x / scale, y / scale])
      }
    }
    // Empty points that matter: close enough that the hover would reach a letter if it were switched on
    // (it reaches about 46 px), but outside the zone around the letters where the word does react (about 16 px).
    // A point far away from everything would pass even if the word reacted everywhere.
    const empty: number[][] = []
    const near = 24 * scale
    const far = 34 * scale
    for (let y = 6; y < body - 24 * scale; y += 6) {
      for (let x = 6; x < width - 6; x += 6) {
        let nearest = Infinity
        for (const [mx, my] of marks) {
          const d = Math.hypot(mx - x, my - y)
          if (d < nearest) nearest = d
          if (nearest < near) break
        }
        if (nearest >= near && nearest <= far) empty.push([x / scale, y / scale])
      }
    }
    const pick = (list: number[][]) => [list[Math.floor(list.length * 0.2)], list[Math.floor(list.length * 0.5)], list[Math.floor(list.length * 0.8)]]
    return { onLetter: pick(onLetter), empty: pick(empty), counts: [onLetter.length, empty.length] }
  })
  expect(points.counts[0], 'there are letter pixels to test').toBeGreaterThan(50)
  expect(points.counts[1], 'there are points just outside the letters to test').toBeGreaterThan(20)

  const box = (await canvas.boundingBox())!
  const snapshot = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL())
  const away = { x: box.x + box.width - 3, y: box.y + 3 }
  await page.mouse.move(away.x, away.y)
  await page.waitForTimeout(600)
  const rest = await snapshot()

  for (const [x, y] of points.empty) {
    await page.mouse.move(box.x + x, box.y + y)
    await page.waitForTimeout(400)
    expect(await snapshot(), `the space just outside the letters, at ${Math.round(x)},${Math.round(y)}, does not react`).toBe(rest)
  }
  for (const [x, y] of points.onLetter) {
    await page.mouse.move(box.x + x, box.y + y)
    await page.waitForTimeout(500)
    expect(await snapshot(), `a letter at ${Math.round(x)},${Math.round(y)} reacts`).not.toBe(rest)
    await page.mouse.move(away.x, away.y)
    await page.waitForTimeout(1200)
    expect(await snapshot(), 'the word settles back after the pointer leaves').toBe(rest)
  }
})

// ---------------------------------------------------------------- keyboard

test('the keyboard reaches every footer link in order and each shows the same focus ring as the design', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const design = await context.newPage()
  const built = await context.newPage()
  await design.goto(pathToFileURL(path.resolve('design/footer.html')).href)
  await built.goto('/', { waitUntil: 'networkidle' })

  async function walk(page: Page, foot: string) {
    await page.locator(`${foot} .brand`).focus()
    const stops: { text: string; inFooter: boolean; visible: boolean; ring: string[] }[] = []
    for (let i = 0; i < 6; i++) {
      stops.push(
        await page.evaluate((f) => {
          const el = document.activeElement as HTMLElement
          const s = getComputedStyle(el)
          return {
            inFooter: !!el.closest(f),
            text: (el.textContent ?? '').replace(/\s+/g, ' ').trim(),
            visible: el.matches(':focus-visible'),
            ring: [s.outlineStyle, s.outlineWidth, s.outlineOffset, s.outlineColor, s.borderRadius],
          }
        }, foot),
      )
      await page.keyboard.press('Tab')
    }
    return stops
  }
  const a = await walk(design, '.foot')
  const b = await walk(built, '#site-footer')
  expect(b.map((stop) => stop.text), 'the same links, in the same order').toEqual(a.map((stop) => stop.text))
  expect(b.map((stop) => stop.text)).toEqual(['Thriveni EnterpriseThriveni', 'Services', 'Pricing', 'About', 'Contact us', 'Privacy Policy'])
  b.forEach((stop, i) => {
    expect(stop.inFooter, `stop ${i + 1} is inside the footer`).toBe(true)
    expect(stop.visible, `stop ${i + 1} shows a focus ring`).toBe(true)
    expect(stop.ring, `focus ring of "${stop.text}"`).toEqual(a[i].ring)
  })
  // the ring of design/footer.html on a plain link: 2px solid ink, 4px away, corners of 4px
  expect(b[1].ring).toEqual(['solid', '2px', '4px', 'rgb(15, 29, 24)', '4px'])
  await context.close()
})

// ---------------------------------------------------------------- over time

test('the footer starts nothing that keeps running, and hovering leaves nothing behind', async ({ context }) => {
  await context.addInitScript(INSTRUMENT)
  const page = await context.newPage()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#fcv').scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  await drain(page)
  expect(await pending(page), 'nothing is queued while the footer sits still').toBe(0)

  const box = (await page.locator('#fcv').boundingBox())!
  for (let round = 0; round < 8; round++) {
    // across the T, then out to the corner
    await page.mouse.move(box.x + box.width * 0.04, box.y + box.height * 0.3)
    await page.mouse.move(box.x + box.width * 0.06, box.y + box.height * 0.6)
    expect(await pending(page), `round ${round}: the word asked for frames while hovered`).toBeGreaterThan(0)
    await drain(page)
    await page.mouse.move(box.x + box.width - 3, box.y + 3)
    await drain(page)
    expect(await pending(page), `round ${round}: nothing left running after the pointer left`).toBe(0)
  }
})

test('resizing across every breakpoint again and again adds no listener, no observer and no error', async ({ context }) => {
  await context.addInitScript(INSTRUMENT)
  const page = await context.newPage()
  const problems: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(m.text())
  })
  page.on('pageerror', (e) => problems.push(e.message))
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  // F8.4: take the baseline once the footer has finished its own first layout. Under load that can come after a fixed wait.
  const first = await stableLive(page)
  for (let round = 0; round < 3; round++) {
    for (const width of [1440, 1100, 861, 860, 700, 601, 600, 521, 520, 390, 320, 1024, 1440]) {
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
      await page.waitForTimeout(60)
    }
  }
  await page.waitForTimeout(500)
  await drain(page)
  // F8.4: poll, so a count that is still settling passes, but a listener or observer that is never removed still fails.
  await expect
    .poll(() => live(page), { message: 'the same number of resize listeners and observers as after the first load', timeout: 15_000 })
    .toEqual(first)
  expect(await pending(page), 'nothing queued once the resizing stops').toBe(0)
  expect(problems).toEqual([])
  // the word is still drawn at the end
  const drawn = await page.locator('#fcv').evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0))
  expect(drawn).toBe(true)
})

test('leaving the page and coming back removes and re-adds the footer without leaving anything behind', async ({ context }) => {
  await context.addInitScript(INSTRUMENT)
  const page = await context.newPage()
  const problems: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(m.text())
  })
  page.on('pageerror', (e) => problems.push(e.message))
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const first = await live(page)
  expect(first.resize, 'the footer and the hero listen for resizing').toBeGreaterThan(0)
  for (let round = 0; round < 3; round++) {
    // client-side navigation: the home page, with its footer, is taken out of the page and put back
    await page.evaluate(() => (window as unknown as { next: { router: { push: (u: string) => void } } }).next.router.push('/styleguide'))
    await expect(page.locator('#site-footer')).toHaveCount(0)
    await page.evaluate(() => (window as unknown as { next: { router: { push: (u: string) => void } } }).next.router.push('/'))
    await expect(page.locator('#site-footer')).toHaveCount(1)
    await page.waitForTimeout(500)
  }
  await drain(page)
  expect(await live(page), 'listeners and observers are the same as after the first load').toEqual(first)
  await expect(page.locator('#site-footer #ring')).toHaveCount(1)
  await expect(page.locator('#site-footer #fcv')).toHaveCount(1)
  expect(problems).toEqual([])
})

test('a hidden tab and a footer scrolled off the screen keep nothing running', async ({ context }) => {
  await context.addInitScript(INSTRUMENT)
  const page = await context.newPage()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#fcv').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await drain(page)
  // scroll to the top: the footer is far off screen
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(500)
  await drain(page)
  // hide the tab, wait, show it again
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' })
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForTimeout(800)
  await page.evaluate(() => {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'visible' })
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await page.waitForTimeout(500)
  await drain(page)
  expect(await pending(page), 'no frame is waiting for the footer after the tab is shown again').toBe(0)
  // and the footer still works: press in it, and the ring completes and clears
  await page.locator('#site-footer').scrollIntoViewIfNeeded()
  await drain(page)
  await page.locator('#site-footer').click({ position: { x: 200, y: 20 } })
  expect(await pending(page)).toBeGreaterThan(0)
  await drain(page)
  expect(await pending(page)).toBe(0)
  const inked = await page.locator('#ring').evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0))
  expect(inked, 'the ring has gone').toBe(false)
})

test('reduced motion switched on after the page loaded stops the ring, and switching it off brings it back', async ({ context }) => {
  await context.addInitScript(INSTRUMENT)
  const page = await context.newPage()
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const footer = page.locator('#site-footer')
  await footer.scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await drain(page)
  const ringInked = () => page.locator('#ring').evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0))

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await footer.click({ position: { x: 300, y: 20 } })
  expect(await ringInked(), 'no ring while motion is reduced').toBe(false)
  expect(await pending(page), 'no frame while motion is reduced').toBe(0)

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await footer.click({ position: { x: 300, y: 20 } })
  expect(await ringInked(), 'the ring is back when motion is allowed').toBe(true)
  await drain(page)
  expect(await ringInked(), 'and it clears').toBe(false)
})

// ---------------------------------------------------------------- narrow screens

for (const width of [360, 320]) {
  test(`at ${width}px nothing in the footer scrolls sideways or sticks out`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.locator('#site-footer').scrollIntoViewIfNeeded()
    await page.waitForTimeout(600)
    const overflow = await page.evaluate(() => {
      const foot = document.querySelector('#site-footer')!
      const box = foot.getBoundingClientRect()
      const out = [...foot.querySelectorAll('*')]
        .filter((el) => !el.closest('canvas'))
        .filter((el) => {
          const r = el.getBoundingClientRect()
          return r.width > 0 && (r.right > box.right + 0.5 || r.left < box.left - 0.5)
        })
        .map((el) => el.tagName + '.' + el.className)
      return { page: document.documentElement.scrollWidth - window.innerWidth, foot: foot.scrollWidth - foot.clientWidth, out }
    })
    expect(overflow.page, 'the page does not scroll sideways').toBeLessThanOrEqual(0)
    expect(overflow.foot, 'the footer does not scroll sideways').toBeLessThanOrEqual(0)
    expect(overflow.out, 'no part sticks out of the footer').toEqual([])
  })
}

// F5 fix: the word must be redrawn after a resize, not only counted. A page resized from 1440 to 390 px must
// hold the same picture of the word as a page opened at 390 px. The picture is hashed from the canvas itself.
test('after a resize the drawn word is the same picture as a fresh page at that width', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  try {
    const resized = await context.newPage()
    await resized.goto('/', { waitUntil: 'networkidle' })
    await resized.setViewportSize({ width: 390, height: 844 })
    await resized.waitForFunction(() => {
      const c = document.querySelector<HTMLCanvasElement>('#fcv')
      return !!c && c.clientWidth > 0 && c.clientWidth <= 400
    })
    await resized.evaluate(() => document.fonts.ready)
    await resized.waitForTimeout(600)
    const fresh = await context.newPage()
    await fresh.setViewportSize({ width: 390, height: 844 })
    await fresh.goto('/', { waitUntil: 'networkidle' })
    await fresh.evaluate(() => document.fonts.ready)
    await fresh.waitForTimeout(600)
    const picture = (page: typeof resized) =>
      page.locator('#fcv').evaluate((el) => {
        const canvas = el as HTMLCanvasElement
        const ctx = canvas.getContext('2d')
        const px = ctx ? ctx.getImageData(0, 0, canvas.width, canvas.height).data : new Uint8ClampedArray()
        let drawn = false
        for (let i = 3; i < px.length; i += 4) {
          if (px[i] > 0) { drawn = true; break }
        }
        return { width: canvas.width, height: canvas.height, data: canvas.toDataURL(), drawn }
      })
    const a = await picture(resized)
    const b = await picture(fresh)
    expect(a.drawn, 'the resized page has drawn pixels, not a blank canvas').toBe(true)
    expect(b.drawn, 'the fresh page has drawn pixels, not a blank canvas').toBe(true)
    expect(a.width, 'the same backing width after the resize').toBe(b.width)
    expect(a.height, 'the same backing height after the resize').toBe(b.height)
    expect(a.data === b.data, 'the resized word is drawn exactly as a fresh page draws it').toBe(true)
  } finally {
    await context.close()
  }
})
