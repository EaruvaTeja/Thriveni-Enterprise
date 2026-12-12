import { expect, type Page, type TestInfo } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { siteFonts } from '../helpers/fonts'

export const WIDTHS = [1440, 1024, 390, 320]
const LIMIT = 0.3 // highest share of differing pixels, in percent

export async function openBoth(design: Page, built: Page, file: string, width: number) {
  for (const page of [design, built]) {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
  }
  await built.goto('/', { waitUntil: 'networkidle' })
  const fonts = await siteFonts(built)
  await design.route('**/fonts.googleapis.com/**', (route) =>
    route.fulfill({ contentType: 'text/css', body: fonts, headers: { 'access-control-allow-origin': '*' } }),
  )
  await design.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' })
  for (const page of [design, built]) await whenStill(page)
}

/** F21 R-02: wait for the page to be still (fonts, pictures and two drawn frames), not for a fixed time. */
export async function whenStill(page: Page) {
  // A page in the background does not draw frames, so the frame wait would never end. Bring it to the front first.
  await page.bringToFront()
  await page.evaluate(async () => {
    await document.fonts.ready
    // Lazy pictures below the fold never load until scrolled to, so only the eager ones are waited for,
    // and no picture can hold the test for more than 5 s.
    await Promise.all(
      [...document.images]
        .filter((img) => !img.complete && img.loading !== 'lazy')
        .map((img) => new Promise((resolve) => { img.onload = img.onerror = resolve; setTimeout(resolve, 5000) })),
    )
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
}

/** Names of the links and buttons a visitor can see in the top part of the page. */
export const visibleControls = (page: Page, within: string, height = Number.MAX_SAFE_INTEGER) =>
  page.evaluate(
    ([selector, limit]) =>
      [...document.querySelectorAll<HTMLElement>(selector as string)]
        .filter((el) => {
          const box = el.getBoundingClientRect()
          return (
            box.width > 0 &&
            box.top + window.scrollY < (limit as number) &&
            el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
            !el.closest('[data-added], [data-fix]')
          )
        })
        .map((el) => (el.textContent?.trim() || el.getAttribute('aria-label') || '').replace(/\s+/g, ' '))
        .sort(),
    [within, height] as const,
  )

/** Both pages must lay out again after a style is added. */
export async function settle(...pages: Page[]) {
  for (const page of pages) {
    await page.evaluate(() => window.dispatchEvent(new Event('resize')))
    await whenStill(page)
  }
}

export async function expectSameLook(design: Buffer, built: Buffer, name: string, scratch: Page, info: TestInfo) {
  // F21 R-01: the picture sizes must match before any pixel is counted. The PNG header holds width and height.
  // Width must match exactly. Height may differ by 1 px: sub-pixel rounding in the layout makes some pictures
  // one pixel taller than the design (recorded in PROGRESS, F21 part 3). Anything larger fails here.
  const size = (png: Buffer) => ({ width: png.readUInt32BE(16), height: png.readUInt32BE(20) })
  const got = size(built)
  const want = size(design)
  expect(got.width, `${name}: picture width (design ${want.width})`).toBe(want.width)
  expect(Math.abs(got.height - want.height), `${name}: picture height ${got.height} vs design ${want.height}`).toBeLessThanOrEqual(1)

  const result = await scratch.evaluate(
    async ([first, second]) => {
      const load = (data: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const image = new Image()
          image.onload = () => resolve(image)
          image.onerror = reject
          image.src = 'data:image/png;base64,' + data
        })
      const [a, b] = await Promise.all([load(first), load(second)])
      const width = Math.max(a.width, b.width)
      const height = Math.max(a.height, b.height)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      const read = (image: HTMLImageElement) => {
        context.clearRect(0, 0, width, height)
        context.drawImage(image, 0, 0)
        return context.getImageData(0, 0, width, height).data
      }
      const left = read(a)
      const right = read(b)
      const output = context.createImageData(width, height)
      let different = 0
      for (let i = 0; i < left.length; i += 4) {
        let gap = 0
        for (let c = 0; c < 4; c++) gap = Math.max(gap, Math.abs(left[i + c] - right[i + c]))
        const bad = gap > 10
        if (bad) different++
        output.data[i] = bad ? 220 : 160 + left[i] * 0.37
        output.data[i + 1] = bad ? 30 : 160 + left[i + 1] * 0.37
        output.data[i + 2] = bad ? 30 : 160 + left[i + 2] * 0.37
        output.data[i + 3] = 255
      }
      context.putImageData(output, 0, 0)
      return { percent: (different * 100) / (width * height), diff: canvas.toDataURL('image/png').split(',')[1] }
    },
    [design.toString('base64'), built.toString('base64')],
  )

  mkdirSync('proof/compare', { recursive: true })
  writeFileSync(`proof/compare/${name}-1-design.png`, design)
  writeFileSync(`proof/compare/${name}-2-built.png`, built)
  writeFileSync(`proof/compare/${name}-3-difference.png`, Buffer.from(result.diff, 'base64'))
  info.annotations.push({ type: 'difference', description: `${result.percent.toFixed(2)}%` })
  console.log(`${name}: ${result.percent.toFixed(2)}% different (limit ${LIMIT}%)`)
  expect(result.percent, `${name}: see proof/compare`).toBeLessThanOrEqual(LIMIT)
}
