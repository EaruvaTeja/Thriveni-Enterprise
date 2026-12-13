# F22 repo review ledger

Every tracked file (git ls-files at 7babe39, 241 files) with its review result. Finding IDs are listed in the findings register.

| File | Lines | Result |
|---|---|---|
| `.env.example` | 6 | F-13 |
| `.github/workflows/check.yml` | 32 | F-06, F-07 |
| `.gitignore` | 35 | F-14 |
| `AGENTS.md` | 176 | F-03 |
| `Docs/CHECKS.md` | 999 | E-63, E-64, E-65, E-66, E-67 |
| `Docs/DEVELOPER.md` | 864 | E-68, E-69, E-70, E-71 |
| `Docs/DOCS-REVIEW-V5.md` | 104 | E-72 |
| `Docs/F22-REVIEW.md` | 248 | OK (this ledger; updated in each F22 commit) |
| `Docs/HANDOVER.md` | 795 | E-58, E-59, E-60, E-61, E-62 |
| `Docs/PLAN.md` | 1982 | E-01, E-02, E-03, E-04, E-05, E-06, E-07, E-08, E-09, E-10, E-11, E-12, E-13, E-14, E-15, E-16, E-17, E-18, E-19, E-20, E-21, E-22, E-23, E-24, E-25, E-26, E-27, E-28, E-29, E-30 |
| `Docs/PROGRESS.md` | 1531 | E-31, E-32, E-33, E-34, E-35, E-36, E-37, E-38, E-39, E-40, E-41, E-42, E-43, E-44, E-45, E-46, E-47, E-48, E-49, E-50, E-51, E-52, E-53, E-54, E-55, E-56, E-57 |
| `Docs/REVIEW-2026-11-28.md` | 56 | OK |
| `Docs/official-sources/MNRE_PM_Surya_Ghar_Guidelines.pdf` | binary | OK |
| `Docs/official-sources/TGERC_Tariff_Schedule_FY_2026-27.pdf` | binary | OK |
| `Docs/research/telangana-solar-verification-2026-12-08.md` | 157 | E-73 |
| `README.md` | 60 | F-04, F-05 |
| `app/api/lead/route.ts` | 20 | A-01 |
| `app/apple-icon.png` | binary | OK |
| `app/documents/[file]/route.ts` | 25 | OK |
| `app/favicon.ico` | binary | OK |
| `app/globals.css` | 125 | A-02 |
| `app/icon.svg` | 7 | OK |
| `app/layout.tsx` | 60 | OK |
| `app/manifest.ts` | 17 | OK |
| `app/not-found.tsx` | 42 | A-03 |
| `app/opengraph-image.alt.txt` | 0 | OK |
| `app/opengraph-image.png` | binary | OK |
| `app/page.tsx` | 39 | A-04 |
| `app/privacy/page.tsx` | 55 | OK |
| `app/robots.ts` | 12 | OK |
| `app/sitemap.ts` | 10 | OK |
| `app/styleguide/page.tsx` | 184 | A-05, A-06, A-07 |
| `app/twitter-image.alt.txt` | 0 | OK |
| `app/twitter-image.png` | binary | OK |
| `apps-script/Art.gs` | 30 | D-18 |
| `apps-script/Code.gs` | 188 | D-10, D-11, D-12, D-13, D-14 |
| `apps-script/Email.gs` | 400 | D-15, D-16, D-17 |
| `apps-script/Setup.gs` | 45 | OK |
| `apps-script/appsscript.json` | 15 | OK |
| `apps-script/email-art/art.html` | 29 | OK |
| `apps-script/email-art/header.html` | 26 | OK |
| `components/analytics/clicks.tsx` | 24 | OK |
| `components/analytics/loader.tsx` | 16 | OK |
| `components/effects/click-ring.tsx` | 127 | OK |
| `components/effects/footer-snap.tsx` | 39 | OK |
| `components/effects/quote-listener.tsx` | 12 | OK |
| `components/floating/floating-buttons.tsx` | 80 | B-03, B-04 |
| `components/floating/floating.css` | 43 | B-01, B-02 |
| `components/footer/ascii-wordmark.tsx` | 389 | B-05 |
| `components/footer/footer.css` | 105 | OK |
| `components/footer/site-footer.tsx` | 54 | OK |
| `components/hero/contour-map.tsx` | 19 | OK |
| `components/hero/hero-header.tsx` | 184 | OK |
| `components/hero/hero-motion.tsx` | 196 | OK |
| `components/hero/hero.css` | 190 | OK |
| `components/hero/hero.tsx` | 137 | B-07, B-08 |
| `components/hero/house-drawing.tsx` | 29 | OK |
| `components/hero/map-cuts.tsx` | 105 | OK |
| `components/layout/legal.css` | 15 | OK |
| `components/layout/section.tsx` | 42 | OK |
| `components/layout/site-header.tsx` | 51 | B-10 |
| `components/lead/lead-form.tsx` | 385 | B-09 |
| `components/lead/popup.css` | 37 | B-12 |
| `components/lead/popup.tsx` | 197 | B-06 |
| `components/lead/turnstile.tsx` | 131 | B-11 |
| `components/sections/about.tsx` | 173 | OK |
| `components/sections/calculator.tsx` | 456 | C-01, C-02, C-03, C-04 |
| `components/sections/contact.tsx` | 41 | OK |
| `components/sections/faq.tsx` | 65 | C-05, C-06 |
| `components/sections/pricing.css` | 22 | C-07 |
| `components/sections/pricing.tsx` | 140 | C-08 |
| `components/sections/quote-sheet.tsx` | 150 | C-09, C-10 |
| `components/sections/reviews.tsx` | 40 | OK |
| `components/sections/sections.tsx` | 48 | C-11 |
| `components/sections/services.tsx` | 233 | C-12 |
| `components/sections/work-grid.tsx` | 146 | C-13, C-14 |
| `components/sections/work.tsx` | 20 | C-15 |
| `components/ui/button.tsx` | 42 | C-21 |
| `components/ui/input.tsx` | 34 | C-16 |
| `components/ui/leader-line.tsx` | 16 | OK |
| `components/ui/tabs.tsx` | 77 | C-20 |
| `components/ui/text-control.tsx` | 21 | OK |
| `components/ui/textarea.tsx` | 33 | C-17 |
| `components/v4/ascii-rain.tsx` | 106 | OK |
| `components/v4/icons.tsx` | 60 | OK |
| `components/v4/te4.css` | 581 | C-22, C-23, C-24, C-25 |
| `components/v4/topic-select.tsx` | 76 | C-18, C-19 |
| `components/v4/use-media.ts` | 20 | OK |
| `content/about.ts` | 59 | D-05 |
| `content/documents/pm-surya-ghar-guidelines.pdf` | binary | OK |
| `content/documents/tgerc-tariff-fy-2026-27.pdf` | binary | OK |
| `content/faq.ts` | 47 | D-03, D-04 |
| `content/pricing.ts` | 166 | OK |
| `content/privacy.ts` | 161 | D-07 |
| `content/reviews.ts` | 14 | OK |
| `content/services.ts` | 127 | D-08 |
| `content/site.ts` | 38 | D-06 |
| `content/solar.ts` | 92 | D-01, D-02, D-09 |
| `content/work.ts` | 17 | OK |
| `design/about.html` | 206 | F-08 |
| `design/contact.html` | 296 | F-10 |
| `design/footer.html` | 333 | F-09 |
| `design/hero.html` | 453 | OK |
| `design/pricing.html` | 338 | OK |
| `design/services.html` | 171 | OK |
| `eslint.config.mjs` | 10 | F-15 |
| `lib/about.ts` | 10 | OK |
| `lib/analytics.ts` | 39 | OK |
| `lib/contour.ts` | 89 | A-15 |
| `lib/documents.ts` | 41 | A-16 |
| `lib/estimate.ts` | 188 | A-08, A-09, A-10 |
| `lib/faq.ts` | 19 | OK |
| `lib/iso.ts` | 327 | A-11 |
| `lib/lead-api.ts` | 136 | A-12 |
| `lib/lead-form.ts` | 114 | OK |
| `lib/lead-schema.ts` | 67 | A-13, A-14 |
| `lib/popup.ts` | 73 | OK |
| `lib/prices.ts` | 8 | OK |
| `lib/pricing.ts` | 31 | A-19 |
| `lib/quote.ts` | 48 | A-17, A-18 |
| `lib/reviews.ts` | 21 | OK |
| `lib/seo.ts` | 26 | OK |
| `lib/site-context.ts` | 5 | OK |
| `lib/site-url.ts` | 18 | OK |
| `lib/turnstile.ts` | 31 | A-20 |
| `lib/utils.ts` | 6 | OK |
| `lib/work.ts` | 18 | OK |
| `netlify.toml` | 14 | F-12 |
| `next-env.d.ts` | 7 | OK |
| `next.config.ts` | 83 | F-02 |
| `opencode.jsonc` | 18 | OK |
| `package-lock.json` | 7665 | OK |
| `package.json` | 41 | F-01 |
| `playwright.config.ts` | 33 | F-11 |
| `postcss.config.mjs` | 2 | OK |
| `public/images/about-accounts.jpg` | binary | OK |
| `public/images/about-build.jpg` | binary | OK |
| `public/images/about-hero.jpg` | binary | OK |
| `public/images/about-plans.jpg` | binary | OK |
| `tests/e2e/about-pictures.spec.ts` | 90 | OK |
| `tests/e2e/about-rain.spec.ts` | 44 | OK |
| `tests/e2e/about.spec.ts` | 41 | T2-01 |
| `tests/e2e/accessibility.spec.ts` | 17 | OK |
| `tests/e2e/brand-assets.spec.ts` | 69 | OK |
| `tests/e2e/calculator-connection-load.spec.ts` | 253 | T2-02 |
| `tests/e2e/calculator.spec.ts` | 153 | OK |
| `tests/e2e/contact-design-parity.spec.ts` | 332 | OK |
| `tests/e2e/controls.spec.ts` | 13 | T2-03 |
| `tests/e2e/documents.spec.ts` | 45 | OK |
| `tests/e2e/faq.spec.ts` | 56 | OK |
| `tests/e2e/final-designs.spec.ts` | 97 | OK |
| `tests/e2e/floating-buttons.spec.ts` | 76 | T2-04 |
| `tests/e2e/floating-icons-layout.spec.ts` | 154 | OK |
| `tests/e2e/footer-behaviour.spec.ts` | 391 | OK |
| `tests/e2e/footer-design-parity.spec.ts` | 236 | OK |
| `tests/e2e/footer-ring.spec.ts` | 142 | OK |
| `tests/e2e/footer-snap.spec.ts` | 38 | OK |
| `tests/e2e/footer.spec.ts` | 14 | OK |
| `tests/e2e/header.spec.ts` | 97 | T2-05 |
| `tests/e2e/hero-acceptance.spec.ts` | 44 | OK |
| `tests/e2e/hero-design-parity.spec.ts` | 492 | OK |
| `tests/e2e/hero-ring.spec.ts` | 120 | OK |
| `tests/e2e/hero.spec.ts` | 135 | OK |
| `tests/e2e/ids.spec.ts` | 13 | OK |
| `tests/e2e/keyboard-pass.spec.ts` | 93 | OK |
| `tests/e2e/lead-form.spec.ts` | 271 | OK |
| `tests/e2e/links.spec.ts` | 13 | OK |
| `tests/e2e/mobile-menu.spec.ts` | 39 | T2-06 |
| `tests/e2e/no-sideways-scroll.spec.ts` | 23 | OK |
| `tests/e2e/popup.spec.ts` | 237 | T2-07 |
| `tests/e2e/pricing-card-style.spec.ts` | 87 | T2-09 |
| `tests/e2e/pricing-design-parity.spec.ts` | 513 | T2-10 |
| `tests/e2e/pricing-final.spec.ts` | 140 | T2-11 |
| `tests/e2e/pricing.spec.ts` | 55 | OK |
| `tests/e2e/quote-links.spec.ts` | 109 | T2-08 |
| `tests/e2e/quote-sheet.spec.ts` | 37 | OK |
| `tests/e2e/quote.spec.ts` | 31 | OK |
| `tests/e2e/reviews.spec.ts` | 22 | OK |
| `tests/e2e/sections.spec.ts` | 36 | OK |
| `tests/e2e/seo.spec.ts` | 160 | T2-12, T2-13, T2-15 |
| `tests/e2e/services-design-parity.spec.ts` | 219 | OK |
| `tests/e2e/services.spec.ts` | 162 | OK |
| `tests/e2e/smoke.spec.ts` | 37 | OK |
| `tests/e2e/sticky-header.spec.ts` | 57 | OK |
| `tests/e2e/styleguide-served.spec.ts` | 8 | OK |
| `tests/e2e/work.spec.ts` | 40 | OK |
| `tests/helpers/apps-script.ts` | 203 | T1-01 |
| `tests/helpers/contact.ts` | 178 | OK |
| `tests/helpers/fonts.ts` | 24 | OK |
| `tests/helpers/hero.ts` | 29 | OK |
| `tests/helpers/popup-shown-storage.json` | 9 | OK |
| `tests/helpers/ring.ts` | 70 | OK |
| `tests/shots/shots.spec.ts` | 18 | T2-17 |
| `tests/unit/about-files.test.ts` | 32 | T1-02, T1-03 |
| `tests/unit/about.test.ts` | 23 | OK |
| `tests/unit/apps-script.test.ts` | 372 | T1-04 |
| `tests/unit/calculator-gates.test.ts` | 240 | T1-05 |
| `tests/unit/contact-style.test.ts` | 101 | OK |
| `tests/unit/contour.test.ts` | 25 | OK |
| `tests/unit/design.test.ts` | 22 | OK |
| `tests/unit/documents.test.ts` | 86 | OK |
| `tests/unit/estimate.test.ts` | 332 | T1-06, T1-07, T1-14 |
| `tests/unit/faq-section.test.ts` | 86 | OK |
| `tests/unit/faq.test.ts` | 32 | OK |
| `tests/unit/final-content.test.ts` | 96 | T1-10, T1-11 |
| `tests/unit/footer-style.test.ts` | 166 | T1-12 |
| `tests/unit/footer-year.test.ts` | 43 | OK |
| `tests/unit/hero-style.test.ts` | 111 | T1-13 |
| `tests/unit/iso.test.ts` | 91 | OK |
| `tests/unit/layer.test.ts` | 23 | T1-09 |
| `tests/unit/lead-api.test.ts` | 229 | T1-08 |
| `tests/unit/lead-form.test.ts` | 86 | T1-19, T1-20, T1-22 |
| `tests/unit/lead-schema.test.ts` | 166 | T1-21 |
| `tests/unit/no-secrets.test.ts` | 42 | T1-16, T1-17, T1-18 |
| `tests/unit/popup-config.test.ts` | 11 | T1-15 |
| `tests/unit/popup.test.ts` | 94 | OK |
| `tests/unit/pricing-content-parity.test.ts` | 99 | T1-27 |
| `tests/unit/pricing-format.test.ts` | 58 | OK |
| `tests/unit/pricing-section.test.ts` | 124 | OK |
| `tests/unit/pricing-style.test.ts` | 97 | T1-25, T1-26 |
| `tests/unit/pricing.test.ts` | 57 | T1-23, T1-24 |
| `tests/unit/quote.test.ts` | 64 | OK |
| `tests/unit/reviews-section.test.ts` | 70 | OK |
| `tests/unit/reviews.test.ts` | 35 | OK |
| `tests/unit/roof.test.ts` | 33 | OK |
| `tests/unit/seo-analytics.test.ts` | 107 | OK |
| `tests/unit/services-style.test.ts` | 89 | T1-29 |
| `tests/unit/services.test.ts` | 32 | OK |
| `tests/unit/site-url.test.ts` | 25 | OK |
| `tests/unit/tariff-oracle.test.ts` | 173 | T1-28 |
| `tests/unit/turnstile-wiring.test.ts` | 36 | OK |
| `tests/unit/work-section.test.ts` | 75 | OK |
| `tests/unit/work.test.ts` | 28 | OK |
| `tests/visual/about.spec.ts` | 56 | OK |
| `tests/visual/compare.ts` | 126 | T2-18 |
| `tests/visual/contact.spec.ts` | 65 | T2-19 |
| `tests/visual/footer-sizes.spec.ts` | 63 | T2-20, T2-21 |
| `tests/visual/footer.spec.ts` | 82 | T2-16 |
| `tests/visual/hero.spec.ts` | 62 | OK |
| `tests/visual/services.spec.ts` | 58 | OK |
| `tsconfig.json` | 42 | OK |
| `vitest.config.mjs` | 7 | OK |

## Status (13 December 2026)

**F22 is not production ready.** The gate (PLAN 24.4 and 25) needs zero open findings. This register has 217 findings: 124 fixed, 93 open. The 93 open items need Teja's decision or a protected-file approval, or are minor and not yet changed.

### Evidence on `task/F22-repo-review` at 9d8cbf1

| Check | Result |
|---|---|
| Review coverage | 242 ledger rows, pending 0 (every file in `git ls-files` at 7babe39, plus this ledger) |
| `npx tsc --noEmit` | pass |
| `npx eslint app lib components` | 0 errors; 1 warning (R13 `watch()` in lead-form.tsx, accepted before F22) |
| `npx vitest run` | 40 files, 418 tests passed |
| `npx playwright test tests/e2e --project=chromium` | 399 passed (14.6 min) |
| `npx playwright test tests/visual` | 86 passed |
| Mutation check (`scratchpad/mutate.py`, 12 mutations) | 12 of 12 caught; files restored |
| `npm audit` | 0 vulnerabilities (before: 1 critical, 1 low, dev dependencies) |
| Production-context build (`CONTEXT=production`) | /styleguide 404; / and /privacy 200 |
| Normal build | /styleguide 200 |

The full e2e and visual runs were on 9d8cbf1. Fixes in the code commits were verified by their focused runs and by the final full run.

### Commits on the branch (22 ahead of origin/Final-production 7babe39)

| Commit | What |
|---|---|
| `f62a65e` to `9c19cb3`, ledger commits | Review ledger and register; generated per file |
| `ffb13ec` | Fix 1: unused `React` imports removed |
| `ad1f6ae` | Fix 2: /styleguide blocked on production (A-05) |
| `42c1751` | Fix 3: unused CSS tokens removed; `.netlify/` ignored |
| `73c7cd9` | Fix 4: Playwright webServer runs with `NEXT_PUBLIC_POPUP_ENABLED` (F-11, protected, approved) |
| `d15bdb9` | Fix 5: popup-config unit test rewritten (T1-15, protected, approved) |
| `3aea71a` | Fix 6: Node 22 everywhere (F-12; protected CI file, approved) |
| `e80a94c` | Fix 7: `npm audit fix`; `lucide-react` removed (F-01) |
| `61e2650` | Docs 1: PLAN corrections |
| `c7a01bb` | Docs 2: PROGRESS and PLAN corrections |
| `254e717` | Docs 3: HANDOVER, DEVELOPER, README, AGENTS |
| `ee8c764` | Docs 4: CHECKS, research note |
| `3f4d97a`, `87da583` | Fix 8: safe component fixes (`87da583` holds the lib/work.ts change that was left out of `3f4d97a`) |
| `a390b7b` | Fix 9: API, lib and quote fixes |
| `9d8cbf1` | Fix 10: Apps Script and content comments and dead code |

Commit message corrections, recorded here and not rewritten: `dec52e0` says "123 of 241" (the true count then was 78 of 241); `d15bdb9` says the unit count was unchanged (it went from 415 to 418); `3aea71a` says the YAML "parses" (only the text was checked).

### Apps Script redeploy

Fix 10 changed `apps-script/Email.gs` and `apps-script/Code.gs` (D-10, D-12, D-13, D-15, D-17, D-18). The live script is not changed until Teja redeploys it.

### Decisions needed from Teja before the gate can be met

1. **Retention (D-14, D-07, E-29).** The privacy page promises 24 months. Teja to give the real practice text, or approve a deletion routine.
2. **Confirm markers (D-05, D-06).** `[CONFIRM]` in content/about.ts:21 (wording) and content/site.ts:10 (WhatsApp number).
3. **Loan wording (D-01).** "Low-interest loans, around 7%, with no collateral" comes from the approved design and is pinned by a protected test. Keep it or source it.
4. **Net-metering and tariff sources (E-73, E-74, E-76).** Add the order PDFs to `Docs/official-sources/` or mark them not verified in the research note.
5. **Protected-change approvals (E-63, E-64, E-65, F-13, F-06, F-07, F-08, F-09, F-10).** Approve and record, or revert.
6. **Test-change approvals (C-04, T1-05 to T1-29 and T2-01 to T2-21 where listed, A-12).** Each needs Teja's written yes in chat before any test changes (CHECKS rule).
7. **Touch swipe (B-06).** Move the popup's pointer handlers to the grip and set `touch-action`. Needs a real touch device check or approval.
8. **Apps Script claim race (D-16).** Needs a fix and a manual test in the Apps Script runtime.

### Findings register

Status key: **Fixed** shows the commit. **Open** means not done. Open items are not accepted by default; each needs a decision above or a fix.

| ID | Where | Severity | Status | Note |
|---|---|---|---|---|
| A-01 | `app/api/lead/route.ts:11` | minor | Fixed (a390b7b (fix 9)) |  |
| A-02 | `app/globals.css:28` | nit | Fixed (42c1751 (fix 3)) |  |
| A-03 | `app/not-found.tsx:1` | nit | Fixed (ffb13ec (fix 1)) |  |
| A-04 | `app/page.tsx:1` | nit | Fixed (ffb13ec (fix 1)) |  |
| A-05 | `app/styleguide/page.tsx:52` | major | Fixed (ad1f6ae (fix 2)) |  |
| A-06 | `app/styleguide/page.tsx:4` | nit | Fixed (ffb13ec (fix 1)) |  |
| A-07 | `app/styleguide/page.tsx:63` | nit | Fixed (42c1751 (fix 3)) |  |
| A-08 | `lib/estimate.ts:10-11 and 17-19` | nit | Fixed (a390b7b (fix 9)) |  |
| A-09 | `lib/estimate.ts:92` | minor | Fixed (a390b7b (fix 9)) |  |
| A-10 | `lib/estimate.ts:89-90` | nit | Open | Test-only export path; accept or change test |
| A-11 | `lib/iso.ts:218-219, 231, 287` | minor | Fixed (a390b7b (fix 9)) |  |
| A-12 | `lib/lead-api.ts:115-119` | minor | Open | Timeout should cover body read; needs test change |
| A-13 | `lib/lead-schema.ts:11 and 39` | nit | Open | Message wording pinned by tests |
| A-14 | `lib/lead-schema.ts:65 and 67` | nit | Fixed (a390b7b (fix 9)) |  |
| A-15 | `lib/contour.ts:14` | nit | Open | Test-only export; accept or remove |
| A-16 | `lib/documents.ts:15 and 23-29` | nit | Fixed (a390b7b (fix 9)) |  |
| A-17 | `lib/quote.ts:27` | minor | Fixed (a390b7b (fix 9)) |  |
| A-18 | `lib/quote.ts:5` | nit | Fixed (a390b7b (fix 9)) |  |
| A-19 | `lib/pricing.ts:14` | nit | Open | Test-only export; accept or remove |
| A-20 | `lib/turnstile.ts:3` | nit | Fixed (a390b7b (fix 9)) |  |
| B-01 | `components/floating/floating.css:3` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-02 | `components/floating/floating.css:2` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-03 | `components/floating/floating-buttons.tsx:17` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-04 | `components/floating/floating-buttons.tsx:69` | nit | Open | WhatsApp new-tab cue; not changed yet |
| B-05 | `components/footer/ascii-wordmark.tsx:40` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-06 | `components/lead/popup.tsx:175-178` | major | Open | Popup swipe-to-close on touch; needs device test or approval |
| B-07 | `components/hero/hero.tsx:94` | minor | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-08 | `components/hero/hero.tsx:13` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-09 | `components/lead/lead-form.tsx:183` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| B-10 | `components/layout/site-header.tsx:1` | nit | Fixed (ffb13ec (fix 1)) |  |
| B-11 | `components/lead/turnstile.tsx:3` | nit | Fixed (ffb13ec (fix 1)) |  |
| B-12 | `components/lead/popup.css:14` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-01 | `components/sections/calculator.tsx:450` | minor | Open | Business-mode savings line not home-gated; needs calculator-gates check |
| C-02 | `components/sections/calculator.tsx:53` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-03 | `components/sections/calculator.tsx:221` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-04 | `components/sections/calculator.tsx:154` | nit | Open | Test asserts aria names For / Enter by; needs test-change approval |
| C-05 | `components/sections/faq.tsx:47` | minor | Open | FAQ subsidy SSR/hydration; not changed yet |
| C-06 | `components/sections/faq.tsx:23` | nit | Open | Dead ft-b class; not changed yet |
| C-07 | `components/sections/pricing.css:17` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-08 | `components/sections/pricing.tsx:26` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-09 | `components/sections/quote-sheet.tsx:1` | nit | Fixed (ffb13ec (fix 1)) |  |
| C-10 | `components/sections/quote-sheet.tsx:13` | nit | Open | QuoteSheet null price shows zero; not changed yet |
| C-11 | `components/sections/sections.tsx:48` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-12 | `components/sections/services.tsx:27` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-13 | `components/sections/work-grid.tsx:91` | nit | Open | Thumbnail alt duplicate; not changed yet |
| C-14 | `components/sections/work-grid.tsx:14` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-15 | `components/sections/work.tsx:1` | nit | Fixed (ffb13ec (fix 1)) |  |
| C-16 | `components/ui/input.tsx:19-29` | minor | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-17 | `components/ui/textarea.tsx:19-27` | minor | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-18 | `components/v4/topic-select.tsx:48` | minor | Open | Topic-select aria-label hides value; not changed yet |
| C-19 | `components/v4/topic-select.tsx:47` | minor | Open | Topic-select Escape and outside-click; not changed yet |
| C-20 | `components/ui/tabs.tsx:34` | minor | Open | Tabs label and roving focus; not changed yet |
| C-21 | `components/ui/button.tsx:12` | nit | Open | Button variants and exports; not changed yet |
| C-22 | `components/v4/te4.css:3` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-23 | `components/v4/te4.css:320` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-24 | `components/v4/te4.css:313` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| C-25 | `components/v4/te4.css:552` | nit | Fixed (3f4d97a + 87da583 (fix 8)) |  |
| D-01 | `content/solar.ts:53` | major | Open | Loan wording pinned by protected test; Teja to keep or source |
| D-02 | `content/solar.ts:5` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-03 | `content/faq.ts:20` | minor | Fixed (9d8cbf1 (fix 10)) |  |
| D-04 | `content/faq.ts:3` | minor | Open | Not re-checked in this pass |
| D-05 | `content/about.ts:21` | minor | Open | [CONFIRM] marker; Teja approves wording |
| D-06 | `content/site.ts:10` | minor | Open | [CONFIRM] marker; Teja confirms WhatsApp number |
| D-07 | `content/privacy.ts:117` | minor | Open | Retention copy; decision with D-14 |
| D-08 | `content/services.ts:5` | nit | Open | Not re-checked in this pass |
| D-09 | `content/solar.ts:39` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-10 | `apps-script/Code.gs:9` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-11 | `apps-script/Code.gs:37` | nit | Open | Byte-count needs test stub change; reverted |
| D-12 | `apps-script/Code.gs:54` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-13 | `apps-script/Code.gs:150-151` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-14 | `apps-script/Code.gs:4` | major | Open | 24-month retention promise; Teja gives real practice text |
| D-15 | `apps-script/Email.gs:16` | minor | Fixed (9d8cbf1 (fix 10)) |  |
| D-16 | `apps-script/Email.gs:62` | minor | Open | Apps Script claimRow race; needs fix and runtime test |
| D-17 | `apps-script/Email.gs:142-143` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| D-18 | `apps-script/Art.gs:2` | nit | Fixed (9d8cbf1 (fix 10)) |  |
| E-01 | `Docs/PLAN.md:27` | minor | Fixed (61e2650 (docs 1)) |  |
| E-02 | `Docs/PLAN.md:36` | minor | Fixed (61e2650 (docs 1)) |  |
| E-03 | `Docs/PLAN.md:3 and :176` | nit | Fixed (61e2650 (docs 1)) |  |
| E-04 | `Docs/PLAN.md:187` | minor | Fixed (61e2650 (docs 1)) |  |
| E-05 | `Docs/PLAN.md:188` | major | Fixed (61e2650 (docs 1)) |  |
| E-06 | `Docs/PLAN.md:191` | major | Fixed (61e2650 (docs 1)) |  |
| E-07 | `Docs/PLAN.md:193` | major | Fixed (61e2650 (docs 1)) |  |
| E-08 | `Docs/PLAN.md:194` | major | Fixed (61e2650 (docs 1)) |  |
| E-09 | `Docs/PLAN.md:195` | minor | Fixed (61e2650 (docs 1)) |  |
| E-10 | `Docs/PLAN.md:197` | major | Fixed (61e2650 (docs 1)) |  |
| E-11 | `Docs/PLAN.md:198` | minor | Fixed (61e2650 (docs 1)) |  |
| E-12 | `Docs/PLAN.md:200` | major | Fixed (61e2650 (docs 1)) |  |
| E-13 | `Docs/PLAN.md:247` | minor | Fixed (61e2650 (docs 1)) |  |
| E-14 | `Docs/PLAN.md:265` | minor | Fixed (61e2650 (docs 1)) |  |
| E-15 | `Docs/PLAN.md:775` | minor | Fixed (61e2650 (docs 1)) |  |
| E-16 | `Docs/PLAN.md:860` | minor | Fixed (61e2650 (docs 1)) |  |
| E-17 | `Docs/PLAN.md:962` | minor | Fixed (61e2650 (docs 1)) |  |
| E-18 | `Docs/PLAN.md:1131` | major | Fixed (61e2650 (docs 1)) |  |
| E-19 | `Docs/PLAN.md:1134` | minor | Fixed (61e2650 (docs 1)) |  |
| E-20 | `Docs/PLAN.md:1212` | major | Fixed (61e2650 (docs 1)) |  |
| E-21 | `Docs/PLAN.md:1213` | minor | Fixed (61e2650 (docs 1)) |  |
| E-22 | `Docs/PLAN.md:1214` | major | Fixed (61e2650 (docs 1)) |  |
| E-23 | `Docs/PLAN.md:1217` | major | Fixed (61e2650 (docs 1)) |  |
| E-24 | `Docs/PLAN.md:1218` | major | Fixed (61e2650 (docs 1)) |  |
| E-25 | `Docs/PLAN.md:1305` | minor | Fixed (61e2650 (docs 1)) |  |
| E-26 | `Docs/PLAN.md:1389` | minor | Fixed (61e2650 (docs 1)) |  |
| E-27 | `Docs/PLAN.md:1403` | minor | Fixed (61e2650 (docs 1)) |  |
| E-28 | `Docs/PLAN.md:1404` | major | Fixed (61e2650 (docs 1)) |  |
| E-29 | `Docs/PLAN.md:1405` | major | Open | Retention decision (with D-14) |
| E-30 | `Docs/PLAN.md:1949` | minor | Fixed (61e2650 (docs 1)) |  |
| E-31 | `Docs/PROGRESS.md:21-25` | major | Fixed (c7a01bb (docs 2)) |  |
| E-32 | `Docs/PROGRESS.md:26` | major | Fixed (c7a01bb (docs 2)) |  |
| E-33 | `Docs/PROGRESS.md:27` | major | Fixed (c7a01bb (docs 2)) |  |
| E-34 | `Docs/PROGRESS.md:29-31` | major | Fixed (c7a01bb (docs 2)) |  |
| E-35 | `Docs/PROGRESS.md:28` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-36 | `Docs/PROGRESS.md:36` | major | Fixed (c7a01bb (docs 2)) |  |
| E-37 | `Docs/PROGRESS.md:36` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-38 | `Docs/PROGRESS.md:38` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-39 | `Docs/PROGRESS.md:39 and 69` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-40 | `Docs/PROGRESS.md:40` | major | Fixed (c7a01bb (docs 2)) |  |
| E-41 | `Docs/PROGRESS.md:1199` | major | Fixed (c7a01bb (docs 2)) |  |
| E-42 | `Docs/PROGRESS.md:638-641 and 645` | major | Fixed (c7a01bb (docs 2)) |  |
| E-43 | `Docs/PROGRESS.md:520, 523 and 527` | major | Fixed (c7a01bb (docs 2)) |  |
| E-44 | `Docs/PROGRESS.md:1096` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-45 | `Docs/PROGRESS.md:344` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-46 | `Docs/PROGRESS.md:1318-1419` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-47 | `Docs/PROGRESS.md:1320-1358 and 1421-1425` | major | Fixed (c7a01bb (docs 2)) |  |
| E-48 | `Docs/PROGRESS.md:1082` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-49 | `Docs/PROGRESS.md:682 and 694` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-50 | `Docs/PROGRESS.md:45` | nit | Fixed (c7a01bb (docs 2)) |  |
| E-51 | `Docs/PROGRESS.md:627` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-52 | `Docs/PROGRESS.md:75` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-53 | `Docs/PROGRESS.md:73` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-54 | `Docs/PROGRESS.md:70, 1444 and 1505` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-55 | `Docs/PROGRESS.md:1141` | minor | Fixed (c7a01bb (docs 2)) |  |
| E-56 | `Docs/PROGRESS.md:1008` | nit | Fixed (c7a01bb (docs 2)) |  |
| E-57 | `Docs/PROGRESS.md:193, 239, 258, 261 and 264` | nit | Fixed (c7a01bb (docs 2)) |  |
| E-58 | `Docs/HANDOVER.md:13-17` | blocker | Fixed (254e717 (docs 3)) |  |
| E-59 | `Docs/HANDOVER.md:20-25` | major | Fixed (254e717 (docs 3)) |  |
| E-60 | `Docs/HANDOVER.md:31` | major | Fixed (254e717 (docs 3)) |  |
| E-61 | `Docs/HANDOVER.md:63-65` | major | Fixed (254e717 (docs 3)) |  |
| E-62 | `Docs/HANDOVER.md:370` | nit | Fixed (254e717 (docs 3)) |  |
| E-63 | `playwright.config.ts:13, 21, 28 (doc block at Docs/CHECKS.md:219-237)` | major | Open | Protected config change lacks approval record |
| E-64 | `.github/workflows/check.yml:25 (doc text at Docs/CHECKS.md:825, 852-854, 838-848)` | major | Open | Protected CI change lacks approval record |
| E-65 | `tests/visual/hero.spec.ts (doc block at Docs/CHECKS.md:455-505; statement at Docs/CHECKS.md:996)` | minor | Open | Protected visual change lacks approval record |
| E-66 | `Docs/CHECKS.md:758` | minor | Fixed (ee8c764 (docs 4)) |  |
| E-67 | `Docs/CHECKS.md:996 (F21 part 3 table and the 8b/8c test tables)` | nit | Fixed (ee8c764 (docs 4)) |  |
| E-68 | `Docs/DEVELOPER.md:740` | major | Fixed (254e717 (docs 3)) |  |
| E-69 | `Docs/DEVELOPER.md:546` | major | Fixed (254e717 (docs 3)) |  |
| E-70 | `Docs/DEVELOPER.md:203` | major | Fixed (254e717 (docs 3)) |  |
| E-71 | `Docs/DEVELOPER.md:549` | nit | Open | Nit in DEVELOPER; not re-checked in this pass |
| E-72 | `Docs/DOCS-REVIEW-V5.md:79` | minor | Fixed (ee8c764 (docs 4)) |  |
| E-73 | `Docs/research/telangana-solar-verification-2026-12-08.md:14` | major | Open | Net-metering source files not in repo |
| E-74 | `Docs/research/telangana-solar-verification-2026-12-08.md:22` | minor | Open | O.P. numbers source not in repo |
| E-75 | `Docs/research/telangana-solar-verification-2026-12-08.md:111` | minor | Fixed (ee8c764 (docs 4)) |  |
| E-76 | `Docs/research/telangana-solar-verification-2026-12-08.md:123` | minor | Open | Research status line not changed |
| E-77 | `Docs/official-sources/ and content/documents/` | nit | Open | Duplicate PDF copies; decide keep both or one |
| F-01 | `/tmp/bwt/package.json:19` | minor | Fixed (e80a94c (fix 7)) |  |
| F-02 | `/tmp/bwt/next.config.ts:33` | nit | Open | Env allowlist; accepted, no change; Teja to accept |
| F-03 | `/tmp/bwt/AGENTS.md:143-144` | nit | Open | AGENTS table wording; not re-checked in this pass |
| F-04 | `/tmp/bwt/README.md:31` | minor | Fixed (254e717 (docs 3)) |  |
| F-05 | `/tmp/bwt/README.md:50` | nit | Fixed (254e717 (docs 3)) |  |
| F-06 | `/tmp/bwt/.github/workflows/check.yml:27` | nit | Open | Protected CI action version; approval |
| F-07 | `/tmp/bwt/.github/workflows/check.yml:1` | nit | Open | Protected CI permissions; approval |
| F-08 | `/tmp/bwt/design/about.html:137 (also 151, 153, 155)` | nit | Open | Protected design reference; decide |
| F-09 | `/tmp/bwt/design/footer.html:122` | nit | Open | Protected design reference; decide |
| F-10 | `/tmp/bwt/design/contact.html:235` | nit | Open | Protected design reference; decide |
| F-11 | `/tmp/bwt/playwright.config.ts:28` | major | Fixed (73c7cd9 (fix 4)) |  |
| F-12 | `/tmp/bwt/netlify.toml:11` | minor | Fixed (3aea71a (fix 6)) |  |
| F-13 | `/tmp/bwt/.env.example:1-6` | minor | Open | .env.example test pins six names; needs test approval |
| F-14 | `/tmp/bwt/.gitignore:1-35` | minor | Fixed (42c1751 (fix 3)) |  |
| F-15 | `/tmp/bwt/eslint.config.mjs:6` | nit | Open | eslint ignores; not changed yet |
| T1-01 | `tests/helpers/apps-script.ts:6` | nit | Open (test file, needs Teja yes) |  |
| T1-02 | `tests/unit/about-files.test.ts:4` | nit | Open (test file, needs Teja yes) |  |
| T1-03 | `tests/unit/about-files.test.ts:28` | minor | Open (test file, needs Teja yes) |  |
| T1-04 | `tests/unit/apps-script.test.ts:149 (also 168, 175, 176)` | nit | Open (test file, needs Teja yes) |  |
| T1-05 | `tests/unit/calculator-gates.test.ts:224` | nit | Open (test file, needs Teja yes) |  |
| T1-06 | `tests/unit/estimate.test.ts:96` | nit | Open (test file, needs Teja yes) |  |
| T1-07 | `tests/unit/estimate.test.ts:106` | nit | Open (test file, needs Teja yes) |  |
| T1-08 | `tests/unit/lead-api.test.ts:180` | nit | Open (test file, needs Teja yes) |  |
| T1-09 | `tests/unit/layer.test.ts:21` | minor | Open (test file, needs Teja yes) |  |
| T1-10 | `tests/unit/final-content.test.ts:28` | minor | Open (test file, needs Teja yes) |  |
| T1-11 | `tests/unit/final-content.test.ts:60` | minor | Open (test file, needs Teja yes) |  |
| T1-12 | `tests/unit/footer-style.test.ts:140` | nit | Open (test file, needs Teja yes) |  |
| T1-13 | `tests/unit/hero-style.test.ts:72` | nit | Open (test file, needs Teja yes) |  |
| T1-14 | `tests/unit/estimate.test.ts:55` | nit | Open (test file, needs Teja yes) |  |
| T1-15 | `tests/unit/popup-config.test.ts:9` | major | Fixed (d15bdb9 (fix 5)) |  |
| T1-16 | `tests/unit/no-secrets.test.ts:29` | minor | Open (test file, needs Teja yes) |  |
| T1-17 | `tests/unit/no-secrets.test.ts:20` | minor | Open (test file, needs Teja yes) |  |
| T1-18 | `tests/unit/no-secrets.test.ts:39` | nit | Open (test file, needs Teja yes) |  |
| T1-19 | `tests/unit/lead-form.test.ts:50` | nit | Open (test file, needs Teja yes) |  |
| T1-20 | `tests/unit/lead-form.test.ts:17` | nit | Open (test file, needs Teja yes) |  |
| T1-21 | `tests/unit/lead-schema.test.ts:38` | nit | Open (test file, needs Teja yes) |  |
| T1-22 | `tests/unit/lead-form.test.ts:23` | nit | Open (test file, needs Teja yes) |  |
| T1-23 | `tests/unit/pricing.test.ts:22` | nit | Open (test file, needs Teja yes) |  |
| T1-24 | `tests/unit/pricing.test.ts:29` | nit | Open (test file, needs Teja yes) |  |
| T1-25 | `tests/unit/pricing-style.test.ts:29` | minor | Open (test file, needs Teja yes) |  |
| T1-26 | `tests/unit/pricing-style.test.ts:13` | minor | Open (test file, needs Teja yes) |  |
| T1-27 | `tests/unit/pricing-content-parity.test.ts:33` | nit | Open (test file, needs Teja yes) |  |
| T1-28 | `tests/unit/tariff-oracle.test.ts:158-166` | nit | Open (test file, needs Teja yes) |  |
| T1-29 | `tests/unit/services-style.test.ts:43-44` | minor | Open (test file, needs Teja yes) |  |
| T2-01 | `tests/e2e/about.spec.ts:30` | nit | Open (test file, needs Teja yes) |  |
| T2-02 | `tests/e2e/calculator-connection-load.spec.ts:10` | minor | Open (test file, needs Teja yes) |  |
| T2-03 | `tests/e2e/controls.spec.ts:7` | minor | Open (test file, needs Teja yes) |  |
| T2-04 | `tests/e2e/floating-buttons.spec.ts:40` | nit | Open (test file, needs Teja yes) |  |
| T2-05 | `tests/e2e/header.spec.ts:66` | nit | Open (test file, needs Teja yes) |  |
| T2-06 | `tests/e2e/mobile-menu.spec.ts:8` | nit | Open (test file, needs Teja yes) |  |
| T2-07 | `tests/e2e/popup.spec.ts:9` | nit | Open (test file, needs Teja yes) |  |
| T2-08 | `tests/e2e/quote-links.spec.ts:68` | minor | Open (test file, needs Teja yes) |  |
| T2-09 | `tests/e2e/pricing-card-style.spec.ts:72` | minor | Open (test file, needs Teja yes) |  |
| T2-10 | `tests/e2e/pricing-design-parity.spec.ts:185` | nit | Open (test file, needs Teja yes) |  |
| T2-11 | `tests/e2e/pricing-final.spec.ts:78` | minor | Open (test file, needs Teja yes) |  |
| T2-12 | `tests/e2e/seo.spec.ts:156` | nit | Open (test file, needs Teja yes) |  |
| T2-13 | `tests/e2e/seo.spec.ts:89` | nit | Open (test file, needs Teja yes) |  |
| T2-14 | `tests/e2e/quote-links.spec.ts:6` | nit | Open (test file, needs Teja yes) |  |
| T2-15 | `tests/e2e/seo.spec.ts:65` | nit | Open (test file, needs Teja yes) |  |
| T2-16 | `tests/visual/footer.spec.ts:32-45` | major | Open (test file, needs Teja yes) |  |
| T2-17 | `tests/shots/shots.spec.ts:10` | minor | Open (test file, needs Teja yes) |  |
| T2-18 | `tests/visual/compare.ts:124` | nit | Open (test file, needs Teja yes) |  |
| T2-19 | `tests/visual/contact.spec.ts:5-7` | nit | Open (test file, needs Teja yes) |  |
| T2-20 | `tests/visual/footer-sizes.spec.ts:4-5` | nit | Open (test file, needs Teja yes) |  |
| T2-21 | `tests/visual/footer-sizes.spec.ts:13-25` | nit | Open (test file, needs Teja yes) |  |
