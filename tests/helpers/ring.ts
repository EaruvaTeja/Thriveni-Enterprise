import { expect, type BrowserContext, type Page } from '@playwright/test'
import { pathToFileURL } from 'node:url'
import path from 'node:path'

// Shared by tests/e2e/footer-ring.spec.ts and tests/e2e/hero-ring.spec.ts: the click ring of a design file and
// the click ring of the built page, driven by a clock that only moves when the test moves it, and compared
// picture by picture (SHA-256 of every pixel of the ring canvas).

/** A clock for requestAnimationFrame that the test moves by hand. Installed before any page script runs. */
export const MANUAL_FRAMES = `(() => {
  const queue = []
  let next = 0
  window.requestAnimationFrame = (callback) => { queue.push([++next, callback]); return next }
  window.cancelAnimationFrame = (id) => { const i = queue.findIndex((item) => item[0] === id); if (i >= 0) queue.splice(i, 1) }
  window.__pending = () => queue.length
  window.__step = () => { const now = queue.splice(0); now.forEach(([, callback]) => callback(0)) }
})()`

/** The site's own font files, so the design page draws its "+" with the same face as the built page. */
export async function siteFonts(built: Page) {
  const rules = await built.evaluate(() =>
    [...document.styleSheets].flatMap((sheet) =>
      [...sheet.cssRules].filter((rule) => rule instanceof CSSFontFaceRule).map((rule) => ({ css: rule.cssText, base: sheet.href ?? location.href })),
    ),
  )
  const faces: string[] = []
  for (const { css, base } of rules) {
    let face = css
    for (const [whole, link] of css.matchAll(/url\("?([^")]+)"?\)/g)) {
      const file = await built.request.get(new URL(link, base).href)
      expect(file.ok(), `font file ${link}`).toBeTruthy()
      face = face.replace(whole, `url(data:font/woff2;base64,${(await file.body()).toString('base64')})`)
    }
    faces.push(face)
  }
  return faces.join('\n')
}

/** Open a design file and the built page, both with the manual clock, both with the site's fonts. */
export async function openRingPair(context: BrowserContext, designFile: string, width: number, height: number, reducedMotion = false) {
  await context.addInitScript(MANUAL_FRAMES)
  const design = await context.newPage()
  const built = await context.newPage()
  for (const page of [design, built]) {
    await page.emulateMedia({ reducedMotion: reducedMotion ? 'reduce' : 'no-preference' })
    await page.setViewportSize({ width, height })
  }
  await built.goto('/', { waitUntil: 'networkidle' })
  const fonts = await siteFonts(built)
  await design.route('**/fonts.googleapis.com/**', (route) =>
    route.fulfill({ contentType: 'text/css', body: fonts, headers: { 'access-control-allow-origin': '*' } }),
  )
  await design.goto(pathToFileURL(path.resolve(designFile)).href, { waitUntil: 'networkidle' })
  for (const page of [design, built]) {
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(800)
  }
  return { design, built }
}

/** SHA-256 of every pixel of a canvas. */
export const canvasHash = (page: Page, canvas: string) =>
  page.evaluate(async (selector) => {
    const c = document.querySelector<HTMLCanvasElement>(selector)!
    const data = c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data
    const digest = await crypto.subtle.digest('SHA-256', data)
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
  }, canvas)
export const canvasInked = (page: Page, canvas: string) =>
  page.evaluate((selector) => {
    const c = document.querySelector<HTMLCanvasElement>(selector)!
    return c.getContext('2d')!.getImageData(0, 0, c.width, c.height).data.some((v) => v !== 0)
  }, canvas)
export const canvasSize = (page: Page, canvas: string) =>
  page.evaluate((selector) => {
    const c = document.querySelector<HTMLCanvasElement>(selector)!
    return [c.width, c.height, c.clientWidth, c.clientHeight]
  }, canvas)

export const pendingFrames = (page: Page) => page.evaluate(() => (window as unknown as { __pending: () => number }).__pending())
export const stepFrame = (page: Page) => page.evaluate(() => (window as unknown as { __step: () => void }).__step())

/** The hash after the press, then after each frame until the ring has finished. */
export async function runRingToEnd(page: Page, canvas: string, max = 60) {
  const hashes = [await canvasHash(page, canvas)]
  while ((await pendingFrames(page)) > 0 && hashes.length < max) {
    await stepFrame(page)
    hashes.push(await canvasHash(page, canvas))
  }
  return hashes
}
