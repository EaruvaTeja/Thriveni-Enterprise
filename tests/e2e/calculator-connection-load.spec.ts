import { expect, test, type Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'

// F8.7 (Teja's corrections, 8 December 2026). The connection (contracted) load is its own optional input. It starts
// empty and is independent of the monthly units, the solar size and the subsidy. The fixed charge is Rs 10 per kW a
// month up to 800 units and Rs 50 above, on the contracted load (TGERC FY 2026-27, Appendix A; Regulation 1 of 2025,
// clause 2.1(h)). The "Charges (₹)" mode takes the energy-charge component of the bill only.

const WIDTHS = [320, 375, 768, 1024, 1280, 1440]
const SHOTS = process.env.F87_SHOTS ?? '/tmp/claude-0/-home-claude/108596b7-b7a8-55e7-b152-6bf6b705eb7e/scratchpad/shots'

const section = (page: Page) => page.locator('#calculator')
const load = (page: Page) => section(page).locator('#load-input')
const fixedRows = (page: Page) => section(page).locator('.fcharge-rows')

async function open(page: Page, width = 1440) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/')
  await expect(section(page).getByText('Energy charges now')).toBeVisible()
}

test('the connection load starts empty, with a placeholder and no invented amount', async ({ page }) => {
  await open(page)
  await expect(load(page)).toHaveValue('')
  await expect(load(page)).toHaveAttribute('placeholder', 'e.g. 2.0')
  await expect(section(page).getByText('Enter your connection load to estimate the fixed charge')).toBeVisible()
  await expect(section(page).getByText('Fixed charge before solar')).toHaveCount(0)
  // the energy figure "with solar" can read ₹0 by design; the fixed-charge section must not show ₹0, NaN or Infinity
  await expect(section(page).locator('.fcharge')).not.toContainText(/₹0|NaN|Infinity/)
})

test('the label is linked to the input and the input is keyboard reachable', async ({ page }) => {
  await open(page)
  const input = page.getByLabel('Connection load (kW)')
  await expect(input).toHaveId('load-input')
  await input.focus()
  await expect(input).toBeFocused()
  await input.fill('2')
  await expect(input).toHaveValue('2')
})

test('moving the monthly units slider does not change the connection load', async ({ page }) => {
  await open(page)
  await load(page).fill('2')
  const units = section(page).locator('#units-input')
  const before = await units.inputValue()
  await section(page).locator('input[type=range]').focus()
  await page.keyboard.press('ArrowLeft')
  await page.keyboard.press('ArrowLeft')
  await expect(units).not.toHaveValue(before)
  await expect(load(page)).toHaveValue('2')
})

test('the solar size plus and minus do not change the connection load, and the size changes', async ({ page }) => {
  await open(page)
  await load(page).fill('2')
  const size = section(page).locator('.step output')
  const sizeBefore = await size.textContent()
  await section(page).locator('.step button').last().click()
  await expect(size).not.toHaveText(sizeBefore ?? '')
  await expect(load(page)).toHaveValue('2')
})

test('typing the load changes the fixed-charge lines, and the energy lines and the saving do not move', async ({ page }) => {
  await open(page)
  const saves = section(page).getByText(/That saves about ₹[\d,]+ a month/)
  const savesBefore = await saves.textContent()
  await load(page).fill('2')
  await expect(fixedRows(page)).toContainText('Fixed charge before solar')
  await expect(fixedRows(page)).toContainText('about ₹20')
  await expect(fixedRows(page)).toContainText('Fixed-charge saving')
  await expect(section(page).getByText('Energy charges now')).toBeVisible()
  await expect(saves).toHaveText(savesBefore ?? '')
})

test('the subsidy and the suggested system size do not change with the connection load', async ({ page }) => {
  await open(page)
  const sub = section(page).getByText('Central subsidy for eligible homes').locator('..')
  const subBefore = await sub.textContent()
  const kwBefore = await section(page).locator('.kwr').textContent()
  await load(page).fill('5')
  await expect(fixedRows(page)).toBeVisible()
  await expect(sub).toHaveText(subBefore ?? '')
  await expect(section(page).locator('.kwr')).toHaveText(kwBefore ?? '')
})

test('invalid values show a message and no fixed-charge figure, never ₹0, NaN or Infinity', async ({ page }) => {
  await open(page)
  for (const bad of ['0', '-2', '1e2', '2.555', '101', '.', 'abc']) {
    await load(page).fill(bad)
    await expect(load(page), bad).toHaveAttribute('aria-invalid', 'true')
    await expect(section(page).getByText('Enter a load from 0.1 to 100 kW, with up to two decimals.'), bad).toBeVisible()
    await expect(fixedRows(page), bad).toHaveCount(0)
    await expect(section(page).locator('.fcharge'), bad).not.toContainText(/₹0 |NaN|Infinity/)
  }
})

test('negative input is rejected, not turned into a positive number', async ({ page }) => {
  await open(page)
  await load(page).fill('-2')
  await expect(load(page)).toHaveValue('-2')
  await expect(load(page)).toHaveAttribute('aria-invalid', 'true')
  await expect(fixedRows(page)).toHaveCount(0)
})

test('editing and clearing the value returns to the empty prompt', async ({ page }) => {
  await open(page)
  await load(page).fill('2.5')
  await expect(fixedRows(page)).toContainText('about ₹20')
  await load(page).fill('3')
  await expect(fixedRows(page)).toContainText('about ₹30')
  await load(page).fill('')
  await expect(load(page)).toHaveAttribute('aria-invalid', 'false')
  await expect(fixedRows(page)).toHaveCount(0)
  await expect(section(page).getByText('Enter your connection load to estimate the fixed charge')).toBeVisible()
})

test('the Charges (₹) mode explains what to enter and keeps the connection load', async ({ page }) => {
  await open(page)
  await load(page).fill('2')
  const energy = section(page).getByRole('button', { name: 'Charges (₹)' })
  await energy.click()
  await expect(energy).toHaveAttribute('aria-pressed', 'true')
  await expect(section(page).getByText('Monthly energy charges')).toBeVisible()
  await expect(section(page).getByText(/Enter the energy charges shown on your bill/)).toBeVisible()
  await expect(section(page).getByText(/Exclude fixed charges, customer charges, electricity duty/)).toBeVisible()
  await section(page).getByRole('button', { name: 'Units', exact: true }).click()
  await expect(section(page).getByText('Monthly electricity used')).toBeVisible()
  await expect(load(page)).toHaveValue('2')
})

test('business mode shows no connection-load section', async ({ page }) => {
  await open(page)
  await section(page).getByRole('button', { name: 'Business', exact: true }).click()
  await expect(load(page)).toHaveCount(0)
  await expect(section(page).getByText('Fixed monthly charge')).toHaveCount(0)
})

for (const width of WIDTHS) {
  test(`at ${width}px the connection-load section fits, does not overflow and keeps its text readable`, async ({ page }) => {
    await open(page, width)
    await load(page).fill('2')
    await expect(fixedRows(page)).toBeVisible()
    const layout = await page.evaluate(() => {
      const box = (sel: string) => {
        const el = document.querySelector<HTMLElement>(sel)
        const r = el?.getBoundingClientRect()
        return r ? { l: r.left, r: r.right, t: r.top, b: r.bottom, w: r.width } : null
      }
      const overflowing = [...document.querySelectorAll<HTMLElement>('#calculator .fcharge *')].filter(
        (el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== 'visible',
      ).length
      return {
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        section: box('#calculator .fcharge'),
        input: box('#load-input'),
        rows: box('#calculator .fcharge-rows'),
        energy: box('#calculator .df'),
        saves: box('#calculator .sv'),
        modeButtons: [...document.querySelectorAll<HTMLElement>('#calculator .row2 .seg button')].map((b) => ({
          overflow: b.scrollWidth - b.clientWidth,
          h: b.getBoundingClientRect().height,
        })),
        overflowing,
      }
    })
    expect(layout.docOverflow, 'no horizontal page overflow').toBeLessThanOrEqual(0)
    expect(layout.overflowing, 'no clipped text inside the section').toBe(0)
    expect(layout.section!.w, 'section is not a narrow column').toBeGreaterThanOrEqual(Math.min(240, width - 80))
    expect(layout.input!.r, 'input stays inside the section').toBeLessThanOrEqual(layout.section!.r + 0.5)
    expect(layout.section!.t, 'section sits below the energy comparison, not on top of it').toBeGreaterThanOrEqual(
      layout.energy!.b - 0.5,
    )
    expect(layout.section!.t, 'section is above the saving line').toBeLessThanOrEqual(layout.saves!.t + 0.5)
    for (const b of layout.modeButtons) {
      expect(b.overflow, 'mode button text fits').toBeLessThanOrEqual(0)
    }
    mkdirSync(SHOTS, { recursive: true })
    await section(page).locator('.fcharge').screenshot({ path: `${SHOTS}/fixed-charge-${width}.png` })
  })
}

// "For" (Home / Business) and "Enter by" (Units / Charges (₹)). Phones (560 px and below): stacked with captions, as
// the design and PR 53. Wider screens: side by side in one row. Every button fits its text on one line and is a
// touch target of at least 44 px.
for (const width of [320, 375, 390, 560, 561, 768, 1024, 1280, 1440]) {
  test(`at ${width}px the For and Enter by groups are ${width <= 560 ? 'stacked' : 'side by side'}, with text on one line`, async ({ page }) => {
    await open(page, width)
    const groups = await page.evaluate(() => {
      const segs = [...document.querySelectorAll<HTMLElement>('#calculator .row2 .seg')]
      return segs.map((seg) => {
        const r = seg.getBoundingClientRect()
        return {
          label: seg.getAttribute('aria-label'),
          t: r.top,
          b: r.bottom,
          l: r.left,
          r: r.right,
          inside: r.left >= 0 && r.right <= window.innerWidth,
          buttons: [...seg.querySelectorAll<HTMLElement>('button')].map((b) => {
            const box = b.getBoundingClientRect()
            const range = document.createRange()
            range.selectNodeContents(b)
            const lineTops = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)))
            return {
              text: (b.textContent ?? '').trim(),
              h: box.height,
              lines: lineTops.size,
              overflow: b.scrollWidth - b.clientWidth,
            }
          }),
        }
      })
    })
    expect(groups.map((g) => g.label)).toEqual(['For', 'Enter by'])
    const [forGroup, enterBy] = groups
    if (width <= 560) {
      expect(forGroup.b <= enterBy.t + 1, 'the For group is above the Enter by group').toBe(true)
      expect(Math.abs(forGroup.l - enterBy.l), 'both groups start at the same left edge').toBeLessThanOrEqual(1)
      await expect(page.locator('#calculator .row2 .sgc').first()).toBeVisible()
    } else {
      expect(Math.abs(forGroup.t - enterBy.t), 'the two groups share one row').toBeLessThanOrEqual(1)
      expect(forGroup.r <= enterBy.l, 'the For group ends before the Enter by group starts').toBe(true)
    }
    for (const g of groups) {
      expect(g.inside, `${g.label} is inside the screen`).toBe(true)
      for (const b of g.buttons) {
        expect(b.overflow, `${g.label}: "${b.text}" fits`).toBeLessThanOrEqual(0)
        expect(b.lines, `${g.label}: "${b.text}" is on one line`).toBe(1)
        expect(b.h, `${g.label}: "${b.text}" is a touch target`).toBeGreaterThanOrEqual(44)
      }
    }
    expect(enterBy.buttons.map((b) => b.text)).toEqual(['Units', 'Charges (₹)'])
    mkdirSync(SHOTS, { recursive: true })
    await page.locator('#calculator .row2').screenshot({ path: `${SHOTS}/switches-${width}.png` })
  })
}

test('the screenshot of the corrected calculator at desktop and phone widths', async ({ page }) => {
  for (const width of [1440, 390]) {
    await open(page, width)
    await load(page).fill('2')
    await expect(fixedRows(page)).toBeVisible()
    mkdirSync(SHOTS, { recursive: true })
    await section(page).screenshot({ path: `${SHOTS}/calculator-${width}.png` })
  }
})

// F8.8: Teja's question. With a 3 kW connection load the fixed-charge figures follow the monthly units (the rate band),
// and with solar the band is set by the net units (the solar size is suggestedKw(units), capped at 10 kW). Checked on
// the page: the rows shown for each units value, as the visitor reads them. Before solar, the rate is Rs 50 per kW
// above 800 units; with solar, the net units decide it.
test('the fixed-charge rows follow the monthly units for a 3 kW load, as the rate band says', async ({ page }) => {
  await open(page, 1440)
  await load(page).fill('3')
  const expected: [string, string[]][] = [
    ['800', ['₹30', '₹30', '₹0']],
    ['810', ['₹150', '₹30', '₹120']],
    ['1800', ['₹150', '₹30', '₹120']],
    ['1810', ['₹150', '₹150', '₹0']],
  ]
  for (const [units, figures] of expected) {
    await section(page).locator('#units-input').fill(units)
    await expect(section(page).locator('#units-input')).toHaveValue(units)
    const rows = await fixedRows(page).locator('div').allTextContents()
    for (const figure of figures) {
      // F21 E-B12: a figure must not be the start of a longer one (₹30 is not ₹300).
      expect(rows.join(' | '), `${units} units`).toMatch(new RegExp(`${figure}(?![0-9,])`))
    }
  }
})
