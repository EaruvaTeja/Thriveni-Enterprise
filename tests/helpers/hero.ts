import { expect, type Page } from '@playwright/test'

// F5 CI fix, reused by F8.4. The hero cycles its layers every 5.2 s on its own clock on each page, and each layer has a
// different height. The two pages cycle on their own clocks, so under load they can be on different layers when a test
// looks. Pause both pages and select the same layer, so both pages are in one state, and wait until both report the
// same page height. This changes no page code: it only uses the page's own Pause control and its own layer buttons.
export async function pauseHeroMotion(design: Page, built: Page, layer = 'Solar') {
  for (const page of [design, built]) {
    await page.locator('#motion').click()
    await page.locator('#home').getByRole('button', { name: layer, exact: true }).click()
  }
  // Under load the hero can still change height after a fixed wait (CI run 47836193635 had canvas heights 21 and 62
  // device px apart). Wait until the page reports the same height four reads in a row.
  for (const page of [design, built]) {
    await expect
      .poll(
        async () => {
          const samples: number[] = []
          for (let i = 0; i < 4; i++) {
            samples.push(await page.evaluate(() => document.documentElement.scrollHeight))
            await page.waitForTimeout(150)
          }
          return samples.every((value) => value === samples[0]) ? 'still' : 'moving'
        },
        { timeout: 15_000, intervals: [200] },
      )
      .toBe('still')
  }
}
