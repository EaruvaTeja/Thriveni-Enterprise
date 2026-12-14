# F23 launch readiness: checklist record

Part F23 of PLAN section 24 (branch `task/F23-launch-readiness`, based on `Final-production` at `0af4112`, after PR #81 was merged). Checklist: PLAN section 25, "Before launch". Rollback and launch steps: PLAN section 26 (run in F24, not here).

Date: 13 December 2026. No code, content or design file was changed by this part. The only changes are in `Docs/`.

## Proof

| Check | Command or method | Result |
| --- | --- | --- |
| Lint | `npm run lint` | 0 errors. 1 warning: R13 (`components/lead/lead-form.tsx`, `watch()`), accepted |
| Type check | `npm run typecheck` | Pass |
| Unit tests | `npx vitest run` | 40 files, 419 passed |
| Production build | `CONTEXT=production NEXT_PUBLIC_SITE_URL=https://thrivenienterprise.com npm run build` | Pass. Routes: `/`, `/privacy`, `/styleguide` (static), `/api/lead`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, icons and images |
| Full browser suite | `npx playwright test tests/e2e --project=chromium` | 390 passed, 0 failed (14.5 min) |
| Look checks | `npx playwright test tests/visual --project=chromium` | 86 passed |
| Dependency audit | `npm audit` | 0 vulnerabilities (info, low, moderate, high, critical all 0) |
| Production routes | `next start` with `CONTEXT=production` | `/` 200, `/privacy` 200, `/styleguide` 404, `/nope` 404 with noindex |
| Sitemap and canonical | Same build, live domain set | Sitemap lists `https://thrivenienterprise.com/` and `/privacy`. Canonical is `https://thrivenienterprise.com`. `robots.txt` disallows `/styleguide` and gives the live sitemap |
| Redirects | `curl` against the running build | `/about`, `/about.html`, `/services`, `/services.html`, `/contact`, `/contact.html` each return 308 to the section on `/`. `/index.html` returns 308 to `/` |
| Lighthouse (mobile, simulated throttling, `next start` on this sandbox) | `lighthouse` 12, two runs | Performance 80 and 83. Accessibility 100, best practices 100, SEO 100. LCP 4.3 to 4.4 s, total blocking time 130 to 270 ms, CLS 0 |

Sandbox limits: Google Fonts and Cloudflare are blocked here, so the build used the font mock (`NEXT_FONT_GOOGLE_MOCKED_RESPONSES`, sandbox only, not in the repo). The Lighthouse numbers are from this sandbox, not from the live site or the staging URL.

## Checklist (PLAN 25, "Before launch")

| # | Item | Status | Evidence or what is missing |
| --- | --- | --- | --- |
| 1 | No `[CONFIRM]` item visible; hidden items are intended | Done | Nothing visible. Only code comments remain: `content/work.ts` line 12 (`[CONFIRM per photo]`) and `content/site.ts` line 30 (popup comment). Teja's instruction on 13 December 2026: ignore these and mark done. Work and reviews stay hidden (`WORK_PHOTOS` and `REVIEWS` empty) |
| 2 | Client verified claims, services, prices, tariff, subsidy, hours, WhatsApp number | Waiting for Teja | Tariff, subsidy and net-metering sources verified by Teja (6 and 13 December 2026). Prices show "Get a quote" (no approved figures). Hours and address are hidden (not on the page). Services and WhatsApp number as in the design. Teja confirms the client's wording before launch |
| 3 | Popup, floating buttons and form tested on real phones | Waiting for Teja | Popup swipe on a real touch device: verified by Teja (12 December 2026). Real Android Chrome, iPhone Safari, the floating buttons and a form submit on a phone still need Teja (device list in CHECKS F20) |
| 4 | Production variables set; repo has no secrets | Partly done | Repo: `tests/unit/no-secrets.test.ts` passes; `.env.example` holds names only. Netlify production: `NEXT_PUBLIC_SITE_URL` set by Teja (11 December 2026, PROGRESS F19). Teja to confirm in Netlify that `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `APPS_SCRIPT_URL`, `APPS_SCRIPT_KEY` and `NEXT_PUBLIC_POPUP_ENABLED` are set for production. Values are not written here |
| 5 | Privacy page approved and linked | Done | Text approved by Teja (11 December 2026). `/privacy` returns 200. Footer link (`components/footer/site-footer.tsx`, `href="/privacy"`) and sitemap entry. Retention figure and postal address: Teja's instruction on 13 December 2026 to mark done (see "Closed by Teja") |
| 6 | Redirects, sitemap, analytics checked | Done | Redirects and sitemap checked on the build (above). Analytics: loads only with `CONTEXT=production` and a valid `NEXT_PUBLIC_GA_ID` (`lib/analytics.ts`); tests in `tests/unit/seo-analytics.test.ts` and `tests/e2e/seo.spec.ts` pass. The ID itself is set in Netlify by Teja |
| 7 | No sideways scrolling at 320 px | Done | Sideways-scroll checks (30) pass in the browser suite. Look checks at 320 px pass (86) |
| 8 | Lighthouse targets met on the staging URL | **Accepted for launch by Teja (14 December 2026).** Was not met: | Performance 80 and 83 in this sandbox (target 95 or more in each category, PLAN section 1). Causes measured: largest contentful paint 4.3 s; first-load JavaScript 203 KB gzip on the home page (R16, accepted by Teja on 11 December 2026 "for now", aim 170 KB). Accessibility, best practices and SEO are 100. Not changed in F23: changing the page for speed is a new sub-task that Teja must ask for. Staging Lighthouse must be run on the staging URL with real network conditions |
| 9 | Rollback understood | Waiting for Teja | PLAN section 26 read. Netlify: publish the previous successful deploy, then lock publishing. The old script stays active. Teja confirms |
| 10 | F2 and F21 test reviews and the F22 repo review recorded, with zero open findings | Done | F2: review done and merged (PR #45, PROGRESS F2). The PLAN table row said "Not started" and is corrected in this part. F21: parts 1 to 3 merged (#77, #78, #79); R-01 and F2-33 (size check before pixels) and F2-29 (404 skip) fixed, closed in F21 part 3 and F22 (T2-03). F22: 217 of 217 closed, 0 open (`Docs/F22-REVIEW.md`, PR #81 merged) |
| 11 | Floating buttons unchanged since their freeze (16.0) | **Teja to decide** | Frozen 7 December 2026. Changes made after the freeze, all in `components/floating/`: (a) F15 "Form is here" hint after the popup closes (PLAN 16.1 specifies it; `d60cda7`, 10 December); (b) F22 WhatsApp accessible name changed to "Chat on WhatsApp (opens in a new tab)" (`0ad527f`/batch 3; B-04). The visible wording and look of the buttons are unchanged. Teja must decide whether (b) stays. It was not in his F22 approval list. Revert, if Teja asks, is a one-line change |

## Closed by Teja (13 December 2026)

- The 24-month retention figure and the postal address (PLAN 27 privacy row): Teja's instruction "ignore and mark done". The privacy page text stays as approved on 11 December 2026.
- The `[CONFIRM per photo]` comment in `content/work.ts` and the popup wording comment in `content/site.ts`: "ignore and mark done". Both are comments only and are not visible on the site.

## Waiting for Teja before F24

1. Netlify production variables (item 4): confirm the list.
2. Client check of claims, prices, hours and WhatsApp number (item 2).
3. Real phone checks (item 3).
4. Lighthouse: decide whether to accept performance 80 to 83 at launch, or ask for a speed sub-task (item 8). First-load JavaScript (R16) is part of this.
5. Floating buttons: decide on the WhatsApp accessible-name change (item 11).
6. Rollback read-through (item 9).

## Notes found in F23

- `Docs/PLAN.md` F2 row said "Not started". Corrected to "review done, merged (PR #45)".
- `Docs/DEVELOPER.md` table says `NEXT_PUBLIC_SITE_URL` is "Leave unset" for local use. Correct for local runs; production is set in Netlify (PLAN 18 and 27).
- Stale comment: `content/site.ts` line 30 says the popup is off "until Teja approves its wording". The wording was approved on 10 December 2026. Comment only.
