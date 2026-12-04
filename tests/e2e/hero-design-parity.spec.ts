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
