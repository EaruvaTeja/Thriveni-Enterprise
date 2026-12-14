import { expect, test } from '@playwright/test'

// T11 (design/services.html): "Start from what you want" and "What we do". Wide screens show tabs and one
// detail panel; phones show a list that opens the detail under the chosen row. See prices, Ask about this
// and the calculator link keep their jobs.

test.use({ viewport: { width: 1440, height: 900 } })

test('Start from what you want: five lines and "Something else?"', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('#start .gb')).toHaveCount(6)
  await expect(page.locator('#start').getByText('I want a lower power bill')).toBeVisible()
})

test('picking a line opens that service in What we do', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#start').getByRole('button', { name: /My books and GST/ }).click()
  await expect(page.locator('#t-accounts')).toHaveAttribute('aria-selected', 'true')
  await expect(page.locator('#dp h3')).toHaveText('Accounts')
  await expect(page.locator('#dp')).toContainText('GST filing')
})

test('desktop: tabs switch the one panel, and the arrow keys move between tabs', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await expect(page.locator('#rail [role="tab"]')).toHaveCount(5)
  await expect(page.locator('#dp h3')).toHaveText('Solar')
  await page.locator('#t-websites').click()
  await expect(page.locator('#dp h3')).toHaveText('Websites')
  await expect(page.locator('#dp')).toHaveCount(1)
  await page.locator('#t-websites').focus()
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('#t-solar')).toHaveAttribute('aria-selected', 'true')
})

test('phone: a list; the open service shows its detail under its own row', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  const rows = page.locator('#rail .rb')
  await expect(rows).toHaveCount(5)
  await rows.nth(2).click()
  await expect(rows.nth(2)).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#dp h3')).toHaveText('Drawings')
  // Read both in one step: the page is still scrolling to the row, and two separate reads would see two scroll positions.
  const below = await page.evaluate(
    () => document.querySelector('#dp')!.getBoundingClientRect().y > document.querySelectorAll('#rail .rb')[2].getBoundingClientRect().y,
  )
  expect(below).toBe(true)
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(false)
})

test('See prices opens the matching pricing tab', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#t-websites').click()
  await page.locator('#dp a', { hasText: 'See prices' }).click()
  await expect(page.locator('#pricing').getByRole('button', { name: 'Websites', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('#pricing').getByRole('button', { name: 'Solar', exact: true })).toHaveAttribute('aria-pressed', 'false')
})

test('Ask about this saves the right service for the quote form', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#t-accounts').click()
  await page.locator('#dp a', { hasText: 'Ask about this' }).click()
  const saved = await page.evaluate(() => sessionStorage.getItem('te.quote.v1'))
  expect(JSON.parse(saved ?? 'null')).toMatchObject({ service: 'accounts', source: 'services' })
})

test('Solar has the savings estimate link, and it leads to the calculator', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const link = page.locator('#dp a', { hasText: 'Estimate your savings' })
  await expect(link).toHaveAttribute('href', '#calculator')
  await page.locator('#t-construction').click()
  await expect(page.locator('#dp a', { hasText: 'Estimate your savings' })).toHaveCount(0)
  await page.locator('#t-solar').click()
  await link.click()
  // F6 fix: the hash must change, so a page already near the calculator cannot pass
  await expect(page).toHaveURL(/#calculator$/)
  await expect
    .poll(() => page.locator('#calculator').evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
    .toBeLessThan(200)
})

// T18: the "What we help with" cards in About carry data-go="<service>". They used to scroll to the
// section and leave Solar open, whatever card was pressed.
for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  test(`an About card opens its own service at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/', { waitUntil: 'networkidle' })
    for (const [id, title] of [
      ['accounts', 'Accounts'],
      ['construction', 'Construction'],
      ['solar', 'Solar'],
    ]) {
      await page.locator(`#help a[data-go="${id}"]`).scrollIntoViewIfNeeded()
      await page.locator(`#help a[data-go="${id}"]`).click()
      await expect(page.locator(`#t-${id}`)).toHaveAttribute('data-on', 'true')
      if (width > 900) await expect(page.locator('#dp h3')).toHaveText(title)
      else await expect(page.locator(`#t-${id}`)).toHaveAttribute('aria-expanded', 'true') // the title is hidden on phones
      await expect(page.locator(`#t-${id}`)).toBeFocused()
      // the opened service must end up below the sticky header, not hidden behind it
      await expect
        .poll(() => page.locator(`#t-${id}`).evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
        .toBeGreaterThan(40)
      await expect
        .poll(() => page.locator(`#t-${id}`).evaluate((el) => el.getBoundingClientRect().top), { timeout: 5000 })
        .toBeLessThan(400)
    }
  })
}

// F6 fix: every "Pairs well with" button is tried, and each one must open its own service and close Solar.
// The earlier test tried only the first button and did not check that the other service was closed.
test('every "Pairs well with" button opens its own service, and Solar closes', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#t-solar').click()
  const targets = await page.locator('#dp .cl button').evaluateAll((els) => els.map((el) => el.getAttribute('data-go') ?? ''))
  expect(targets.length, '"Pairs well with" lists at least one service').toBeGreaterThan(0)
  for (const target of targets) {
    await page.locator('#t-solar').click()
    await expect(page.locator('#t-solar')).toHaveAttribute('data-on', 'true')
    await page.locator(`#dp .cl button[data-go="${target}"]`).click()
    await expect(page.locator(`#t-${target}`), `opens ${target}`).toHaveAttribute('data-on', 'true')
    await expect(page.locator('#t-solar'), 'Solar closes').toHaveAttribute('data-on', 'false')
  }
})

// Phones: the open service closes when its row is tapped again, and opens again on the next tap.
// Opening stays optional: a closed list is a valid state, and another row opens the one tapped.
test('phone: an open service closes when its row is tapped again, and opens again', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#services #t-solar').scrollIntoViewIfNeeded()
  await expect(page.locator('#t-solar')).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#dp')).toHaveCount(1)

  await page.locator('#t-solar').click()
  await expect(page.locator('#t-solar'), 'tapping the open row closes it').toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#dp'), 'the detail panel is removed').toHaveCount(0)

  await page.locator('#t-solar').click()
  await expect(page.locator('#t-solar'), 'tapping the closed row opens it').toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#dp')).toHaveCount(1)

  await page.locator('#t-accounts').click()
  await expect(page.locator('#t-accounts')).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#t-solar'), 'another row closes Solar').toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('#dp')).toHaveCount(1)
})

test('phone: an About card still opens its service after the list was closed', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.locator('#t-solar').scrollIntoViewIfNeeded()
  await page.locator('#t-solar').click()
  await expect(page.locator('#dp')).toHaveCount(0)
  await page.locator('#help a[data-go="construction"]').scrollIntoViewIfNeeded()
  await page.locator('#help a[data-go="construction"]').click()
  await expect(page.locator('#t-construction')).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#dp')).toHaveCount(1)
})
