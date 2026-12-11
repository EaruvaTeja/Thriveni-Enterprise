import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

// F20 (R8, approved by Teja): automatic accessibility scan against WCAG 2.2 AA on the three main pages.
// The scan reports the rule, the impact, and where the first problem is, so a failure can be read at once.
const PAGES = ['/', '/privacy', '/this-page-does-not-exist']

for (const url of PAGES) {
  test(`${url} has no WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(url, { waitUntil: 'networkidle' })
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
    const found = results.violations.map(
      (v) => `${v.id} (${v.impact}) x${v.nodes.length}: ${v.nodes[0]?.target.join(' ')} — ${v.help}`,
    )
    expect(found, found.join('\n')).toEqual([])
  })
}
