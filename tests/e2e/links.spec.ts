import { expect, test } from '@playwright/test'

test('every link to a part of the page has somewhere to go', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const links = await page.evaluate(() =>
    [...document.querySelectorAll('a[href]')]
      .map((a) => a.getAttribute('href')!)
      .filter((href) => href.startsWith('#') || href.startsWith('/#'))
      .map((href) => ({ href, found: !!document.getElementById(href.slice(href.indexOf('#') + 1)) })),
  )
  expect(links.length).toBeGreaterThan(0)
  expect(links.filter((link) => !link.found).map((link) => link.href)).toEqual([])
})
