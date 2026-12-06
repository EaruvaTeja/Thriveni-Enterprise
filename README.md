# Thriveni Enterprise

Website for Thriveni Enterprise, Hyderabad: solar, construction, drawings, accounts and websites from one team. Live site: https://thrivenienterprise.com

## What is in the site

One page, in this order: hero, services ("Start from what you want" and "What we do"), solar calculator, prices, work, about, reviews, contact form, FAQ, footer. A fixed Contact and WhatsApp button stays on screen. A privacy page lives at `/privacy`.

The look comes from six final design files in `design/` (`hero`, `footer`, `services`, `pricing`, `about`, `contact`). They are read only.

Some parts stay hidden until the owner confirms the facts behind them. Nothing is invented.

| Part | Shows when |
| --- | --- |
| A price on a plan | The plan is confirmed and has a price and a GST value. Otherwise: "Quote after a call" |
| Calculator savings and bill input | `solarConfig.tariffVerified` is true (`content/solar.ts`) |
| Government support panel | `solarConfig.subsidyVerified` is true and the subsidy date has not passed |
| FAQ | At least four answers have `confirmed: true` (`content/faq.ts`) |

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, hosted on Netlify. Enquiries go to `/api/lead`, which passes them to a Google Apps Script that saves a row and sends the emails. Spam is blocked with Cloudflare Turnstile.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Checks (all must pass before a branch is merged):

```bash
npm run lint
npm run typecheck
npm run test         # unit tests (vitest)
npm run build
npm run e2e          # browser tests (Playwright). Builds and serves the site itself
npm run shots        # screenshots into proof/ (never committed)
npm run compare      # hero, footer, services and contact against design/*.html, limit 0.3%
```

Keys and addresses are set as variables in Netlify. Never write them in a file. See `Docs/DEVELOPER.md`.

## Folders

| Path | Holds |
| --- | --- |
| `app/` | Pages, `api/lead`, metadata |
| `components/` | `hero`, `footer`, `sections`, `lead` (the form), `floating`, `v4` (shared parts and `te4.css`), `effects`, `layout`, `ui` |
| `content/` | All business text, prices and settings |
| `lib/` | Pure functions with tests (the calculator sums are in `lib/estimate.ts`) |
| `apps-script/` | Google Apps Script source |
| `design/` | The six approved design files. Read only |
| `Docs/` | `PLAN.md`, `CHECKS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`, `REVIEW-2026-11-28.md` |
| `tests/` | `unit`, `e2e`, `visual`, `shots` |

## Working on it

Read `AGENTS.md` first, then `Docs/HANDOVER.md` ("Now") and `Docs/PROGRESS.md`. Work on a `task/` branch, one commit per sub-task, and open a pull request into `Final-production`. Nobody pushes to `main` or `Final-production` directly.
