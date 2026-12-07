import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { openBoth, settle } from '../visual/compare'

// Final hero (T17): opens design/hero.html and the built page side by side and does the same
// things on both, then compares what a visitor would notice: which layer is lifted, which tab is
// pressed, the description line, Pause/Play, the step line, the menu, and where every part sits.
// The pixel compare (tests/visual/hero.spec.ts) looks at one resting state; this looks at what
// happens after a visitor acts. The design file is only read, never changed.

const DESIGN = pathToFileURL(path.resolve('design/hero.html')).href
const KEYS = ['acc', 'plan', 'cons', 'solar', 'web', 'sun']

// The approved fixes of PLAN section 7 that change how the hero looks (F5 label halo, F6 phone sizes).
// The same text as tests/visual/hero.spec.ts: the design is compared with these fixes applied.
const FIXES = `
#house .lb{paint-order:stroke;stroke:var(--bg);stroke-width:4px}
@media (max-width:360px){h1{font-size:3rem}.cmd code{font-size:.8rem;padding-left:12px;padding-right:8px}.cmd button{padding:0 12px}}
`

async function openPair(context: BrowserContext, width: number, height: number, reducedMotion = false) {
  // Neither page may reach the outside world: the design asks Google for fonts, the site does not.
  await context.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort())
  const design = await context.newPage()
  const built = await context.newPage()
  for (const page of [design, built]) {
    await page.setViewportSize({ width, height })
    if (reducedMotion) await page.emulateMedia({ reducedMotion: 'reduce' })
  }
  await design.goto(DESIGN, { waitUntil: 'load' })
  await design.addStyleTag({ content: FIXES })
  await built.goto('/', { waitUntil: 'networkidle' })
  // Smooth scrolling would move the page under the pointer while a click is on its way.
  await built.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
  for (const page of [design, built]) {
    await expect(page.locator('#desc strong')).toHaveText('Construction') // the start after 450 ms
    await page.waitForTimeout(300)
  }
  return { design, built }
}

/** What a visitor can notice about the choice of layer, the motion control and the menu. */
const state = (page: Page) =>
  page.evaluate(() => {
    const all = (selector: string) => [...document.querySelectorAll<HTMLElement | SVGGElement>(selector)]
    const layer = (g: Element) => [(g as HTMLElement).dataset.k, g.getAttribute('class')?.replace(/\s+/g, ' ').trim(), (g as HTMLElement).style.transform]
    return {
      layers: all('#house .ly').map(layer),
      // the background-coloured copy of the drawing; its order in the file does not matter
      eraser: all('#eraser .ly')
        .map((g) => [(g as HTMLElement).dataset.k, (g as HTMLElement).style.transform])
        .sort((a, b) => String(a[0]).localeCompare(String(b[0]))),
      pressed: all('.tab').map((b) => b.getAttribute('aria-pressed')),
      description: document.querySelector('#desc')?.textContent,
      motion: [
        document.querySelector('#motion b')?.textContent,
        document.querySelector('#motion')?.getAttribute('aria-label'),
        document.querySelector('#house')?.classList.contains('nomo'),
        document.querySelector('#eraser')?.classList.contains('nomo'),
      ],
      menu: [document.querySelector('#sheet')?.classList.contains('open'), document.querySelector('#burger')?.getAttribute('aria-expanded')],
    }
  })

const stepStrip = (page: Page) =>
  page.evaluate(() => ({
    classes: [...document.querySelectorAll('#steps li')].map((li) => li.className),
    line: parseFloat((document.querySelector('#steps .track') as HTMLElement).style.width),
  }))

type State = Awaited<ReturnType<typeof state>>
async function same(design: Page, built: Page, label: string, only?: Array<keyof State>) {
  const a = await state(design)
  const b = await state(built)
  for (const key of only ?? (Object.keys(a) as Array<keyof State>)) expect(b[key], `${label}: ${key}`).toEqual(a[key])
}

async function openMotionPair(design: Page, built: Page, width: number) {
  for (const page of [design, built]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
    await page.emulateMedia({ reducedMotion: 'no-preference' })
  }
  await built.goto('/', { waitUntil: 'networkidle' })
  const faces = await built.evaluate(() => {
    const probe = document.createElement('span')
    probe.style.cssText = 'position:absolute;visibility:hidden'
    document.body.appendChild(probe)
    const familyFor = (variable: string) => {
      probe.style.fontFamily = `var(${variable})`
      return getComputedStyle(probe).fontFamily.split(',')[0].trim().replace(/^['"]|['"]$/g, '')
    }
    const aliases: Record<string, string> = {
      [familyFor('--display')]: 'Bricolage Grotesque',
      [familyFor('--body')]: 'Instrument Sans',
      [familyFor('--mono')]: 'IBM Plex Mono',
    }
    probe.remove()
    return {
      aliases,
      rules: [...document.styleSheets].flatMap((sheet) =>
        [...sheet.cssRules]
          .filter((rule) => rule instanceof CSSFontFaceRule)
          .map((rule) => ({
            css: rule.cssText,
            base: sheet.href ?? location.href,
            family: (rule as CSSFontFaceRule).style.fontFamily.replace(/^['"]|['"]$/g, ''),
          })),
      ),
    }
  })
  const fonts: string[] = []
  for (const { css, base, family } of faces.rules) {
    let face = css
    for (const [whole, link] of css.matchAll(/url\("?([^")]+)"?\)/g)) {
      const response = await built.request.get(new URL(link, base).href)
      expect(response.ok(), `font file ${link}`).toBeTruthy()
      face = face.replace(whole, `url(data:font/woff2;base64,${(await response.body()).toString('base64')})`)
    }
    // The HTML design uses the public Google Fonts family names. Re-alias every
    // next/font-generated family so layout and click-ripple geometry are comparable too.
    const alias = faces.aliases[family]
    if (alias) face = face.replace(/font-family:\s*[^;]+;/, `font-family: "${alias}";`)
    fonts.push(face)
  }
  await design.route('**/fonts.googleapis.com/**', (route) =>
    route.fulfill({ contentType: 'text/css', body: fonts.join('\n'), headers: { 'access-control-allow-origin': '*' } }),
  )
  await design.goto(DESIGN, { waitUntil: 'networkidle' })
  for (const page of [design, built]) {
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1000)
  }
  // F5 CI fix: the hero cycles its layers every 5.2 s, and each layer has a different height. The two pages cycle
  // on their own clocks, so under load they can be on different layers when the press comes. Pause both and select
  // the same layer, so both pages are in one state.
  for (const page of [design, built]) {
    await page.locator('#motion').click()
    await page.locator('#home').getByRole('button', { name: 'Solar', exact: true }).click()
  }
  // F5 CI fix: under load the hero can still change height after the fixed wait (CI run 47836193635 had
  // canvas heights 21 and 62 device px apart). Wait until both pages report the same height four reads in a row.
  for (const page of [design, built]) {
    await expect
      .poll(
        async () => {
          const samples: number[] = []
          for (let i = 0; i < 4; i++) {
            samples.push(await page.evaluate(() => document.documentElement.scrollHeight))
            await page.waitForTimeout(150)
          }
          return samples.every((value) => value === samples[0]) ? 'still' : 'moving'
        },
        { timeout: 15_000, intervals: [200] },
      )
      .toBe('still')
  }
}

for (const width of [1440, 390]) {
  test.describe(`at ${width}px`, () => {
    const height = width < 600 ? 844 : 900

    test('starts in the same state as the design', async ({ context }) => {
      const { design, built } = await openPair(context, width, height)
      await same(design, built, 'after the start')
      expect((await state(built)).pressed).toEqual(['false', 'true', 'false', 'false', 'false'])
    })

    test('every tab lifts the same layers, in the same places', async ({ context }) => {
      const { design, built } = await openPair(context, width, height)
      for (const name of ['Solar', 'Drawings', 'Accounts', 'Websites', 'Construction', 'Solar']) {
        await design.getByRole('button', { name, exact: true }).click()
        await built.locator('#home').getByRole('button', { name, exact: true }).click()
        await design.waitForTimeout(150)
        await same(design, built, `after pressing ${name}`)
      }
    })

    test('Pause and Play change the same things', async ({ context }) => {
      const { design, built } = await openPair(context, width, height)
      for (const label of ['after Pause', 'after Play']) {
        await design.locator('#motion').click()
        await built.locator('#motion').click()
        await same(design, built, label)
      }
      await design.locator('#motion').click()
      await built.locator('#motion').click()
      expect((await state(built)).motion, 'paused').toEqual(['Play', 'Play animation', true, true])
    })

    test('hovering a step holds it and moves the line to the same place', async ({ context }) => {
      const { design, built } = await openPair(context, width, height)
      // The step line starts moving on a timer; hovering sets it, so compare what hovering sets.
      for (const n of [2, 3, 1, 0]) {
        for (const page of [design, built]) {
          const step = page.locator('#steps li').nth(n)
          // On a phone the floating pill covers part of the strip, in the design as well: send the event.
          if (width < 600) await step.dispatchEvent('pointerenter')
          else await step.hover({ position: { x: 4, y: 4 } })
        }
        const a = await stepStrip(design)
        const b = await stepStrip(built)
        expect(b.classes, `step ${n + 1} classes`).toEqual(a.classes)
        expect(Math.abs(b.line - a.line), `step ${n + 1} line (design ${a.line}px, built ${b.line}px)`).toBeLessThanOrEqual(1)
      }
    })
  })
}

test.describe('at 1440px, with a mouse', () => {
  test('hovering a drawing layer, the sun included, picks the same service', async ({ context }) => {
    const { design, built } = await openPair(context, 1440, 900)
    for (const key of KEYS) {
      // The layers bob all the time, so Playwright never sees them as still: send the event itself.
      for (const page of [design, built]) {
        await page.locator(`#house .ly[data-k="${key}"]`).dispatchEvent('pointerenter', { pointerType: 'mouse' })
      }
      await design.waitForTimeout(150)
      await same(design, built, `after pointing at ${key}`)
    }
    expect((await state(built)).pressed[0], 'the sun belongs to Solar').toBe('true')
  })

  test('a touch on the drawing does not choose, a tap does', async ({ context }) => {
    const { design, built } = await openPair(context, 1440, 900)
    for (const page of [design, built]) {
      await page.locator('#house .ly[data-k="plan"]').dispatchEvent('pointerenter', { pointerType: 'touch' })
    }
    await same(design, built, 'touch pointerenter is ignored')
    expect((await state(built)).pressed[1]).toBe('true')
    for (const page of [design, built]) await page.locator('#house .ly[data-k="plan"]').dispatchEvent('click')
    await same(design, built, 'a tap chooses')
    expect((await state(built)).pressed[2]).toBe('true')
  })
})

test.describe('at 390px, the menu', () => {
  test('opens, closes on a link, Escape and a tap outside, the same as the design', async ({ context }) => {
    const { design, built } = await openPair(context, 390, 844)
    const open = async () => {
      await design.locator('#burger').click()
      await built.locator('#burger').click()
    }
    await open()
    await same(design, built, 'menu open')
    expect((await state(built)).menu).toEqual([true, 'true'])
    for (const page of [design, built]) await page.keyboard.press('Escape')
    await same(design, built, 'Escape closes it')
    expect((await state(built)).menu).toEqual([false, 'false'])

    await open()
    for (const page of [design, built]) await page.locator('#sheet a', { hasText: 'About' }).click()
    // The built page scrolls to About, so the hero leaves the screen and its drawing stops bobbing (fix F8);
    // the design file has no About, so compare what the menu and the choice of layer do.
    await same(design, built, 'a link closes it', ['menu', 'pressed', 'description'])

    await built.evaluate(() => window.scrollTo(0, 0))
    await open()
    for (const page of [design, built]) await page.mouse.click(30, 700)
    await same(design, built, 'a tap outside closes it')
  })
})

// Where every part sits. Reduced motion keeps both pages still, so the boxes can be compared.
const PARTS = [
  '.brand',
  '#pill',
  '#pill a',
  '.nr .btn',
  '.burger',
  'h1',
  '.sub',
  '.cta .btn',
  '.cmd',
  '.cmd button',
  '#stagebox',
  '#motion',
  '.dock',
  '#desc',
  '.tab',
  '#steps',
  '#steps li',
  '#steps li b',
]

for (const width of [1440, 1024, 390, 320]) {
  test(`every part of the hero sits where the design puts it at ${width}px`, async ({ context }) => {
    // Text width decides where things sit, so both pages must be drawn with the site's own fonts:
    // openBoth (the helper of the pixel compare) gives the design page the same font files.
    const design = await context.newPage()
    const built = await context.newPage()
    await openBoth(design, built, 'design/hero.html', width)
    await design.addStyleTag({ content: FIXES })
    await settle(design, built)
    const boxes = (page: Page) =>
      page.evaluate((selectors) => {
        const out: Record<string, number[][]> = {}
        for (const s of selectors) {
          out[s] = [...document.querySelectorAll<HTMLElement>(`#home ${s}`)]
            .filter((el) => el.checkVisibility({ visibilityProperty: true }) && el.getBoundingClientRect().width > 0)
            .map((el) => {
              const r = el.getBoundingClientRect()
              return [r.left, r.top + window.scrollY, r.width, r.height].map((n) => Math.round(n * 10) / 10)
            })
        }
        return out
      }, PARTS)
    const a = await boxes(design)
    const b = await boxes(built)
    for (const part of PARTS) {
      expect(b[part].length, `${part}: how many are visible`).toBe(a[part].length)
      b[part].forEach((box, i) => {
        box.forEach((n, k) => {
          expect(Math.abs(n - a[part][i][k]), `${part} #${i} ${['left', 'top', 'width', 'height'][k]}: design ${a[part][i][k]}, built ${n}`).toBeLessThanOrEqual(1)
        })
      })
    }
  })
}

// The static screenshot and state tests do not see the canvas glyph font or the press-point
// geometry of the ripple. Compare both effects against the approved design with motion enabled.
for (const width of [1440, 390, 320]) {
test(`the click ring and press ripple match the final design at ${width}px`, async ({ context }) => {
  const design = await context.newPage()
  const built = await context.newPage()
  await openMotionPair(design, built, width)

  const pressRipple = async (page: Page) => {
    const target = page.locator('#home .cta a').first()
    const box = await target.boundingBox()
    if (!box) throw new Error('hero CTA has no box')
    await target.dispatchEvent('pointerdown', {
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
      bubbles: true,
      clientX: box.x + 12,
      clientY: box.y + 14,
    })
    return target.locator('span.rp').evaluate((dot) => {
      const style = getComputedStyle(dot)
      const element = dot as HTMLElement
      return {
        width: element.style.width,
        height: element.style.height,
        left: element.style.left,
        top: element.style.top,
        background: style.backgroundColor,
        duration: style.animationDuration,
        easing: style.animationTimingFunction,
      }
    })
  }

  const [designRipple, builtRipple] = await Promise.all([pressRipple(design), pressRipple(built)])
  expect(builtRipple, 'the ripple keeps the same size, press origin and timing').toEqual(designRipple)

  const installFrameStepper = (page: Page) =>
    page.evaluate(() => {
      const state = { nextId: 0, callbacks: new Map<number, FrameRequestCallback>() }
      type RingTestWindow = Window & { __ringTestRaf?: typeof state }
      ;(window as RingTestWindow).__ringTestRaf = state
      window.requestAnimationFrame = ((callback: FrameRequestCallback) => {
        const id = ++state.nextId
        state.callbacks.set(id, callback)
        return id
      }) as typeof window.requestAnimationFrame
      window.cancelAnimationFrame = ((id: number) => {
        state.callbacks.delete(id)
      }) as typeof window.cancelAnimationFrame
    })

  const flushFrame = (page: Page) =>
    page.evaluate(() => {
      type RingTestWindow = Window & {
        __ringTestRaf?: { callbacks: Map<number, FrameRequestCallback> }
      }
      const state = (window as RingTestWindow).__ringTestRaf
      if (!state) throw new Error('frame-stepper is not installed')
      // A real animation frame runs every callback that was waiting when the frame started. Callbacks added
      // while it runs wait for the next frame, so take the list first.
      const waiting = [...state.callbacks.entries()]
      if (waiting.length === 0) throw new Error('the click ring did not schedule its next animation frame')
      const now = performance.now()
      for (const [id, callback] of waiting) {
        if (!state.callbacks.has(id)) continue // cancelled by an earlier callback in the same frame
        state.callbacks.delete(id)
        callback(now)
      }
      return state.callbacks.size
    })

  const triggerBackgroundPress = (page: Page) =>
    page.locator('#home').evaluate((hero) => {
      const box = hero.getBoundingClientRect()
      hero.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          pointerId: 2,
          pointerType: 'mouse',
          isPrimary: true,
          clientX: box.left + 240,
          clientY: box.top + 260,
        }),
      )
    })

  const ringPixels = (page: Page) =>
    page.locator('#ascii').evaluate(async (canvas) => {
      const element = canvas as HTMLCanvasElement
      const context = element.getContext('2d')
      if (!context) throw new Error('click-ring canvas has no 2D context')
      const dpr = element.width / element.clientWidth
      const cropWidth = Math.min(300, element.clientWidth)
      const cropX = Math.min(90, Math.max(0, element.clientWidth - cropWidth))
      const x = Math.round(cropX * dpr)
      const y = Math.round(110 * dpr)
      const width = Math.round(cropWidth * dpr)
      const height = Math.round(300 * dpr)
      const bytes = context.getImageData(x, y, width, height).data
      const stableBytes = new Uint8Array(bytes.byteLength)
      stableBytes.set(bytes)
      const digest = await crypto.subtle.digest('SHA-256', stableBytes)
      const hash = [...new Uint8Array(digest)].map((value) => value.toString(16).padStart(2, '0')).join('')
      // F3 fix: the crop only sees 300 x 300 px. A ring drawn anywhere else on the canvas is compared too.
      const whole = context.getImageData(0, 0, element.width, element.height).data
      const wholeCopy = new Uint8Array(whole.byteLength)
      wholeCopy.set(whole)
      const fullDigest = await crypto.subtle.digest('SHA-256', wholeCopy)
      const fullHash = [...new Uint8Array(fullDigest)].map((value) => value.toString(16).padStart(2, '0')).join('')
      let visiblePixels = 0
      for (let i = 3; i < bytes.length; i += 4) if (bytes[i] !== 0) visiblePixels++
      return { canvasWidth: element.width, canvasHeight: element.height, cropWidth: width, cropHeight: height, hash, fullHash, visiblePixels }
    })

  // Install a manual RAF clock so the standalone and React versions receive exactly the
  // same number of animation frames. This removes refresh-rate and scheduler jitter.
  await Promise.all([installFrameStepper(design), installFrameStepper(built)])
  await Promise.all([triggerBackgroundPress(design), triggerBackgroundPress(built)])

  const compareFrame = async (frame: number) => {
    const [reference, implementation] = await Promise.all([ringPixels(design), ringPixels(built)])
    expect(implementation.canvasWidth, `frame ${frame}: canvas width`).toBe(reference.canvasWidth)
    // Fractional mobile CSS heights can round to adjacent backing-store pixels.
    // The actual click-ring crop below must still match byte-for-byte.
    expect(
      Math.abs(implementation.canvasHeight - reference.canvasHeight),
      `frame ${frame}: canvas backing height differs by at most one device pixel`,
    ).toBeLessThanOrEqual(1)
    expect(implementation.cropWidth, `frame ${frame}: pixel crop width`).toBe(reference.cropWidth)
    expect(implementation.cropHeight, `frame ${frame}: pixel crop height`).toBe(reference.cropHeight)
    expect(implementation.hash, `frame ${frame}: every click-ring pixel must match design/hero.html`).toBe(reference.hash)
    // Whole canvas, when both backing stores have the same height (see the one-pixel allowance above).
    if (implementation.canvasHeight === reference.canvasHeight) {
      expect(implementation.fullHash, `frame ${frame}: every pixel of the click-ring canvas must match`).toBe(reference.fullHash)
    }
    expect(implementation.visiblePixels, `frame ${frame}: visible pixel coverage`).toBe(reference.visiblePixels)
    return implementation.visiblePixels
  }

  // The original HTML paints its first MAXR/25 increment synchronously on pointerdown.
  expect(await compareFrame(1), 'first frame appears immediately').toBeGreaterThan(0)
  for (let frame = 2; frame <= 8; frame++) {
    await Promise.all([flushFrame(design), flushFrame(built)])
    expect(await compareFrame(frame), `frame ${frame} still has a visible ring`).toBeGreaterThan(0)
  }

  // A second press while the ring is moving resets its origin/radius but must not
  // schedule a second animation loop. Compare the restarted sequence through all 25 frames.
  const repeatPress = (page: Page) =>
    page.locator('#home').evaluate((hero) => {
      const box = hero.getBoundingClientRect()
      hero.dispatchEvent(
        new PointerEvent('pointerdown', {
          bubbles: true,
          pointerId: 3,
          pointerType: 'mouse',
          isPrimary: true,
          clientX: box.left + 220,
          clientY: box.top + 240,
        }),
      )
    })
  await Promise.all([repeatPress(design), repeatPress(built)])
  await Promise.all([flushFrame(design), flushFrame(built)])
  expect(await compareFrame(1), 'repeat press immediately restarts the visible ring').toBeGreaterThan(0)

  for (let frame = 2; frame <= 25; frame++) {
    await Promise.all([flushFrame(design), flushFrame(built)])
    const visible = await compareFrame(frame)
    if (frame < 25) expect(visible, `restarted frame ${frame} still has a visible ring`).toBeGreaterThan(0)
    else expect(visible, 'restarted frame 25 completes and clears the ring').toBe(0)
  }

  const pending = await Promise.all(
    [design, built].map((page) =>
      page.evaluate(() => {
        type RingTestWindow = Window & {
          __ringTestRaf?: { callbacks: Map<number, FrameRequestCallback> }
        }
        return (window as RingTestWindow).__ringTestRaf?.callbacks.size ?? -1
      }),
    ),
  )
  expect(pending, 'the ring schedules no extra frames after its 25th step').toEqual([0, 0])
})
}
