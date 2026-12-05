# Thriveni Enterprise

Website for Thriveni Enterprise, Hyderabad: solar, construction, drawings, accounts and websites from one team. Live site: https://thrivenienterprise.com (not yet changed; the new site is on staging).

## What is in the site

One page, in this order: hero, services ("Start from what you want" and "What we do"), solar calculator, pricing, work, about, reviews, contact form, FAQ, footer. A fixed Contact and WhatsApp button stays at the bottom right. Plus `/privacy`.

The look comes from the six final design files in `design/` (`hero`, `footer`, `services`, `pricing`, `about`, `contact`). They are read only. The built site matches them exactly, except for the items listed in `Docs/PLAN.md` section 7.3.

Some parts stay hidden until the owner confirms the facts behind them. Nothing is invented.

| Part | Shows when |
| --- | --- |
| A price on a plan | The plan is confirmed and has a price and a GST value. Otherwise: "Quote after a call" |
| Calculator savings and bill input | `solarConfig.tariffVerified` is true (`content/solar.ts`) |
| Government support panel | `solarConfig.subsidyVerified` is true and the subsidy date has not passed |
| FAQ | At least four answers have `confirmed: true` (`content/faq.ts`) |
| Work and reviews | The owner has the photos and permission |
| About pictures | Real photos from the owner (no SVG) |

## Stack

Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, hosted on Netlify. Enquiries go to `/api/lead`, which passes them to a Google Apps Script that saves a row and sends the emails.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

Checks (all must pass before a part is merged):

```bash
npm run lint
npm run typecheck
npm run test         # unit tests (vitest): design guard, style checks, rules
npm run build
npm run e2e          # browser tests (Playwright). Builds and serves the site itself
npm run shots        # screenshots into proof/ (never committed)
npm run compare      # the design files against the built sections, limit 0.3 %
```

Keys and addresses are set as variables in Netlify. Never write them in a file. See `Docs/DEVELOPER.md`.

## Folders

| Path | Holds |
| --- | --- |
| `app/` | Pages, `api/lead`, metadata |
| `components/` | `hero`, `footer`, `floating`, `sections`, `lead` (the form), `v4` (shared parts and `te4.css`), `effects`, `layout`, `ui` |
| `content/` | All business text, prices and settings |
| `lib/` | Pure functions with tests (the calculator sums are in `lib/estimate.ts`) |
| `apps-script/` | Google Apps Script source |
| `design/` | The six final design files. Read only |
| `public/images/` | Pictures (real photos from the owner) |
| `Docs/` | `PLAN.md`, `CHECKS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`, `REVIEW-2026-11-28.md` |
| `tests/` | `unit`, `e2e`, `visual`, `shots` |

## Working on it

Read `AGENTS.md`. The work is split into 21 parts (F1 to F21, `Docs/PLAN.md` section 24). Each part is one branch, one pull request into `Final-production`, merged by the owner. Nobody pushes to `main` before launch.
