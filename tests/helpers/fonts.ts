import { expect, type Page } from '@playwright/test'

/** The site's own font files, so both pages are drawn with exactly the same letters.
 *  Shared by tests/visual/compare.ts and tests/helpers/ring.ts (F21 R-10: one copy). */
export async function siteFonts(built: Page) {
  const rules = await built.evaluate(() =>
    [...document.styleSheets].flatMap((sheet) =>
      [...sheet.cssRules]
        .filter((rule) => rule instanceof CSSFontFaceRule)
        .map((rule) => ({ css: rule.cssText, base: sheet.href ?? location.href })),
    ),
  )
  const faces: string[] = []
  for (const { css, base } of rules) {
    let face = css
    for (const [whole, link] of css.matchAll(/url\("?([^")]+)"?\)/g)) {
      const file = await built.request.get(new URL(link, base).href)
      expect(file.ok(), `font file ${link}`).toBeTruthy()
      face = face.replace(whole, `url(data:font/woff2;base64,${(await file.body()).toString('base64')})`)
    }
    faces.push(face)
  }
  return faces.join('\n')
}
