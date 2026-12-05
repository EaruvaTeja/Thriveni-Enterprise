import { expect, test, type Page } from '@playwright/test'
import { expectSameLook, openBoth, settle } from '../visual/compare'

const SERVICES = [
  ['solar', 'Solar'],
  ['construction', 'Construction'],
  ['drawings', 'Drawings'],
  ['accounts', 'Accounts'],
  ['websites', 'Websites'],
] as const

const WIDTHS = [1440, 1024, 768, 640, 390, 320]

async function pair(context: import('@playwright/test').BrowserContext, width: number) {
  const design = await context.newPage()
  const built = await context.newPage()
  await openBoth(design, built, 'design/pricing.html', width)

  // The reference keeps the two visual sections separate. This class identifies its lower
  // Prices section while the live page nests both visuals inside the one #pricing nav section.
  await design.locator('section#pricing').evaluate((section) => section.classList.add('pricing-list'))
  await built.addStyleTag({ content: '[data-added],[data-sticky],.fc{display:none!important}' })
  return { design, built }
}

const priceArea = (page: Page) => page.locator('.pricing-list')

async function chooseService(page: Page, key: string) {
  const area = priceArea(page)
  const picker = area.locator('.tsel-btn')
  if (await picker.isVisible()) {
    await picker.click()
    await area.locator('.tsel-o[data-k="' + key + '"]').click()
  } else {
    await area.locator('#pt button[data-k="' + key + '"]').click()
  }
}

const sectionCopy = (page: Page) =>
  priceArea(page).evaluate((section) => {
    const text = (node: Element | null) => (node?.textContent ?? '').replace(/\s+/g, ' ').trim()
    return {
      heading: text(section.querySelector('.hd h2')),
      lead: text(section.querySelector('.hd .lead')),
      tabs: [...section.querySelectorAll<HTMLElement>('#pt button')].map((button) => [
        button.dataset.k ?? '',
        text(button),
        button.getAttribute('aria-pressed'),
      ]),
      methodHeading: text(section.querySelector('.how h3')),
      steps: [...section.querySelectorAll('.how .stp li')].map(text),
    }
  })

const scopeNoteTypography = async (page: Page) =>
  priceArea(page).locator('.pc-scope-note').first().evaluate((element) => {
    const style = getComputedStyle(element)
    // Next.js adds its generated fallback family to this CSS stack. Compare the
    // actual typography metrics here; the pixel assertion below verifies rendered glyphs.
    return {
      fontSize: style.fontSize,
      fontWeight: style.fontWeight,
      lineHeight: style.lineHeight,
      marginTop: style.marginTop,
      marginBottom: style.marginBottom,
    }
  })

const quoteLinks = (page: Page) =>
  priceArea(page).locator('#pg').evaluate((grid) => {
    const cards = [...grid.querySelectorAll<HTMLElement>(':scope > .pc:not(.cu)')]
    const custom = grid.querySelector<HTMLElement>(':scope > .pc.cu')
    const details = (card: HTMLElement) => {
      const heading = (card.querySelector('h3')?.textContent ?? '').trim()
      const link = card.querySelector<HTMLAnchorElement>('a[data-quote]')
      return {
        heading,
        service: link?.dataset.service ?? null,
        source: link?.dataset.source ?? null,
        message: link?.dataset.message ?? null,
        href: link?.getAttribute('href') ?? null,
      }
    }
    const customLink = custom?.querySelector<HTMLAnchorElement>('a[data-quote]')
    return {
      plans: cards.map(details),
      custom: {
        heading: (custom?.querySelector('h3')?.textContent ?? '').trim(),
        label: (customLink?.textContent ?? '').trim(),
        service: customLink?.dataset.service ?? null,
        source: customLink?.dataset.source ?? null,
        href: customLink?.getAttribute('href') ?? null,
      },
    }
  })

async function alignFraction(design: Page, built: Page, selector: string) {
  const fraction = (page: Page) =>
    page.locator(selector).evaluate((element) => {
      const top = element.getBoundingClientRect().top + window.scrollY
      return top - Math.floor(top)
    })
  const wanted = await fraction(design)
  await built.locator(selector).evaluate((element) => {
    const target = element as HTMLElement
    target.style.position = 'relative'
    target.style.top = '0px'
  })
  const current = await fraction(built)
  await built.locator(selector).evaluate((element, shift) => {
    const target = element as HTMLElement
    target.style.top = shift + 'px'
  }, wanted - current)
}

test('the roof calculator and Prices share one Pricing navigation section', async ({ page }) => {
  await page.goto('/')
  const structure = await page.locator('#pricing').evaluate((section) => ({
    calculator: section.querySelector('#calculator')?.tagName ?? null,
    calculatorIsSection: section.querySelector('section#calculator') !== null,
    priceList: section.querySelector(':scope > .pricing-list') !== null,
    internalDivider: section.querySelector(':scope > .dash') !== null,
  }))
  expect(structure).toEqual({
    calculator: 'DIV',
    calculatorIsSection: false,
    priceList: true,
    internalDivider: true,
  })
  await expect(page.locator('section#calculator')).toHaveCount(0)
  await expect(page.locator('#pricing #calculator')).toBeVisible()
})

test('Prices heading, service controls and quote steps match the approved reference', async ({ context }) => {
  for (const width of [1440, 390]) {
    const { design, built } = await pair(context, width)
    expect(await sectionCopy(built)).toEqual(await sectionCopy(design))
  }
})

test('every plan CTA carries the reference Plan message; the custom CTA stays separate', async ({ context }) => {
  const { design, built } = await pair(context, 1440)

  for (const [key] of SERVICES) {
    for (const page of [design, built]) await chooseService(page, key)

    for (const page of [design, built]) {
      const links = await quoteLinks(page)
      expect(links.plans.length, key + ' plans').toBeGreaterThan(0)
      for (const plan of links.plans) {
        expect(plan.href).toBe('#contact')
        expect(plan.service).toBe(key)
        expect(plan.source).toBe('pricing')
        expect(plan.message).toBe('Plan: ' + plan.heading)
      }
      expect(links.custom).toMatchObject({
        heading: 'Something else?',
        label: 'Tell us about it',
        service: 'other',
        source: 'pricing',
        href: '#contact',
      })
    }
  }
})

test('the phone topic picker opens, moves, selects and returns focus like the reference', async ({ context }) => {
  const { design, built } = await pair(context, 390)

  for (const page of [design, built]) {
    const button = priceArea(page).locator('.tsel-btn')
    await button.focus()
    await page.keyboard.press('ArrowDown')
    await expect(priceArea(page).locator('.tsel-o[aria-selected="true"]')).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    await expect(button).toContainText('Construction')
    await expect(button).toBeFocused()

    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Escape')
    await expect(button).toBeFocused()
    await expect(button).toHaveAttribute('aria-expanded', 'false')
  }

  expect(await priceArea(design).locator('.tsel-btn').innerText()).toBe(
    await priceArea(built).locator('.tsel-btn').innerText(),
  )
})

for (const width of WIDTHS) {
  test('calculator and production-safe Solar Prices match the reference at ' + width + 'px', async ({ context }, info) => {
    const { design, built } = await pair(context, width)

    // The page ships with three unconfirmed solar plans. Reuse those exact safe cards in the
    // reference for a fair comparison; no demo prices or sample inclusions are copied.
    for (const page of [design, built]) await chooseService(page, 'solar')

    const liveMarkup = await priceArea(built).evaluate((section) => ({
      tabs: section.querySelector('#pt')?.innerHTML ?? '',
      plans: section.querySelector('#pg')?.innerHTML ?? '',
      count: section.querySelector('#pg')?.getAttribute('data-n') ?? '',
      picker: section.querySelector('.tsel')?.innerHTML ?? '',
    }))

    await priceArea(design).evaluate((section, markup) => {
      const tabs = section.querySelector('#pt')
      const plans = section.querySelector('#pg')
      const picker = section.querySelector('.tsel')
      if (tabs) tabs.innerHTML = markup.tabs
      if (plans) {
        plans.innerHTML = markup.plans
        plans.setAttribute('data-n', markup.count)
      }
      if (picker) picker.innerHTML = markup.picker
      section.querySelector('#pn')?.remove()
    }, liveMarkup)

    // Use the production-qualified government copy in the reference, while keeping its original
    // component structure and the approved CSS for the pixel comparison.
    const liveGovernmentMarkup = await built.locator('#calculator #gvh').innerHTML()
    await design.locator('#calculator #gvh').evaluate((element, markup) => {
      element.innerHTML = markup
    }, liveGovernmentMarkup)
    const liveGovNote = await built.locator('#calculator .mg').allTextContents()
    if (liveGovNote.length) {
      await design.locator('#calculator #mg').evaluate((element, text) => {
        element.textContent = text
      }, liveGovNote[0])
    }

    // Keep the no-orphan-card grid from T19.1 at tablet widths while comparing equivalent cards.
    await design.addStyleTag({
      content: '@media (min-width:1130px){#pricing .pg[data-n="3"]{grid-template-columns:repeat(4,minmax(0,1fr))}}' +
        '@media (min-width:600px) and (max-width:1129px){#pricing .pg[data-n="3"]{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    })

    await settle(design, built)
    expect(
      await scopeNoteTypography(built),
      'unconfirmed plan notes must inherit the approved paragraph typography at ' + width + 'px',
    ).toEqual(await scopeNoteTypography(design))
    await alignFraction(design, built, '#calculator')

    const calculatorReference = await design.locator('#calculator').screenshot({ animations: 'disabled' })
    const calculatorActual = await built.locator('#calculator').screenshot({ animations: 'disabled' })
    await expectSameLook(
      calculatorReference,
      calculatorActual,
      'calculator-' + width,
      await context.newPage(),
      info,
    )

    await alignFraction(design, built, '.pricing-list')
    await design.mouse.move(0, 0)
    await built.mouse.move(0, 0)
    const reference = await priceArea(design).screenshot({ animations: 'disabled' })
    const actual = await priceArea(built).screenshot({ animations: 'disabled' })
    await expectSameLook(reference, actual, 'pricing-' + width, await context.newPage(), info)
  })
}
