import { expect, test, type Page } from '@playwright/test'
import { canvasInked, openRingPair, pendingFrames, runRingToEnd, stepFrame, canvasHash } from '../helpers/ring'
import { pauseHeroMotion } from '../helpers/hero'

// Final footer task (T21), hero side. The click ring is one shared component (components/effects/click-ring.tsx)
// used by the hero and the footer. design/hero.html and design/footer.html carry the same ring code, so the hero
// must draw the same pictures as its own design file: same press, same 25 frames, same second-press restart.
// Same method as tests/e2e/footer-ring.spec.ts: a clock moved by hand, a SHA-256 of every pixel, no tolerance.

const RING = '#ascii'

/** Points of the hero (measured from the page's top left, hero at the top) where a press starts a ring: not on a
 *  link, a button or a drawing layer, and below the sticky header. */
async function emptyPoints(page: Page) {
  return page.evaluate(() => {
    const hero = document.querySelector('#home')!.getBoundingClientRect()
    const out: number[][] = []
    for (let y = 110; y < Math.min(hero.height, innerHeight) - 20; y += 40) {
      for (let x = 20; x < innerWidth - 20; x += 40) {
        const el = document.elementFromPoint(x, y)
        if (el && el.closest('#home') && !el.closest('a,button,.ly,canvas#ascii,svg')) out.push([x, y])
      }
    }
    return out
  })
}

async function commonPoint(design: Page, built: Page, which: number) {
  const a = await emptyPoints(design)
  const b = new Set((await emptyPoints(built)).map((p) => p.join(',')))
  const both = a.filter((p) => b.has(p.join(',')))
  expect(both.length, 'a place in the hero where a press is not on a link, button or drawing').toBeGreaterThan(0)
  return both[Math.min(both.length - 1, Math.floor(both.length * which))]
}

for (const [width, height] of [[1440, 900], [390, 844]] as const) {
  test(`hero at ${width}px: a press draws the same ring on all 25 frames as design/hero.html`, async ({ context }) => {
    const { design, built } = await openRingPair(context, 'design/hero.html', width, height)
    // F8.4: the hero's own drawing shares the ring canvas and runs on a timer; pause it on both pages so only the ring changes.
    await pauseHeroMotion(design, built)
    for (const page of [design, built]) {
      await page.evaluate(() => window.scrollTo(0, 0))
      for (let i = 0; i < 5 && (await pendingFrames(page)) > 0; i++) await stepFrame(page)
    }
    const [x, y] = await commonPoint(design, built, 0.5)
    // the hero draws its own animation with the same frame clock; count only what the press adds
    const before = { design: await pendingFrames(design), built: await pendingFrames(built) }
    await design.mouse.click(x, y)
    await built.mouse.click(x, y)
    expect(await canvasInked(design, RING), 'design: a ring straight after the press').toBe(true)
    expect(await canvasInked(built, RING), 'built: a ring straight after the press').toBe(true)
    expect((await pendingFrames(design)) - before.design, 'design: the press adds one frame').toBe(1)
    expect((await pendingFrames(built)) - before.built, 'built: the press adds one frame').toBe(1)
    const a = await runRingToEnd(design, RING)
    const b = await runRingToEnd(built, RING)
    expect(b.length, 'number of pictures').toBe(a.length)
    expect(a.length).toBeGreaterThanOrEqual(25)
    a.forEach((hash, i) => expect(b[i], `frame ${i}`).toBe(hash))
    expect(new Set(a).size).toBeGreaterThan(20)
    expect(await canvasInked(design, RING), 'design: clear at the end').toBe(false)
    expect(await canvasInked(built, RING), 'built: clear at the end').toBe(false)
  })
}

test('hero: a second press while the ring grows moves it and restarts it, with no picture of its own', async ({ context }) => {
  const { design, built } = await openRingPair(context, 'design/hero.html', 1440, 900)
  await pauseHeroMotion(design, built)
  for (const page of [design, built]) {
    await page.evaluate(() => window.scrollTo(0, 0))
    for (let i = 0; i < 5 && (await pendingFrames(page)) > 0; i++) await stepFrame(page)
  }
  const [x1, y1] = await commonPoint(design, built, 0.25)
  const [x2, y2] = await commonPoint(design, built, 0.75)
  await design.mouse.click(x1, y1)
  await built.mouse.click(x1, y1)
  for (let i = 0; i < 9; i++) {
    await runOne(design)
    await runOne(built)
  }
  expect(await canvasHash(built, RING)).toBe(await canvasHash(design, RING))
  const before = { design: await canvasHash(design, RING), built: await canvasHash(built, RING) }
  const pendBefore = { design: await pendingFrames(design), built: await pendingFrames(built) }
  await design.mouse.click(x2, y2)
  await built.mouse.click(x2, y2)
  expect(await pendingFrames(design), 'design: no second loop').toBe(pendBefore.design)
  expect(await pendingFrames(built), 'built: no second loop').toBe(pendBefore.built)
  expect(await canvasHash(design, RING), 'design: nothing drawn by the second press').toBe(before.design)
  expect(await canvasHash(built, RING), 'built: nothing drawn by the second press').toBe(before.built)
  const a = await runRingToEnd(design, RING)
  const b = await runRingToEnd(built, RING)
  expect(b.length).toBe(a.length)
  expect(a.length).toBeGreaterThanOrEqual(25)
  a.forEach((hash, i) => expect(b[i], `frame ${i} after the second press`).toBe(hash))
})

async function runOne(page: Page) {
  await stepFrame(page)
}

test('hero: reduced motion shows no ring on either page', async ({ context }) => {
  // Control (F3 fix): the same kind of press with normal motion draws a ring, so "no ring" below
  // can only mean the press did register and reduced motion stopped the ring.
  const normal = await context.browser()!.newContext()
  try {
    const control = await openRingPair(normal, 'design/hero.html', 1440, 900, false)
    const [cx, cy] = await commonPoint(control.design, control.built, 0.5)
    await control.built.mouse.click(cx, cy)
    expect(await canvasInked(control.built, RING), 'control: normal motion draws a ring').toBe(true)
  } finally {
    await normal.close()
  }

  const { design, built } = await openRingPair(context, 'design/hero.html', 1440, 900, true)
  for (const page of [design, built]) await page.evaluate(() => window.scrollTo(0, 0))
  const [x, y] = await commonPoint(design, built, 0.5)
  await design.mouse.click(x, y)
  await built.mouse.click(x, y)
  expect(await canvasInked(design, RING)).toBe(false)
  expect(await canvasInked(built, RING)).toBe(false)
})
