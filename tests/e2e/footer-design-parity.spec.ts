import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import { openBoth } from '../visual/compare'

// Final footer (T21): opens design/footer.html and the built page side by side and compares what a visitor
// sees: the order and class names of every part, every word, every link, where each part sits, how the
// text is set, and the size of the two canvases. The pixel compare (tests/visual/footer.spec.ts) looks at
// the picture; this looks at the parts behind it. Nothing is copied into the design page: it is opened
// exactly as it is on disk. The one thing done to it is a short browser window, because the design file
// has a min-height of 100svh that exists only to fill the screen of its preview.

const WIDTHS = [1440, 1024, 390, 320]
const DESIGN_FOOT = '.foot'
const BUILT_FOOT = '#site-footer'

// Differences that are on purpose, each with the reason. Anything else that differs fails the test.
const ALLOWED = {
  rootId: 'the design footer is id="contact"; on the one-page site #contact is the enquiry form, so the footer is id="site-footer" (plan fix F3)',
  privacyHref: 'the design points at privacy-policy.html; on the site the page is /privacy',
  fallback: 'the built stage also holds .wordmark-fallback, the plain word shown only when JavaScript is off (plan 17)',
  year: 'the © years come from the build date (plan fix F10); the design says 2026. Years are compared as {year}, and the built page must show one year on both lines (tests/unit/footer-year.test.ts fakes the clock)',
}

async function open(context: BrowserContext, width: number) {
  const design = await context.newPage()
  const built = await context.newPage()
  await openBoth(design, built, 'design/footer.html', width)
  // A short window: the design's min-height is 100svh, which only fills its preview screen.
  await design.setViewportSize({ width, height: 300 })
  await design.waitForTimeout(500)
  return { design, built }
}

/** Tag, id and classes of every element in the footer, in order. The canvases' insides do not count. */
const structure = (page: Page, foot: string) =>
  page.evaluate((selector) => {
    const root = document.querySelector(selector)!
    const out: string[] = []
    const walk = (el: Element, depth: number) => {
      for (const child of el.children) {
        if (child.classList.contains('wordmark-fallback')) {
          out.push('FALLBACK') // counted below; its insides are not part of the comparison
          continue
        }
        out.push(`${'  '.repeat(depth)}${child.tagName.toLowerCase()}${child.id ? '#' + child.id : ''}${[...child.classList].map((c) => '.' + c).join('')}`)
        walk(child, depth + 1)
      }
    }
    walk(root, 0)
    return { root: [...root.classList].join(' '), tree: out }
  }, foot)

const PARTS = [
  '.wrap', '.ftop', '.brand', '.brand i', '.bn-full', '.bn-short', '.ftag', '.flinks',
  '.flinks a:nth-child(1)', '.flinks a:nth-child(2)', '.flinks a:nth-child(3)', '.flinks a:nth-child(4)',
  '.fmeta', '.fcopy', '.fpriv', '.fpriv svg', '.fpriv span', '#stage', '#fcv', '#ring',
]

/** Left, top, width and height of every part, measured from the footer's own top left corner. */
const geometry = (page: Page, foot: string) =>
  page.evaluate(
    ([selector, parts]) => {
      const root = document.querySelector(selector as string)!
      const box = root.getBoundingClientRect()
      return Object.fromEntries(
        (parts as string[]).map((part) => {
          const el = root.querySelector(part)
          if (!el) return [part, null]
          const r = el.getBoundingClientRect()
          // a part that is not shown (display: none) has no place; both pages must agree on that too
          if (!r.width && !r.height) return [part, [0, 0, 0, 0]]
          return [part, [r.left - box.left, r.top - box.top, r.width, r.height]]
        }),
      ) as Record<string, number[] | null>
    },
    [foot, PARTS] as const,
  )

const words = (page: Page, foot: string) =>
  page.evaluate((selector) => {
    const root = document.querySelector(selector)!
    // ALLOWED.year: years are compared as {year}
    const text = (q: string) => (root.querySelector(q)?.textContent ?? '').replace(/\s+/g, ' ').replace(/\b20\d\d\b/g, '{year}').trim()
    return {
      brandFull: text('.bn-full'),
      brandShort: text('.bn-short'),
      tagline: text('.ftag'),
      links: [...root.querySelectorAll('.flinks a')].map((a) => a.textContent?.trim()),
      copyright: text('.fcopy'),
      privacy: text('.fpriv span'),
      canvasLabel: root.querySelector('#fcv')?.getAttribute('aria-label')?.replace(/\b20\d\d\b/g, '{year}'),
      canvasRole: root.querySelector('#fcv')?.getAttribute('role'),
      navLabel: root.querySelector('.flinks')?.getAttribute('aria-label'),
      dash: root.querySelectorAll('.dash').length,
    }
  }, foot)

const links = (page: Page, foot: string) =>
  page.evaluate(
    (selector) =>
      [...document.querySelector(selector)!.querySelectorAll('a')].map((a) => ({
        text: (a.textContent ?? '').replace(/\s+/g, ' ').trim(),
        href: a.getAttribute('href'),
        target: a.getAttribute('target'),
        rel: a.getAttribute('rel'),
      })),
    foot,
  )

const TYPE_PARTS = ['.brand', '.ftag', '.flinks a:nth-child(1)', '.flinks a:nth-child(4)', '.fcopy', '.fpriv']
const typography = (page: Page, foot: string) =>
  page.evaluate(
    ([selector, parts]) => {
      const root = document.querySelector(selector as string)!
      return Object.fromEntries(
        (parts as string[]).map((part) => {
          const s = getComputedStyle(root.querySelector(part)!)
          return [part, [s.fontSize, s.fontWeight, s.lineHeight, s.letterSpacing, s.color, s.textDecorationLine, s.whiteSpace, s.textAlign]]
        }),
      ) as Record<string, string[]>
    },
    [foot, TYPE_PARTS] as const,
  )

const canvases = (page: Page) =>
  page.evaluate(() => {
    const c = (id: string) => {
      const el = document.querySelector<HTMLCanvasElement>(id)!
      return [el.width, el.height, el.clientWidth, el.clientHeight]
    }
    return { word: c('#fcv'), ring: c('#ring') }
  })

for (const width of WIDTHS) {
  test.describe(`at ${width}px`, () => {
    test('has the same parts in the same order, with the same class names', async ({ context }) => {
      const { design, built } = await open(context, width)
      const a = await structure(design, DESIGN_FOOT)
      const b = await structure(built, BUILT_FOOT)
      expect(b.root).toBe(a.root)
      // ALLOWED.fallback: the plain word for JavaScript off sits inside the stage on the built page only.
      const builtTree = b.tree.filter((line) => line !== 'FALLBACK')
      expect(builtTree).toEqual(a.tree)
      expect(b.tree.length - builtTree.length, `only the allowed extra part (${ALLOWED.fallback})`).toBe(1)
      expect(a.tree).not.toContain('FALLBACK')
      // the ids that matter are the same; the footer's own id is the one allowed difference (ALLOWED.rootId)
      for (const id of ['stage', 'fcv', 'ring']) {
        await expect(design.locator(`${DESIGN_FOOT} #${id}`)).toHaveCount(1)
        await expect(built.locator(`${BUILT_FOOT} #${id}`)).toHaveCount(1)
      }
      await expect(built.locator(BUILT_FOOT)).toHaveAttribute('id', 'site-footer')
    })

    test('has the same words, in the same casing', async ({ context }) => {
      const { design, built } = await open(context, width)
      const a = await words(design, DESIGN_FOOT)
      const b = await words(built, BUILT_FOOT)
      expect(b).toEqual(a)
      expect(a.dash, 'the footer holds no separators of its own').toBe(0)
    })

    test('has the same links, with the same targets', async ({ context }) => {
      const { design, built } = await open(context, width)
      const a = await links(design, DESIGN_FOOT)
      const b = await links(built, BUILT_FOOT)
      // ALLOWED.privacyHref
      const expected = a.map((l) => (l.href === 'privacy-policy.html' ? { ...l, href: '/privacy' } : l))
      expect(b).toEqual(expected)
      expect(b.map((l) => l.text)).toEqual(['Thriveni EnterpriseThriveni', 'Services', 'Pricing', 'About', 'Contact us', 'Privacy Policy'])
    })

    test('puts every part in the same place, within 1 px', async ({ context }) => {
      const { design, built } = await open(context, width)
      const a = await geometry(design, DESIGN_FOOT)
      const b = await geometry(built, BUILT_FOOT)
      for (const part of PARTS) {
        expect(a[part], `${part} exists in the design`).not.toBeNull()
        expect(b[part], `${part} exists in the built page`).not.toBeNull()
        ;(a[part] as number[]).forEach((value, i) => {
          const name = ['left', 'top', 'width', 'height'][i]
          expect(Math.abs(value - (b[part] as number[])[i]), `${part} ${name}: design ${value.toFixed(2)}, built ${(b[part] as number[])[i].toFixed(2)}`).toBeLessThanOrEqual(1)
        })
      }
    })

    test('sets the text the same way', async ({ context }) => {
      const { design, built } = await open(context, width)
      expect(await typography(built, BUILT_FOOT)).toEqual(await typography(design, DESIGN_FOOT))
    })

    test('draws the word and the ring on canvases of the same size', async ({ context }) => {
      const { design, built } = await open(context, width)
      const a = await canvases(design)
      const b = await canvases(built)
      expect(b.word, 'word canvas: backing width, height, shown width, shown height').toEqual(a.word)
      expect(b.ring, 'ring canvas: backing width, height, shown width, shown height').toEqual(a.ring)
    })
  })
}

test('the design says 2026 and the built page shows one year on both © lines', async ({ context }) => {
  const { design, built } = await open(context, 1440)
  await expect(design.locator('.foot .fcopy')).toHaveText('© 2026 Thriveni')
  await expect(design.locator('#fcv')).toHaveAttribute('aria-label', 'Thriveni. © 2026 Thriveni enterprise all rights reserved')
  const shown = await built.locator('#site-footer .fcopy').innerText()
  const year = shown.match(/^© (20\d\d) Thriveni$/)?.[1]
  expect(year, 'the short line reads "© <year> Thriveni"').toBeTruthy()
  await expect(built.locator('#fcv')).toHaveAttribute('aria-label', `Thriveni. © ${year} Thriveni enterprise all rights reserved`)
  // the year is the build year, so it cannot be older than this file
  expect(Number(year)).toBeGreaterThanOrEqual(2026)
})

test('every in-page footer link lands on a real section just below the header', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' })
  for (const [label, id] of [['Services', 'services'], ['Pricing', 'pricing'], ['About', 'about'], ['Contact us', 'contact']] as const) {
    await expect(page.locator(`#${id}`), `a #${id} section exists`).toHaveCount(1)
    await page.locator('#site-footer .flinks').getByRole('link', { name: label, exact: true }).click()
    await page.waitForTimeout(300)
    const top = await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)
    expect(top, `${label}: the section starts below the fixed header, not under it`).toBeGreaterThanOrEqual(60)
    expect(top, `${label}: and not far down the screen`).toBeLessThanOrEqual(130)
  }
  // The brand goes to the top of the page.
  await page.locator('#site-footer .brand').click()
  await page.waitForTimeout(300)
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5)
  await context.close()
})

test('the privacy link opens the privacy page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#site-footer .fpriv').click()
  await expect(page).toHaveURL(/\/privacy$/)
})
