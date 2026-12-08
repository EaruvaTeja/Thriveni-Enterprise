import { expect, test, type Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'

// F8.7 (Teja's corrections, 8 December 2026). The connection (contracted) load is its own optional input. It starts
// empty and is independent of the monthly units, the solar size and the subsidy. The fixed charge is Rs 10 per kW a
// month up to 800 units and Rs 50 above, on the contracted load (TGERC FY 2026-27, Appendix A; Regulation 1 of 2025,
// clause 2.1(h)). The "Energy Charges (₹)" mode takes the energy-charge component of the bill only.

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

test('the Energy Charges (₹) mode explains what to enter and keeps the connection load', async ({ page }) => {
  await open(page)
  await load(page).fill('2')
  const energy = section(page).getByRole('button', { name: 'Energy Charges (₹)' })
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

test('the screenshot of the corrected calculator at desktop and phone widths', async ({ page }) => {
  for (const width of [1440, 390]) {
    await open(page, width)
    await load(page).fill('2')
    await expect(fixedRows(page)).toBeVisible()
    mkdirSync(SHOTS, { recursive: true })
    await section(page).screenshot({ path: `${SHOTS}/calculator-${width}.png` })
  }
})
