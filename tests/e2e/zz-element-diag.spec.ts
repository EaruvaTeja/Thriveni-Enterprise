import { expect, test, type Page } from '@playwright/test'
import { openBoth } from '../visual/compare'

// TEMPORARY diagnostics for the CI hero-check failure. Prints only; removed in the next commit.
const FIXES = `
#house .lb{paint-order:stroke;stroke:var(--bg);stroke-width:4px}
@media (max-width:360px){h1{font-size:3rem}.cmd code{font-size:.8rem;padding-left:12px;padding-right:8px}.cmd button{padding:0 12px}}
`

async function diffPercent(scratch: Page, a: Buffer, b: Buffer) {
  return scratch.evaluate(
    async ([first, second]) => {
      const load = (data: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const image = new Image()
          image.onload = () => resolve(image)
          image.onerror = reject
          image.src = 'data:image/png;base64,' + data
        })
      const [x, y] = await Promise.all([load(first), load(second)])
      const width = Math.max(x.width, y.width)
      const height = Math.max(x.height, y.height)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      const read = (image: HTMLImageElement) => {
        context.clearRect(0, 0, width, height)
        context.drawImage(image, 0, 0)
        return context.getImageData(0, 0, width, height).data
      }
      const left = read(x)
      const right = read(y)
      let different = 0
      for (let i = 0; i < left.length; i += 4) {
        let gap = 0
        for (let c = 0; c < 4; c++) gap = Math.max(gap, Math.abs(left[i + c] - right[i + c]))
        if (gap > 10) different++
      }
      return (different * 100) / (width * height)
    },
    [a.toString('base64'), b.toString('base64')],
  )
}

test('per-element difference at 1440 (temporary)', async ({ context }) => {
  const design = await context.newPage()
  const built = await context.newPage()
  const scratch = await context.newPage()
  await openBoth(design, built, 'design/hero.html', 1440)
  await design.addStyleTag({ content: FIXES })
  await design.waitForTimeout(400)
  const whole = await diffPercent(scratch, await design.screenshot(), await built.screenshot())
  console.log(`DIAG WHOLE ${whole.toFixed(2)}`)
  for (const sel of ['.nav', '.pill', 'h1', '.sub', '.cta', '.cmd', '#stagebox', '#house', '#map', '.dock', '#desc', '.tabs', '#steps']) {
    const box = await built.locator(sel).first().boundingBox()
    if (!box) {
      console.log(`DIAG ELEM ${sel} no box`)
      continue
    }
    const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: box.width, height: box.height }
    const p = await diffPercent(scratch, await design.screenshot({ clip }), await built.screenshot({ clip }))
    console.log(`DIAG ELEM ${sel} ${p.toFixed(2)}% box=${Math.round(box.x)},${Math.round(box.y)},${Math.round(box.width)}x${Math.round(box.height)}`)
  }
  // Same text, same spot, same styles on both pages: if the strips differ, the fonts differ.
  const strip = `position:fixed;left:0;top:300px;width:900px;height:120px;background:#fff;color:#000;z-index:9999;padding:8px;`
  const lines = [
    ["bricolage", "700 60px 'Bricolage Grotesque','Arial Narrow',system-ui", 'Build well. Use the sun.'],
    ["instrument", "400 20.8px 'Instrument Sans',system-ui", 'Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team.'],
    ["plex", "500 14px 'IBM Plex Mono',monospace", '$ call +91 97046 18853'],
  ]
  for (const [key, font, text] of lines) {
    const html = `<div id="t-${key}" style="${strip}font:${font};">${text}</div>`
    for (const page of [design, built]) await page.evaluate((h) => { document.body.insertAdjacentHTML('beforeend', h) }, html)
    await design.evaluate(() => document.fonts.ready)
    await built.evaluate(() => document.fonts.ready)
    await design.waitForTimeout(300)
    await built.waitForTimeout(300)
    const check = async (page: Page) => page.evaluate((f) => document.fonts.check(f), font.replace(/^(\S+) (\S+) /, '$1 $2 ').split(',')[0].replace(/^(\d+) /, '').trim())
    const box = await built.locator(`#t-${key}`).boundingBox()
    const clipBox = box ? { x: 0, y: box.y, width: 900, height: box.height } : { x: 0, y: 300, width: 900, height: 120 }
    const p = await diffPercent(scratch, await design.screenshot({ clip: clipBox }), await built.screenshot({ clip: clipBox }))
    console.log(`DIAG STRIP ${key} ${p.toFixed(2)}% designCheck=${await check(design)} builtCheck=${await check(built)}`)
    await design.evaluate((k) => document.getElementById('t-' + k)?.remove(), key)
    await built.evaluate((k) => document.getElementById('t-' + k)?.remove(), key)
  }
  expect(whole).toBeGreaterThan(-1)
})
