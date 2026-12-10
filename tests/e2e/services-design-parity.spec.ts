import { expect, test, type Page } from '@playwright/test'
import { openBoth } from '../visual/compare'

// Final services (T18): opens design/services.html and the built page side by side, does the same things
// on both, and compares what a visitor can notice: which service is open, the roles a screen reader gets,
// the words in the detail panel, the buttons in it, where the panel sits, and where every part is placed.
// The pixel compare (tests/visual/services.spec.ts) looks at one resting state; this looks at what happens
// after a visitor acts. The design file is only read, never changed.
// The design links to other pages (contact.html...) because its sections live in separate files, so links are
// compared by their data-* attributes and words, never by href.

const SERVICES = ['solar', 'construction', 'drawings', 'accounts', 'websites'] as const

const snap = (page: Page) =>
  page.evaluate(() => {
    const text = (el: Element | null | undefined) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim()
    const dp = document.querySelector<HTMLElement>('#dp')!
    const rail = document.querySelector<HTMLElement>('#rail')!
    const tabs = [...document.querySelectorAll<HTMLElement>('#rail .rb')]
    return {
      rail: [rail.getAttribute('role'), rail.getAttribute('aria-orientation'), rail.getAttribute('aria-label')],
      tabs: tabs.map((b) => [
        b.dataset.k,
        b.getAttribute('role'),
        b.getAttribute('aria-selected'),
        b.getAttribute('aria-expanded'),
        b.tabIndex,
        b.dataset.on,
        text(b),
      ]),
      panel: {
        role: dp.getAttribute('role'),
        labelledby: dp.getAttribute('aria-labelledby'),
        tabindex: dp.getAttribute('tabindex'),
        // wide: the panel follows the rail. narrow: it follows the open row.
        after: (dp.previousElementSibling as HTMLElement | null)?.dataset.k ?? dp.previousElementSibling?.id ?? null,
        title: text(dp.querySelector('h3')),
        line: text(dp.querySelector(':scope > p')),
        included: [...dp.querySelectorAll('.inc > div')].map(text),
        meta: [...dp.querySelectorAll('.meta > div')].map((d) => [text(d.querySelector('small')), [...d.querySelectorAll('.cl > *')].map((c) => [c.tagName, text(c), (c as HTMLElement).dataset.go ?? null])]),
        flow: [dp.querySelector('.flow')?.getAttribute('aria-label'), ...[...dp.querySelectorAll('.flow li')].map(text)],
        actions: [...dp.querySelectorAll('.acts a')].map((a) => [
          text(a),
          a.className,
          a.hasAttribute('data-quote'),
          (a as HTMLElement).dataset.service ?? null,
          (a as HTMLElement).dataset.source ?? null,
          (a as HTMLElement).dataset.price ?? null,
        ]),
      },
      focus: document.activeElement?.id ?? null,
    }
  })

const startLines = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('#gg .gb')].map((g) => [
      g.tagName,
      g.className,
      (g.querySelector('q')?.textContent ?? '').trim(),
      (g.querySelector('small')?.textContent ?? '').trim(),
      g.dataset.go ?? null,
      g.hasAttribute('data-quote'),
      g.dataset.service ?? null,
      g.dataset.source ?? null,
    ]),
  )

async function pair(context: import('@playwright/test').BrowserContext, width: number) {
  const design = await context.newPage()
  const built = await context.newPage()
  await openBoth(design, built, 'design/services.html', width)
  return { design, built }
}

async function same(design: Page, built: Page, label: string) {
  const a = await snap(design)
  const b = await snap(built)
  for (const key of Object.keys(a) as Array<keyof typeof a>) expect(b[key], `${label}: ${key}`).toEqual(a[key])
}

for (const width of [1440, 390]) {
  test.describe(`at ${width}px`, () => {
    test('starts in the same state as the design (Solar open)', async ({ context }) => {
      const { design, built } = await pair(context, width)
      await same(design, built, 'at the start')
      expect((await snap(built)).panel.title).toBe('Solar')
      expect(await startLines(built)).toEqual(await startLines(design))
    })

    test('every "Start from what you want" line opens the same service', async ({ context }) => {
      const { design, built } = await pair(context, width)
      for (const id of [...SERVICES].reverse()) {
        await design.locator(`#gg .gb[data-go="${id}"]`).click()
        await built.locator(`#gg .gb[data-go="${id}"]`).click()
        await design.waitForTimeout(150)
        await same(design, built, `after the line for ${id}`)
        expect((await snap(built)).tabs.find((t) => t[5] === 'true')?.[0]).toBe(id)
      }
    })

    test('every service row opens the same detail', async ({ context }) => {
      const { design, built } = await pair(context, width)
      for (const id of [...SERVICES, 'solar']) {
        // Phones (F14): tapping the open row closes it. The design keeps an open row open, so on phones the built page
        // is checked to close, then it is opened again so both pages show the same detail.
        const openOnPhone = width <= 900 && (await built.locator(`#rail .rb[data-k="${id}"]`).getAttribute('aria-expanded')) === 'true'
        await design.locator(`#rail .rb[data-k="${id}"]`).click()
        await built.locator(`#rail .rb[data-k="${id}"]`).click()
        if (openOnPhone) {
          await expect(built.locator(`#rail .rb[data-k="${id}"]`)).toHaveAttribute('aria-expanded', 'false')
          await built.locator(`#rail .rb[data-k="${id}"]`).click()
          await expect(built.locator(`#rail .rb[data-k="${id}"]`)).toHaveAttribute('aria-expanded', 'true')
        }
        await design.waitForTimeout(150)
        await same(design, built, `after pressing ${id}`)
      }
    })

    test('"Pairs well with" opens the other service in the same way', async ({ context }) => {
      const { design, built } = await pair(context, width)
      for (let step = 0; step < 3; step++) {
        await design.locator('#dp .cl button').first().click()
        await built.locator('#dp .cl button').first().click()
        await design.waitForTimeout(150)
        await same(design, built, `after a "Pairs well with" button, press ${step + 1}`)
      }
    })
  })
}

test.describe('keyboard on wide screens', () => {
  test('arrow keys move through the five tabs the same way, and wrap', async ({ context }) => {
    const { design, built } = await pair(context, 1440)
    await design.locator('#rail .rb[data-k="solar"]').focus()
    await built.locator('#rail .rb[data-k="solar"]').focus()
    for (const key of ['ArrowDown', 'ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowUp', 'ArrowLeft', 'ArrowDown']) {
      await design.keyboard.press(key)
      await built.keyboard.press(key)
      await design.waitForTimeout(80)
      await same(design, built, `after ${key}`)
    }
    // only the open tab can be reached with Tab
    const stops = (await snap(built)).tabs.filter((t) => t[4] === 0).length
    expect(stops).toBe(1)
  })
})

test.describe('keyboard on phones', () => {
  // F6 note: this checks that every row has tabindex 0 (what the test below states), not that Tab reaches each row.
  test('arrow keys do nothing on the list; every row has tabindex 0', async ({ context }) => {
    const { design, built } = await pair(context, 390)
    for (const page of [design, built]) {
      await page.locator('#rail .rb[data-k="construction"]').focus()
      await page.keyboard.press('ArrowDown')
    }
    await same(design, built, 'after ArrowDown on a phone')
    expect((await snap(built)).tabs.every((t) => t[4] === 0)).toBe(true)
  })
})

// Where each part sits, measured from the top-left corner of the section, 1 px of difference allowed.
const PARTS = [
  '#start .hd > div > :first-child',
  '#start .lead',
  '#gg .gb',
  '#gg .gb .ic',
  '#gg .gb q',
  '#services .hd > div > :first-child',
  '#services .lead',
  '#rail .rb',
  '#rail .rb .ic',
  '#rail .rb b',
  '#rail .rb small',
  '#dp',
  '#dp h3',
  '#dp > p',
  '#dp .inc > div',
  '#dp .meta > div',
  '#dp .cl > *',
  '#dp .flow li',
  '#dp .acts a',
  '#start + .dash',
]

const boxes = (page: Page) =>
  page.evaluate((parts) => {
    const origin = document.querySelector('#start')!.getBoundingClientRect()
    const out: Record<string, number[][]> = {}
    for (const sel of parts) {
      out[sel] = [...document.querySelectorAll(sel)].map((el) => {
        const r = el.getBoundingClientRect()
        // a part that is not shown (display: none) has no place; both pages must agree that it is hidden
        if (r.width === 0 && r.height === 0) return [0, 0, 0, 0]
        return [r.left - origin.left, r.top - origin.top, r.width, r.height].map((n) => Math.round(n * 10) / 10)
      })
    }
    return out
  }, PARTS)

for (const width of [1440, 1024, 390, 320]) {
  test(`every part sits within 1 px of the design at ${width}px`, async ({ context }) => {
    const { design, built } = await pair(context, width)
    const a = await boxes(design)
    const b = await boxes(built)
    const problems: string[] = []
    for (const sel of PARTS) {
      if (a[sel].length !== b[sel].length) problems.push(`${sel}: design has ${a[sel].length}, built has ${b[sel].length}`)
      a[sel].forEach((box, i) =>
        box.forEach((n, k) => {
          if (b[sel][i] && Math.abs(n - b[sel][i][k]) > 1) {
            problems.push(`${sel} #${i} ${['left', 'top', 'width', 'height'][k]}: design ${n}, built ${b[sel][i][k]}`)
          }
        }),
      )
    }
    expect(problems, problems.slice(0, 15).join('\n')).toEqual([])
  })
}
