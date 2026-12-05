import { expect, test, type Page } from '@playwright/test'

// Prices section, final pass. The first spec (pricing.spec.ts) covers names, quote buttons and the keyboard.
// This one covers layout at every width, the phone dropdown, quote values for every plan, focus,
// JavaScript off and console errors.

const TABS: Record<string, { key: string; names: string[] }> = {
  Solar: { key: 'solar', names: ['1 kW system', '3 kW system', '5 kW and above'] },
  Construction: { key: 'construction', names: ['Basic', 'Standard', 'Premium'] },
  Drawings: { key: 'drawings', names: ['Floor plan', 'Plan and elevation', 'Full set'] },
  Accounts: { key: 'accounts', names: ['Setup', 'Monthly bookkeeping', 'Training'] },
  Websites: { key: 'websites', names: ['One page', 'Business site', 'Custom'] },
}
const WIDTHS = [1440, 1280, 1024, 768, 640, 390, 320]

async function open(page: Page, width: number) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/', { waitUntil: 'networkidle' })
}

// The site shows the dropdown on phones and the bar of buttons on wider screens; use whichever is visible.
async function pick(page: Page, label: string, key: string) {
  const section = page.locator('.pricing-list')
  if (await section.locator('.tsel-btn').isVisible()) {
    await section.locator('.tsel-btn').click()
    await section.locator(`.tsel-o[data-k="${key}"]`).click()
  } else {
    await section.getByRole('button', { name: label, exact: true }).click()
  }
}

for (const width of WIDTHS) {
  test(`every tab fits at ${width}px: no sideways scroll, and the cards fill their rows`, async ({ page }) => {
    await open(page, width)
    for (const [label, { key }] of Object.entries(TABS)) {
      await pick(page, label, key)
      const grid = await page.locator('#pg').evaluate((el) => {
        const box = el.getBoundingClientRect()
        const rows = new Map<number, DOMRect[]>()
        for (const card of el.children) {
          const r = card.getBoundingClientRect()
          const k = Math.round(r.top / 4)
          rows.set(k, [...(rows.get(k) ?? []), r])
        }
        return {
          left: box.left,
          right: box.right,
          rows: [...rows.values()].map((row) => ({
            first: Math.min(...row.map((r) => r.left)),
            last: Math.max(...row.map((r) => r.right)),
            count: row.length,
          })),
          scrollW: document.documentElement.scrollWidth,
          innerW: window.innerWidth,
        }
      })
      expect(grid.scrollW, `${label} sideways scroll`).toBeLessThanOrEqual(grid.innerW)
      for (const row of grid.rows) {
        expect(Math.abs(row.first - grid.left), `${label} row start`).toBeLessThanOrEqual(2)
        expect(Math.abs(row.last - grid.right), `${label} row end (a gap means a card is alone)`).toBeLessThanOrEqual(2)
      }
    }
  })
}

test('desktop: three Solar plans and "Something else?" share the approved four-card row', async ({ page }) => {
  await open(page, 1440)
  const section = page.locator('.pricing-list')
  await section.getByRole('button', { name: 'Solar', exact: true }).click()
  const boxes = await section.locator('#pg > article').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().toJSON()))
  expect(boxes).toHaveLength(4)
  expect(new Set(boxes.map((b) => Math.round(b.top))).size).toBe(1)
  for (const box of boxes.slice(1)) expect(Math.abs(box.width - boxes[0].width)).toBeLessThanOrEqual(2)
  const grid = await section.locator('#pg').boundingBox()
  expect(grid).not.toBeNull()
  expect(Math.abs(boxes[0].x - grid!.x)).toBeLessThanOrEqual(2)
  expect(Math.abs(boxes[3].x + boxes[3].width - (grid!.x + grid!.width))).toBeLessThanOrEqual(2)
})

test('phone: the dropdown picks a tab, shows its plans and the bar of buttons stays hidden', async ({ page }) => {
  await open(page, 390)
  const section = page.locator('.pricing-list')
  await expect(section.locator('#pt')).toBeHidden()
  await section.locator('.tsel-btn').click()
  await expect(section.locator('.tsel-list')).toBeVisible()
  await section.locator('.tsel-o[data-k="websites"]').click()
  await expect(section.locator('.tsel-l')).toHaveText('Websites')
  for (const name of TABS.Websites.names) await expect(section.getByText(name, { exact: true })).toBeVisible()
  await expect(section.locator('.tsel-list')).toBeHidden()
})

for (const [label, { key, names }] of Object.entries(TABS)) {
  test(`${label}: every quote link carries its service, source and plan message`, async ({ page }) => {
    await open(page, 1440)
    await page.locator('.pricing-list').getByRole('button', { name: label, exact: true }).click()
    const links = page.locator('.pricing-list #pg a', { hasText: 'Get a quote' })
    await expect(links).toHaveCount(names.length)
    for (let i = 0; i < names.length; i++) {
      await expect(links.nth(i)).toHaveAttribute('data-service', key)
      await expect(links.nth(i)).toHaveAttribute('data-source', 'pricing')
      await expect(links.nth(i)).toHaveAttribute('data-message', `Plan: ${names[i]}`)
      await expect(links.nth(i)).toHaveAttribute('href', '#contact')
    }
  })
}

test('"Tell us about it" saves service "other" for both three-plan tabs', async ({ page }) => {
  await open(page, 1440)
  for (const label of ['Solar', 'Accounts']) {
    await page.locator('.pricing-list').getByRole('button', { name: label, exact: true }).click()
    await page.locator('.pricing-list #pg a', { hasText: 'Tell us about it' }).click()
    const saved = await page.evaluate(() => JSON.parse(sessionStorage.getItem('te.quote.v1') ?? 'null'))
    expect(saved, label).toMatchObject({ service: 'other', source: 'pricing' })
  }
})

test('clicking a tab keeps the keyboard focus on that tab', async ({ page }) => {
  await open(page, 1440)
  const tab = page.locator('.pricing-list').getByRole('button', { name: 'Drawings', exact: true })
  await tab.click()
  await expect(tab).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.locator('.pricing-list').getByRole('button', { name: 'Accounts', exact: true })).toBeFocused()
})

test('with JavaScript off the plans and the quote buttons are still on the page', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto('/')
  const section = page.locator('.pricing-list')
  for (const name of TABS.Solar.names) await expect(section.getByText(name, { exact: true })).toBeVisible()
  await expect(section.getByRole('link', { name: 'Get a quote' }).first()).toHaveAttribute('href', '#contact')
  await context.close()
})

test('switching through every tab raises no console error or page error', async ({ page }) => {
  const problems: string[] = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(m.text())
  })
  page.on('pageerror', (e) => problems.push(e.message))
  await open(page, 1440)
  for (const label of Object.keys(TABS)) await page.locator('.pricing-list').getByRole('button', { name: label, exact: true }).click()
  expect(problems).toEqual([])
})

test('the section never prints a rupee sign while no price is confirmed', async ({ page }) => {
  await open(page, 1440)
  for (const label of Object.keys(TABS)) {
    await page.locator('.pricing-list').getByRole('button', { name: label, exact: true }).click()
    expect(await page.locator('.pricing-list').innerText(), label).not.toMatch(/₹/)
    await expect(page.locator('.pricing-list .snote')).toHaveCount(0)
  }
})
