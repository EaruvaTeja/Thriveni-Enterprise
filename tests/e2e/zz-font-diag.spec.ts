import { test } from '@playwright/test'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

// TEMPORARY diagnostics for the CI hero-check failure. Prints only; removed in the next commit.
test('font diagnostics (temporary)', async ({ page, browser }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const built = await page.evaluate(() => {
    const faces = [...document.styleSheets].flatMap((sh) => {
      try {
        return [...sh.cssRules].filter((r) => r instanceof CSSFontFaceRule).map((r) => (r as CSSFontFaceRule).style.getPropertyValue('font-family'))
      } catch {
        return []
      }
    })
    const h1 = getComputedStyle(document.querySelector('#home h1')!).fontFamily
    return { faces, h1, loaded: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`) }
  })
  console.log('DIAG BUILT ' + JSON.stringify(built))
  console.log('DIAG BROWSER ' + browser.version())

  const rules = await page.evaluate(() =>
    [...document.styleSheets].flatMap((sh) => {
      try {
        return [...sh.cssRules].filter((r) => r instanceof CSSFontFaceRule).map((r) => ({ css: r.cssText, base: sh.href ?? location.href }))
      } catch {
        return []
      }
    }),
  )
  const faces: string[] = []
  for (const { css, base } of rules) {
    let face = css
    for (const [whole, link] of css.matchAll(/url\("?([^")]+)"?\)/g)) {
      const file = await page.request.get(new URL(link, base).href)
      face = face.replace(whole, `url(data:font/woff2;base64,${(await file.body()).toString('base64')})`)
    }
    faces.push(face)
  }
  const cssText = faces.join('\n')
  const design = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await design.emulateMedia({ reducedMotion: 'reduce' })
  await design.route('**/fonts.googleapis.com/**', (route) => route.fulfill({ contentType: 'text/css', body: cssText, headers: { 'access-control-allow-origin': '*' } }))
  await design.goto(pathToFileURL(path.resolve('design/hero.html')).href, { waitUntil: 'networkidle' })
  await design.evaluate(() => document.fonts.ready)
  const d = await design.evaluate(() => ({
    h1: getComputedStyle(document.querySelector('h1')!).fontFamily,
    loaded: [...document.fonts].map((f) => `${f.family} ${f.weight} ${f.status}`),
    checkBricolage: document.fonts.check('700 40px "Bricolage Grotesque"'),
  }))
  console.log('DIAG DESIGN ' + JSON.stringify(d))
  await design.close()
})
