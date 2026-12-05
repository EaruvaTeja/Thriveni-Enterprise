# CHECKS.md: the automatic checks and how to add one

**Version 4.0 (final), 5 December 2026.** Nothing is frozen at the start. Test audit: section 9. Describes the checks that exist in the repo now, which files are protected, and the pattern for a new section check. The setup code of v3 (Tailwind, fonts, base styles, shots, the first design guard) is merged and is in git history at `08ce526`; copy from the repo, not from this file.

---

## 1. Which checks exist

| Check | Command | What it proves | File |
| --- | --- | --- | --- |
| Design guard | `npm run test` | The six files in `design/` are unchanged | `tests/unit/design.test.ts` |
| Style check, hero | `npm run test` | Every CSS declaration of `design/hero.html` exists in the built hero styles with the same value | `tests/unit/hero-style.test.ts` |
| Style check, services | `npm run test` | Same, for `design/services.html` and `components/v4/te4.css` | `tests/unit/services-style.test.ts` |
| Style check, contact | `npm run test` | Same, for `design/contact.html` | `tests/unit/contact-style.test.ts` |
| Style check, about | `npm run test` | Same, for `design/about.html` (only if merged; see PROGRESS F9) | `tests/unit/about-style.test.ts` |
| Behaviour check, hero | `npm run e2e` | The design file and the built hero get the same actions, and the result is the same. Every part sits within 1 px of the design at four widths | `tests/e2e/hero-design-parity.spec.ts` |
| Behaviour check, services | `npm run e2e` | Same, for services | `tests/e2e/services-design-parity.spec.ts` |
| Behaviour check, contact | `npm run e2e` | Same, for contact (form states, focus, thank-you) | `tests/e2e/contact-design-parity.spec.ts` |
| Pixel check | `npm run compare` | The design and the built section, screenshotted at 1440, 1024, 390 and 320 px, differ by no more than **0.3 %** of pixels | `tests/visual/hero.spec.ts`, `footer.spec.ts`, `services.spec.ts`, `contact.spec.ts` |
| Pictures | `npm run shots` | Writes pictures to `proof/` for a human to look at | `tests/shots/shots.spec.ts` |
| Other behaviour | `npm run e2e` | Links, ids, controls, menu, forms, calculator, pricing, floating buttons, sideways scrolling | `tests/e2e/*.spec.ts` |

Counts are printed by each command. Quote the printed line in the proof (for example `172 passed`).

---

## 2. Protected files

These may not be changed, skipped, deleted or loosened, except for the edits `AGENTS.md` allows:

- Everything in `design/`.
- `tests/unit/design.test.ts`, `tests/e2e/smoke.spec.ts`, `tests/e2e/controls.spec.ts`, `tests/e2e/links.spec.ts`, `tests/e2e/ids.spec.ts`.
- Everything in `tests/shots/` and `tests/visual/` (including `compare.ts`).
- `playwright.config.ts`, `vitest.config.mjs`, `postcss.config.mjs`, `.github/workflows/check.yml`.

Any failure in a protected file means the **site** is wrong, not the test. Fix the site. If you believe the test is wrong, do not change it silently: say why in the report and, if the change is needed, make it in its own commit with the reason in the commit message.

---

## 3. The comparison helpers (`tests/visual/compare.ts`)

| Helper | What it does |
| --- | --- |
| `WIDTHS` | `[1440, 1024, 390, 320]`. Every look check runs at these four widths |
| `openBoth(design, built, file, width)` | Opens the design file and the built page at the same width, with reduced motion on, and gives the design page the **site's own font files**. Without it the design falls back to another font and the check fails |
| `settle(...pages)` | Makes both pages lay out again after a style is added |
| `visibleControls(page, within)` | The names of the links and buttons a visitor can see in the top part of the page. Used for a soft check of links |
| `expectSameLook(designPng, builtPng, name, scratch, info)` | Compares two pictures pixel by pixel. A pixel counts as different when a colour channel differs by more than 10. Prints the percentage. Fails above **0.3 %**. Saves three pictures to `proof/compare/`: design, built, difference |

Rules:

- The limit (0.3 %) is never raised.
- A check may hide a part that is **not** the section (for example the site's sticky header or a picture that is not yet in the repo). It may not hide a part of the section.
- When a check fails, open the `3-difference` picture and say what you see before changing anything.

---

## 4. How to write a style check (the pattern)

Each style check does the same thing: read the design's `<style>` block, read the built stylesheet, compare every declaration.

1. Read the design file with `fs.readFileSync`. Pull out the text between `<style>` and `</style>`.
2. Read the built file (for example `components/v4/te4.css`).
3. Parse both with `postcss`. For each rule, store its selector and its declarations.
4. Normalise both sides the same way: remove the scope prefix (`.te4`, `:where(.hero, .navbar)`), collapse spaces, lower-case values, write `0.5` as `.5`.
5. For every declaration in the design, the built side must have the same rule (same selector) with the same declaration and value.
6. Keep an explicit list of differences that are **allowed**, each with its reason in a comment (for example "the design relies on the browser's bold"). Keep the list short. When a difference is fixed, remove its entry in the same commit.
7. Add a test that proves the check works: take a value that is in the design, change it in a copy of the built styles in memory, and check that the comparison reports it.

The existing files (`hero-style.test.ts`, `services-style.test.ts`, `contact-style.test.ts`, `about-style.test.ts`) are the working examples. Copy one, do not write a new one from nothing.

---

## 5. How to write a behaviour check (the pattern)

1. Open the design file and the built page in two pages of the same browser context. Block the outside font requests in both; the design gets the site's fonts through `openBoth`.
2. Do the same actions on both: click, hover, key press, resize.
3. Compare **what a visitor sees**: which element is open or pressed, the text shown, the layout boxes (within 1 px), the focus.
4. Do not compare timing. Where the design and the site use timers that run at different moments, wait for the state to settle, then compare the state.
5. A check for a behaviour the design does **not** have is not allowed. A check for a difference that is in PLAN 7.3 must say so.

Examples: `hero-design-parity.spec.ts`, `contact-design-parity.spec.ts`.

---

## 6. How to prove a check works

For each new check, before the sub-task is ticked:

1. Break the feature on purpose (for example change one value in the built styles, or change a width in the component).
2. Run the check and show that it fails, with the line that names the difference.
3. Restore the feature and show that it passes.
4. Write the three results in the proof line.

For the files in section 2, the AI proves the guard works (break, run, see it fail, restore) and reports the result.

---

## 7. The sandbox and fonts

A sandbox that cannot reach Google Fonts cannot match the real page. To run the look checks the way GitHub does:

- Copy the site's font files (the same files `next/font` loads) into `public/` for the sandbox run only, and map them to the same family names in a stylesheet.
- Do **not** commit those files or that stylesheet. Remove them before the commit and check `git status`.
- Report in the proof that the run used sandbox fonts.

On GitHub and on Netlify the real fonts load and no stand-in is needed.

---

## 8. What GitHub runs (parts F2 and F20)

The workflow `.github/workflows/check.yml` runs on every pull request into `Final-production` or `main`, in this order:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run test`
4. `npx playwright install --with-deps chromium`
5. `npm run e2e`
6. `npx playwright test tests/visual/hero.spec.ts` (the **hero** look check only)
7. Uploads `proof/` as an artifact.

The footer, services, contact and about look checks are **not** in the workflow yet. They run only where `npm run compare` is run. Adding them changes a protected file, so the AI proposes the exact new text in its report and Teja applies it.

A failing check is a blocker: fix it on the same branch with a new sub-task ID; do not merge.

---

## 9. How much to trust the tests (audit of 5 December 2026)

This section is the audit. It says what was run, what it proved, and what it did not. Re-run section 9.3 when a test changes.

### 9.1 What was run, and the numbers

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

### 9.2 Mutation checks run in this audit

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
| M10 | Quote link with no source sends a wrong default | `lib/quote.ts` | none | **MISSED** |
| M11 | First electricity slab rate 1.95 changed to 1.96 | `lib/estimate.ts` | none | **MISSED** |
| M12 | Apps Script duplicate guard removed | `apps-script/Code.gs` | no test reads this file | **Not testable today** |

Result: 9 of 12 caught. The three misses are real gaps, each with a part (F14, F7, F13).

### 9.3 How to re-run the mutation checks

For each row in 9.2:

1. Make the single change in the file. Save a copy first.
2. Run the test command for that area (`npx vitest run tests/unit` for M1 to M8; `npx playwright test <file> -g "<name>"` for M9).
3. Record the result line: `CAUGHT` if a test fails, `MISSED` if all pass.
4. Restore the copy. Check `git status` shows no change.

Never leave a mutation in a commit.

### 9.4 Weak points found

| # | Weak point | Why it matters | Task |
| --- | --- | --- | --- |
| 1 | The first electricity slab (up to 50 units) is never tested on its own. A change of 1 paisa in that rate passes | Wrong savings shown to a visitor | F7 |
| 2 | The quote-link default source is not tested | Lead source data can be wrong | F14 |
| 3 | No test reads `apps-script/`. The duplicate guard and the UUID check that decide whether a lead is saved once are untested on the script side | Duplicate or lost leads; this is the core promise (plan 1) | F13 |
| 4 | `tests/unit/final-content.test.ts` requires every About picture to be an `.svg` file | It contradicts decision D13 and will fail, correctly, when Teja's photos arrive | F9 |
| 5 | The keyboard test in `hero-acceptance.spec.ts` presses Tab 60 times and checks that some label contains "motion" or "copy". Substring matches are loose | It can pass while a control is unreachable | F20 |
| 6 | Only the hero look check runs in GitHub's workflow. The footer, services, contact and about look checks run only where `compare` is run | A visual break in those sections can merge without a red check | F20 (proposal in the report; Teja applies `check.yml`) |
| 7 | 28 fixed waits (`waitForTimeout`) | Slow and sometimes flaky on slow machines | F20 |
| 8 | No accessibility scanner (for example axe) | Contrast and labels are checked only by hand | F20 (proposal first; a package needs approval) |
| 9 | The sandbox's stub fonts cause 2 browser failures (console "font decode" warnings and one letter-hover check). With real fonts both pass | False red runs in a sandbox. Proof of the real-font run on GitHub is still needed | F20 |
| 10 | Helper-based tests (`same()`, `expectSameLook()`) are real but harder to read; a future editor might weaken them | Reduced trust over time | Keep `CHECKS.md` section 5 as the rule |

Strong parts, for balance: the design fingerprint guard, the style checks (each caught a real break in the audit), the lead API's secret and duplicate tests, the pricing and About rules, and the mutation checks themselves.

### 9.5 Confidence by area

| Area | Confidence | Basis |
| --- | --- | --- |
| Design files unchanged (fingerprints) | High | Hash check; protected |
| Style match: hero, services, contact, about | High for hero and About; medium for services and contact | Hero and About style checks were broken on purpose in earlier sessions and caught. Services and contact were **not** broken on purpose in this audit |
| Lead API: secrets, duplicates, retries | High | M8 caught; secret-leak test present |
| Phone and name validation | High | M7 caught |
| Pricing and About rules | High | M1, M2, M3 caught |
| FAQ rules | High | M4 caught |
| Calculator: rounding and kW | Medium | M5, M6 caught; **M11 missed** |
| Quote links | Medium | Values tested; **M10 missed** |
| Apps Script (save once, retries) | **Low** | No automated test |
| Browser: hero, services, contact behaviour | Medium-high | M9 caught; parity tests cover many actions |
| Look (pixels) | Medium | Passing in the last recorded runs; not re-run in this audit; only hero in CI |
| Keyboard and accessibility | Low-medium | Weak keyboard test; no automatic scanner |
| Console errors and hydration | Medium | Real-font run clean for the 2 files checked; full run with real fonts not done |
| Real phones, Safari, screen reader | **None yet** | Manual, not done |
| SEO, sitemap, privacy, analytics | **None** | Not built |

### 9.6 What "perfect" means here

No test suite proves a website is perfect. These tests prove the rules the docs state, and they catch the breaks in 9.2. The trust level above is what you can rely on today. Before a launch, the items marked Low or None must be closed or accepted by Teja in writing.
