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


## Status (13 December 2026, updated after Teja's decisions)

**F22 is not production ready yet.** Open items are listed below. The gate (PLAN 24.4 and 25) needs zero open findings.

Totals (217 findings): 180 fixed, 11 resolved or recorded (Teja's decisions or approvals), 12 accepted with a reason, 14 open, plus the government panel item below (15 open in all).

### Branch state

- `task/F22-repo-review` merges `origin/Final-production` at `99bf7c0` (merge `ab4332b`). Conflict only in `.gitignore`: both lines kept (`.netlify/` and `cloudflare widget keys.jpg`).
- Fix commits after the merge: `21f8f68` (decisions 1), `b3c7bda` (decisions 2), `bcff869` (test batch 1), `ee46df1` (test batch 2 and the Apps Script claim fix), `0a915d6` and `c8e5956` (batch 3), `8435fdb` (batch 4), `9a48554` (batch 5).

### Open (15)

- **New, caused by the loan removal (D-01):** the 1440 px calculator parity test fails on the government panel: built 406 px, design 442 px (`tests/e2e/pricing-design-parity.spec.ts`, `#gvh`). Cause: `design/pricing.html` has `.lc .gv{flex:1}` on desktop, so the design panel stretches to its column; the built CSS has `.te4 .lc .gv{flex:none}`, and the built column is taller because of the fixed-charge panel (approved deviation). With the loan point gone the design panel has 34 px to fill; before, its content was taller than that. Not fixed: the fix needs Teja's choice (a) align the design reference (`.lc .gv{flex:none}`, an approved-reference edit), or (b) keep the design and approve a recorded deviation in the test. The test is not weakened.
- **Flaky, passed on rerun:** `tests/visual/hero.spec.ts` at 1024 px tab 1 once showed 25% difference (a capture during an animation); passed on rerun, 20 of 20.

- **Test removals approved in principle, not done:** T1-05, T1-06, T1-07, T1-08, T1-22, T1-28, T2-03, T2-04, T2-06, T2-10, T2-11, T2-17, T2-18. The removal step was refused by a safety check on deleting tests. Each one needs a fresh request from Teja that names the removal. Nothing else was changed for them.
- **C-21:** unused button variant `deep`, size `sm`, and the `buttonVariants` export (a deletion, not done).

### Checks on the latest commit

Recorded after each batch: `tsc --noEmit` pass; eslint 0 errors, 1 accepted warning (R13); unit 424 passed; focused e2e in each batch passed (calculator, calculator-connection-load, faq, pricing-final, final-designs, footer-behaviour, pricing-card-style, quote-links, pricing, seo, about, header, popup, styleguide-served, services, lead-form). Full e2e, visual, mutation and audit runs are to be repeated on the final commit before the PR is marked ready.

### Decisions by Teja (13 December 2026) and what was done

1. Retention (D-14, E-29, D-07): resolved. The 24-month period is intentional and matches practice. No policy change.
2. `[CONFIRM]` markers (D-05, D-06): fixed. Markers removed; wording and WhatsApp number approved.
3. Loan wording (D-01): fixed. Point removed from `content/solar.ts`, `design/pricing.html`; test and fingerprint updated.
4. Net-metering and tariff sources (E-73, E-74, E-76): resolved. Verified and approved; note status added.
5. Protected-file approvals (E-63, E-64, E-65, F-06 to F-10, F-13): recorded in `Docs/CHECKS.md`. F-13 and F-07 fixed. F-06 and F-08 to F-10 accepted (recommendation).
6. Test changes (C-04, A-12, T1/T2): done where listed in the register, except the removals above.
7. Popup swipe on touch (B-06): resolved. Verified on a real touch device.
8. Apps Script claim race (D-16): fixed. A fresh SENDING row is no longer claimed twice. Test failed before the fix and passes after. Apps Script needs redeploy.
9. Apps Script redeploy: needed for fix 10 and D-16 changes (D-10, D-11, D-12, D-13, D-15, D-16, D-17, D-18).
10. Final-production sync: done (merge `ab4332b`).
11. Commit-message corrections (`dec52e0`, `d15bdb9`, `3aea71a`): acknowledged. History not rewritten; recorded here.

### Accepted with a reason (12)

A-10, A-13, A-15, A-19 (exports or messages used by tests or pinned by the plan), D-08 (field pinned by a test), E-77 (two identical PDF copies used by different routes), F-02 (CONTEXT allowlist), F-06 and F-08 to F-10 (protected, see above), T1-14 (literal dates pin the tariff year on purpose), and E-71 (already in place). Teja to confirm these acceptances.

## Findings register

Status key: **Fixed** shows the commit. **Resolved** is Teja's decision or approval. **Accepted** is a recommendation accepted with its reason. **OPEN** is not done.

| ID | Where | Severity | Status | Note |
|---|---|---|---|---|
| A-01 | `app/api/lead/route.ts:11` | minor | Fixed (a390b7b) | |
| A-02 | `app/globals.css:28` | nit | Fixed (42c1751) | |
| A-03 | `app/not-found.tsx:1` | nit | Fixed (ffb13ec) | |
| A-04 | `app/page.tsx:1` | nit | Fixed (ffb13ec) | |
| A-05 | `app/styleguide/page.tsx:52` | major | Fixed (ad1f6ae) | |
| A-06 | `app/styleguide/page.tsx:4` | nit | Fixed (ffb13ec) | |
| A-07 | `app/styleguide/page.tsx:63` | nit | Fixed (42c1751) | |
| A-08 | `lib/estimate.ts:10-11 and 17-19` | nit | Fixed (a390b7b) | |
| A-09 | `lib/estimate.ts:92` | minor | Fixed (a390b7b) | |
| A-10 | `lib/estimate.ts:89-90` | nit | Accepted: exports and messages are used by tests or pinned by the plan wording | |
| A-11 | `lib/iso.ts:218-219, 231, 287` | minor | Fixed (a390b7b) | |
| A-12 | `lib/lead-api.ts:115-119` | minor | Fixed (0a915d6): timeout covers reading the answer; new stalled-body test | |
| A-13 | `lib/lead-schema.ts:11 and 39` | nit | Accepted: exports and messages are used by tests or pinned by the plan wording | |
| A-14 | `lib/lead-schema.ts:65 and 67` | nit | Fixed (a390b7b) | |
| A-15 | `lib/contour.ts:14` | nit | Accepted: exports and messages are used by tests or pinned by the plan wording | |
| A-16 | `lib/documents.ts:15 and 23-29` | nit | Fixed (a390b7b) | |
| A-17 | `lib/quote.ts:27` | minor | Fixed (a390b7b) | |
| A-18 | `lib/quote.ts:5` | nit | Fixed (a390b7b) | |
| A-19 | `lib/pricing.ts:14` | nit | Accepted: exports and messages are used by tests or pinned by the plan wording | |
| A-20 | `lib/turnstile.ts:3` | nit | Fixed (a390b7b) | |
| B-01 | `components/floating/floating.css:3` | nit | Fixed (3f4d97a, 87da583) | |
| B-02 | `components/floating/floating.css:2` | nit | Fixed (3f4d97a, 87da583) | |
| B-03 | `components/floating/floating-buttons.tsx:17` | nit | Fixed (3f4d97a, 87da583) | |
| B-04 | `components/floating/floating-buttons.tsx:69` | nit | Fixed (0a915d6) | |
| B-05 | `components/footer/ascii-wordmark.tsx:40` | nit | Fixed (3f4d97a, 87da583) | |
| B-06 | `components/lead/popup.tsx:175-178` | major | Resolved by Teja: verified on a real touch device; no change | |
| B-07 | `components/hero/hero.tsx:94` | minor | Fixed (3f4d97a, 87da583) | |
| B-08 | `components/hero/hero.tsx:13` | nit | Fixed (3f4d97a, 87da583) | |
| B-09 | `components/lead/lead-form.tsx:183` | nit | Fixed (3f4d97a, 87da583) | |
| B-10 | `components/layout/site-header.tsx:1` | nit | Fixed (ffb13ec) | |
| B-11 | `components/lead/turnstile.tsx:3` | nit | Fixed (ffb13ec) | |
| B-12 | `components/lead/popup.css:14` | nit | Fixed (3f4d97a, 87da583) | |
| C-01 | `components/sections/calculator.tsx:450` | minor | Fixed (9a48554) | |
| C-02 | `components/sections/calculator.tsx:53` | nit | Fixed (3f4d97a, 87da583) | |
| C-03 | `components/sections/calculator.tsx:221` | nit | Fixed (3f4d97a, 87da583) | |
| C-04 | `components/sections/calculator.tsx:154` | nit | Fixed (8435fdb) | |
| C-05 | `components/sections/faq.tsx:47` | minor | Fixed (0a915d6) | |
| C-06 | `components/sections/faq.tsx:23` | nit | Fixed (8435fdb) | |
| C-07 | `components/sections/pricing.css:17` | nit | Fixed (3f4d97a, 87da583) | |
| C-08 | `components/sections/pricing.tsx:26` | nit | Fixed (3f4d97a, 87da583) | |
| C-09 | `components/sections/quote-sheet.tsx:1` | nit | Fixed (ffb13ec) | |
| C-10 | `components/sections/quote-sheet.tsx:13` | nit | Fixed (0a915d6) | |
| C-11 | `components/sections/sections.tsx:48` | nit | Fixed (3f4d97a, 87da583) | |
| C-12 | `components/sections/services.tsx:27` | nit | Fixed (3f4d97a, 87da583) | |
| C-13 | `components/sections/work-grid.tsx:91` | nit | Fixed (0a915d6) | |
| C-14 | `components/sections/work-grid.tsx:14` | nit | Fixed (3f4d97a, 87da583) | |
| C-15 | `components/sections/work.tsx:1` | nit | Fixed (ffb13ec) | |
| C-16 | `components/ui/input.tsx:19-29` | minor | Fixed (3f4d97a, 87da583) | |
| C-17 | `components/ui/textarea.tsx:19-27` | minor | Fixed (3f4d97a, 87da583) | |
| C-18 | `components/v4/topic-select.tsx:48` | minor | Fixed (8435fdb) | |
| C-19 | `components/v4/topic-select.tsx:47` | minor | Fixed (8435fdb) | |
| C-20 | `components/ui/tabs.tsx:34` | minor | Fixed (9a48554) | |
| C-21 | `components/ui/button.tsx:12` | nit | OPEN: unused button variant "deep" and size "sm" need removing (a deletion, not done yet) | |
| C-22 | `components/v4/te4.css:3` | nit | Fixed (3f4d97a, 87da583) | |
| C-23 | `components/v4/te4.css:320` | nit | Fixed (3f4d97a, 87da583) | |
| C-24 | `components/v4/te4.css:313` | nit | Fixed (3f4d97a, 87da583) | |
| C-25 | `components/v4/te4.css:552` | nit | Fixed (3f4d97a, 87da583) | |
| D-01 | `content/solar.ts:53` | major | Fixed (21f8f68): loan point removed; test, design reference and fingerprint updated | |
| D-02 | `content/solar.ts:5` | nit | Fixed (9d8cbf1) | |
| D-03 | `content/faq.ts:20` | minor | Fixed (9d8cbf1) | |
| D-04 | `content/faq.ts:3` | minor | Fixed (0a915d6) | |
| D-05 | `content/about.ts:21` | minor | Fixed (21f8f68): [CONFIRM] markers removed; Teja approved both | |
| D-06 | `content/site.ts:10` | minor | Fixed (21f8f68): [CONFIRM] markers removed; Teja approved both | |
| D-07 | `content/privacy.ts:117` | minor | Resolved by Teja: 24-month period is intentional and matches practice; no policy change | |
| D-08 | `content/services.ts:5` | nit | Accepted: the field is pinned by tests/unit/services.test.ts | |
| D-09 | `content/solar.ts:39` | nit | Fixed (9d8cbf1) | |
| D-10 | `apps-script/Code.gs:9` | nit | Fixed (9d8cbf1) | |
| D-11 | `apps-script/Code.gs:37` | nit | Fixed (0a915d6) | |
| D-12 | `apps-script/Code.gs:54` | nit | Fixed (9d8cbf1) | |
| D-13 | `apps-script/Code.gs:150-151` | nit | Fixed (9d8cbf1) | |
| D-14 | `apps-script/Code.gs:4` | major | Resolved by Teja: 24-month period is intentional and matches practice; no policy change | |
| D-15 | `apps-script/Email.gs:16` | minor | Fixed (9d8cbf1) | |
| D-16 | `apps-script/Email.gs:62` | minor | Fixed (ee46df1): claim refuses a fresh SENDING row; new test failed before, passes now. Apps Script redeploy needed | |
| D-17 | `apps-script/Email.gs:142-143` | nit | Fixed (9d8cbf1) | |
| D-18 | `apps-script/Art.gs:2` | nit | Fixed (9d8cbf1) | |
| E-01 | `Docs/PLAN.md:27` | minor | Fixed (61e2650) | |
| E-02 | `Docs/PLAN.md:36` | minor | Fixed (61e2650) | |
| E-03 | `Docs/PLAN.md:3 and :176` | nit | Fixed (61e2650) | |
| E-04 | `Docs/PLAN.md:187` | minor | Fixed (61e2650) | |
| E-05 | `Docs/PLAN.md:188` | major | Fixed (61e2650) | |
| E-06 | `Docs/PLAN.md:191` | major | Fixed (61e2650) | |
| E-07 | `Docs/PLAN.md:193` | major | Fixed (61e2650) | |
| E-08 | `Docs/PLAN.md:194` | major | Fixed (61e2650) | |
| E-09 | `Docs/PLAN.md:195` | minor | Fixed (61e2650) | |
| E-10 | `Docs/PLAN.md:197` | major | Fixed (61e2650) | |
| E-11 | `Docs/PLAN.md:198` | minor | Fixed (61e2650) | |
| E-12 | `Docs/PLAN.md:200` | major | Fixed (61e2650) | |
| E-13 | `Docs/PLAN.md:247` | minor | Fixed (61e2650) | |
| E-14 | `Docs/PLAN.md:265` | minor | Fixed (61e2650) | |
| E-15 | `Docs/PLAN.md:775` | minor | Fixed (61e2650) | |
| E-16 | `Docs/PLAN.md:860` | minor | Fixed (61e2650) | |
| E-17 | `Docs/PLAN.md:962` | minor | Fixed (61e2650) | |
| E-18 | `Docs/PLAN.md:1131` | major | Fixed (61e2650) | |
| E-19 | `Docs/PLAN.md:1134` | minor | Fixed (61e2650) | |
| E-20 | `Docs/PLAN.md:1212` | major | Fixed (61e2650) | |
| E-21 | `Docs/PLAN.md:1213` | minor | Fixed (61e2650) | |
| E-22 | `Docs/PLAN.md:1214` | major | Fixed (61e2650) | |
| E-23 | `Docs/PLAN.md:1217` | major | Fixed (61e2650) | |
| E-24 | `Docs/PLAN.md:1218` | major | Fixed (61e2650) | |
| E-25 | `Docs/PLAN.md:1305` | minor | Fixed (61e2650) | |
| E-26 | `Docs/PLAN.md:1389` | minor | Fixed (61e2650) | |
| E-27 | `Docs/PLAN.md:1403` | minor | Fixed (61e2650) | |
| E-28 | `Docs/PLAN.md:1404` | major | Fixed (61e2650) | |
| E-29 | `Docs/PLAN.md:1405` | major | Resolved by Teja: 24-month period is intentional and matches practice; no policy change | |
| E-30 | `Docs/PLAN.md:1949` | minor | Fixed (61e2650) | |
| E-31 | `Docs/PROGRESS.md:21-25` | major | Fixed (c7a01bb) | |
| E-32 | `Docs/PROGRESS.md:26` | major | Fixed (c7a01bb) | |
| E-33 | `Docs/PROGRESS.md:27` | major | Fixed (c7a01bb) | |
| E-34 | `Docs/PROGRESS.md:29-31` | major | Fixed (c7a01bb) | |
| E-35 | `Docs/PROGRESS.md:28` | minor | Fixed (c7a01bb) | |
| E-36 | `Docs/PROGRESS.md:36` | major | Fixed (c7a01bb) | |
| E-37 | `Docs/PROGRESS.md:36` | minor | Fixed (c7a01bb) | |
| E-38 | `Docs/PROGRESS.md:38` | minor | Fixed (c7a01bb) | |
| E-39 | `Docs/PROGRESS.md:39 and 69` | minor | Fixed (c7a01bb) | |
| E-40 | `Docs/PROGRESS.md:40` | major | Fixed (c7a01bb) | |
| E-41 | `Docs/PROGRESS.md:1199` | major | Fixed (c7a01bb) | |
| E-42 | `Docs/PROGRESS.md:638-641 and 645` | major | Fixed (c7a01bb) | |
| E-43 | `Docs/PROGRESS.md:520, 523 and 527` | major | Fixed (c7a01bb) | |
| E-44 | `Docs/PROGRESS.md:1096` | minor | Fixed (c7a01bb) | |
| E-45 | `Docs/PROGRESS.md:344` | minor | Fixed (c7a01bb) | |
| E-46 | `Docs/PROGRESS.md:1318-1419` | minor | Fixed (c7a01bb) | |
| E-47 | `Docs/PROGRESS.md:1320-1358 and 1421-1425` | major | Fixed (c7a01bb) | |
| E-48 | `Docs/PROGRESS.md:1082` | minor | Fixed (c7a01bb) | |
| E-49 | `Docs/PROGRESS.md:682 and 694` | minor | Fixed (c7a01bb) | |
| E-50 | `Docs/PROGRESS.md:45` | nit | Fixed (c7a01bb) | |
| E-51 | `Docs/PROGRESS.md:627` | minor | Fixed (c7a01bb) | |
| E-52 | `Docs/PROGRESS.md:75` | minor | Fixed (c7a01bb) | |
| E-53 | `Docs/PROGRESS.md:73` | minor | Fixed (c7a01bb) | |
| E-54 | `Docs/PROGRESS.md:70, 1444 and 1505` | minor | Fixed (c7a01bb) | |
| E-55 | `Docs/PROGRESS.md:1141` | minor | Fixed (c7a01bb) | |
| E-56 | `Docs/PROGRESS.md:1008` | nit | Fixed (c7a01bb) | |
| E-57 | `Docs/PROGRESS.md:193, 239, 258, 261 and 264` | nit | Fixed (c7a01bb) | |
| E-58 | `Docs/HANDOVER.md:13-17` | blocker | Fixed (254e717) | |
| E-59 | `Docs/HANDOVER.md:20-25` | major | Fixed (254e717) | |
| E-60 | `Docs/HANDOVER.md:31` | major | Fixed (254e717) | |
| E-61 | `Docs/HANDOVER.md:63-65` | major | Fixed (254e717) | |
| E-62 | `Docs/HANDOVER.md:370` | nit | Fixed (254e717) | |
| E-63 | `playwright.config.ts:13, 21, 28 (doc block at Docs/CHECKS.md:219-237)` | major | Recorded: approved by Teja, Docs/CHECKS.md F22 section (b3c7bda) | |
| E-64 | `.github/workflows/check.yml:25 (doc text at Docs/CHECKS.md:825, 852-854, 838-848)` | major | Recorded: approved by Teja, Docs/CHECKS.md F22 section (b3c7bda) | |
| E-65 | `tests/visual/hero.spec.ts (doc block at Docs/CHECKS.md:455-505; statement at Docs/CHECKS.md:996)` | minor | Recorded: approved by Teja, Docs/CHECKS.md F22 section (b3c7bda) | |
| E-66 | `Docs/CHECKS.md:758` | minor | Fixed (ee8c764) | |
| E-67 | `Docs/CHECKS.md:996 (F21 part 3 table and the 8b/8c test tables)` | nit | Fixed (ee8c764) | |
| E-68 | `Docs/DEVELOPER.md:740` | major | Fixed (254e717) | |
| E-69 | `Docs/DEVELOPER.md:546` | major | Fixed (254e717) | |
| E-70 | `Docs/DEVELOPER.md:203` | major | Fixed (254e717) | |
| E-71 | `Docs/DEVELOPER.md:549` | nit | Verified: note already in Docs/DEVELOPER.md | |
| E-72 | `Docs/DOCS-REVIEW-V5.md:79` | minor | Fixed (ee8c764) | |
| E-73 | `Docs/research/telangana-solar-verification-2026-12-08.md:14` | major | Resolved by Teja: sources verified and approved; note status line added (b3c7bda) | |
| E-74 | `Docs/research/telangana-solar-verification-2026-12-08.md:22` | minor | Resolved by Teja: sources verified and approved; note status line added (b3c7bda) | |
| E-75 | `Docs/research/telangana-solar-verification-2026-12-08.md:111` | minor | Fixed (ee8c764) | |
| E-76 | `Docs/research/telangana-solar-verification-2026-12-08.md:123` | minor | Resolved by Teja: sources verified and approved; note status line added (b3c7bda) | |
| E-77 | `Docs/official-sources/ and content/documents/` | nit | Accepted: the two PDF copies are byte-identical and used by different routes | |
| F-01 | `/tmp/bwt/package.json:19` | minor | Fixed (e80a94c) | |
| F-02 | `/tmp/bwt/next.config.ts:33` | nit | Accepted: CONTEXT allowlist as it is | |
| F-03 | `/tmp/bwt/AGENTS.md:143-144` | nit | Fixed (0a915d6) | |
| F-04 | `/tmp/bwt/README.md:31` | minor | Fixed (254e717) | |
| F-05 | `/tmp/bwt/README.md:50` | nit | Fixed (254e717) | |
| F-06 | `/tmp/bwt/.github/workflows/check.yml:27` | nit | Accepted: upload-artifact stays at v4 (still runs); recorded in CHECKS | |
| F-07 | `/tmp/bwt/.github/workflows/check.yml:1` | nit | Fixed (b3c7bda): permissions contents read; YAML parsed | |
| F-08 | `/tmp/bwt/design/about.html:137 (also 151, 153, 155)` | nit | Accepted: approved design reference, unchanged; recorded in CHECKS | |
| F-09 | `/tmp/bwt/design/footer.html:122` | nit | Accepted: approved design reference, unchanged; recorded in CHECKS | |
| F-10 | `/tmp/bwt/design/contact.html:235` | nit | Accepted: approved design reference, unchanged; recorded in CHECKS | |
| F-11 | `/tmp/bwt/playwright.config.ts:28` | major | Fixed (73c7cd9, protected, approved) | |
| F-12 | `/tmp/bwt/netlify.toml:11` | minor | Fixed (3aea71a) | |
| F-13 | `/tmp/bwt/.env.example:1-6` | minor | Fixed (b3c7bda): NEXT_PUBLIC_POPUP_ENABLED added; test pins seven names | |
| F-14 | `/tmp/bwt/.gitignore:1-35` | minor | Fixed (42c1751) | |
| F-15 | `/tmp/bwt/eslint.config.mjs:6` | nit | Fixed (0a915d6) | |
| T1-01 | `tests/helpers/apps-script.ts:6` | nit | Fixed (bcff869) | |
| T1-02 | `tests/unit/about-files.test.ts:4` | nit | Fixed (bcff869) | |
| T1-03 | `tests/unit/about-files.test.ts:28` | minor | Fixed (bcff869) | |
| T1-04 | `tests/unit/apps-script.test.ts:149 (also 168, 175, 176)` | nit | Fixed (bcff869) | |
| T1-05 | `tests/unit/calculator-gates.test.ts:224` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-06 | `tests/unit/estimate.test.ts:96` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-07 | `tests/unit/estimate.test.ts:106` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-08 | `tests/unit/lead-api.test.ts:180` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-09 | `tests/unit/layer.test.ts:21` | minor | Fixed (bcff869) | |
| T1-10 | `tests/unit/final-content.test.ts:28` | minor | Fixed (bcff869) | |
| T1-11 | `tests/unit/final-content.test.ts:60` | minor | Fixed (bcff869) | |
| T1-12 | `tests/unit/footer-style.test.ts:140` | nit | Fixed (bcff869) | |
| T1-13 | `tests/unit/hero-style.test.ts:72` | nit | Fixed (bcff869) | |
| T1-14 | `tests/unit/estimate.test.ts:55` | nit | Accepted: literal dates pin the approved tariff year on purpose | |
| T1-15 | `tests/unit/popup-config.test.ts:9` | major | Fixed (d15bdb9, protected, approved) | |
| T1-16 | `tests/unit/no-secrets.test.ts:29` | minor | Fixed (b3c7bda): no hidden read errors; design/ scanned; name list exact | |
| T1-17 | `tests/unit/no-secrets.test.ts:20` | minor | Fixed (b3c7bda): no hidden read errors; design/ scanned; name list exact | |
| T1-18 | `tests/unit/no-secrets.test.ts:39` | nit | Fixed (b3c7bda): no hidden read errors; design/ scanned; name list exact | |
| T1-19 | `tests/unit/lead-form.test.ts:50` | nit | Fixed (bcff869) | |
| T1-20 | `tests/unit/lead-form.test.ts:17` | nit | Fixed (bcff869) | |
| T1-21 | `tests/unit/lead-schema.test.ts:38` | nit | Fixed (bcff869) | |
| T1-22 | `tests/unit/lead-form.test.ts:23` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-23 | `tests/unit/pricing.test.ts:22` | nit | Fixed (bcff869) | |
| T1-24 | `tests/unit/pricing.test.ts:29` | nit | Fixed (bcff869) | |
| T1-25 | `tests/unit/pricing-style.test.ts:29` | minor | Fixed (bcff869) | |
| T1-26 | `tests/unit/pricing-style.test.ts:13` | minor | Fixed (bcff869) | |
| T1-27 | `tests/unit/pricing-content-parity.test.ts:33` | nit | Fixed (bcff869) | |
| T1-28 | `tests/unit/tariff-oracle.test.ts:158-166` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T1-29 | `tests/unit/services-style.test.ts:43-44` | minor | Fixed (bcff869) | |
| T2-01 | `tests/e2e/about.spec.ts:30` | nit | Fixed (ee46df1) | |
| T2-02 | `tests/e2e/calculator-connection-load.spec.ts:10` | minor | Fixed (ee46df1) | |
| T2-03 | `tests/e2e/controls.spec.ts:7` | minor | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-04 | `tests/e2e/floating-buttons.spec.ts:40` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-05 | `tests/e2e/header.spec.ts:66` | nit | Fixed (ee46df1) | |
| T2-06 | `tests/e2e/mobile-menu.spec.ts:8` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-07 | `tests/e2e/popup.spec.ts:9` | nit | Fixed (ee46df1) | |
| T2-08 | `tests/e2e/quote-links.spec.ts:68` | minor | Fixed (ee46df1) | |
| T2-09 | `tests/e2e/pricing-card-style.spec.ts:72` | minor | Fixed (ee46df1) | |
| T2-10 | `tests/e2e/pricing-design-parity.spec.ts:185` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-11 | `tests/e2e/pricing-final.spec.ts:78` | minor | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-12 | `tests/e2e/seo.spec.ts:156` | nit | Fixed (ee46df1) | |
| T2-13 | `tests/e2e/seo.spec.ts:89` | nit | Fixed (ee46df1) | |
| T2-14 | `tests/e2e/quote-links.spec.ts:6` | nit | Fixed (ee46df1) | |
| T2-15 | `tests/e2e/seo.spec.ts:65` | nit | Fixed (ee46df1) | |
| T2-16 | `tests/visual/footer.spec.ts:32-45` | major | Fixed (ee46df1) | |
| T2-17 | `tests/shots/shots.spec.ts:10` | minor | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-18 | `tests/visual/compare.ts:124` | nit | OPEN: test removal approved in principle; not done yet (blocked by a safety check on deletions) | |
| T2-19 | `tests/visual/contact.spec.ts:5-7` | nit | Fixed (ee46df1) | |
| T2-20 | `tests/visual/footer-sizes.spec.ts:4-5` | nit | Fixed (ee46df1) | |
| T2-21 | `tests/visual/footer-sizes.spec.ts:13-25` | nit | Fixed (ee46df1) | |
