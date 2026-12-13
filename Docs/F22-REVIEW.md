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
