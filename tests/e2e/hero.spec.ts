import { expect, test, type Page } from '@playwright/test'

// T3.2.1: tabs, sun and layers choose a layer; the auto-cycle stops when a visitor chooses.
// Test data is generic; no business data is used here.

const pressed = (page: Page) => page.locator('#home .tab[aria-pressed="true"]')
const stageLayer = (page: Page, key: string) => page.locator(`#house .ly[data-k="${key}"]`)

async function openHome(page: Page) {
  await page.goto('/', { waitUntil: 'networkidle' })
  // Wait for the start of the cycle (450 ms) so later checks are not overwritten by it.
  await expect(page.locator('#desc strong')).toHaveText('Construction')
  await page.waitForTimeout(600)
}

test('starts on Construction with its description and the layer lifted', async ({ page }) => {
  await openHome(page)
  await expect(pressed(page)).toHaveText('Construction')
  await expect(page.locator('#desc span')).toHaveText('Homes and buildings, floor by floor.')
  await expect(stageLayer(page, 'cons')).toHaveClass(/\bon\b/)
  await expect(stageLayer(page, 'acc')).toHaveClass(/\bdim\b/)
})

test('a tab chooses its layer and sets aria-pressed', async ({ page }) => {
  await openHome(page)
  await page.locator('#home .tab', { hasText: 'Accounts' }).click()
  await expect(pressed(page)).toHaveText('Accounts')
  await expect(page.locator('#desc strong')).toHaveText('Accounts')
  await expect(page.locator('#desc span')).toHaveText('Tally accounting, kept in order.')
  await expect(stageLayer(page, 'acc')).toHaveClass(/\bon\b/)
  await expect(page.locator('#home .tab', { hasText: 'Construction' })).toHaveAttribute('aria-pressed', 'false')
})

test('hovering a tab with the mouse chooses its layer', async ({ page }) => {
  await openHome(page)
  await page.locator('#home .tab', { hasText: 'Websites' }).hover()
  await expect(pressed(page)).toHaveText('Websites')
  await expect(stageLayer(page, 'web')).toHaveClass(/\bon\b/)
})

test('Tab key reaches the Drawings tab, and focusing it chooses its layer', async ({ page }) => {
  // F3 fix: a real Tab press, not .focus(), so an unreachable tab fails this test.
  await openHome(page)
  await page.locator('#home .tab', { hasText: 'Solar' }).focus()
  for (let i = 0; i < 4 && !(await page.locator('#home .tab:focus').textContent())?.includes('Drawings'); i++) {
    await page.keyboard.press('Tab')
  }
  await expect(page.locator('#home .tab:focus')).toHaveText('Drawings')
  // Read once, without waiting: a polled check would pass when the auto-cycle reaches Drawings after 5.2 s.
  expect(await pressed(page).textContent()).toBe('Drawings')
})

test('the sun reacts with Solar, never with Websites', async ({ page }) => {
  await openHome(page)
  const sunHit = page.locator('#house .ly[data-k="sun"] .hit')
  // The sun bobs up and down all the time, so it never counts as "stable" for Playwright.
  // force skips only that wait; the hover itself is real.
  await sunHit.hover({ force: true })
  await expect(pressed(page)).toHaveText('Solar')
  await expect(page.locator('#desc strong')).toHaveText('Solar')
  await expect(stageLayer(page, 'sun')).toHaveClass(/\bon\b/)
})

test('the auto-cycle moves to the next layer and stops after a visitor chooses', async ({ page }) => {
  await openHome(page)
  // The cycle moves about every 5.2 s; wait a little longer than one step.
  await expect(pressed(page)).toHaveText('Drawings', { timeout: 8000 })

  await page.locator('#home .tab', { hasText: 'Accounts' }).click()
  await expect(pressed(page)).toHaveText('Accounts')
  // Still Accounts after more than two cycle periods: the visitor's choice has stopped the cycle.
  await page.waitForTimeout(11000)
  await expect(pressed(page)).toHaveText('Accounts')
})

test('choosing Solar lifts it, and the layers below move by their rule (not left in place)', async ({ page }) => {
  await openHome(page)
  const offset = (key: string) =>
    stageLayer(page, key).evaluate((el) => (el as SVGGElement).style.transform)
  // Solar is the top layer: it rises 50 px above the stack, and the layers below it stay put.
  await page.locator('#home .tab', { hasText: 'Solar' }).click()
  await expect.poll(() => offset('solar')).toBe('translateY(-60px)')
  await expect.poll(() => offset('acc')).toBe('translateY(0px)')
  await expect.poll(() => offset('plan')).toBe('translateY(-20px)')
})

// T3.2.2: Pause/Play under "Accounts", the step line and reduced motion.
test('Pause stops the cycle, the bobbing and the steps; Play resumes; Enter works from the keyboard', async ({ page }) => {
  await openHome(page)
  const motion = page.locator('#motion')
  await motion.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#motion b')).toHaveText('Play')
  await expect(motion).toHaveAttribute('aria-label', 'Play animation')
  await expect(page.locator('#house')).toHaveClass(/\bnomo\b/)

  // No change of layer for longer than one cycle period, and the step line stays put.
  const track = () => page.locator('.track').evaluate((el) => (el as HTMLElement).style.width)
  const stepLine = await track()
  await page.waitForTimeout(5600)
  await expect(pressed(page)).toHaveText('Construction')
  expect(await track()).toBe(stepLine)

  await motion.press('Enter')
  await expect(page.locator('#motion b')).toHaveText('Pause')
  await expect(page.locator('#house')).not.toHaveClass(/\bnomo\b/)
})

test('the step line moves on, holds while a step is hovered, and moves again after the mouse leaves', async ({ page }) => {
  await openHome(page)
  const width = () => page.locator('.track').evaluate((el) => parseFloat((el as HTMLElement).style.width))
  const first = await width()
  await expect.poll(width, { timeout: 4000 }).toBeGreaterThan(first)

  await page.locator('#steps li').nth(2).hover()
  await expect(page.locator('#steps li.on span')).toHaveText('Clear written quote')
  await page.waitForTimeout(3000)
  await expect(page.locator('#steps li.on span')).toHaveText('Clear written quote')

  await page.mouse.move(5, 5)
  await expect(page.locator('#steps li.on span')).not.toHaveText('Clear written quote', { timeout: 4000 })
})

test.describe('reduced motion', () => {
  test.use({ reducedMotion: 'reduce' })

  test('starts on Play, with no cycle and no bobbing', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.locator('#motion b')).toHaveText('Play')
    await expect(page.locator('#house')).toHaveClass(/\bnomo\b/)
    await expect(pressed(page)).toHaveText('Construction')
    await page.waitForTimeout(5600)
    await expect(pressed(page)).toHaveText('Construction')
  })
})
