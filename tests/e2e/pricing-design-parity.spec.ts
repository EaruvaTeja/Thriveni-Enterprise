import { expect, test, type BrowserContext, type Locator, type Page, type TestInfo } from '@playwright/test'
import { expectSameLook, openBoth } from '../visual/compare'

// T19.2: the live pricing page (solar calculator + Prices) against design/pricing.html.
//
// The design page is opened exactly as it is on disk. Nothing from the built page is copied into it and no style is
// added to it. On the built page only [data-added], [data-sticky], .fc (parts that later tasks add on purpose) and the
// approved-deviation parts [data-deviation="checked-date"] (CHECKS 8c, row 12) and [data-deviation="fixed-charge"] (rows 13 and 14) and [data-deviation="gov-pdfs"] (row 16) are hidden, and each region's top edge is moved by a fraction of a pixel so both pages paint on the same pixel grid
// (the same trick as tests/visual/compare.ts). Limit 0.3% for every picture.
//
// Pixel-compared: only the regions that are the same on both pages. Everything else is compared by its words, numbers
// and attributes, and the differences that are on purpose are written down here and in Docs/CHECKS.md ("approved
// deviations"). They exist because the site never shows what the client has not confirmed (plan 12, 11.3):
//   - plan cards: the card points and the "Most asked" card are the design's and are compared word for word. Prices stay
//     "Quote after a call" (the design's default view too), so the price line is the only part not shown as sample text.
//   - calculator: the design shows the "Enter as: Units / Bill in ₹" switch, the savings lines, the subsidy row and the
//     Government support panel. They stay hidden until the client confirms the tariff and the subsidy (flags in
//     content/solar.ts), so those parts, the lead sentence, the small print and the h1 (the hero owns the page's h1, so
//     the built heading is an h2) are not compared; every other part of the calculator is.

const SERVICES = [
  ['solar', 'Solar'],
  ['construction', 'Construction'],
  ['drawings', 'Drawings'],
  ['accounts', 'Accounts'],
  ['websites', 'Websites'],
] as const

const WIDTHS = [1440, 1024, 768, 640, 390, 320]

// The design's Prices section is `section#pricing`; on the built page the same section is inside the one #pricing
// section that also holds the calculator, as `.pricing-list`. One selector finds the right one on each page.
const AREA = 'section#pricing:not(.pricing-experience), #pricing .pricing-list'
const area = (page: Page) => page.locator(AREA)

async function pair(context: BrowserContext, width: number) {
  const design = await context.newPage()
  const built = await context.newPage()
  await openBoth(design, built, 'design/pricing.html', width)
  await built.addStyleTag({
    content: '[data-added],[data-sticky],.fc,[data-deviation="checked-date"],[data-deviation="fixed-charge"],[data-deviation="gov-pdfs"]{display:none!important}',
  })
  return { design, built }
}

async function chooseService(page: Page, key: string) {
  const picker = area(page).locator('.tsel-btn')
  if (await picker.isVisible()) {
    await picker.click()
    await area(page)
      .locator('.tsel-o[data-k="' + key + '"]')
      .click()
  } else {
    await area(page)
      .locator('#pt button[data-k="' + key + '"]')
      .click()
  }
}

// ---------------------------------------------------------------- words, numbers and attributes (Prices)

const pricesFacts = (page: Page) =>
  area(page).evaluate((section) => {
    const text = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim()
    const grid = section.querySelector('#pg')!
    return {
      heading: text(section.querySelector('.hd h2')),
      lead: text(section.querySelector('.hd .lead')),
      tabs: [...section.querySelectorAll<HTMLElement>('#pt button')].map((b) => [
        b.dataset.k ?? '',
        text(b),
        b.getAttribute('aria-pressed'),
      ]),
      pickerLabel: text(section.querySelector('.tsel-l')),
      pickerOptions: [...section.querySelectorAll<HTMLElement>('.tsel-o')].map((o) => [
        o.dataset.k ?? '',
        text(o),
        o.getAttribute('aria-selected'),
      ]),
      cards: [...grid.children].map((card) => {
        const custom = card.classList.contains('cu')
        const link = card.querySelector<HTMLAnchorElement>('a.btn')
        return {
          custom,
          heading: text(card.querySelector('h3')),
          price: custom ? null : text(card.querySelector('.pr')),
          unit: custom ? null : text(card.querySelector('.un')),
          lead: custom ? text(card.querySelector('p')) : null,
          points: custom ? [...card.querySelectorAll('li')].map(text) : null,
          button: text(link),
          // the card's "Most asked" label, its points (and which of them are not included) and its highlight
          tag: text(card.querySelector('.tag')),
          highlighted: card.classList.contains('pop'),
          items: custom ? null : [...card.querySelectorAll('li')].map((li) => [li.className, text(li)]),
          // On load the design rewrites its quote links to "contact.html?service=…#contact" so they work when the file is opened
          // alone (plan 15.4: the site keeps the values in data attributes, never in the URL). After a tab click they are
          // "#contact" again. Compare where they go on the page: the part after the "#".
          href: link ? '#' + (link.getAttribute('href') ?? '').split('#')[1] : null,
          quote: link?.hasAttribute('data-quote') ?? false,
          service: link?.dataset.service ?? null,
          source: link?.dataset.source ?? null,
          message: link?.dataset.message ?? null,
        }
      }),
      note: text(section.querySelector('#pn, .snote')),
      howHeading: text(section.querySelector('.how h3')),
      steps: [...section.querySelectorAll('.how .stp li')].map(text),
    }
  })

// No figure is shown while nothing is confirmed (the design's default view shows "Quote after a call" too).
const noFigures = (page: Page) => area(page).evaluate((section) => /₹/.test((section as HTMLElement).innerText))

test("every service: plan names, units, card count, quote data and copy are the design's", async ({ context }) => {
  for (const width of [1440, 390]) {
    const { design, built } = await pair(context, width)
    expect(await pricesFacts(built), `start, ${width}px`).toEqual(await pricesFacts(design))
    for (const [key] of SERVICES) {
      for (const page of [design, built]) await chooseService(page, key)
      const d = await pricesFacts(design)
      const b = await pricesFacts(built)
      expect(b, `${key}, ${width}px`).toEqual(d)
      expect(await noFigures(built), `${key}: no figure while unconfirmed`).toBe(false)
      // the plan cards: every one has a quote link carrying its own name
      for (const card of b.cards.filter((c) => !c.custom)) {
        expect(card.message, key).toBe('Plan: ' + card.heading)
        expect([card.service, card.source, card.href, card.price]).toEqual([
          key,
          'pricing',
          '#contact',
          'Quote after a call',
        ])
      }
      expect(b.cards.at(-1)).toMatchObject({
        custom: true,
        heading: 'Something else?',
        button: 'Tell us about it',
        service: 'other',
        source: 'pricing',
      })
      // the design's default view shows the plan points and the "Most asked" card as they are on the built page
      const cardsDesign = d.cards.filter((c) => !c.custom)
      expect(cardsDesign.filter((c) => c.highlighted).length, key).toBe(1)
    }
  }
})

// ---------------------------------------------------------------- the grid: columns, left edges, widths

const gridGeometry = (page: Page) =>
  area(page)
    .locator('#pg')
    .evaluate((grid) => {
      const box = grid.getBoundingClientRect()
      const cards = [...grid.children].map((c) => {
        const r = c.getBoundingClientRect()
        return { left: r.left, width: r.width }
      })
      return {
        left: box.left,
        width: box.width,
        cards,
        columns: new Set(cards.map((c) => Math.round(c.left))).size,
      }
    })

for (const width of WIDTHS) {
  test(`the plan grid has the design's columns, left edges and widths at ${width}px`, async ({ context }) => {
    const { design, built } = await pair(context, width)
    const measured: string[] = []
    for (const [key] of SERVICES) {
      for (const page of [design, built]) await chooseService(page, key)
      const d = await gridGeometry(design)
      const b = await gridGeometry(built)
      measured.push(`${key}: design ${d.columns}, built ${b.columns}`)
      expect(b.columns, `${key} columns`).toBe(d.columns)
      expect(Math.abs(b.left - d.left), `${key} grid left`).toBeLessThanOrEqual(1)
      expect(Math.abs(b.width - d.width), `${key} grid width`).toBeLessThanOrEqual(1)
      expect(b.cards).toHaveLength(d.cards.length)
      d.cards.forEach((card, i) => {
        expect(Math.abs(b.cards[i].left - card.left), `${key} card ${i} left`).toBeLessThanOrEqual(1)
        expect(Math.abs(b.cards[i].width - card.width), `${key} card ${i} width`).toBeLessThanOrEqual(1)
      })
    }
  })
}

// ---------------------------------------------------------------- pictures of the regions that are the same

// Move the built element by the fraction of a pixel that makes its top edge sit where the design's does.
async function alignFraction(design: Locator, built: Locator) {
  const fraction = (loc: Locator) =>
    loc.evaluate((element) => {
      const top = element.getBoundingClientRect().top + window.scrollY
      return top - Math.floor(top)
    })
  const wanted = await fraction(design)
  await built.evaluate((element) => {
    const target = element as HTMLElement
    target.style.position = 'relative'
    target.style.top = '0px'
  })
  const current = await fraction(built)
  await built.evaluate((element, shift) => {
    ;(element as HTMLElement).style.top = shift + 'px'
  }, wanted - current)
}

// A picture of an element from its top to the bottom of `endSelector` inside it (or the whole element).
async function region(page: Page, element: Locator, endSelector?: string) {
  await element.scrollIntoViewIfNeeded()
  await element.evaluate((el) =>
    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top - 60,
      behavior: 'instant',
    }),
  )
  await page.mouse.move(0, 0)
  await page.waitForTimeout(80)
  const clip = await element.evaluate((el, end) => {
    const box = el.getBoundingClientRect()
    const bottom = end ? el.querySelector(end)!.getBoundingClientRect().bottom : box.bottom
    return {
      x: box.left,
      y: box.top,
      width: box.width,
      height: bottom - box.top,
    }
  }, endSelector)
  return page.screenshot({ clip })
}

function recorder(scratch: Page, info: TestInfo) {
  const failures: string[] = []
  return {
    failures,
    async same(design: Page, built: Page, dEl: Locator, bEl: Locator, name: string, endSelector?: string) {
      await alignFraction(dEl, bEl)
      const a = await region(design, dEl, endSelector)
      const b = await region(built, bEl, endSelector)
      try {
        await expectSameLook(a, b, name, scratch, info)
      } catch (error) {
        failures.push(name + ': ' + (error as Error).message.split('\n')[0])
      }
    },
  }
}

for (const width of WIDTHS) {
  test(`Prices: heading, service controls, plan heads, "Something else?" and quote steps match the design at ${width}px`, async ({
    context,
  }, info) => {
    const { design, built } = await pair(context, width)
    const scratch = await context.newPage()
    const r = recorder(scratch, info)
    const tabs = async (page: Page) =>
      (await area(page).locator('#pt').isVisible()) ? area(page).locator('#pt') : area(page).locator('.tsel')

    await r.same(design, built, area(design).locator('.hd'), area(built).locator('.hd'), `pricing-heading-${width}`)
    await r.same(design, built, area(design).locator('.how'), area(built).locator('.how'), `pricing-steps-${width}`)

    for (const [key] of SERVICES) {
      for (const page of [design, built]) await chooseService(page, key)
      await r.same(design, built, await tabs(design), await tabs(built), `pricing-controls-${key}-${width}`)

      // every plan card as a whole picture (points, "Most asked" label, button included)
      const names = await area(built).locator('#pg > .pc:not(.cu) h3').allTextContents()
      for (const [i, name] of names.entries()) {
        const dCard = area(design)
          .locator('#pg > .pc:not(.cu)')
          .filter({
            has: design.locator('h3', {
              hasText: new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$'),
            }),
          })
        await r.same(
          design,
          built,
          dCard,
          area(built).locator('#pg > .pc:not(.cu)').nth(i),
          `pricing-plan-${key}-${i + 1}-${width}`,
        )
      }
      await r.same(
        design,
        built,
        area(design).locator('#pg > .pc.cu'),
        area(built).locator('#pg > .pc.cu'),
        `pricing-else-${key}-${width}`,
      )
    }
    expect(r.failures, r.failures.join('\n')).toEqual([])
  })
}

// ---------------------------------------------------------------- the calculator

// Everything about the calculator that is the same on both pages. Not read: the "Enter as" switch, the savings lines,
// the subsidy row, the Government support panels, the lead sentence, the small print and the note under the numbers
// (see the list at the top of this file).
const calcFacts = (page: Page) =>
  page.locator('#calculator').evaluate((section) => {
    const text = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim()
    const shown = (el: Element | null) => !!el && (el as HTMLElement).checkVisibility({ visibilityProperty: true })
    const range = section.querySelector<HTMLInputElement>('input[type=range]')!
    const box = section.querySelector<HTMLInputElement>('.big input')!
    const quote = section.querySelector<HTMLAnchorElement>('a[data-quote]')!
    return {
      // Approved deviation 14 (CHECKS 8c): "Bill in ₹" is now "Charges (₹)". Compared here under the design's name.
      who: [...section.querySelectorAll('.row2 .seg')]
        .slice(0, 1)
        .map((seg) => [...seg.querySelectorAll('button')].map((b) => [text(b).replace('Charges (₹)', 'Bill in ₹'), b.getAttribute('aria-pressed')])),
      label: text(section.querySelector('.in label.lbl')),
      unit: text(section.querySelector('.big span')),
      typed: box.value,
      range: [range.min, range.max, range.step, range.value, range.getAttribute('aria-label')],
      ticks: [...section.querySelectorAll('.tk span')].map((t) => [...t.querySelectorAll('i')].map(text)),
      stepLabel: text(section.querySelector('.step > span')),
      stepButtons: [...section.querySelectorAll('.step button')].map((b) => [
        b.getAttribute('aria-label'),
        text(b),
        (b as HTMLButtonElement).disabled,
      ]),
      size: text(section.querySelector('.step output')),
      reset: shown(section.querySelector('.rst')) ? text(section.querySelector('.rst')) : null,
      resultHeading: text(section.querySelector('.rs h3')),
      kw: [text(section.querySelector('.kwr .kw')), text(section.querySelector('.kwr .ku'))],
      panels: text(section.querySelector('.rs .sg')),
      tiles: [section.querySelectorAll('.tiles .pn').length, section.querySelectorAll('.tiles .pn.on').length],
      howHeading: text(section.querySelector('.how-sz-t')),
      how: [...section.querySelectorAll('.how-sz li')].map(text),
      quote: [
        text(quote),
        '#' + (quote.getAttribute('href') ?? '').split('#')[1],
        quote.dataset.service,
        quote.dataset.source,
        quote.dataset.message,
      ],
    }
  })

async function sameFacts(design: Page, built: Page, step: string) {
  expect(await calcFacts(built), step).toEqual(await calcFacts(design))
}

for (const width of [1440, 390]) {
  test(`calculator: the same actions give the same sizes, panels, steps and quote data at ${width}px`, async ({
    context,
  }) => {
    const { design, built } = await pair(context, width)
    const both = async (act: (page: Page) => Promise<unknown>) => {
      for (const page of [design, built]) await act(page)
      await design.waitForTimeout(120)
      await built.waitForTimeout(120)
    }
    const calc = (page: Page) => page.locator('#calculator')

    await sameFacts(design, built, 'start')

    await both((p) => calc(p).getByRole('button', { name: 'Larger system' }).click())
    await sameFacts(design, built, 'one step up')
    await both((p) => calc(p).getByRole('button', { name: 'Smaller system' }).click())
    await both((p) => calc(p).getByRole('button', { name: 'Smaller system' }).click())
    await sameFacts(design, built, 'two steps down')
    await both((p) => calc(p).getByRole('button', { name: 'Back to our suggestion' }).click())
    await sameFacts(design, built, 'back to the suggestion')

    await both(async (p) => {
      await calc(p).locator('input[type=range]').focus()
      await p.keyboard.press('End')
    })
    await sameFacts(design, built, 'slider at the end')
    await both(async (p) => {
      await calc(p).locator('input[type=range]').press('Home')
    })
    await sameFacts(design, built, 'slider at the start')

    await both(async (p) => {
      const box = calc(p).locator('.big input')
      await box.fill('650')
      await box.press('Enter')
      await box.blur()
    })
    await sameFacts(design, built, 'typed 650')

    await both(async (p) => {
      const box = calc(p).locator('.big input')
      await box.fill('1')
      await box.blur()
    })
    await sameFacts(design, built, 'typed a number below the minimum')

    await both((p) => calc(p).locator('.row2').getByRole('button', { name: 'Business', exact: true }).click())
    await sameFacts(design, built, 'Business')
    await both((p) => calc(p).locator('.row2').getByRole('button', { name: 'Home', exact: true }).click())
    await sameFacts(design, built, 'Home again')

    // the heading words are the same; the design's is an h1 and the site's an h2 (the hero owns the page's h1)
    expect(await calc(built).locator('.hd h2').textContent()).toBe(await calc(design).locator('.hd h1').textContent())
  })
}

for (const width of WIDTHS) {
  test(`calculator: the number box, slider, size steps, result, panels and how-we-worked-it-out match the design at ${width}px`, async ({
    context,
  }, info) => {
    const { design, built } = await pair(context, width)
    const scratch = await context.newPage()
    const r = recorder(scratch, info)
    const parts: [string, string][] = [
      ['for-and-enter-as', '.row2'],
      ['lead', '.hd .lead'],
      // The government panel as a whole is not compared. Approved deviation (F22, Teja, 13 December 2026): on desktop the
      // design's panel stretches to fill its column (design .lc .gv flex:1) while the built panel keeps its content height
      // (.te4 .lc .gv flex:none), because the built column is taller (fixed-charge panel). Its parts are compared below.
      ['gov-slabs', '#gvh .sl'],
      ['gov-points', '#gvh ul'],
      ['gov-eligible', '#gvh .el'],
      ['savings', '.df'],
      ['saves-line', '.sv'],
      ['subsidy-row', '.sb'],
      ['note', '.mg'],
      ['small-print', '.fine'],
      ['number', '.big'],
      ['ticks', '.tk'],
      ['size', '.step'],
      ['result-size', '.kwr'],
      ['result-panels', '.rs .sg'],
      ['tiles', '.tiles'],
      ['how-title', '.how-sz-t'],
      ['how', '.how-sz'],
      ['quote-button', '#cq, a[data-quote][data-source="calculator"]'],
    ]
    // Approved deviation 14: the built page's switch label is longer. Its picture is taken with the design's words on the
    // built page only, so the layout of the switch is still compared. The new words are checked by the browser tests.
    const swapModeWords = (from: string, to: string) =>
      built.evaluate(([a, b]) => {
        for (const btn of document.querySelectorAll('#calculator .row2 .seg button')) {
          const node = btn.firstChild
          if (node && node.nodeType === Node.TEXT_NODE && node.nodeValue === a) node.nodeValue = b
        }
      }, [from, to] as const)
    for (const [name, selector] of parts) {
      // Approved deviation 15 (CHECKS 8c): from 561 to 1260 px the built page keeps "For" and "Enter by" side by side, with
      // less button padding so "Charges (₹)" fits (the design's padding is 18 px). The words, numbers and pressed states of
      // the switch are still compared (the "who" part of the facts), and tests/e2e/calculator-connection-load.spec.ts checks
      // the layout at every width.
      if (name === 'for-and-enter-as' && width >= 561 && width <= 1260) continue
      if (name === 'for-and-enter-as') await swapModeWords('Charges (₹)', 'Bill in ₹')
      await r.same(
        design,
        built,
        design.locator('#calculator').locator(selector).first(),
        built.locator('#calculator').locator(selector).first(),
        `calculator-${name}-${width}`,
      )
      if (name === 'for-and-enter-as') await swapModeWords('Bill in ₹', 'Charges (₹)')
    }
    // the slider track and thumb, from the input itself
    await r.same(
      design,
      built,
      design.locator('#calculator input[type=range]'),
      built.locator('#calculator input[type=range]'),
      `calculator-slider-${width}`,
    )
    expect(r.failures, r.failures.join('\n')).toEqual([])
  })
}

// ---------------------------------------------------------------- behaviour that is the same

test("every plan CTA carries the design's Plan message; the custom CTA stays separate", async ({ context }) => {
  const { design, built } = await pair(context, 1440)
  for (const [key] of SERVICES) {
    for (const page of [design, built]) await chooseService(page, key)
    for (const page of [design, built]) {
      const cards = (await pricesFacts(page)).cards
      const plans = cards.filter((c) => !c.custom)
      expect(plans.length, key + ' plans').toBeGreaterThan(0)
      for (const plan of plans)
        expect([plan.href, plan.service, plan.source, plan.message]).toEqual([
          '#contact',
          key,
          'pricing',
          'Plan: ' + plan.heading,
        ])
      expect(cards.at(-1)).toMatchObject({
        heading: 'Something else?',
        button: 'Tell us about it',
        service: 'other',
        source: 'pricing',
        href: '#contact',
      })
    }
  }
})

test('the phone topic picker opens, moves, selects and returns focus like the design', async ({ context }) => {
  const { design, built } = await pair(context, 390)
  for (const page of [design, built]) {
    const button = area(page).locator('.tsel-btn')
    await button.focus()
    await page.keyboard.press('ArrowDown')
    await expect(area(page).locator('.tsel-o[aria-selected="true"]')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(button).toContainText('Construction')
    await expect(button).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
    await expect(button).toHaveAttribute('aria-expanded', 'false')
  }
  expect(await area(design).locator('.tsel-btn').innerText()).toBe(await area(built).locator('.tsel-btn').innerText())
})
