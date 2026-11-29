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
  if ((await built.locator('a[href$="#work"]').count()) === 0) {
    await design.addStyleTag({ content: 'a[href="#work"]{display:none!important}' })
  }
  await built.addStyleTag({ content: '[data-added]{display:none!important}' })
  for (const page of [design, built]) {
    await page.evaluate(() => window.dispatchEvent(new Event('resize')))
    await page.waitForTimeout(600)
  }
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
  // The background map: geometry, filter settings and size on both pages.
  const mapOf = (page: Page) =>
    page.evaluate(() => {
      const svg = document.querySelector('#map') as SVGSVGElement | null
      if (!svg) return 'none'
      const paths = [...svg.querySelectorAll('path')]
      const dAll = paths.map((p) => p.getAttribute('d') ?? '').join('|')
      let h = 0
      for (let i = 0; i < dAll.length; i++) h = (h * 31 + dAll.charCodeAt(i)) >>> 0
      const f = svg.querySelector('filter')
      const turb = f?.querySelector('feTurbulence')
      const r = svg.getBoundingClientRect()
      const c = getComputedStyle(svg)
      const ids = [...document.querySelectorAll('[id="pc"]')].length
      return [
        `paths=${paths.length}`, `dHash=${h}`, `dLen=${dAll.length}`,
        `viewBox=${svg.getAttribute('viewBox')}`, `par=${svg.getAttribute('preserveAspectRatio')}`,
        `rect=${r.x.toFixed(2)},${r.y.toFixed(2)},${r.width.toFixed(2)}x${r.height.toFixed(2)}`,
        `filter=${f ? [...f.attributes].map((a) => a.name + '=' + a.value).join(' ') : 'none'}`,
        `turb=${turb ? [...turb.attributes].map((a) => a.name + '=' + a.value).join(' ') : 'none'}`,
        `filterRefs=${[...svg.querySelectorAll('[filter]')].map((e) => e.getAttribute('filter')).join(',')}`,
        `pcIds=${ids}`, `css=${c.opacity}/${c.mixBlendMode}/${c.transform}/${c.width}x${c.height}`,
      ].join(' ; ')
    })
  console.log(`DIAG MAP design :: ${await mapOf(design)}`)
  console.log(`DIAG MAP built :: ${await mapOf(built)}`)
  // Cut-outs and the Pause control: positions on both pages.
  const cutsOf = (page: Page) =>
    page.evaluate(() => {
      const rects = [...document.querySelectorAll('#cuts .cut, #cuts i, .cut')].map((e) => { const r = e.getBoundingClientRect(); return `${r.x.toFixed(1)},${r.y.toFixed(1)},${r.width.toFixed(1)}x${r.height.toFixed(1)}` })
      const m = document.getElementById('motion')?.getBoundingClientRect()
      const er = document.getElementById('eraser')?.getBoundingClientRect()
      const mapCuts = document.getElementById('cuts')?.outerHTML.slice(0, 200) ?? 'no #cuts'
      return `cuts=[${rects.join(' ; ')}] motion=${m ? `${m.x.toFixed(1)},${m.y.toFixed(1)},${m.width.toFixed(1)}x${m.height.toFixed(1)}` : 'none'} eraser=${er ? `${er.x.toFixed(1)},${er.y.toFixed(1)},${er.width.toFixed(1)}x${er.height.toFixed(1)}` : 'none'} html=${mapCuts}`
    })
  console.log(`DIAG CUTS design :: ${await cutsOf(design)}`)
  console.log(`DIAG CUTS built :: ${await cutsOf(built)}`)
  // Map fade: opacity and running animations of the background map at capture time.
  const fadeOf = (page: Page) =>
    page.evaluate(() => {
      const el = document.querySelector('.mapbox') as HTMLElement | null
      const anims = document.getAnimations().map((a) => `${(a.effect as KeyframeEffect)?.target && ((a.effect as KeyframeEffect).target as Element).className} ${a.playState} t=${Math.round(Number(a.currentTime))}`)
      return `opacity=${el ? getComputedStyle(el).opacity : 'none'} anims=${anims.length} [${anims.slice(0, 4).join(' ; ')}] now=${Math.round(performance.now())}`
    })
  console.log(`DIAG FADE design :: ${await fadeOf(design)}`)
  console.log(`DIAG FADE built :: ${await fadeOf(built)}`)
  // Experiment 2: hide only the built page's ring canvas, then compare the map area.
  const mapBoxOnly = await built.locator('#map').boundingBox()
  const clipMap = mapBoxOnly ? { x: 0, y: 0, width: 1440, height: 899 } : { x: 0, y: 0, width: 1440, height: 899 }
  const mapBefore = await diffPercent(scratch, await design.screenshot({ clip: clipMap }), await built.screenshot({ clip: clipMap }))
  await built.addStyleTag({ content: '#ascii{display:none !important}' })
  await built.waitForTimeout(300)
  const mapNoRing = await diffPercent(scratch, await design.screenshot({ clip: clipMap }), await built.screenshot({ clip: clipMap }))
  console.log(`DIAG MAPAREA before ${mapBefore.toFixed(2)}% withoutBuiltRingCanvas ${mapNoRing.toFixed(2)}%`)
  // Experiment: hide the background map and the ring canvas on both pages, then compare the same blocks.
  for (const page of [design, built]) await page.addStyleTag({ content: '.mapbox,#ascii{visibility:hidden !important}' })
  await design.waitForTimeout(300)
  const wholeHidden = await diffPercent(scratch, await design.screenshot(), await built.screenshot())
  console.log(`DIAG HIDDEN WHOLE ${wholeHidden.toFixed(2)}`)
  for (const sel of ['.sub', '#desc', '.tabs', '.cmd', '#steps']) {
    const box = await built.locator(sel).first().boundingBox()
    if (!box) continue
    const clip = { x: Math.max(0, box.x), y: Math.max(0, box.y), width: box.width, height: box.height }
    const p = await diffPercent(scratch, await design.screenshot({ clip }), await built.screenshot({ clip }))
    console.log(`DIAG HIDDEN ELEM ${sel} ${p.toFixed(2)}%`)
  }
  // Computed text styles of the same elements on both pages.
  const styleOf = (page: Page, sel: string) =>
    page.evaluate((q) => {
      const el = document.querySelector(q)
      if (!el) return 'none'
      const c = getComputedStyle(el)
      return [c.fontFamily, c.fontWeight, c.fontSize, c.letterSpacing, c.wordSpacing, c.fontStretch, c.fontVariationSettings, c.fontOpticalSizing, c.fontKerning, c.textRendering, c.lineHeight, c.color].join(' | ')
    }, sel)
  for (const sel of ['.nav', '.pill', 'h1', '.sub', '.cta', '.cmd code', '#desc span', '.tab', '#steps li']) {
    const boxOf = (page: Page) => page.evaluate((q) => { const r = document.querySelector(q)?.getBoundingClientRect(); return r ? `${r.x.toFixed(2)},${r.y.toFixed(2)},${r.width.toFixed(2)}x${r.height.toFixed(2)}` : 'none' }, sel)
    console.log(`DIAG BOX ${sel} design=${await boxOf(design)} built=${await boxOf(built)}`)
  }
  const layersOf = (page: Page, sel: string) =>
    page.evaluate((q) => {
      const out: string[] = []
      let el: Element | null = document.querySelector(q)
      while (el && el !== document.documentElement) {
        const c = getComputedStyle(el)
        const flags = [c.transform !== 'none' ? 'transform' : '', c.filter !== 'none' ? 'filter' : '', c.backdropFilter !== 'none' ? 'backdrop' : '', c.willChange !== 'auto' ? 'will-change=' + c.willChange : '', c.opacity !== '1' ? 'opacity=' + c.opacity : '', c.isolation === 'isolate' ? 'isolation' : '', c.contain !== 'none' ? 'contain=' + c.contain : '', c.position !== 'static' ? 'pos=' + c.position : '', c.zIndex !== 'auto' ? 'z=' + c.zIndex : '', c.mixBlendMode !== 'normal' ? 'blend=' + c.mixBlendMode : '', c.textShadow !== 'none' ? 'textShadow' : ''].filter(Boolean)
        if (flags.length) out.push(`${el.tagName.toLowerCase()}#${el.id}.${String(el.className).slice(0, 20)}[${flags.join(' ')}]`)
        el = el.parentElement
      }
      return out.join(' < ') || 'none'
    }, sel)
  for (const sel of ['.sub', '.tab']) {
    console.log(`DIAG LAYERS design ${sel} :: ${await layersOf(design, sel)}`)
    console.log(`DIAG LAYERS built ${sel} :: ${await layersOf(built, sel)}`)
  }
  for (const sel of ['.sub', '#desc span', '.tab', '.cmd code']) {
    console.log(`DIAG STYLE design ${sel} :: ${await styleOf(design, sel)}`)
    console.log(`DIAG STYLE built  ${sel} :: ${await styleOf(built, sel)}`)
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
