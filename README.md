# Thriveni Enterprise

Website for Thriveni Enterprise, Hyderabad: solar, construction, drawings, accounts and websites from one team. Live site: https://thrivenienterprise.com

## What is in the site

One page, in this order: hero, services ("Start from what you want" and "What we do"), solar calculator, prices, work, about, reviews, contact form, FAQ, footer. A fixed Contact and WhatsApp button stays on screen. A privacy page lives at `/privacy`.

The look comes from six final design files in `design/` (`hero`, `footer`, `services`, `pricing`, `about`, `contact`). They are read only.

Some parts stay hidden until the owner confirms the facts behind them. Nothing is invented. The floating Contact and WhatsApp buttons are frozen as the owner finalised them.

| Part | Shows when |
| --- | --- |
| A price on a plan | The plan is confirmed and has a price and a GST value. Otherwise: "Quote after a call" |
| Calculator savings, and the bill input for a home | `solarConfig.tariffVerified` is true and today is inside the tariff year (1 April 2026 to 31 March 2027). Verified 8 December 2026 (`content/solar.ts`) |
| Government support panel and subsidy row | `solarConfig.subsidyVerified` is true and the subsidy date has not passed. Verified 8 December 2026; the date is 31 March 2027 |
| Work, Reviews, FAQ | Work and Reviews: real content with permission. FAQ: at least four answers have `confirmed: true` (`content/faq.ts`) |

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, hosted on Netlify. Enquiries go to `/api/lead`, which passes them to a Google Apps Script that saves a row and sends the emails. Spam is blocked with Cloudflare Turnstile.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Checks. CI runs lint, typecheck, unit tests, e2e and five visual specs (hero, services, footer, about, contact) before a pull request is merged. `npm run compare` runs every visual spec locally, including `footer-sizes`:

```bash
npm run lint
npm run typecheck
npm run test         # unit tests (vitest)
npm run build
npm run e2e          # browser tests (Playwright). Builds and serves the site itself
npm run shots        # screenshots into proof/ (never committed)
npm run compare     # the six design files against the built site, limit 0.3%
```

Keys and addresses are set as variables in Netlify. Never write them in a file. See `Docs/DEVELOPER.md`.

## Folders

| Path | Holds |
| --- | --- |
| `app/` | Pages, `api/lead`, metadata |
| `components/` | `hero`, `footer`, `sections`, `lead` (the form), `floating`, `v4` (shared parts and `te4.css`), `effects`, `layout`, `ui`, `analytics` |
| `content/` | All business text, prices and settings |
| `lib/` | Pure functions with tests (the calculator sums are in `lib/estimate.ts`) |
| `apps-script/` | Google Apps Script source |
| `design/` | The six approved design files. Read only |
| `Docs/` | `PLAN.md`, `CHECKS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`, `DOCS-REVIEW-V5.md`, `REVIEW-2026-11-28.md` |
| `tests/` | `unit`, `e2e`, `visual`, `shots` |

## Working on it

Read `AGENTS.md` first, then `Docs/HANDOVER.md` ("Now") and `Docs/PROGRESS.md` (the F table). The work is in parts, F1 to F24 (`Docs/PLAN.md` section 24). Each part is one branch, `task/F<n>-<name>`, one commit per sub-task, and one pull request into `Final-production`. Nobody pushes to `main` or `Final-production` directly, and the pull request is merged by the owner.
