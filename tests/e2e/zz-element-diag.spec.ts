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
  expect(whole).toBeGreaterThan(-1)
})
