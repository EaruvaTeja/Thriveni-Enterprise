import { expect, test } from '@playwright/test'

for (const width of [1440, 1024, 390, 320]) {
  test(`home page is styled and fits at ${width}px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)

    const look = await page.evaluate(() => {
      // "sr-only" works only when Tailwind really builds its classes (see globals.css)
      const probe = document.body.appendChild(document.createElement('div'))
      probe.className = 'sr-only'
      const utility = getComputedStyle(probe).position
      probe.remove()
      return {
        utility,
        background: getComputedStyle(document.body).backgroundColor,
        bodyFont: getComputedStyle(document.body).fontFamily,
        headingFont: getComputedStyle(document.querySelector('h1')!).fontFamily,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }
    })

    expect(look.utility).toBe('absolute')
    expect(look.background).toBe('rgb(235, 238, 232)')
    expect(look.bodyFont).toContain('Instrument Sans')
    expect(look.headingFont).toContain('Bricolage Grotesque')
    expect(look.overflow).toBeLessThanOrEqual(0)
    await expect(page.locator('h1')).toBeInViewport()
    expect(errors).toEqual([])
  })
}
