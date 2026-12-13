# CHECKS.md: ready-made setup and test code, the GitHub checks and the test trust audit

**Version 5.0, 7 December 2026.** Used by the parts in `PLAN.md` section 24 (the F parts). The earlier T numbers are in PLAN Appendix C. Sections 10 and 11 were added in version 5.0.

## How to use this file

- Copy each file **exactly**: same path, same content. Do not "improve" it.
- **Never change a check to make it pass.** Never skip, delete or loosen one. If a check looks wrong, stop and tell Teja.
- The only changes allowed are the ones this file tells you to add later.
- Tried on 28 and 29 November 2026 on a copy of this repo (commit `67853be`) on a Linux test machine, with stand-in fonts and a webpack build. Not tried: Windows, Netlify, GitHub Actions. If a step fails for you, report the exact error. Do not work around it silently.

| Section | Used in |
| --- | --- |
| 1 Connect Tailwind | T1.1.1 |
| 2 Fonts and base styles | T1.1.2 |
| 3 Update packages | T1.1.4 |
| 4 Guard the design files | T1.2.1 |
| 5 Browser checks | T1.2.2 |
| 6 Pictures | T1.2.3 |
| 7 Design comparison | T1.2.4 |
| 8 Link, button and id tests | T2.1.1, T4.2.4, T5.1.2 |
| 9 Robot check on GitHub | T1.2.5, T3.3.1, T4.1.3 |

---

## 1. Connect Tailwind (T1.1.1)

Without this step Tailwind builds nothing and the page has no styles.

```bash
npm install --save-exact -D @tailwindcss/postcss@4.3.5
```

Use the same version as `tailwindcss` in `package.json`.

New file in the top folder:

**`postcss.config.mjs`**

```js
const config = { plugins: { '@tailwindcss/postcss': {} } }
export default config
```

In `app/globals.css`:

1. Directly below `@import "tailwindcss";` add:

```css
/* the browser test uses this class to prove Tailwind is connected */
@source inline("sr-only");
```

2. Delete the whole `@layer utilities { ... }` block (the hand-written `.bg-bg`, `.text-soft` and similar classes).
3. In `app/privacy/page.tsx` change `text-soft` to `text-[var(--soft)]`.
4. Search `app/` and `components/` for any other use of the removed classes (`bg-bg`, `bg-paper`, `bg-white-custom`, `text-ink`, `text-green`, `text-deep`, `text-error`, `border-line`, `border-field`, `border-edge`) and write them the same way, for example `bg-[var(--paper)]`.

---

## 2. Fonts and base styles (T1.1.2)

### `app/layout.tsx`

Change the three font definitions to these, and put the three `.variable` classes on `<html>`, not on `<body>`:

```tsx
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--ff-bricolage",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--ff-instrument",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--ff-plex",
  display: "swap",
});
```

```tsx
    <html
      lang="en"
      className={`scroll-smooth ${bricolage.variable} ${instrument.variable} ${ibmPlexMono.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="antialiased">{children}</body>
    </html>
```

No `weight` line for the first two: they are variable fonts, and the design uses the optical size of Bricolage.

### `app/globals.css`

1. Below the `@source` line add:

```css
@theme inline {
  --font-sans: var(--ff-instrument), system-ui, sans-serif;
  --font-instrument: var(--ff-instrument), system-ui, sans-serif;
  --font-bricolage: var(--ff-bricolage), 'Arial Narrow', sans-serif;
  --font-mono: var(--ff-plex), ui-monospace, Menlo, monospace;
}
```

2. At the top of the existing `:root` block add:

```css
    --display: var(--ff-bricolage), 'Arial Narrow', system-ui, sans-serif;
    --body: var(--ff-instrument), system-ui, -apple-system, 'Segoe UI', sans-serif;
    --mono: var(--ff-plex), ui-monospace, Menlo, monospace;
    --ease: cubic-bezier(.2, .8, .2, 1);
    color-scheme: light;
```

These are the same names the design files use, so their styles can be copied unchanged.

3. Replace the `body` rule with these two rules:

```css
body {
  margin: 0;
  background-color: var(--bg);
  color: var(--ink);
  font: 400 1.0625rem/1.55 var(--body);
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: #BFEBCF;
  color: var(--ink);
}
```

### `app/styleguide/page.tsx`

Replace every `font-[family-name:var(--font-bricolage)]` with `font-bricolage`.

---

## 3. Update packages (T1.1.4)

Run these three commands in this order. The first removes old tools that block the update.

```bash
npm uninstall vitest @vitejs/plugin-react @typescript-eslint/eslint-plugin @typescript-eslint/parser
npm install --save-exact react@19.3.1 react-dom@19.3.1
npm install --save-exact -D vitest@5.1.2 @playwright/test@1.63.0 tailwindcss@4.3.5 @tailwindcss/postcss@4.3.5 postcss@8.5.34 eslint@9.39.5 @types/node@24.19.4 @types/react@19.3.3 @types/react-dom@19.3.0
```

Then run `npm run lint`, `typecheck`, `test`, `build` and `npm audit`.

- These are the exact versions that were tested. Newer releases may exist (for example Playwright); update them later in a separate task, with Teja's approval.
- ESLint 9 prints a "no longer supported" notice. Keep it: moving to a newer major needs Teja's approval.
- TypeScript stays at its current version. Do not run `npm audit fix --force`.

---

## 4. Guard the design files (T1.2.1)

**`vitest.config.mjs`**

```js
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  test: { include: ['tests/unit/**/*.test.ts'] },
})
```

**`tests/unit/design.test.ts`**

```ts
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

// Fingerprints of the files Teja approved. Change one only when Teja approves a new design.
const APPROVED = {
  'design/hero.html': 'd5b589255e4717b2b08455293bb6c0890eb1c67f0fc3d49a7181a7c28e3f7bf7',
  'design/footer.html': '1702b67e6f46e214f3fc3df96f527b16961964d9eb062b04cac06e37d0559a00',
  'design/services.html': '5e1bd091f6ecd6d828bafaa7885743cef0eeda7ed7b787f2f4407de1ec3206da',
  'design/pricing.html': '39097b9aa26aecbb424bc3a6e122a55438b14b268e9f14dcd4c7183d7319bd64',
  'design/about.html': '9b5b0a78831621910ff8f6b17b393fdf3e880c753d81b43a8cd8426c1d08aa06',
  'design/contact.html': '3ded3024a3150b1474de892abca8f35ec73fb196a2afe24eba69a5f3f49a6e83',
}

describe('approved design files', () => {
  for (const [file, fingerprint] of Object.entries(APPROVED)) {
    it(file + ' is unchanged', () => {
      const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n')
      expect(createHash('sha256').update(text).digest('hex')).toBe(fingerprint)
    })
  }
})
```

In `package.json` change the `test` script to `"test": "vitest run"`.

*Updated 4 December 2026 (T16): Teja approved new hero and footer files and four more finals (services, pricing, about, contact), so the six fingerprints above are the current ones.*

If this test fails, someone changed an approved design. Put it back with `git restore design/`. If it is already committed, tell Teja. Never edit the fingerprints.

---

## 5. Browser checks (T1.2.2)

Replace the old `playwright.config.ts`:

**`playwright.config.ts`**

```ts
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  forbidOnly: !!process.env.CI,
  workers: process.env.CI ? 2 : 1, // since F5: two in CI so the job stays under its 20-minute cap
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: 'http://localhost:3100' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npx next start -p 3100',
    url: 'http://localhost:3100',
    reuseExistingServer: false,
    timeout: 240_000,
  },
})
```

**`tests/e2e/smoke.spec.ts`**

```ts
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
```

In `package.json` change the `e2e` script to `"e2e": "playwright test tests/e2e"`. Install the test browser once:

```bash
npx playwright install chromium
```

The tests build the site and start it on port 3100 by themselves. If they say the port is in use, stop the other program first.

---

## 6. Pictures (T1.2.3)

**`tests/shots/shots.spec.ts`**

```ts
import { test } from '@playwright/test'

// Saves pictures into proof/ so a person can look at them. It checks nothing by itself.
for (const path of ['/', '/styleguide']) {
  for (const width of [1440, 1024, 390, 320]) {
    test(`picture of ${path} at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
      const response = await page.goto(path, { waitUntil: 'networkidle' })
      test.skip(response?.status() === 404, 'page not built')
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(800)
      const name = path === '/' ? 'home' : path.slice(1)
      await page.screenshot({ path: `proof/${name}-${width}-first-screen.png` })
      await page.screenshot({ path: `proof/${name}-${width}-full.png`, fullPage: true })
    })
  }
}
```

Add the script `"shots": "playwright test tests/shots"`. Pictures appear in `proof/`, which Git ignores.

---

## 7. Design comparison (T1.2.4)

These checks open the approved design file and your built page side by side, then compare shapes, links, buttons and pixels. Pictures go to `proof/compare/`: `1-design`, `2-built` and `3-difference` (red marks what differs). The limit is 0.3% differing pixels.

**`tests/visual/compare.ts`**

```ts
import { expect, type Page, type TestInfo } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export const WIDTHS = [1440, 1024, 390, 320]
const LIMIT = 0.3 // highest share of differing pixels, in percent

/** The site's own font files, so both pages are drawn with exactly the same letters. */
async function siteFonts(built: Page) {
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

export async function openBoth(design: Page, built: Page, file: string, width: number) {
  for (const page of [design, built]) {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 })
  }
  await built.goto('/', { waitUntil: 'networkidle' })
  const fonts = await siteFonts(built)
  await design.route('**/fonts.googleapis.com/**', (route) =>
    route.fulfill({ contentType: 'text/css', body: fonts, headers: { 'access-control-allow-origin': '*' } }),
  )
  await design.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: 'networkidle' })
  for (const page of [design, built]) {
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(1000)
  }
}

/** Names of the links and buttons a visitor can see in the top part of the page. */
export const visibleControls = (page: Page, within: string, height = Number.MAX_SAFE_INTEGER) =>
  page.evaluate(
    ([selector, limit]) =>
      [...document.querySelectorAll<HTMLElement>(selector as string)]
        .filter((el) => {
          const box = el.getBoundingClientRect()
          return (
            box.width > 0 &&
            box.top + window.scrollY < (limit as number) &&
            el.checkVisibility({ visibilityProperty: true, opacityProperty: true }) &&
            !el.closest('[data-added], [data-fix]')
          )
        })
        .map((el) => (el.textContent?.trim() || el.getAttribute('aria-label') || '').replace(/\s+/g, ' '))
        .sort(),
    [within, height] as const,
  )

/** Both pages must lay out again after a style is added. */
export async function settle(...pages: Page[]) {
  for (const page of pages) {
    await page.evaluate(() => window.dispatchEvent(new Event('resize')))
    await page.waitForTimeout(600)
  }
}

export async function expectSameLook(design: Buffer, built: Buffer, name: string, scratch: Page, info: TestInfo) {
  const result = await scratch.evaluate(
    async ([first, second]) => {
      const load = (data: string) =>
        new Promise<HTMLImageElement>((resolve, reject) => {
          const image = new Image()
          image.onload = () => resolve(image)
          image.onerror = reject
          image.src = 'data:image/png;base64,' + data
        })
      const [a, b] = await Promise.all([load(first), load(second)])
      const width = Math.max(a.width, b.width)
      const height = Math.max(a.height, b.height)
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const context = canvas.getContext('2d', { willReadFrequently: true })!
      const read = (image: HTMLImageElement) => {
        context.clearRect(0, 0, width, height)
        context.drawImage(image, 0, 0)
        return context.getImageData(0, 0, width, height).data
      }
      const left = read(a)
      const right = read(b)
      const output = context.createImageData(width, height)
      let different = 0
      for (let i = 0; i < left.length; i += 4) {
        let gap = 0
        for (let c = 0; c < 4; c++) gap = Math.max(gap, Math.abs(left[i + c] - right[i + c]))
        const bad = gap > 10
        if (bad) different++
        output.data[i] = bad ? 220 : 160 + left[i] * 0.37
        output.data[i + 1] = bad ? 30 : 160 + left[i + 1] * 0.37
        output.data[i + 2] = bad ? 30 : 160 + left[i + 2] * 0.37
        output.data[i + 3] = 255
      }
      context.putImageData(output, 0, 0)
      return { percent: (different * 100) / (width * height), diff: canvas.toDataURL('image/png').split(',')[1] }
    },
    [design.toString('base64'), built.toString('base64')],
  )

  mkdirSync('proof/compare', { recursive: true })
  writeFileSync(`proof/compare/${name}-1-design.png`, design)
  writeFileSync(`proof/compare/${name}-2-built.png`, built)
  writeFileSync(`proof/compare/${name}-3-difference.png`, Buffer.from(result.diff, 'base64'))
  info.annotations.push({ type: 'difference', description: `${result.percent.toFixed(2)}%` })
  console.log(`${name}: ${result.percent.toFixed(2)}% different (limit ${LIMIT}%)`)
  expect(result.percent, `${name}: see proof/compare`).toBeLessThanOrEqual(LIMIT)
}
```

**`tests/visual/hero.spec.ts`**

```ts
import { expect, test, type Page } from '@playwright/test'
import { WIDTHS, expectSameLook, openBoth, settle, visibleControls } from './compare'

// The approved fixes of PLAN section 7 that change how the hero looks.
const FIXES = `
#house .lb{paint-order:stroke;stroke:var(--bg);stroke-width:4px}
@media (max-width:360px){h1{font-size:3rem}.cmd code{font-size:.8rem;padding-left:12px;padding-right:8px}.cmd button{padding:0 12px}}
`

const shapes = (page: Page) =>
  page.evaluate(() => {
    const count = (selector: string) => document.querySelectorAll(selector).length
    const parts = 'polygon, polyline, line, circle, text'
    return {
      house: count(`#house :is(${parts})`),
      eraser: count(`#eraser :is(${parts})`),
      mapLabels: count('#map text'),
      mapLines: [...document.querySelectorAll('#map path')].map((p) => p.getAttribute('d')).join('|'),
      tabs: count('#home .tab'),
      steps: count('#home .steps li'),
    }
  })

for (const width of WIDTHS) {
  test(`hero matches the design at ${width}px`, async ({ context }, info) => {
    const design = await context.newPage()
    const built = await context.newPage()
    await openBoth(design, built, 'design/hero.html', width)

    await design.addStyleTag({ content: FIXES })
    if ((await built.locator('a[href$="#work"]').count()) === 0) {
      await design.addStyleTag({ content: 'a[href="#work"]{display:none!important}' })
    }
    await built.addStyleTag({ content: '[data-added]{display:none!important}' })
    await settle(design, built)

    // soft: report every difference, and still take the pictures
    expect.soft(await shapes(built), 'shapes in the drawing and map').toEqual(await shapes(design))

    const height = Math.ceil((await design.locator('#home').boundingBox())!.height)
    const clip = { x: 0, y: 0, width, height }
    expect
      .soft(await visibleControls(built, 'a, button', height), 'visible links and buttons')
      .toEqual(await visibleControls(design, 'a, button', height))
    const a = await design.screenshot({ fullPage: true, clip })
    const b = await built.screenshot({ fullPage: true, clip })
    await expectSameLook(a, b, `hero-${width}`, await context.newPage(), info)
  })
}
```

**`tests/visual/footer.spec.ts`**

The first version of this file is no longer copied here. The real file is `tests/visual/footer.spec.ts`; it was rewritten in T21 (see "Footer (T21)" in section 8b for what it does and why).

Add the script `"compare": "playwright test tests/visual"`.

**On the day you add them, all 8 checks fail.** That is correct: the hero is rebuilt in T3 and the footer in T4. They find your page through the same ids and class names as the design. The rules for passing them are in `PLAN.md` section 7.2.

The hero check always saves the pictures, even when shapes or links differ, so you can look side by side from the first day. The footer check saves pictures only once `#site-footer` exists (T4.1.1). Report a percentage only when the output prints one.

---

**F16 look checks (all six design files, plus the calculator for information).** Each row is the highest share of differing pixels in that group; the limit is 0.3%. 105 checks pass.

| File | States compared | Widths | Highest |
| --- | --- | --- | --- |
| Hero | Five tabs (Solar, Construction, Drawings, Accounts, Websites) | 1440, 1024, 390, 320 | 0.11% (320 px) |
| Footer | Default; three fractional page shifts at 1440, 390 and 320 px | 1440, 1024, 390, 320 | 0.19% (320 px) |
| Services | Start, and each of the five services open, in both sections | 1440, 1024, 390, 320 | 0.13% (390 px) |
| Pricing | Each service's plan cards, controls, "Something else?" and steps; heading | 1440, 1024, 768, 640, 390, 320 | 0.10% (768 px) |
| Contact | Empty; every error shown; service dropdown open (phones only) | 1440, 1024, 390, 320 | 0.05% (390 px) |
| About | Default (the design has no other states) | 1440, 1024, 390, 320 | 0.11% (1024 px) |
| Calculator (not one of the six) | Each result panel and control | 1440 to 320 | 0.13% |

Commands: `npx playwright test tests/visual tests/e2e/pricing-design-parity.spec.ts tests/e2e/pricing-card-style.spec.ts tests/e2e/pricing-final.spec.ts --project=chromium`. The pictures go to `proof/compare/` (not committed).

**F18 checks (brand, images and hidden photos).** Unit: `tests/unit/site-url.test.ts`, 4 passed; full unit suite 401 passed. Browser: `tests/e2e/brand-assets.spec.ts`, 8 passed (icon, favicon and social images served with the right type; the page links them; the social address is absolute; every picture that shows has alt text, width and height; pictures below the first screen are lazy, except the high-priority About hero; no About picture or work section reaches the page while the photos are hidden). Look check: About passes at 0.06% to 0.11% with the frames kept and the pictures off. The About picture tests (`tests/e2e/about-pictures.spec.ts`) are skipped while `ABOUT_PHOTOS_SHOWN` is false and run again when it is true. Full browser suite: 348 passed; the three checks that assumed the pictures were on the page were updated, and they pass (12 passed, 4 skipped).

**F20 quality (11 December 2026, on `0cc2b3c`).**

Results:
- Lint: 0 errors, 6 known warnings. Type check: clean. Unit: 412 passed, then 417 passed with `tests/unit/about-files.test.ts` (5 tests).
- Browser suite on `0cc2b3c`: 361 passed, none skipped. Plus the two new files: 40 passed (keyboard pass 10, sideways scroll 30). The two new files are part of `tests/e2e`, so `npm run e2e` runs them.
- Look checks (`tests/visual`, all five files): 61 passed, highest 0.19% (limit 0.3%).
- Mutation checks, run again, 12 of 12 caught. Each change was made, the tests run, and the file restored:

| # | Break | Caught by | Result |
| --- | --- | --- | --- |
| M1 | price shown on unconfirmed plan | unit | CAUGHT, 7 failed |
| M2 | unverified About facts shown | unit | CAUGHT, 2 failed |
| M3 | About allows 5 facts | unit | CAUGHT, 1 failed |
| M4 | unconfirmed FAQ answers shown | unit | CAUGHT, 4 failed |
| M5 | rounding to nearest ₹10 | unit | CAUGHT, 5 failed |
| M6 | suggested kW off by half | unit | CAUGHT, 5 failed |
| M7 | phone accepts any digit | unit | CAUGHT, 2 failed |
| M8 | forwarded submission id changed | unit | CAUGHT, 2 failed |
| M9 | services arrow keys stop at the ends | browser (`services.spec.ts`, "arrow keys move between tabs") | CAUGHT, failed on the selected tab |
| M10 | quote link default source changed | unit | CAUGHT, 2 failed |
| M11 | first slab rate 1.95 to 1.96 | unit | CAUGHT, 8 failed |
| M12 | Apps Script duplicate guard removed | unit | CAUGHT, 1 failed |

- Keyboard pass, new `tests/e2e/keyboard-pass.spec.ts` (10 tests, on `/`, `/privacy` and the 404 page): language set; one h1; skip link first, with a visible focus ring, and it moves focus to the main content; header links by keyboard with a focus ring at 1440 px; the menu by keyboard at 390 px (Enter opens, Tab moves in, Escape closes and returns focus to the button); every footer link reachable and named; every visible contact field labelled.
- Sideways scrolling, new `tests/e2e/no-sideways-scroll.spec.ts` (30 tests): home, privacy and 404 at 320, 360, 390, 768, 901, 1024, 1366, 1440, 1920 px and phone landscape (844 by 390). No page is wider than the screen.
- Performance (plan section 20). Home page: 203 KB gzip of JavaScript, above the aim of 170 KB (R16, Teja decides). Privacy: 143 KB. 404: 203 KB. Images: the four About pictures are 100 KB each; the social images 64 KB each; all under 200 KB.
- Fixed waits: 69 in 12 files (R7). Most are animation settles. They stay for F21, each with its own check.
- Not done: no accessibility scanner (R8, needs approval); F2 items F2-25, F2-29 and F2-33 (R17) stay open for F21.

**Workflow line (`.github/workflows/check.yml`).** Teja added the contact look check in PR #76 (`- run: npx playwright test tests/visual/contact.spec.ts`), a one-line change. Checked by the AI: PR #76 touches only that file, and the simulated merge of `Final-production` + #76 + #75 applies cleanly. Merge #76 first, then #75.

**Accessibility scanner (approved by Teja, R8 closed).** `@axe-core/playwright` 4.14.1 added as a dev dependency. `tests/e2e/accessibility.spec.ts` runs axe with the WCAG 2.2 AA rules on `/`, `/privacy` and the 404 page: 3 passed. First run found one problem, the big "404" on the 404 page at 1.7:1 contrast; changed to `#2A6B4C` (5.4:1). Not scanned: the popup dialog and the form's error states (the next step for F21). `npm audit --omit=dev`: 0 vulnerabilities.

**Device list for Teja (manual, not run by the AI):**
1. Android phone, Chrome: open the test address. Check the menu, the form, the popup after 15 seconds, the call and WhatsApp links, and that nothing scrolls sideways (widths 360 and 412 px).
2. iPhone, Safari (current iOS): the same checks. Check the form keyboard does not cover the submit button, and the sticky header behaves when scrolling up and down.
3. Mac, Safari and Firefox; Windows, Edge: the home page, the privacy page and the 404 page at 1440 px.
4. Screen reader spot check: TalkBack on Android, VoiceOver on iPhone. Check the skip link, the menu, the form labels and the error messages.
5. Slow network (Chrome DevTools, "Slow 4G"): the page shows its text before the pictures, and the form sends and shows the result.
6. Reduced motion (phone setting: "Reduce motion" on): the hero animation and the footer ring stop or calm down; no content depends on motion.
7. JavaScript off (Chrome DevTools, "Disable JavaScript"): the headings, text, phone number and WhatsApp link still work. The form shows that it needs JavaScript.

**Freeze.** F8, F9, F13, F15, F18 and F19 are frozen in F20 (the AI's review passed; their open items are in PROGRESS Findings). F7 is not frozen: the tariff source record is Teja's (section 27). F20 is frozen when PR #75 merges (R17 is assigned to F21; R7 and R16 were accepted by Teja). F20 is not frozen until R6, R7, R8, R16 and R17 are decided.


**F19 checks, follow-up (11 December 2026).** Full browser suite: 361 passed, none skipped (the About picture tests now run, because the pictures show). Look checks: 61 passed; footer at 320 px 0.19%. Unit: 412 passed. New checks: header and footer on `/privacy` and the 404 page match the home page at 390 and 1440 px (`tests/e2e/seo.spec.ts`).

**F19 checks (SEO, privacy, redirects, analytics).** Unit: `tests/unit/seo-analytics.test.ts`, 11 passed (production gate, GA4 ID pattern, `track` never throws, LocalBusiness data has no address line, robots, sitemap and manifest rules). Full unit suite 412 passed. Browser: `tests/e2e/seo.spec.ts`, 9 passed (staging is noindex and blocked in robots.txt, sitemap empty; the seven old addresses redirect to the right target; one h1 and the JSON-LD on home; 404 wording, buttons, header and footer; `/privacy` has no `[CONFIRM]` marker, shows the draft note, its header and footer links go to `/#...`, canonical `/privacy`; analytics events quote, WhatsApp, call, pricing tab, popup closed, checked with a gtag stub). Two older tests were scoped to the main area after the new header made their link names ambiguous: `tests/e2e/sections.spec.ts` (404) and the new 404 check. Look checks: footer at 320 px 0.19% (limit 0.3%), all seven footer checks pass. Full browser suite: 356 passed, 4 skipped (About picture tests, skipped while `ABOUT_PHOTOS_SHOWN` is false). Lint: 0 errors; the six known warnings only.

## 8. Link, button and id tests

Each file goes in only at the sub-task shown, because it fails before that.

**T2.1.1**

**`tests/e2e/controls.spec.ts`**

```ts
import { expect, test } from '@playwright/test'

// A link that looks like a button is one <a>. Nothing clickable sits inside something else clickable.
for (const path of ['/', '/styleguide']) {
  test(`no link or button inside another on ${path}`, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    test.skip(response?.status() === 404, 'page not built')
    const nested = await page.evaluate(() =>
      [...document.querySelectorAll('a button, button a, a a, button button')].map((el) => el.textContent?.trim()),
    )
    expect(nested).toEqual([])
  })
}
```

**T4.2.4**

**`tests/e2e/links.spec.ts`**

```ts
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
```

**T5.1.2**

**`tests/e2e/ids.spec.ts`**

```ts
import { expect, test } from '@playwright/test'

for (const width of [1440, 390]) {
  test(`no id is used twice at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/', { waitUntil: 'networkidle' })
    const repeated = await page.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((el) => el.id)
      return [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))]
    })
    expect(repeated).toEqual([])
  })
}
```

### Tests you write yourself

- Browser tests go in `tests/e2e/`, unit tests in `tests/unit/`.
- Find things the way a visitor does: by role and name (`getByRole('button', { name: 'Solar' })`).
- Prove each new test works: break the feature for a moment, see the test fail, restore it. Say that you did.
- A test never contains `skip` or `only`, and never just waits and passes.

---

**F14 mutation results (`tests/unit/quote.test.ts`, `tests/e2e/quote-links.spec.ts`).** Each change made on purpose, then the file restored from a saved copy. 2 of 2 caught:

| Change | Result |
| --- | --- |
| M10: default source removed (`lib/quote.ts`, `direct` becomes empty) | CAUGHT (2 unit tests) |
| M10b: one quote link's `data-source` removed (`components/sections/about.tsx`) | CAUGHT (source scan: "has no data-source") |

**F15 mutation results (`lib/popup.ts`, `tests/unit/popup.test.ts`).** Each rule broken on purpose, then the file restored from a saved copy and checked again (10 of 10 pass). 4 of 4 caught:

| Change | Result |
| --- | --- |
| M1: once-only check removed (`shown` no longer stops) | CAUGHT (1 unit test) |
| M2: cancel rule removed (`cancelled` no longer stops) | CAUGHT (1 unit test) |
| M3: hold rule removed (a field, menu or dialog no longer holds the popup) | CAUGHT (3 unit tests) |
| M4: page-load memory removed (blocked storage opens again on the same load) | CAUGHT (1 unit test) |

Found by the full browser run, not by a mutation: the popup's `pop` class collided with the Prices "Most asked" card (9 browser tests failed; fixed by renaming the panel to `enq`), and two contact-section ids had changed (`spl`, `g-s`; fixed, the dropdown test passes again). Full browser run after the fixes: 343 passed, 0 failed.

## 8b. Tests added for the final designs (T16)

These tests already exist in the repo. Do not loosen them.

| File | What it proves |
| --- | --- |
| `tests/unit/design.test.ts` | The six files in `design/` are unchanged |
| `tests/unit/final-content.test.ts` | Services, prices, about and calculator wording: every service has four notes, pairs only with real services, no price or number typed into unconfirmed text, the subsidy footnote names the registered-vendor and DCR condition |
| `tests/unit/hero-style.test.ts` | Every CSS rule and declaration of `design/hero.html` exists in the built hero styles with the same values (button and brand timings, `touch-action`, media rules). Intended differences are listed inside the test |
| `tests/e2e/hero-design-parity.spec.ts` | The design file and the built hero get the same actions (tabs, layer hover, sun, Pause/Play, step hover, phone menu); the press ripple matches origin, size and timing; the click-ring is compared by SHA-256 hashes of its rendered pixel crop on each of the 25 animation frames at 1440, 390 and 320 px (including a second press/restart case); the overall backing-store height may differ by at most one device pixel because of fractional mobile CSS sizing; every part sits within 1 px of the design at 1440, 1024, 390 and 320 px |
| `tests/e2e/final-designs.spec.ts` | No sideways scroll at 1440, 1024, 390 and 320 px. Floating Contact and WhatsApp stay on screen, Contact saves source `floating`. Footer "Contact us" and Privacy Policy links. Phone service dropdown and price topic dropdown (keyboard). About band links |
| `tests/e2e/services.spec.ts`, `calculator.spec.ts`, `pricing.spec.ts`, `about.spec.ts`, `faq.spec.ts`, `lead-form.spec.ts`, `work.spec.ts` | Rewritten for the new markup. The gating rules did not change |
| `tests/visual/hero.spec.ts`, `footer.spec.ts` | Built hero and footer against the new design files, limit 0.3% |

Services (T18), same method as the hero:

| File | What it proves |
| --- | --- |
| `tests/unit/services-style.test.ts` | Every CSS declaration of `design/services.html` is in `components/v4/te4.css` with the same value; `h3` is bold |
| `tests/e2e/services-design-parity.spec.ts` | Design and built page get the same clicks and keys; the open service, roles, words, buttons and the place of 20 kinds of part match within 1 px at 1440, 1024, 390, 320 |
| `tests/visual/services.spec.ts` | "Start from what you want" and "What we do" against the design with each of the five services open at 1440, 1024, 390 and 320 px, limit 0.3%. The built section is moved to the same fraction of a pixel as the design's, because it sits under the hero |
| `tests/e2e/services.spec.ts` | Start lines, tabs, phone list, See prices, calculator link, About cards open their service, "Pairs well with" |

Contact (T20), same method:

| File | What it proves |
| --- | --- |
| `tests/unit/contact-style.test.ts` | Every CSS declaration of `design/contact.html` is in `components/v4/te4.css` with the same value (the `.fine` centring is checked under `#contact`) |
| `tests/e2e/contact-design-parity.spec.ts` | Design and built page get the same actions (validation order, focus, thank-you and failure screens, `data-quote` link, dropdown, pills, many phone, name and email inputs); the place of 17 kinds of part matches within 1 px at 1440, 1024, 390, 320, empty and with errors |
| `tests/visual/contact.spec.ts` | The contact section against the design, empty and with all errors, limit 0.3% |
| `tests/helpers/contact.ts` | Fake Turnstile and fake `/api/lead` for the tests above; reads the same facts from both pages |

## 8c. Pricing: solar calculator and Prices (T19.2), same method, with approved deviations

| File | What it proves |
| --- | --- |
| `tests/unit/pricing-style.test.ts` | Every CSS declaration and media rule of the **whole** `design/pricing.html` (calculator half and Prices half, nothing filtered by selector) is in `components/v4/te4.css` with the same value. Only the page-level base rules (`:root`, `html`, `body`, reduced motion) come from `app/globals.css` instead |
| `tests/unit/pricing-content-parity.test.ts` | Reads the design's `PL` and `U` tables from the file and compares plan names, units and card counts per service with `content/pricing.ts`; any difference not in its (empty) allow-list fails. Also: every plan unconfirmed, no copied price, GST, list or "Most asked", stable ids |
| `tests/unit/calculator-gates.test.ts` | The shipped flags are `true` (Teja's answer, 6 December 2026) with the subsidy date 31 March 2027. The calculator renders the savings, the government panel and the subsidy row in that state (home). With the flags **mocked** to `false`, none of them render and the lead line changes. Business mode shows the business panel and no home subsidy row. The flags in `content/solar.ts` are never changed by a test |
| `tests/e2e/calculator.spec.ts` | The unconfirmed-state guard (no savings, no subsidy, no bill input, also in Business mode) against the real page |
| `tests/e2e/pricing-design-parity.spec.ts` | `design/pricing.html` is loaded exactly as it is on disk (no markup copied into it, no CSS added to it). Same words, units, card counts, quote data and copy for every service; the same grid columns, left edges and widths at 1440, 1024, 768, 640, 390 and 320 px; the same calculator actions; pictures of the regions that are the same, limit **0.3%**; the phone picker. Runs under `npm run e2e` |
| `tests/e2e/pricing-card-style.spec.ts` | (F8, finding F2-32) Every plan card of every service, element by element, against `design/pricing.html` at 1440 and 390 px: colours, borders, shadows, spacing, type, and each element's position inside its card. It catches a few-shade change that the 0.3% picture limit cannot see. Mutation: the popular card's ring alpha from .22 to .24 is **CAUGHT** here and **MISSED** by the picture check (`Prices: heading` passed with it) |
| `tests/unit/pricing-section.test.ts` | (F8, finding F2-17) Each plan card is checked for its own `data-service`, message and source; the "Something else?" card sends `other`. Mutation: plan cards sent `other` is **CAUGHT** (1 test) |

Only built-page parts are hidden for the pictures (`[data-added]`, `[data-sticky]`, `.fc`) and each region's top edge is moved by under one pixel so both pages paint on the same pixel grid, as in `tests/visual/compare.ts`. The 0.3% limit is not raised anywhere.

**Approved deviations (pricing).** Each exists because the site shows nothing the client has not confirmed (plan 11.3, plan 12 locked rule), or for a reason given. Teja approves this list when he merges.

| # | Design has | Built page has | Why | How it is checked instead of by picture |
| --- | --- | --- | --- | --- |
| 1 | Sample inclusions and exclusions in every plan card | The same lists, word for word (owner's instruction, 6 December 2026) | Teja asked for the design's card points to show exactly as in the design | Every plan card is a whole picture (`pricing-design-parity`, "plan cards"), and each card's points are compared word for word ("every service") |
| 2 | A "Most asked" tag, highlighted card and primary button on one plan per service | The same tag and card (one per service) | As row 1 | Compared as a whole picture and by fact (`tag`, `highlighted`) |
| 3 | Sample prices and the "Show sample prices" switch | "Quote after a call", switch not shipped | Plan 12: no price until confirmed. The design's default view shows "Quote after a call" too | Rupee sign never printed (`pricing-design-parity` "no figure", `pricing-final.spec`) |
| 4 | Nothing between the unit and the button | Nothing (the scope note was removed on 6 December 2026) | The design has no note in the card | Counted per card in `pricing-design-parity` |
| 5 | Plan cards as tall as their lists | Same as the design | Follows from 1 | Whole-card pictures |
| 6 | Units, the savings lines, the subsidy row, "See government support" and the Government support panels. The "Bill in ₹" switch is shown greyed out, not hidden | Shown: "Enter as" with Units on; for a home "Bill in ₹" is clickable; the savings lines, subsidy row, government panel show because Teja confirmed the tariff and the subsidy on 6 December 2026 (`tariffVerified` and `subsidyVerified` are `true`). "See government support" shows only up to 900 px, as in the design. The subsidy row and panel hide after 31 March 2027 (`subsidyExpiryDate`) | Plan 11.3: only **Teja** changes the flags. The panel wording in `content/solar.ts` is the design's, word for word | `calculator-gates.test.ts` renders both states; `calculator.spec.ts` guards the real page; `calculator` pictures in `pricing-design-parity.spec.ts` |
| 7 | Lead line "…and show what it could save." | "Tell us how much power you use. We will suggest a size for your roof." while savings are hidden and in Business mode | The design's line promises savings the page does not show | Not compared; asserted in `calculator-gates.test.ts` |
| 8 | In Business mode the "Bill in ₹" switch works | The switch is shown, but "Bill in ₹" is disabled in Business mode, **even when the flags are on** | The design turns a bill into units with the home tariff table; for a business roof that sizes the system from a home tariff. Safe behaviour kept (B8) | `calculator.spec.ts` (disabled in Business mode while unverified); `calculator-gates.test.ts` |
| 9 | Calculator heading is an `h1` | `h2` | The hero owns the page's one `h1` | `pricing-design-parity` compares the words |
| 10 | `section#calculator` and `section#pricing` as two sections | `div#calculator` inside the one `section#pricing` (with a divider that is drawn only when the calculator is) | Navigation has one Pricing entry (`components/hero/hero-header.tsx` no longer watches `#calculator`) | `calculator.spec.ts` structure test; the pricing area is found by one selector on both pages |
| 11 | Plain browser padding on the number box and the size steppers | Written out in `te4.css` (`padding: 1px 2px` and `1px 6px`) | Tailwind's reset removes the browser default the design relies on | `pricing-style` and the pictures |
| 12 | Nothing about when the tariff and subsidy were checked | A small note under the estimate: "Tariff and subsidy information last checked: 8 December 2026" (Teja's decision, 8 December 2026) | The client asked for the check date to be visible. It changes only after a real re-check | `calculator-gates.test.ts` (the note text and date are pinned; two mutations caught in F8.5). The calculator picture hides only this one line on the built page, by its own attribute `data-deviation="checked-date"` (`pricing-design-parity.spec.ts`). Without that, the line pushes the Government support panel down 3.21% (1440 px). `data-added` is not used |
| 13 | The connection load box and the fixed charge (F8.6, then corrected in F8.7) | F8.7 (Teja's corrections, 8 December 2026): a "Fixed monthly charge" section in the estimate, after the energy comparison and before the saving line. It has a "Connection load (kW)" input that starts empty (placeholder "e.g. 2.0"), the helper text Teja gave, a note on where to find it on the bill, the rate (₹10 per kW a month up to 800 units, ₹50 above; LT-I domestic, FY 2026-27, Appendix A), and, once a valid load is entered, the fixed charge before solar, with solar and the fixed-charge saving. F8.6's first version put a box under the panel illustration, showed 100 units as 100 kW in the screenshot, and used a class ("fx") that the design already uses for a two-column grid, so the line wrapped into a narrow column. The section is now its own element with its own class names; "fc" is the floating quick-links bar and is not reused | The design has no such section, so the estimate picture hides it on the built page only, by `data-deviation="fixed-charge"` (`pricing-design-parity.spec.ts`). Not `data-added`. Maths: `lib/estimate.ts` (`fixedChargeRatePerKw`, `fixedCharge`, `billEstimate`), unit tests in `estimate.test.ts` ("fixed charge rate and bands (F8.7)", "connection load input (F8.7)"). Mutations caught in F8.7: solar kW used as the load; band edge at 800; fixed charge left out of the saving. Browser: `calculator-connection-load.spec.ts` (empty start, independence from units, solar size and subsidy, invalid and negative input, clearing, mode switch, business mode, layout at 320, 375, 768, 1024, 1280 and 1440 px). Clause 2.1(h) of Regulation 1 of 2025 says connected and contracted load are the same for LT consumers. The fixed charge uses gross units "now" and net units "with solar" (clause 8.1.3); export is not priced, and no minimum charge applies to LT-I domestic (Appendix A, Minimum Charges) |
| 14 | "Bill in ₹" | Renamed "Charges (₹)" (Teja's request, 9 December 2026: "Energy Charges (₹)" from 8 December was too long for the switch on phones and desktop). Its helper text says to enter the energy charges on the bill and to exclude fixed charges, customer charges, electricity duty, FSA/FCA and other additional charges. The bill is never treated as energy charges silently | The design says "Bill in ₹". The rename makes the switch longer. In the parity spec the built label is compared under the design's words (facts map the name; the picture swaps the words on the built page only), so the switch's layout is still compared. The new words are checked by `calculator.spec.ts` and `calculator-connection-load.spec.ts` | Unit tests: "energy-charge conversion (F8.7)". Business keeps this switch disabled (deviation 8) |
| 15 | "For" and "Enter by" side by side from 561 px up (phones keep the design's stacked layout) | (F8.8, Teja's request, 9 December 2026; F8.9: phones were restored to the stacked layout of PR 53 after a side-by-side attempt was rejected.) From 561 px up the two groups share one row. From 561 to 1260 px the buttons use 12 px side padding (the design uses 18 px) so "Charges (₹)" fits in that row. On phones (560 px and below) the groups are stacked with their captions and full-width pills, as in the design and PR 53; only the label changed to "Charges (₹)". The design uses "Bill in ₹". The switch picture is not compared from 561 to 1260 px; its words, numbers and pressed states are still compared | `calculator-connection-load.spec.ts`: stacked at 320, 375, 390 and 560 px; side by side at 561, 768, 1024, 1280 and 1440 px; text on one line; buttons 44 px or more. `pricing-style.test.ts`: the design's phone rules match the built stylesheet, with one listed exception above 561 px. `pricing-design-parity.spec.ts`: the picture is skipped from 561 to 1260 px only |
| 16 | No key lines in the government support card | (F8.8, Teja's request, 9 December 2026; F8.9: the blocks no longer stretch, and each PDF link has its own label.) Two blocks, one per official PDF: a heading, one or two key lines, and a link to the served copy at `/documents/<file>`, labelled "Read the MNRE guideline (PDF)" and "Read the TGERC tariff (PDF)". MNRE guideline, section 1(h), general category: ₹30,000 per kWp for the first 2 kWp, ₹18,000 per kWp for each further kWp up to 3 kWp, no extra support above 3 kWp. TGERC tariff FY 2026-27, LT-I domestic: ₹10 per kW a month up to 800 units, ₹50 per kW a month above 800 units. The design has no such block, and its government card is stretched to the height of the column (F8.9: the card keeps its own height, so there is no empty space inside it; the bottom edges of the two columns can differ). The blocks are hidden in the picture comparison (`data-deviation="gov-pdfs"`) | `documents.spec.ts`: two links with those labels, each answers 200 with `application/pdf` and a `%PDF` body; the route answers 404 for other names and for `..` paths. `documents.test.ts`: the served copies are byte-identical to `Docs/official-sources/`; the key lines match the two documents; every link is on the allowlist in `lib/documents.ts`. `pricing-style.test.ts`: the card's `flex` is listed as an exception |

Reversal recorded on Teja's instruction (5 December 2026): the earlier T19.1 rule that forced four or two plan columns to avoid a card alone on a row is removed. The grid is the design's `repeat(auto-fit, minmax(250px, 1fr))`.

Hero compare note (T16): the final hero design has its own Contact and WhatsApp pill. `tests/visual/hero.spec.ts` hides the built pill (`data-added`) and now also hides the design's `.fc`, one line, approved with the new hero. With the pill visible on both sides the hero matched the design at 0.00%, 0.00%, 0.00% and 0.11%; the pill itself is checked by `tests/e2e/final-designs.spec.ts`.

Footer (T21), same method as the hero:

| File | What it proves |
| --- | --- |
| `tests/unit/footer-style.test.ts` | Every CSS declaration of `design/footer.html` is in `components/footer/footer.css` (and the shared `.bn-full`/`.bn-short` rules in `hero.css`) with the same final value. The design defines some selectors twice (`.fpriv`); the test merges rules per selector and media context so the later block wins, as in the browser. The footer sets the design's easing curve on itself, because the site's shared `--ease` is a different curve. Site colour variables equal the design's. No `min-height` on `.foot` |
| `tests/unit/footer-year.test.ts` | Both © lines and the drawing's label take their year from the date (clock faked at 2026, 2027 and 2031); the rest of the wording and casing is the design's |
| `tests/e2e/footer-design-parity.spec.ts` | The design file and the built page side by side at 1440, 1024, 390 and 320 px: same parts in the same order with the same class names, same words, same links, every part within 1 px, same text settings, word canvas and ring canvas of the same size. Plus: the years, every in-page link lands below the header, the privacy link opens `/privacy` |
| `tests/e2e/footer-ring.spec.ts` | The footer click ring against the design's: a clock moved by hand, the same press, a SHA-256 of every pixel of the ring canvas after the press and after each of the 25 frames; a second press while it grows restarts it with one loop and no picture of its own; a press on a link starts nothing; none with reduced motion. No tolerance: the two canvases have the same size |
| `tests/e2e/hero-ring.spec.ts` | The same comparison for the hero ring against `design/hero.html` (the ring is one shared component). 1440 and 390 px, second press, reduced motion |
| `tests/e2e/footer-behaviour.spec.ts` | The word reacts on its letters and not on the space just outside them (points chosen where a broken check would show); the keyboard reaches the six footer links in order and each shows the design's focus ring; hovering leaves nothing running; repeated resizing across every breakpoint, and leaving the page and coming back (client navigation) add no listener or observer; a hidden tab and a footer off screen keep nothing running; reduced motion switched on and off after load; no sideways scroll at 360 and 320 px |
| `tests/e2e/footer.spec.ts` | The plain word without JavaScript (one test). The letters-only hover is in `tests/e2e/footer-behaviour.spec.ts` (rewritten in T21: picks a letter pixel from the middle of the word, using the ink/dots colour split, instead of the first dark pixel) |
| `tests/visual/footer.spec.ts` | The whole footer against the design at four widths, limit 0.3%; and again at 1440, 390 and 320 px with the page above the footer moved by fractions of a pixel |
| `tests/helpers/ring.ts` | The shared helpers of the two ring specs: the manual animation clock, the site's fonts served to the design page, the canvas hash |

How the footer compare is set up, and why (T21):

- **Nothing is added to the design page.** The first version added `.foot{min-height:0!important}` and hid a Work link. The design's `min-height: 100svh` only fills its preview screen, so the design window is made short (300 px) and the rule does nothing. The only thing hidden is the floating Contact/WhatsApp pill on both sides (`[data-added]` on the built page, `.fc` on the design), as in the hero check.
- **The built footer is moved to a whole-pixel position before the picture is taken** (`wholePixel` in the spec): it adds the missing fraction of a pixel below `#main`. The footer sits at the end of a long page, at a fractional position that changes whenever a section above it changes height. For some fractions the browser draws every line of the footer one pixel lower, which showed as 5% to 9% (390 and 320 px) although the two pictures, aligned by one row, differ by 0.00%. The design page has its footer at position 0. The last tests of the file prove that the fraction no longer matters. This is a change to the built page's offset only, in the test; no markup or style of the design is touched.
- **What remains.** 0.14% at 1440 px and 0.16% at 320 px are one extra row at the bottom (1 row of 695 and of 632): the design page's document height is rounded down by the screenshot, the built footer's is not. No footer content differs in the difference picture.
- **Ring tests** replace `requestAnimationFrame` on both pages with a clock the test moves, press at the same point, and hash the ring canvas. Both pages get the site's own font files (the design page asks Google Fonts, which is answered with the site's faces) so both draw the same "+".
- There is no random number in the footer's drawing, so no fixed seed is needed.

Footer approved differences from `design/footer.html` (T21). Each is on purpose; anything else that differs fails a test:

| # | Difference | Why |
| --- | --- | --- |
| 1 | The footer is `id="site-footer"`, the design's is `id="contact"` | On the one-page site `#contact` is the enquiry form (fix F3) |
| 2 | Privacy Policy goes to `/privacy`; the design points at `privacy-policy.html` | The page is `/privacy` |
| 3 | The year in both © lines (and in the drawing's label) is the build year; the design types 2026 | Fix F10; `footer-year.test.ts` fakes the clock so it cannot rot |
| 4 | `p.wordmark-fallback` inside `#stage`: the plain word shown only without JavaScript | Plan 17. A class, not an id |
| 5 | No `min-height: 100svh` on `.foot` | Fix F4. The design file says to remove it when the footer joins the page |
| 6 | The floating Contact and WhatsApp buttons are Teja's approved layout (two circles, contact above, WhatsApp below, labels to the left), not the design's `.fc` pill | T11.1.3. Covered by `floating-icons-layout.spec.ts` and `final-designs.spec.ts`; hidden on both sides in the compare |
| 7 | The footer sets `--ease` to the design's curve on itself | The site's shared `--ease` is `cubic-bezier(.2, .8, .2, 1)`; the design's is `cubic-bezier(.22, 1, .36, 1)` |
| 8 | The ring checks reduced motion when a press happens (the design reads it once at load); under reduced motion the ring canvas is still sized, as the design does | A visitor who switches reduced motion on later gets no ring. Sizing it matches the design's canvas size |
| 9 | The ring watches its section for size changes and asks for the mono face with the "+" character; presses on `.ly` are also ignored | Robustness, not visible. The hero has `.ly` layers; the footer has none, so the press rule is the design's `a,button` there |
| 10 | The ring's font is read from `--mono` (the face next/font loaded), not the literal Google name | A canvas cannot read CSS variables; the literal name would draw in a fallback face |
| 11 | `will-change: transform` on `.foot` | Keeps the footer on its own layer so the text rasterises the same however far down the page it is |
| 12 | The footer's top edge sits on a whole pixel: an empty spacer (under 1 px) between `<main>` and the footer, measured before paint in `components/effects/footer-snap.tsx`. The footer component, its CSS and its animation are unchanged | (F8.8.) At 1024 px the built footer top was 9812.46875 px, while the design's footer is at 0, so a press at a whole pixel drew the ring on a different pixel grid (the 1024 px ring test failed by 0.24 px). `footer-ring.spec.ts` now passes at 1440, 1024, 390 and 320 px. `footer-snap.spec.ts` checks the whole-pixel top at each width and after a resize |

Hero side effect of T21: the hero ring is the same shared component, so it now follows the design's click effect exactly (25 frames, first picture at once, restart without a second loop). The component now sizes its canvas under reduced motion, as `design/hero.html` does; the compare runs with reduced motion, so the hero compare reads 0.25% at 1440 px and 0.22% at 1024 px instead of 0.20% and 0.21% (limit 0.3%; 390 and 320 px unchanged at 0.00% and 0.11%). The built hero differs from the earlier run in about 700 pixels of the house drawing, average 15 of 255, which is how the browser draws that drawing beside a full-size canvas layer.

---

## 9. Robot check on GitHub (T1.2.5)

**`.github/workflows/check.yml`**

```yaml
name: check
on:
  pull_request:
    branches: [Final-production, main]

jobs:
  check:
    runs-on: ubuntu-latest
    timeout-minutes: 20
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run test
      - run: npx playwright install --with-deps chromium
      - run: npm run e2e
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: proof
          path: proof/
          if-no-files-found: ignore
```

Later, add one line directly below `- run: npm run e2e`, with the same indentation:

- in T3.3.1: `- run: npx playwright test tests/visual/hero.spec.ts`
- in T4.1.3, below that: `- run: npx playwright test tests/visual/footer.spec.ts`
- In the final Hero + Services audit: `- run: npx playwright test tests/visual/services.spec.ts`

**T21:** the footer compare step was documented here but was not in the workflow. It was added, directly below the hero step: `- run: npx playwright test tests/visual/footer.spec.ts`. The new footer and ring specs are under `tests/e2e`, so `npm run e2e` already runs them; no other step was added.

From T3.3.1 the comparison pictures can be downloaded from the finished check on GitHub (artifact `proof`). Before that there is no artifact; that is normal.


---

## 10. What GitHub runs (parts F2, F20 and F21)

The workflow `.github/workflows/check.yml` runs on every pull request into `Final-production` or `main`, in this order:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run test`
4. `npx playwright install --with-deps chromium`
5. `npm run e2e`
6. `npx playwright test tests/visual/hero.spec.ts` (the **hero** look check)
7. `npx playwright test tests/visual/services.spec.ts` (the **services** look check)
8. `npx playwright test tests/visual/footer.spec.ts` (the **footer** look check)
9. Uploads `proof/` as an artifact.

Checked on 7 December 2026 against `.github/workflows/check.yml`: the contact look check (`tests/visual/contact.spec.ts`) and the About look check are **not** in the workflow. The pricing comparison runs inside `npm run e2e`.

The contact and About look checks are **not** in the workflow yet. Footer and services are now in it. Adding them changes a protected file, so the AI proposes the exact new text in its report and Teja applies it.

A failing check is a blocker: fix it on the same branch with a new sub-task ID; do not merge.

---

## 11. How much to trust the tests (audit of 5 December 2026)

> **Status of this section (7 December 2026).** The audit in section 11 was made on commit `08ce526`. Pull requests #37 to #42 have changed the code since, and the numbers in 11.1 are history. Part F2 re-runs the mutation checks and F21 repeats them. Until then, treat the audit as a list of weak points to close, not as a current result.


This section is the audit. It says what was run, what it proved, and what it did not. Re-run section 11.3 when a test changes.

### 11.1 What was run, and the numbers

| Run | Commit | Result | Notes |
| --- | --- | --- | --- |
| Unit tests (`npm run test`) | `08ce526` | **172 passed, 0 failed** (22 files) | Run again in this audit |
| Typecheck | `08ce526` | Clean | Run again in this audit |
| Lint | `08ce526` | 0 errors, 1 warning (`lead-form.tsx`) | Run again in this audit |
| Browser suite, stub fonts (`npm run e2e`, in 3 shards) | `08ce526` | **191 passed, 2 failed, of 193** | The 2 failures are sandbox artefacts (see 9.4, item 9) |
| The 2 failing browser tests, real font files | `08ce526` | **5 passed, 0 failed** (in those 2 files) | Checked by hand in this audit |
| Look checks (`npm run compare`) | `08ce526` | **Not re-run in this audit** | Last recorded numbers are in PROGRESS; treat them as old |
| Real phones, Safari, screen reader | — | **Not done** | Manual, listed for Teja in the report of F20 |

**Count note.** The old docs said "192 passed, 1 failed". That was an earlier run. This audit reports the current numbers above.

**Why the static scan is not used.** A quick text scan flagged 39 tests as having no assertion. Reading them showed the assertions are inside loops or helper functions (for example `same()` and `expectSameLook()`), so the scan is wrong. Do not use a text scan as evidence. Use the mutation checks in 9.3, which test the tests.

### 11.2 Mutation checks run in this audit

A mutation check breaks the product on purpose, runs the tests, and records whether a test failed. A test that still passes after a real break is a gap.

| # | Break made on purpose | Where | Caught by | Verdict |
| --- | --- | --- | --- | --- |
| M1 | Price shown on an unconfirmed plan (`canShowPrice` always true) | `lib/pricing.ts` | 7 unit tests | **Caught** |
| M2 | About shows unverified facts | `lib/about.ts` | 2 unit tests | **Caught** |
| M3 | About allows 5 facts instead of 3 | `lib/about.ts` | 1 unit test | **Caught** |
| M4 | FAQ shows unconfirmed answers | `lib/faq.ts` | 2 unit tests | **Caught** |
| M5 | Rounding goes to the nearest ₹10 instead of down | `lib/estimate.ts` | 1 unit test | **Caught** |
| M6 | Suggested kW off by half | `lib/estimate.ts` | 1 unit test | **Caught** |
| M7 | Phone number accepts any 10 digits | `lib/lead-schema.ts` | 1 unit test | **Caught** |
| M8 | Each retry gets a new id, so duplicates would not be detected | `lib/lead-api.ts` | 2 unit tests | **Caught** |
| M9 | Services arrow keys stop at the ends instead of wrapping | `components/sections/services.tsx` | 1 browser test | **Caught** |
| M10 | Quote link with no source sends a wrong default | `lib/quote.ts` | 3 unit tests (added in F2) and a source scan of every quote link (F14) | **Caught after F2** (was MISSED); caught again in F14 |
| M11 | First electricity slab rate 1.95 changed to 1.96 | `lib/estimate.ts` | 1 unit test (added in F2) | **Caught after F2** (was MISSED) |
| M12 | Apps Script duplicate guard removed | `apps-script/Code.gs` | 1 unit test (`tests/unit/apps-script.test.ts`, added in F13) | **Caught after F13** (was not testable) |

Result after F2: 11 of 12 caught. Result after F13: 12 of 12 caught. M12 is now tested by `tests/unit/apps-script.test.ts`. Earlier result (audit of 5 December): 9 of 12.

**F13 mutation results (Apps Script, `npx vitest run tests/unit/apps-script.test.ts`).** Each change made on purpose, then the files restored from a saved copy. 18 of 18 caught:

| Guard | Result |
| --- | --- |
| Duplicate `submissionId` guard (M12) | CAUGHT |
| UUID check | CAUGHT |
| Key check | CAUGHT |
| Trap field | CAUGHT |
| Body size limit (10 KB, valid JSON with a large extra field) | CAUGHT (first run MISSED: the test sent non-JSON text, which failed for another reason; test fixed) |
| Lock (BUSY) | CAUGHT |
| Formula apostrophe | CAUGHT |
| Phone check | CAUGHT |
| Email check | CAUGHT |
| Service list | CAUGHT |
| Reply-To | CAUGHT |
| HTML escape of `&` | CAUGHT |
| Skip SENT rows in the claim | CAUGHT (first run MISSED: no test called the claim on a SENT row directly; test added) |
| Mail quota check | CAUGHT |
| FAILED after five attempts | CAUGHT |
| Stale SENDING retry | CAUGHT |
| Hand-typed rows retried | CAUGHT |
| Blank Received fallback | CAUGHT (found a real bug, see PROGRESS F13) |

### 11.3 How to re-run the mutation checks

For each row in 11.2:

1. Make the single change in the file. Save a copy first.
2. Run the test command for that area (`npx vitest run tests/unit` for M1 to M8; `npx playwright test <file> -g "<name>"` for M9).
3. Record the result line: `CAUGHT` if a test fails, `MISSED` if all pass.
4. Restore the copy. Check `git status` shows no change.

Never leave a mutation in a commit.

### 11.4 Weak points found

| # | Weak point | Why it matters | Task |
| --- | --- | --- | --- |
| 1 | The first electricity slab (up to 50 units) is never tested on its own. A change of 1 paisa in that rate passes | Wrong savings shown to a visitor | F7 (test fixed in F2; tariff source record still open) |
| 2 | The quote-link default source is not tested | Lead source data can be wrong | F14: closed (default test, source scan, browser test of every visible link) |
| 3 | No test reads `apps-script/`. The duplicate guard and the UUID check that decide whether a lead is saved once are untested on the script side | Duplicate or lost leads; this is the core promise (plan 1) | F13 (closed: `tests/unit/apps-script.test.ts`, 37 tests) |
| 4 | `tests/unit/final-content.test.ts` requires every About picture to be an `.svg` file | It contradicts decision D13 and will fail, correctly, when Teja's photos arrive | F9 (fixed in F2; file-exists check open in F9) |
| 5 | The keyboard test in `hero-acceptance.spec.ts` presses Tab 60 times and checks that some label contains "motion" or "copy". Substring matches are loose | It can pass while a control is unreachable | F3 (fixed: a real Tab press and exact labels) |
| 6 | Only the hero look check runs in GitHub's workflow. The footer, services, contact and about look checks run only where `compare` is run | A visual break in those sections can merge without a red check | F20 (proposal in the report; Teja applies `check.yml`) |
| 7 | 28 fixed waits (`waitForTimeout`) | Slow and sometimes flaky on slow machines | F20 (footer waits included; see PROGRESS F5) |
| 8 | No accessibility scanner (for example axe) | Contrast and labels are checked only by hand | F20 (proposal first; a package needs approval) |
| 9 | The sandbox's stub fonts cause 2 browser failures (console "font decode" warnings and one letter-hover check). With real fonts both pass | False red runs in a sandbox. Proof of the real-font run on GitHub is still needed | F20 |
| 10 | Helper-based tests (`same()`, `expectSameLook()`) are real but harder to read; a future editor might weaken them | Reduced trust over time | Keep `CHECKS.md` section 5 as the rule |

Strong parts, for balance: the design fingerprint guard, the style checks (each caught a real break in the audit), the lead API's secret and duplicate tests, the pricing and About rules, and the mutation checks themselves.

### 11.5 Confidence by area

| Area | Confidence | Basis |
| --- | --- | --- |
| Design files unchanged (fingerprints) | High | Hash check; protected |
| Style match: hero, services, contact, about | High for hero and About; medium for services and contact | Hero and About style checks were broken on purpose in earlier sessions and caught. Services and contact were **not** broken on purpose in this audit |
| Lead API: secrets, duplicates, retries | High | M8 caught; secret-leak test present |
| Phone and name validation | High | M7 caught |
| Pricing and About rules | High | M1, M2, M3 caught |
| FAQ rules | High | M4 caught |
| Calculator: rounding and kW | Medium | M5, M6 caught; **M11 missed** |
| Quote links | Medium-high | Values tested; source scan of every quote link and a browser test of every visible link at 1440 and 390 px (F14); M10 caught |
| Apps Script (save once, retries) | Medium | 37 unit tests in `tests/unit/apps-script.test.ts`; 18 of 18 guard mutations caught (F13). Live deploy still checked by hand |
| Browser: hero, services, contact behaviour | Medium-high | M9 caught; parity tests cover many actions |
| Look (pixels) | Medium | Passing in the last recorded runs; not re-run in this audit; only hero in CI |
| Keyboard and accessibility | Low-medium | Weak keyboard test; no automatic scanner |
| Console errors and hydration | Medium | Real-font run clean for the 2 files checked; full run with real fonts not done |
| Real phones, Safari, screen reader | **None yet** | Manual, not done |
| SEO, sitemap, privacy, analytics | **None** | Not built |

### 11.6 What "perfect" means here

No test suite proves a website is perfect. These tests prove the rules the docs state, and they catch the breaks in 11.2. The trust level above is what you can rely on today. Before a launch, the items marked Low or None must be closed or accepted by Teja in writing.

## Approved deviation 17 (F9 About hero)

- The About hero picture (`.hero-art`) has no card look: no frame, radius, shadow or background. The design draws it as a card. Teja's decision, 9 December 2026. Covered by `tests/e2e/about-pictures.spec.ts`.
- The About visual compare (`tests/visual/about.spec.ts`) hides the hero box on both pages, along with the pictures and the rain.
- Every About picture is not draggable or selectable and shows the not-allowed cursor (Teja's request, 9 December 2026).

## F21 part 3 (12 December 2026): protected files changed with Teja's yes

Teja approved these changes on 12 December 2026, after the recommendations in PROGRESS "F21 part 3". Each is recorded here so the freeze rule (AGENTS, CHECKS) stays true.

| File | Change | Why |
| --- | --- | --- |
| `tests/visual/compare.ts` | Size checked before pixels (width exact, height ±1 px). Fixed waits (1000 ms, 600 ms) replaced by `whenStill`. Font helper moved to `tests/helpers/fonts.ts` | R-01, R-02, R-10 |
| `tests/visual/services.spec.ts` | One test per section (`start`, `services`), same widths and services | R-07 |
| `tests/e2e/footer.spec.ts` | Test "only the letters of the word react" removed (duplicate of `footer-behaviour.spec.ts`) | E-A13 |
| `tests/helpers/ring.ts` | Imports and re-exports `siteFonts` from `tests/helpers/fonts.ts` | R-10 |
| `tests/visual/footer-sizes.spec.ts` | New file added in F21 part 2 and not in this table until F22. Checks that the footer is a whole-pixel size at 1440, 1024, 390 and 320 px before comparing pixels, with no tolerance | F21 R-01 and R-05 decisions, Teja, 12 December 2026. A stronger check is allowed by AGENTS line 71 |

New helper: `tests/helpers/fonts.ts`. Still unchanged on purpose (Teja's decision): `tests/visual/hero.spec.ts` (R-03), `tests/shots/shots.spec.ts` (R-08), `tests/e2e/controls.spec.ts` (skip kept; a new test `styleguide-served.spec.ts` checks the page exists).

Results after these changes: unit 415, browser 399, look checks 86, all passed.


## F22 (13 December 2026): protected-file changes approved by Teja

Teja answered the F22 decision "approve the listed fixes" on 13 December 2026. Only the changes below are approved. Each is recorded here so the freeze rule (AGENTS, CHECKS) stays true.

| File | Change | Why |
| --- | --- | --- |
| `tests/unit/popup-config.test.ts` | Rewritten: the test sets `NEXT_PUBLIC_POPUP_ENABLED` to `true`, `false` and unset, reloads `content/site.ts` and checks the real `POPUP.enabled`. Four tests instead of one. The old test compared the file with the same expression it contains. | T1-15: the old test could not detect a hard-coded wrong switch. Mutation check: with `enabled: true` hard-coded, three of four tests fail |
| `.github/workflows/check.yml` | `actions/setup-node` `node-version` changed from 24 to 22, to match `netlify.toml` (`NODE_VERSION = "22"`) and the local setup | Teja's answer on 13 December 2026: Node 22 everywhere (F-12, E-68). Checked: Next 16 needs Node 20.9 or later |
| `playwright.config.ts` | `NEXT_PUBLIC_POPUP_ENABLED=true` moved from the POSIX inline prefix of the `webServer` command into the `env` option. The command is now `npm run build && npx next start -p 3100`. | F-11: the inline prefix fails under Windows `cmd.exe`, which Playwright uses for `shell: true` |

Verified: `tests/e2e/smoke.spec.ts` and `tests/e2e/popup.spec.ts` on chromium pass (18 of 18) with the new setup. `tests/unit/popup-config.test.ts`: 4 of 4 pass, and fails when the switch is hard-coded.

Note (F22 fix 5): the popup test now has four cases, so the unit total is 418 tests in 40 files (it was 415).

**F22 change (13 December 2026).** On Teja's instruction the loan point "Low-interest loans, around 7%, with no collateral, for systems up to 3 kW" was removed from `design/pricing.html`, `content/solar.ts`, and `tests/unit/calculator-gates.test.ts` (now asserts the text is absent). The fingerprint in `tests/unit/design.test.ts` for `design/pricing.html` was updated to match. Unit: 418 passed.

**F22 protected-file decisions (Teja, 13 December 2026).** Teja said to follow the recommendation for each protected item. The recorded decision for each:

- `playwright.config.ts` (E-63, `storageState` and the popup environment, earlier commits): approved and recorded here.
- `.github/workflows/check.yml` About look-check step (E-64, earlier commit): approved and recorded here.
- `tests/visual/hero.spec.ts` F16.1 change (E-65, earlier commit): approved and recorded here.
- `.github/workflows/check.yml` `actions/upload-artifact@v4` (F-06): kept at v4. It still runs; no change.
- `.github/workflows/check.yml` read-only permissions (F-07): added `permissions: contents: read` at the top. Validated by parsing the YAML.
- `design/about.html`, `design/footer.html`, `design/contact.html` reference details (F-08, F-09, F-10): not changed. These are approved reference files; they stay as they are.
- `.env.example` (F-13): `NEXT_PUBLIC_POPUP_ENABLED=` added (names only). `tests/unit/no-secrets.test.ts` now expects the seven names exactly, and scans every tracked text file, including `design/`, with no try/catch that hides read errors (T1-16, T1-17, T1-18).

**F22 test removals and deviation (Teja, 13 December 2026).** Teja approved the removals in writing in chat. Removed: T1-05, T1-06, T1-07, T1-08, T1-22, T1-28 (duplicate unit checks; the remaining test covers each rule), T2-03 and T2-17 (the `test.skip` on a 404 is gone, so a missing page now fails), T2-04 (duplicate 320 px copyright test), T2-06 (`tests/e2e/mobile-menu.spec.ts` deleted; `header.spec.ts` covers the same behaviour at 390 px), T2-10 and T2-18 (`console.log` leftovers), T2-11 (duplicate per-tab link block), and C-21 (unused `deep` variant and `sm` size; `buttonVariants` no longer exported). Approved deviation: in `tests/e2e/pricing-design-parity.spec.ts` the calculator's government panel as a whole is not compared (the design stretches it, the built page does not); its parts are compared at every width. Design reference unchanged.
