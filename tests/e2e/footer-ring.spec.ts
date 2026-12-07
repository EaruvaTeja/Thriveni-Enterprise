import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import { canvasHash, canvasInked, openRingPair, pendingFrames, runRingToEnd, stepFrame } from '../helpers/ring'

// Final footer (T21): the click ring of the built footer must move exactly like the one in design/footer.html.
// Both pages get a clock that only moves when the test moves it, are pressed at the same point, and the pixels
// of the ring canvas are hashed (SHA-256) after the press and after every animation frame. A ring that grows
// in a different number of steps, draws a different shape or fades differently changes a hash. No tolerance is
// used: the two canvases have the same size, and every hash must be the same.
// The design is opened as it is on disk; only its window is short, so its preview-only min-height of 100svh
// does not apply (the same setup as tests/e2e/footer-design-parity.spec.ts).

const RING = '#ring'

async function openPair(context: BrowserContext, width: number, reducedMotion = false) {
  const { design, built } = await openRingPair(context, 'design/footer.html', width, width < 600 ? 844 : 900, reducedMotion)
  await design.setViewportSize({ width, height: 300 }) // see the note at the top of this file
  await design.waitForTimeout(400)
  return { design, built }
}

const footOf = (which: 'design' | 'built') => (which === 'design' ? '.foot' : '#site-footer')

/** A press in the footer's empty top padding: no link, no button. */
async function press(page: Page, which: 'design' | 'built', x: number, y: number) {
  await page.locator(footOf(which)).click({ position: { x, y } })
}

const ringHash = (page: Page) => canvasHash(page, RING)
const inked = (page: Page) => canvasInked(page, RING)
const pending = pendingFrames
const step = stepFrame
const runToEnd = (page: Page) => runRingToEnd(page, RING)

/** Bring the footer into view and run out every frame that scrolling or the first layout queued (the sticky
 *  header of the built page queues one when the page scrolls), so only the ring's own frames are counted. */
async function settleIdle(page: Page, which: 'design' | 'built') {
  await page.locator(footOf(which)).scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  for (let i = 0; i < 5 && (await pending(page)) > 0; i++) await step(page)
  expect(await pending(page), `${which}: nothing is queued before the press`).toBe(0)
}

for (const width of [1440, 1024, 390, 320]) {
  test(`at ${width}px a press draws the same ring on all 25 frames, then leaves nothing running`, async ({ context }) => {
    const { design, built } = await openPair(context, width)
    await settleIdle(design, 'design')
    await settleIdle(built, 'built')
    const x = Math.round(width * 0.4)
    await press(design, 'design', x, 20)
    await press(built, 'built', x, 20)
    // the first increment is painted inside the press, before any frame
    expect(await inked(design), 'design: a ring is on screen straight after the press').toBe(true)
    expect(await inked(built), 'built: a ring is on screen straight after the press').toBe(true)
    expect(await pending(design), 'design: one frame waiting').toBe(1)
    expect(await pending(built), 'built: one frame waiting').toBe(1)
    const a = await runToEnd(design)
    const b = await runToEnd(built)
    expect(b.length, 'number of pictures: the press, then each frame').toBe(a.length)
    expect(a.length, 'the design draws the press and then 25 frames in all').toBeGreaterThanOrEqual(25)
    a.forEach((hash, i) => expect(b[i], `frame ${i}`).toBe(hash))
    expect(new Set(a).size, 'the frames are not all the same picture').toBeGreaterThan(20)
    expect(await pending(design)).toBe(0)
    expect(await pending(built)).toBe(0)
    expect(await inked(design), 'design: the canvas is clear at the end').toBe(false)
    expect(await inked(built), 'built: the canvas is clear at the end').toBe(false)
  })
}

for (const width of [1440, 390]) {
  test(`at ${width}px a second press while the ring grows moves it and restarts it, with one loop only`, async ({ context }) => {
    const { design, built } = await openPair(context, width)
    await settleIdle(design, 'design')
    await settleIdle(built, 'built')
    const x1 = Math.round(width * 0.3)
    const x2 = Math.round(width * 0.7)
    await press(design, 'design', x1, 20)
    await press(built, 'built', x1, 20)
    for (let i = 0; i < 9; i++) {
      await step(design)
      await step(built)
    }
    expect(await ringHash(built)).toBe(await ringHash(design))
    // the second press: the radius starts again at the new point, with no picture of its own and no new loop
    const before = { design: await ringHash(design), built: await ringHash(built) }
    await press(design, 'design', x2, 20)
    await press(built, 'built', x2, 20)
    expect(await pending(design), 'design: still one loop').toBe(1)
    expect(await pending(built), 'built: still one loop').toBe(1)
    expect(await ringHash(design), 'design: no picture is drawn by the second press').toBe(before.design)
    expect(await ringHash(built), 'built: no picture is drawn by the second press').toBe(before.built)
    const a = await runToEnd(design)
    const b = await runToEnd(built)
    expect(b.length).toBe(a.length)
    expect(a.length, 'a whole new ring of 25 frames follows').toBeGreaterThanOrEqual(25)
    a.forEach((hash, i) => expect(b[i], `frame ${i} after the second press`).toBe(hash))
    expect(await pending(design)).toBe(0)
    expect(await pending(built)).toBe(0)
  })
}

test('a press on a link starts no ring', async ({ context }) => {
  const { design, built } = await openPair(context, 1440)
  await settleIdle(design, 'design')
  await settleIdle(built, 'built')
  for (const [page, which] of [[design, 'design'], [built, 'built']] as const) {
    for (const selector of ['.flinks a', '.fpriv', '.brand']) {
      const box = (await page.locator(`${footOf(which)} ${selector}`).first().boundingBox())!
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
      await page.mouse.down() // pressed on the link ...
      expect(await inked(page), `${which} ${selector}: no ring after the press`).toBe(false)
      expect(await pending(page), `${which} ${selector}: no frame waiting`).toBe(0)
      await page.mouse.move(box.x - 20, box.y - 20) // ... and let go somewhere else, so the link is not followed
      await page.mouse.up()
      // F5 fix: a ring that starts on release, after the press, is checked too
      expect(await inked(page), `${which} ${selector}: no ring after the release`).toBe(false)
      expect(await pending(page), `${which} ${selector}: no frame waiting after the release`).toBe(0)
    }
  }
})

test('with reduced motion no ring appears on either page', async ({ context }) => {
  // F5 fix: control first. The same press with normal motion draws a ring, so "no ring" below means reduced motion
  // stopped it, not that the press did not register.
  const normal = await context.browser()!.newContext()
  try {
    const control = await openPair(normal, 1440, false)
    await settleIdle(control.built, 'built')
    await press(control.built, 'built', 500, 20)
    expect(await inked(control.built), 'control: normal motion draws a ring').toBe(true)
  } finally {
    await normal.close()
  }
  const { design, built } = await openPair(context, 1440, true)
  await settleIdle(design, 'design')
  await settleIdle(built, 'built')
  await press(design, 'design', 500, 20)
  await press(built, 'built', 500, 20)
  for (const [page, which] of [[design, 'design'], [built, 'built']] as const) {
    expect(await inked(page), `${which}: nothing drawn`).toBe(false)
    expect(await pending(page), `${which}: no frame waiting`).toBe(0)
  }
})
