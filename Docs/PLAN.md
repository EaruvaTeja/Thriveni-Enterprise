# PLAN.md: Thriveni Enterprise website

**Version 5.5 (final master plan), 13 December 2026.** Replaces version 4.0 (5 December 2026) and every earlier version. It keeps all the rules of version 3.0 and the design rules of version 4.0, and adds the F-part structure (section 24), the freeze rule (24.0), the test review and the repo review (F2, F21, F22), and the floating buttons frozen as Teja finalised them (16.0). Nothing is removed from the earlier versions without a line in section 29.

Owner: Teja. Repo: `EaruvaTeja/Thriveni-Enterprise`. Staging: `Final-production` and its Netlify test site. Live site: https://thrivenienterprise.com (`main`, not yet changed).

**Read first:** `AGENTS.md` (rules for the AI), then `Docs/HANDOVER.md` ("Now"), then `Docs/PROGRESS.md` (the F table).

---

## Contents

0 How to use the file and the F map · 1 Project · 2 Locked decisions · 3 Rules for the AI · 4 Status (4.0 now; 4.1 to 4.3 history) · 5 Stack and structure · 6 Design system · 7 Design files: exact match · 8 Page map and header · 9 Hero · 10 Services · 11 Solar calculator · 12 Pricing · 13 Work, About, Reviews · 14 FAQ · 15 Contact form · 16 Popup and floating buttons (16.0 frozen) · 17 Footer · 18 Lead API and Apps Script · 19 SEO, privacy, 404 · 20 Quality rules · 21 Images and brand files · 22 Environment and security · 23 Git workflow · 24 Tasks: the F parts · 25 Testing and launch checklist · 26 Launch and rollback · 27 Inputs needed · 28 Risks · 29 Changes to the plan · A Privacy policy · B Sources · C Earlier task list (T numbers, history)

---

## T16 update (4 December 2026): final designs

Teja replaced the look of the hero, footer, services, pricing, about and contact sections with six final files, now in `design/`: `hero.html`, `footer.html`, `services.html`, `pricing.html`, `about.html`, `contact.html`. **Where this block and an older section below disagree, this block wins.** Nobody edits those six files. The test in `tests/unit/design.test.ts` protects all six.

| Plan section | What the final design changes |
| --- | --- |
| 9 Hero, 17 Footer | New hero buttons and brand name ("Thriveni Enterprise", "Thriveni" on small screens), new footer wordmark, "Contact us" link to `#contact`, Privacy Policy link to `/privacy`. The pixel compare uses the new files (limit 0.3%) |
| 10 Services | "Start from what you want" (five lines, each opens a service) and "What we do" (tabs on wide screens, a list on screens up to 900 px). Each service shows what is included, who it suits and what it pairs with |
| 11 Calculator | New layout with panels, kW stepper and a "How we worked this out" list. **Flags on (6 December 2026):** Teja confirmed the tariff and the subsidy, so `tariffVerified` and `subsidyVerified` are `true`. The savings lines, the government panel and the subsidy row show. The subsidy hides itself after 31 March 2027 (`subsidyExpiryDate`). The gates stay in the code; only Teja changes the flags. Business mode never uses the home tariff. The calculator sits inside the single Pricing section (#pricing). All sums stay in `lib/estimate.ts` |
| 12 Pricing | Five service buttons (a dropdown on phones), one card per proposed plan, a "Something else?" card and a three-step quote process. A price shows only when `canShowPrice(plan)` is true, otherwise "Quote after a call". The sample prices and "Show sample prices" switch in `design/pricing.html` are **not shipped** |
| 13 About | New About section with a "Who we are" quote, "What we help with", "From plan to finished work" (three pictures), "How we work" and a "Start here" band. Pictures are four drawn illustrations in `public/images/about-*.jpg` (not photographs). The wording is `[CONFIRM]` until Teja approves it |
| 14 FAQ | Four topic groups (solar, building, pricing, working). Still hidden until at least four answers are `confirmed: true` |
| 15 Contact | New contact section and form markup. Same lead stack: React Hook Form, zod, Turnstile, `/api/lead`, draft and quote prefill. Service pills on wide screens, a dropdown on phones. New optional "location" field |
| 16 Floating buttons | Two independent Contact and WhatsApp circles in one horizontal row at the bottom right (`components/floating`); the wrapper is layout-only, with no visible capsule. Contact saves source `floating` |

New code lives in `components/v4` (shared parts and `te4.css`, the stylesheet for the services, pricing, about and contact finals, scoped under `.te4`) and `components/floating`. Business text for these sections lives in `content/` (`services.ts`, `pricing.ts`, `about.ts`, `faq.ts`, `solar.ts`).

**Hero frozen (4 December 2026, T17).** **Services checked against its design and tested like the hero (T18, same date):** About cards open their service, the detail title is bold, and design and built page are compared in three ways (CSS values, actions, pixels). **Contact done the same way (T20, 5 December):** focus after a failed send, form height, the small "(optional)" and placeholder look, and a `91` mobile prefix now match the design. Pricing, calculator and about get the same treatment when Teja says.

Still needed from Teja: confirm the About wording, confirm prices, tariff and subsidy so those parts switch on. Real photos may replace the About illustrations later (T12.1.2).

---

## 0. How to use this file

- This is the single source for **what** to build and **why**. Status lives in `Docs/PROGRESS.md`. Where work stands lives in `Docs/HANDOVER.md`. Teja's own steps live in `Docs/DEVELOPER.md`.
- **The design files are the final designs.** The six files in `design/` (`hero`, `footer`, `services`, `pricing`, `about`, `contact`) are read only. The built site matches them exactly, in layout, spacing, type, colour, motion, states and behaviour. The only exceptions are listed in section 7.3. The floating buttons are the one place the site differs from the design on purpose: Teja finalised them, and they are frozen (16.0).
- **Order of authority:** Teja's message in the current chat → `AGENTS.md` → section 7 (exact match) → the design file → this plan → `CHECKS.md`.
- `[CONFIRM]` marks a fact that Teja or the client must supply. Never invent it. The marker never appears on the website. Section 27 says what to use while it is missing.
- To change a decision, edit this file in its own commit and add a line in section 29.

### 0.1 Naming: F numbers (the numbering used from version 4.0)

- **Part** `F3` (one branch, one pull request, one chat). **Sub-task** `F3.2` (one commit). Example: `F3.2: match the hero pause button focus`.
- Numbers only go up. A sub-task that is redone gets a new number and the old one stays with a note.
- A commit message starts with the sub-task ID. A branch is `task/F<number>-<short-name>`.
- The F map is section 24.1. Parts F1 to F24.

**Older numbers.** Earlier documents use `T` numbers (for example `T3.3.2`). They are history. Appendix C keeps the full earlier list. The table below says which F part now owns each earlier item. Work merged under an earlier number is reviewed again in the part that now owns it.

| Earlier ID | Now | Work |
| --- | --- | --- |
| T0.1, T0.2 | F1 | Repo, branches, client answers |
| T1.1, T1.2, T2.1 | F2 and F3 (foundation, controls) | Styling, fonts, checks, controls (merged) |
| T3.1 to T3.3, T17.1 | F3 | Hero |
| T11.1 floating buttons | F4 | Contact and WhatsApp buttons (frozen) |
| T4.1 to T4.2 | F5 (footer) and F16 (frame and links) | Footer, page frame, header, links |
| T5.1, T18.1 | F6 | Services |
| T6.1 to T6.2 | F7 | Solar calculator |
| T7.1, T19.1, T19.2, T19.3, T24 | F8 | Pricing |
| T8.1 | F9 (About), F10 (Work), F11 (Reviews), F12 (FAQ) | Content sections |
| T9.1 | F13 | Apps Script |
| T10.1 | F14 | Lead form and API |
| T11.1 popup | F15 | Popup |
| T12.1 | F18 | Brand and images |
| T13.1 | F19 | SEO and privacy |
| T14.1 | F20 | Testing and fixes |
| T15.1 | F23 and F24 | Launch readiness and launch |
| T16 | F16 | Six final designs |
| T20.1 | F17 | Contact |
| T21 | F5 | Footer (final) |

### 0.2 Companion files

| File | What it holds |
| --- | --- |
| `AGENTS.md` (top folder) | Rules for the AI, the full cycle of a part, the report shape |
| `Docs/CHECKS.md` | Ready-made setup and test code (sections 1 to 9), the GitHub checks (10), the test trust audit and how to re-run it (11) |
| `Docs/PROGRESS.md` | The F table, the freeze record, the findings, the proof for every sub-task |
| `Docs/HANDOVER.md` | Where work stands now, and the log |
| `Docs/DEVELOPER.md` | Teja's manual steps and his part of each part |
| `Docs/DOCS-REVIEW-V5.md` | What was reviewed to make version 5, and what changed from version 4 |
| `Docs/REVIEW-2026-11-28.md` | Why the first tasks were redone (history) |

- **Staging** in this plan means the `Final-production` branch and its Netlify test site. `main` is the live site.

### 0.3 Starting an AI chat (version 5)

Open a new chat and paste, changing the number:

```
Follow AGENTS.md. Do part F3 end to end, in this chat.
Start with your analysis and plan, then do the whole part.
```

The AI reads AGENTS, HANDOVER and PROGRESS first, then does the full cycle in AGENTS and stops.

---

## 1. Project

Thriveni Enterprise is a Hyderabad business offering rooftop solar, home construction, AutoCAD drawings, Tally accounting and websites.

**Goal:** replace four static pages with one light, distinctive, fast page that turns visitors into enquiries, plus a small privacy page. Every enquiry is saved to Google Sheets and emailed to the client.

| Measure | Target |
| --- | --- |
| Valid enquiry saved | Every time, exactly once |
| Lead email | Sent on save; retried automatically if it fails |
| Mobile Lighthouse: performance, accessibility, best practices, SEO | 95 or more each |
| LCP / INP / CLS | ≤ 2.5 s / ≤ 200 ms / ≤ 0.1 |
| Smallest width | 320 px with no sideways scrolling |

Expected traffic: about 10 to 20 visitors and fewer than 10 forms. **Keep the system simple.**

---

## 2. Locked decisions

| # | Decision |
| --- | --- |
| D1 | One page (`/`) plus `/privacy`. Old URLs redirect permanently |
| D2 | Next.js (App Router), React, TypeScript, Tailwind CSS. shadcn/ui only where it helps |
| D3 | Hosting stays on Netlify. Domain stays at Spaceship |
| D4 | Google Sheets stays as the database, through a new Apps Script |
| D5 | One live Apps Script project and one web app URL, with two jobs: save a lead and email it (with retries). A test copy serves staging |
| D6 | Light theme. **Hero and footer designs are approved** (27 November 2026) and are in `design/` |
| D7 | The enquiry popup opens **once**, 15 s after arrival. It never reopens by itself |
| D8 | Floating buttons at the bottom right: **Contact** (scrolls to the form) and **WhatsApp**. Teja finalised them; **frozen** (16.0) |
| D9 | One enquiry form component, used in two places: popup and contact section. There is no other dialog |
| D10 | Pricing section and solar calculator. Only confirmed numbers are published |
| D11 | Branches: `task/F<n>-name` (one per part, the F table in 24.1) → `Final-production` (staging) → `main` (live, after Teja's approval) |
| D12 | No animation library and no 3D library. SVG, canvas and CSS only |
| D13 | The services section reuses the hero's drawings, so the site needs no AI-generated pictures |
| D14 | The separate "process" section is dropped. The hero's four-step strip does that job |
| D15 | The approved design files are protected by an automatic test. The hero and footer must pass an automatic comparison with them |
| D16 | Nothing is "done" without proof: command output, and pictures for anything visible |
| D17 | A part is **frozen** when the AI's own review passes with zero open items (24.0). Teja can ask for a frozen part to be reopened in the chat |
| D18 | One part at a time (section 3), each sub-task its own commit. One fixed, strong AI model for the whole project (DEVELOPER 6.3) |
| D19 | One part per chat, with the full cycle (24.0). The AI opens the pull request; Teja merges |
| D20 | The test review (F2, F21) and the repo review (F22) are parts of their own. The repo is marked production ready only at F22, with zero open findings |
| D21 | The floating buttons are frozen by Teja's instruction (16.0). They are the one difference from the design files that Teja chose |
| D22 | Launch: Teja merges `Final-production` into `main`; the AI checks the live site in F24 and never merges |

Hosting note: a Netlify staff member [stated in 2021](https://answers.netlify.com/t/can-we-use-netlify-free-plan-for-commercial-purposes/41545/2) that the free plan can be used for commercial projects. Vercel's [terms](https://vercel.com/terms) limit its free Hobby plan to non-commercial use, so it is **not** the fallback.

---

## 3. Rules for the AI agent

1. **One part per chat.** Teja sends "F<number>" (or "F<number>.<sub-task>"). The AI does the whole part in that chat, following the full cycle in section 24.0: analysis, plan, code, review, tests, end-to-end review, docs, push, pull request, freeze decision and report. Then it stops. It does not start the next part.
2. **Do not wait for approval inside a part.** Write the plan at the top of the reply and carry it out. Anything that only Teja can do goes into the report under "Manual for Teja".
3. Read the plan sections, the design file and `CHECKS.md` that the part names **before** writing code. Do not guess.
4. **Match the design files exactly** (section 7). Copy, do not redesign. The floating buttons are frozen (16.0).
5. **Never edit anything in `design/`.** Never change, skip, delete or loosen a protected test (AGENTS, hard rules). A dead test may be removed only after Teja says yes in the chat.
6. Never invent content: no prices, inclusions, claims, reviews, years, counts, photos or addresses. Use the defaults in section 27.
7. All business text and numbers live in `content/`.
8. Add only packages that section 5 lists. Ask Teja before any other package.
9. This repo can be public. Never commit keys, script addresses, sheet IDs or real customer data. Test data is fake.
10. A part is done only when its "Done when" is proved (section 25). Zero tests run is not a pass. Report failures honestly.
11. Push the task branch and open the pull request into `Final-production`. **Never merge.** Never push to `main` or `Final-production`. Never change Netlify, domain, GitHub, Google or Cloudflare settings. Never touch the live sheet or the live script.
12. Test trust is the AI's job: for each rule a part touches, run a mutation check and report it (CHECKS 11).
13. A part is frozen when the AI's own review passes with zero open items (section 24.0). Frozen parts change only by a new sub-task that Teja asks for in the chat.
14. Every sub-task's commit updates `PROGRESS.md` and `HANDOVER.md`. A chat that may run out writes the next step into both files before it stops.

---

## 4. Status

### 4.0 Status at version 5.5 (13 December 2026)

Status is taken from the merge history of `Final-production` at `c38e4e6` (pull request #42 merged). **Nothing is frozen except the floating buttons.** The table in section 24.1 is the live status; this summary matches it.

| Part | What is merged | Frozen? |
| --- | --- | --- |
| Hero (F3) | Merged (PRs #34, #39); frozen in F3 | Yes |
| Floating buttons (F4) | Merged (PR #37) | **Yes, by Teja's instruction (7 December 2026)** |
| Footer (F5) | Merged (PRs #18, #41) | No |
| Services (F6) | Merged (PRs #35, #39); frozen in F6 | Yes |
| Calculator (F7) | Merged (PRs #22, #32, #42, #50). Tariff and subsidy flags on since 6 December 2026. Not frozen: waiting for Teja's tariff source record (section 27) | No |
| Pricing (F8) | Merged (PRs #36, #38, #42). Frozen in F8 on 8 December 2026 (F8.2, `7fe61cf`) | **Yes, in F8** |
| About (F9) | Built, four illustrations in (PR 58, 9 December 2026). Frozen in F20 (see Findings and freeze record in PROGRESS) | **Yes, in F20** |
| Work, Reviews (F10, F11) | Built, hidden until content | No |
| FAQ (F12) | Shown on the live site with 17 confirmed answers (Teja, 10 December 2026) | Yes, F12 |
| Apps Script (F13) | Merged (PR #68, `f13-squash`, 10 December 2026). 37 unit tests in `tests/unit/apps-script.test.ts`. Teja's live-copy check pending | **Yes, in F13** |
| Lead form and API (F14) | Merged (PRs #26, #28 to #31) | No |
| Popup (F15) | Merged as PR #70 (`d60cda7`), frozen in F20. Off until `NEXT_PUBLIC_POPUP_ENABLED` is true | **Yes, in F20** |
| Final designs (F16) | Merged (PR #71, `17c4e90`). Look checks for all six files: 105 pass at 0.3% (highest 0.19%) | No |
| Contact (F17) | Done and frozen (11 December 2026). Netlify test values set by Teja; form tested on the preview | Yes (11 December 2026) |
| Brand and photos (F18) | Done for icons and social images (earlier set kept). About pictures shown (Teja, 11 December 2026: the four About pictures stay). Work and reviews hidden for the first deploy | Work photos and reviews: yes (Teja), when available |
| SEO and privacy (F19) | Merged (PR #74, `0cc2b3c`). Frozen in F19 by Teja's instruction. Privacy text approved by the client (`PRIVACY.approved` is true, 11 December 2026). Header and footer on `/privacy` and the 404 page are the home page's | Merge: Teja |
| Quality (F20): merged (PR #75, `3956d77`), frozen with the merge (AI review passed; see CHECKS F20). Test review (F21): parts 1 and 2 merged (#77, #78), part 3 merged (PR #79, `7babe39`), frozen after Teja's decisions. Repo review (F22): in progress on `task/F22-repo-review`, not frozen, not production ready. Launch (F23, F24) | Not started | No |

**First deploy (decided by Teja, 11 December 2026):** the work section and the reviews section are hidden (`WORK_PHOTOS` and `REVIEWS` are empty). They have no real images or reviews yet, and they stay hidden until Teja sends real content (then those lists change). The four About pictures are shown (`ABOUT_PHOTOS_SHOWN` is true). Teja does not need to be asked again about these.

**Needed from Teja across the parts:** the real photos of the work for the About section and the work section (F9, F18; both hidden until then); the sheet test address and Cloudflare keys, set only in Netlify (F17); real-phone checks (F20); the client's confirmations (section 27); the tariff and subsidy sources on file (F7).

### 4.1 The old live site (checked 26 November 2026)

- `main` holds 4 HTML pages, 1 CSS file, 2 JavaScript files and about 13 MB of images, published as a static site.
- The owner reports the current form saves rows to a Google Sheet. The script lives outside the repo and sends no email.
- The old site's form settings are retired at launch. Create **new** ones.
- Branches seen on 28 November 2026: `main` and `Final-production` at the same commit; `add-readme` and `seo-phase1` already merged.

**Carry over:** Google Analytics ID (copy from the old `index.html`; in this repo use `git show v1-legacy:index.html`), business structured data, phone `+91 97046 18853`, email `thrivenienterprise@gmail.com`, Hyderabad service area. `[CONFIRM all current]`

**Do not carry over unless verified:** "12+ years" (the old site also says "Since 2010"), project counts, satisfaction percentages, testimonials, response-time promises. `[CONFIRM]`

### 4.2 Where the rebuild stood (history: 28 November 2026, commit `67853be`)

T0 to T7 of version 2.1 were committed to `Final-production`. A review found that they are not finished. The live site (`main`) is untouched. Full report: `REVIEW-2026-11-28.md`.

| Area | Found | Fixed in | Keep |
| --- | --- | --- | --- |
| Styling | Tailwind was never connected, so the page has almost no styles | T1.1 | Colour variables |
| Checks | Nothing looked at the screen; browser tests ran zero tests | T1.2 | Existing unit tests |
| Controls | Links nested inside buttons; many buttons only work on the text | T2.1 | Component files as a start |
| Hero | Not ported from the design | T3 | `lib/iso.ts` and `lib/contour.ts` maths (check against the design) |
| Footer | The design file was overwritten and an invented footer built | T0.1.1 (file), T4.1 | Nothing |
| Header, sections | Not sticky; several links go nowhere | T4.2 | Menu markup as a start |
| Services | Reuses the whole hero drawing | T5.1 | `content/services.ts` |
| Calculator | Sums are right; typing, flags and claims are wrong | T6 | `lib/estimate.ts` and tests |
| Pricing | Made-up inclusions and "Popular" labels | T7.1 | Plan type and tabs as a start |
| Records | Boxes ticked that are not true | T0.1.1 | History in `HANDOVER.md` |

**Old code is not proof of anything.** A sub-task is judged only by its "Done when", whatever already exists.

### 4.3 Scope

**In:** the one page, privacy page, 404, five services, solar calculator, pricing, work gallery, about, reviews, FAQ, enquiry form, popup, floating buttons, new Apps Script with email, SEO, analytics, redirects, brand files.

**Out for now:** login, dashboard, online payment, blog, CMS, second language, dark theme, other databases. `[CONFIRM: English only]`

---

## 5. Tech stack and project structure

| Need | Choice | Notes |
| --- | --- | --- |
| Runtime | Node.js 22 LTS (decision of 13 December 2026, section 29) | Next 16 [needs 20.9 or later](https://nextjs.org/docs/app/guides/upgrading/version-16) |
| Framework | Next.js 16.4.x (**16.4.6 or later**), React 19 | Use the newest patch at setup; pin exact versions. Exception: `class-variance-authority` is still `^0.7.1` in `package.json`, to be pinned to `0.7.1` in its own commit |
| Language | TypeScript, `strict: true` | |
| Styling | Tailwind CSS 4 with `@tailwindcss/postcss` | Both needed, same version (CHECKS 1). Tokens as CSS variables in `globals.css`. Hero and footer styles are plain CSS files copied from the design (7.1) |
| Components | Own small components; shadcn/ui may be used for Select, Accordion and Dialog (lightbox) | Restyle to section 6 |
| Forms | React Hook Form + Zod | One schema for browser and server |
| Icons | Lucide, 1.75 px stroke | No emoji. WhatsApp uses its official logo file |
| Fonts | `next/font/google` | Bricolage Grotesque (variable, optical size), Instrument Sans (variable), IBM Plex Mono 400/500. Latin subset (CHECKS 2) |
| Spam | Cloudflare Turnstile + hidden trap field | |
| Quality | ESLint CLI, Vitest, Playwright, GitHub Actions | Next 16 has no `next lint`. Prettier is optional |
| Package manager | npm, lock file committed | |

```
app/
  layout.tsx  page.tsx  globals.css  not-found.tsx
  privacy/page.tsx
  api/lead/route.ts
  sitemap.ts  robots.ts  manifest.ts  icon.svg  apple-icon.png  opengraph-image.png
components/
  layout/    site-header, section, legal.css
  floating/  floating-buttons, floating.css
  v4/        te4.css, icons, topic-select, ascii-rain, use-media
  hero/      hero.css, hero, hero-header, hero-motion, house-drawing, contour-map, map-cuts
  footer/    footer.css, site-footer, ascii-wordmark
  effects/   click-ring            (shared by hero and footer)
  sections/  services, calculator, pricing, work, about, reviews, faq, contact
  lead/      lead-form, popup, turnstile
  ui/        shadcn components
content/     site.ts services.ts solar.ts pricing.ts faq.ts work.ts reviews.ts
lib/         iso.ts contour.ts estimate.ts quote.ts lead-schema.ts analytics.ts
public/      images/brand  images/work  images/about
apps-script/ Code.gs  Email.gs  Setup.gs  appsscript.json
design/      hero.html  footer.html        (reference only, never served)
Docs/        PLAN.md  CHECKS.md  PROGRESS.md  HANDOVER.md  DEVELOPER.md  REVIEW-2026-11-28.md
tests/       unit/  e2e/  visual/  shots/
.github/     workflows/check.yml
proof/       pictures made by the tests (never committed)
AGENTS.md  netlify.toml  next.config.ts  postcss.config.mjs  vitest.config.mjs
playwright.config.ts  .env.example  opencode.jsonc
```

The folder is `Docs` with a capital D. Component file names are a guide; keep one clear file per job.

**Buttons and links.** An action is a `<button>`. Going somewhere is an `<a>` (or `<Link>`), styled with `buttonVariants()` when it should look like a button. Never put one inside the other. Do not use an `asChild` prop. Inside the hero and footer, use the design's own class names instead of shared components.

**Server components by default.** `"use client"` only for: house stage, motion toggle, steps strip, call box, click ring, ASCII wordmark, header menu, map overlay (eraser and cut-outs), quote link listener, calculator, pricing tabs, lead form, popup, floating buttons, lightbox, analytics. The hero headline, house drawing and contour map must appear **without JavaScript**.

---

## 6. Design system (taken from the approved files)

### 6.1 Character

Light sage paper, near-black green ink, thin ruled lines, isometric line drawings with pale fills, dashed leader lines with a small dot, pill buttons, underlined text controls, and characters (`+ % * :`) as the one playful material. The **hero drawing** and the **footer wordmark** are the two showpieces. Everything between them stays calm.

### 6.2 Colours

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#EBEEE8` | Page background |
| `--paper` | `#F7F9F5` | Alternate sections, footer |
| `--white` | `#FDFEFB` | Inputs, popup, secondary buttons |
| `--ink` | `#0F1D18` | Text, primary buttons, click ring |
| `--soft` | `#47564F` | Secondary text |
| `--line` | `rgba(15,29,24,.14)` | Dividers (decorative only) |
| `--field-line` | `#6F8077` | Input borders |
| `--edge` | `#4B6358` | Drawing outlines |
| `--green` | `#62CE8F` | Progress lines, selected dots, underlines. **Never text on light** |
| `--deep` | `#1D6B45` | WhatsApp button, green text when needed |
| `--sun` | `#F3D597` | Sun, highlight fills |
| `--error` | `#A52A1D` | Errors |

Drawing fills (top, side A, side B, window, panel, door):

| State | Top | A | B | Window | Panel | Door |
| --- | --- | --- | --- | --- | --- | --- |
| Resting | `#F8FAF5` | `#E6EBE2` | `#DAE1D7` | `#DEE6DF` | `#8AA297` | `#6C8377` |
| Selected | `#E3F3E8` | `#C7E8D2` | `#AADBBB` | `#F6FBF7` | `#6BAA89` | `#4F7563` |

Unselected layers use opacity .56. Selected outlines `#2F4A3E`.

Measured contrast: ink on bg 14.8:1; soft on bg 6.6:1; white on ink 17.2:1; white on deep 6.4:1; ink on green 8.9:1; field border on white 4.1:1; error on bg 6.1:1; green on bg only 1.7:1 (hence the text ban).

### 6.3 Type

| Role | Font | Size | Weight / line height / tracking |
| --- | --- | --- | --- |
| Hero h1 | Bricolage Grotesque | `clamp(3.4rem, 8.6vw, 7.6rem)`; `3rem` at ≤360 px | 700 / .93 / −.05em |
| Section h2 | Bricolage Grotesque | `clamp(2.4rem, 5vw, 4.25rem)` | 700 / 1.0 / −.04em |
| h3 | Bricolage Grotesque | `clamp(1.5rem, 2.4vw, 2rem)` | 600 / 1.15 / −.02em |
| Body | Instrument Sans | `1.0625rem` | 400 / 1.55, lines ≤ 65 characters |
| Small | Instrument Sans | `.9rem` | 400 or 500 |
| Figures, drawing labels | IBM Plex Mono | `.75rem` to `1.5rem` | 400 or 500, tabular numbers |

Sentence case. No all-capital labels, no small "eyebrow" text above headings.

### 6.4 Layout and controls

- Container: `max-width: 1360px`, side padding `clamp(16px, 4vw, 40px)`.
- Section padding `clamp(72px, 10vw, 140px)`. Spacing steps 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Section opening: h2 on the left, one short supporting line beside it on desktop, one 1 px rule below. Left aligned.
- Sections alternate `--paper` and `--bg`. The contact section is always `--bg` so the footer (`--paper`) stands apart. When a section is hidden, tones are recalculated.
- Radius: buttons and tabs pill; inputs and boxes 12 px; images 14 px. No resting shadows.

| Control | Rule |
| --- | --- |
| Primary button | Ink fill, white text, 48 px (header 40 px). Hover `#2B3B34`. Press scale .97 |
| Secondary button | White, 1 px line. Hover `#F4F6F1`, darker line |
| Ripple | Green at 50% from the press point, 650 ms (buttons, tabs, header links) |
| Tab | 34 px pill (44 px touch area). Selected: ink fill with a 6 px green dot |
| Text control | Underlined text, 2 px green line; ink line grows from the left on hover and focus |
| Leader line | 1 px dashed `--edge`, small circle at the start, label in mono |
| Input | White, `--field-line` border, 48 px, label above. Focus: ink border and 2 px ring. Error: red border and message below |
| Focus | 2 px ink outline, 3 px offset, on everything |

Touch targets at least 44 × 44 px. Hover is extra; all information is visible on touch.

### 6.5 Motion

| Motion | Where | Values |
| --- | --- | --- |
| Layer move | Hero and services drawings | 700 ms, `cubic-bezier(.2,.8,.2,1)` |
| Bob | Sun and website window | 5 s ease-in-out, 7 px |
| Click ring | Hero and footer only | Section 9.5 |
| Control response | Hover, press, open | 120 to 350 ms, same easing |
| Section entrance | None | Sections do not fade or slide in. Content is simply there |

Animate `transform` and `opacity` (progress line width is the exception). With reduced motion: no auto-cycle, bob, ring, smooth scroll or transitions.

---

## 7. Design files and required fixes

The fix numbers in the table below are "Fix 1" to "Fix 13". They are not part numbers (the parts are F1 to F24).

`design/hero.html` and `design/footer.html` are working prototypes. Rebuild them as React components that look and behave the same, with these **fixes applied during the build** (and the porting rules in 7.1 and 7.2):

| # | Where | Fix |
| --- | --- | --- |
| Fix 1 | Hero "WhatsApp us" | Link to the WhatsApp URL (16.3), not `#whatsapp` |
| Fix 2 | All "Get a quote" and "Contact" links | Go to the contact form section `#contact` |
| Fix 3 | Footer element | Its id becomes `site-footer`. `contact` belongs to the form section only |
| Fix 4 | Footer | Remove `min-height: 100svh`. Done and held by `footer-style.test.ts` (T21) |
| Fix 5 | Hero drawing labels | Add a background halo so "Solar" stays readable over the website window. Exact CSS below |
| Fix 6 | Hero at ≤ 360 px | Smaller headline, call text and button padding so the full phone number shows. Exact CSS below |
| Fix 7 | Click ring | Match the approved HTML's 25 requestAnimationFrame increments exactly, including the immediate first increment on pointerdown; keep the responsive radius in section 9.5 |
| Fix 8 | Timers | Pause timers and animation when the tab is hidden or the hero or footer is off screen; remove listeners when components unmount. For the footer the word and the ring only ask for frames while they are used, and clean up on unmount (`footer-behaviour.spec.ts`, T21) |
| Fix 9 | Navigation | Links to hidden sections (for example Work) are not rendered, in header, menu and footer. Footer checked in `footer-design-parity.spec.ts` (T21) |
| Fix 10 | Footer links | Add "Privacy" (in T13.1.3, with the page). The year in both © lines comes from the build date. Held by `footer-year.test.ts` (T21) |
| Fix 11 | Header | Add the sticky behaviour and current-section marker (section 8.2) |
| Fix 12 | Mobile menu | Close on link, Escape and outside tap; move focus back to the menu button |
| Fix 13 | Hero call box number | The number is a `tel:+919704618853` link marked `data-fix`. It looks exactly the same |

**Exact CSS for Fix 5 and Fix 6** (add at the end of `hero.css`):

```css
:where(.hero) #house .lb { paint-order: stroke; stroke: var(--bg); stroke-width: 4px; }
@media (max-width: 360px) {
  :where(.hero) h1 { font-size: 3rem; }
  :where(.hero) .cmd code { font-size: .8rem; padding-left: 12px; padding-right: 8px; }
  :where(.hero) .cmd button { padding: 0 12px; }
}
```

The footer wordmark must read **Thriveni**, eight letters ending in "i". (An earlier draft lacked the last "i"; the final file has it.)

### 7.1 How to port: copy, do not rewrite

1. **Markup:** copy the design's elements into JSX with the **same tags, ids and class names** (`class` becomes `className`; SVG attributes become camelCase). Do not turn them into Tailwind classes.
2. **Styles:** copy the rules of the design's `<style>` block into `components/hero/hero.css` or `components/footer/footer.css` and import that file in the component. Keep every number and colour. Use plain CSS files, not CSS modules.
3. **Keep styles inside their part:** both designs use names such as `.wrap` and `.brand`, and bare `h1` rules. Put `:where(.hero)` or `.foot` in front of general selectors, so they cannot change each other or the rest of the site. `:where()` keeps the original strength of the rule. The header is also used on other pages, so its rules must not depend on `.hero`: scope them to its wrapper `.navbar` (8.2), and use `:where(.hero, .navbar)` for `.btn`, `.brand` and `.wrap`.
4. **Shared base:** do not copy the design's `:root`, `html`, `body`, `::selection` or `a`/`button` reset rules. `globals.css` already provides the variables with the same names (CHECKS 2). Keep the design's `:focus-visible` look inside the part.
5. **Tailwind's reset** removes some browser defaults (margins, list padding). When the comparison shows a gap, set that property explicitly in the part's CSS file.
6. **Scripts:** move the design's script into client components, keeping its function names and numbers. What the script *draws* (house, map) is produced on the server by `lib/iso.ts` and `lib/contour.ts`, with the same elements; the script then only moves and highlights it. Every listener and timer is removed when the component unmounts.
7. **Fonts:** the canvas code names `'Bricolage Grotesque'`. That name works with `next/font`; redraw after `document.fonts.ready`.

### 7.2 What the comparison test expects

`npm run compare` (CHECKS 7) opens the design and your page side by side at 1440, 1024, 390 and 320 px with reduced motion.

| Rule | Detail |
| --- | --- |
| Same hooks | Hero: `#home`, `#house`, `#eraser`, `#map`, `.tab`, `.steps li` and the other ids and classes of the design. Footer: the element is `<footer class="foot" id="site-footer">` |
| Same shapes | The same number of shapes in `#house` and `#eraser`, the same map lines and labels, five tabs, four steps |
| Same controls | The same visible link and button names |
| Hidden sections | A link may be missing only because its section is hidden (Fix 9) |
| Added on purpose | Anything visible that the design does not have gets the attribute `data-added`: Privacy link, skip link, floating buttons, popup |
| Fix 13 | The phone link gets `data-fix` |
| Sticky bar | The wrapper that becomes sticky gets `data-sticky` (8.2) |
| Footer space | Room for floating buttons is written as `calc(<design value> + var(--float-space, 0px))` |
| Reduced motion | Nothing moves; Construction is selected; the motion control reads "Play" |

The test checks looks at rest. Hover, touch, timing and keyboard behaviour need their own tests and Teja's eyes.

---

### 7.3 Allowed differences (the only ones, version 5)

Anything not in this table must match the design exactly. If a difference is found, it is a bug: fix it, or ask Teja.

| Item | Why it may differ |
| --- | --- |
| Floating buttons (Contact and WhatsApp, bottom right) | **Teja finalised them and they are frozen** (16.0). They are a horizontal row, with no visible capsule |
| Google Sheet link and any sheet or script address | Kept out of the design and the repo (section 22) |
| Cloudflare Turnstile keys and wiring | Set per deploy in Netlify (section 22) |
| Lead form endpoint and where the lead goes | Built to plan section 15 |
| Form success and failure messages | Plan 15.3 wording where the design has only one line |
| WhatsApp prefilled text | Carries the enquiry details (plan 15.3) |
| Phone number as a `tel:` link | Needed on a real site |
| Sample prices and the "Show sample prices" switch in `pricing.html` | Prices are not confirmed by the client; not shipped |
| Pictures in `about.html` and the three plan pictures | Teja's own photos replace the design's pictures (section 21). Until then the frame shows |
| Sticky header wrapper | Needed for the fixed header (plan 8.2) |
| Drawing stops moving while off screen | Saves battery; the design's look is unchanged (plan 9.7) |
| Only one `h1` on the page (the hero's) | Section titles are `h2`. The calculator's title is an `h2` as well |
| The popup (F15) | Not in the design files. Built to plan 16.2 |
| `[CONFIRM]` wording | Until Teja approves it |

### 7.4 Where a design and the plan disagree

The design wins for look and behaviour. The plan wins for content, rules, data and privacy. If they conflict on a rule (for example, a price shown), ask Teja. Record the answer in section 29.

---

## 8. Page map and header

### 8.1 Order

| # | Section | id | Tone | Shown when |
| --- | --- | --- | --- | --- |
| 1 | Header | | | Always |
| 2 | Hero | `home` | bg with map | Always |
| 3 | Services | `services` | paper | Always |
| 4 | Solar calculator | `calculator` | bg | Calculator enabled |
| 5 | Pricing | `pricing` | paper | Always (unconfirmed plans say "Get a quote") |
| 6 | Work | `work` | bg | 3 or more real photos |
| 7 | About | `about` | paper | Always |
| 8 | Reviews | `reviews` | bg | At least 1 verified review |
| 9 | FAQ | `faq` | paper | At least 4 confirmed answers |
| 10 | Contact | `contact` | bg | Always |
| 11 | Footer | `site-footer` | paper | Always |

Header links: Services, Pricing, Work, About, Contact. The calculator is reached from the Solar service and from solar pricing.

Visitor journey: *see what is offered → find your solar size → see prices → trust → ask.*

### 8.2 Header

- At the top of the page it is exactly the design's header: dashed-line brand mark and "Thriveni", centred pill links with a sliding highlight, "Call us", "Get a quote", menu button below 901 px ("Call us" hidden below 601 px).
- After the hero's top 160 px leaves the screen, the same bar becomes sticky with background `rgba(235,238,232,.94)`. It slides away while scrolling down and returns while scrolling up. It never hides while it has keyboard focus or the menu is open.
- The link of the section in view gets the white pill highlight; hover moves the highlight temporarily.
- **How:** on the home page keep the header markup where the design has it, inside `#home`. Put `.nav` and the menu sheet in a wrapper `<div class="navbar" data-sticky>`, inside a holder that keeps its height (76 px) so nothing jumps. The wrapper becomes `position: fixed` across the full width. Give `.hero` `z-index: 20` so the fixed bar stays above later sections. The menu sheet moves with the bar because it is inside the wrapper.
- Anchors use `scroll-margin-top: 88px`. Smooth scroll via CSS, with `data-scroll-behavior="smooth"` on `<html>`.
- Skip link "Skip to content" is the first focusable item.

---

## 9. Hero (approved: port from `design/hero.html`)

### 9.1 Content

| Part | Text |
| --- | --- |
| h1 | Build well. / Use the sun. |
| Sub | Rooftop solar, home construction and AutoCAD drawings from one Hyderabad team. Tally accounting and websites too. |
| Buttons | Get a free quote `[CONFIRM quotes are free]` · WhatsApp us |
| Call box | `$ call +91 97046 18853` with "Copy" → "Copied" (the number is also a `tel:` link) |

| Tab | Description line |
| --- | --- |
| Solar | Rooftop solar designed around your roof. |
| Construction | Homes and buildings, floor by floor. |
| Drawings | Plans and AutoCAD drawings, ready to build from. |
| Accounts | Tally accounting, kept in order. |
| Websites | Fast websites that turn visits into enquiries. |

### 9.2 Exploded house

- SVG `viewBox 0 0 760 560`. Isometric projection with `S=34, ox=330, oy=430`: `x' = ox + (x−y)·0.866·S`, `y' = oy + (x+y)·0.5·S − z·S`. Move this into `lib/iso.ts` as pure functions and render the drawing on the server.
- Layers bottom to top: accounts ledger, drawing sheet, construction block, solar roof. Plus a floating website window and a separate **sun** that belongs to **Solar**.
- Selecting layer index `j` of the stack: `translateY(−j·20 − (above the selected one ? 50 : 0))`. Website and sun: −6 px resting, −30 px when selected.
- Construction is selected 450 ms after load. Auto-cycle every 5200 ms until the visitor picks something.
- Pick by tab, or by hovering (mouse) or tapping a layer. The sun has an invisible 30-unit hit circle.
- Selected layer: mint fills and darker outline. Others: 56% opacity. `aria-pressed` on tabs; the description line is announced politely.

### 9.3 Pause / Play

Underlined text with a small icon, under the "Accounts" label (viewBox point 584, 458; below 901 px, beside the ledger at 556, 482). It stops the auto-cycle, the bobbing and the step strip. With reduced motion it starts as "Play".

### 9.4 Background map

Contour lines and height labels generated from the `HILLS` list in the design (`lib/contour.ts`, server rendered), faded on the left. A background-coloured copy of the drawing and small rectangles behind text controls keep lines from crossing them. Recalculate on resize and after fonts load.

### 9.5 Click ring (shared with the footer)

| Setting | Value |
| --- | --- |
| Character | `+`, snapped to a 7 × 12 px grid, drawn twice 0.5 px apart |
| Font | The site's mono stack (`--mono`), resolved to the actual loaded font before drawing to canvas |
| Colour | Ink `#0F1D18`, opacity `1 − (r/maxRadius)^2.4` |
| Radius | 0 to `clamp(round(canvasWidth × 0.13), 84, 130)` CSS px; add `maxRadius / 25` per animation-frame step, with the first step drawn synchronously on pointerdown |
| Frames | Exactly 25 increments per press; intentionally follows the approved HTML's refresh-rate-dependent timing |
| Count | `max(10, round(radius × 0.5))` characters |
| Trigger | Pointer press anywhere except links, buttons and drawing layers |
| Off | Reduced motion |

There is **no** mouse-move effect in the hero.

### 9.6 Four-step strip

1 Tell us what you need · 2 Site visit or call · 3 Clear written quote · 4 Build and support `[CONFIRM wording with client]`
Along the bottom of the hero; a green line moves to the next step every 2600 ms; hovering a step holds it. It stays four columns on phones.

### 9.7 Acceptance

- [ ] `npm run compare` passes the hero at all four widths
- [ ] Side by side with the design file at 1440, 1024, 390 and 320 px it looks the same, apart from the section 7 fixes
- [ ] Headline and drawing appear with JavaScript off
- [ ] Sun reacts with Solar, never with Websites
- [ ] Keyboard can use tabs, Pause, links and Copy
- [ ] No sideways scrolling; no text hidden behind the drawing or strip
- [ ] Pause stops the auto-cycle, bobbing and steps; reduced motion starts at "Play"
- [ ] Moving and hover behaviour matches the design (checked by eye, side by side)
- [ ] No console errors, no hydration warnings

---

## 10. Services

**Design authority:** the T16 final in `design/services.html` replaces the earlier service-drawing layout described in old notes. This final Services design has no hero house drawing, sticky drawing panel or per-row illustrations. Do not add them back.

**Sections and exact copy**

- `#start`: **Start from what you want** — “Pick the line that sounds like you. We will show what is inside.”
- `#services`: **What we do** — “Five services from one team. Pick one to see what is inside.”

The first section has five problem-led buttons and a sixth “Something else?” quote link. Each of the five buttons opens the matching service in the second section.

| Service | Line | Included items |
| --- | --- | --- |
| Solar | Rooftop solar designed around your roof. | Rooftop systems · Net metering · Installation · Maintenance |
| Construction | Homes and buildings, floor by floor. | House construction · Villas · Structural work · Turnkey projects |
| Drawings | Plans and AutoCAD drawings, ready to build from. | Architectural · Structural · MEP · 3D modelling |
| Accounts | Tally accounting, kept in order. | GST filing · Bookkeeping · Payroll · Accounting support |
| Websites | Fast websites that turn visits into enquiries. | Business sites · Corporate sites · Landing pages · SEO |

**Layout and behaviour**

- Wide screens (above 900 px): a vertical service tab rail on the left and one detail card on the right.
- Screens up to and including 900 px: the service rail becomes a full-width list. The selected detail card is placed directly below its own row; the selected row expands and the detail title and lead are hidden inside the expanded card, as in the design.
- Solar is selected initially. Selecting another row changes the one detail panel; it does not add a URL hash.
- Each detail panel shows the service line, four included-item notes, “Good for”, “Pairs well with”, the three-step flow and its actions.
- On wide screens, Arrow Up/Down and Left/Right move between tabs and wrap. Only the selected tab is in the tab sequence. On narrow screens, all rows remain individually tabbable and arrow keys do not change the selected row.
- “Start from what you want” and “Pairs well with” open their matching service. About cards with `a[data-go]` also open their matching service.
- “Ask about this” opens the enquiry form with the selected service and source `services`; “See prices” selects the matching pricing tab; Solar also links to `#calculator`.
- Service names, lines, included-item notes, fit, start prompts, flow and action labels live in `content/services.ts`. The hero tabs and descriptions also read the shared `SERVICES` list.

**Hooks and IDs**

- Sections: `#start`, `#services`; service container: `#wwd`; tab/list: `#rail`; detail panel: `#dp`.
- Each service row has id `t-<service-id>` and `data-k="<service-id>"`; the form also accepts `other`.
- Keep the service IDs stable: `solar`, `construction`, `drawings`, `accounts`, `websites`.

**Acceptance**

- At 1440, 1024, 390 and 320 px, compare the built section with `design/services.html`; no part may drift by more than 1 px in the layout parity test.
- Compare both Services sections in every service's open state at all four widths; visual difference must remain at or below 0.3%.
- Compare click, keyboard, role, content, pairing and placement behaviour with the design; keep the About-card integration and quote/pricing/calculator actions covered by end-to-end tests.

---

## 11. Solar savings calculator

**Heading:** "How much solar does your roof need?" **Line:** "Tell us how much power you use. We will suggest a size and show what it could save."

**Lead line:** the design's sentence shows while savings are shown. While the tariff is unconfirmed (and in Business mode) it reads "Tell us how much power you use. We will suggest a size for your roof." (approved deviation, CHECKS 8c).

**Navigation and structure:** This calculator is the top part of the single Pricing section (#pricing). It keeps #calculator as an internal anchor, followed by the dashed divider and the Prices area; it is not a separate page-navigation section.

### 11.1 Layout

```
┌ inputs ─────────────┬ isometric roof: panels appear as size grows ┐
│ Home | Business     │                                              │
│ Units | Bill (₹)    │   o---- Suggested size ........... 3 kW      │
│ ────o──────  300    │   o---- Roof space ......... about 324 sq ft │
│ Size  −  3 kW  +    │   o---- Saving ......... about ₹1,790/month  │
│                     │   o---- Central subsidy ......... ₹78,000    │
│                     │   [Get an exact quote]                       │
└─────────────────────┴──────────────────────────────────────────────┘
```

Results use the leader-line style, figures in mono. The roof shows `round(kW × 2)` panels (maximum 20), captioned "Drawing is illustrative". On phones: inputs, then results, then a smaller roof.

### 11.2 Inputs

| Input | Range | Default |
| --- | --- | --- |
| Property | Home, Business | Home |
| Monthly units | 50 to 2,000, step 10, plus number box | 300 |
| Monthly bill (₹), alternative | 200 to 20,000, step 100 | derived |
| System size | Suggested; adjustable 1 to 10 kW in 0.5 steps | suggested |

### 11.3 Settings (`content/solar.ts`)

| Setting | Value | Basis | Check |
| --- | --- | --- | --- |
| enabled | true | Set false to hide the calculator inside Pricing | |
| Units per kW per month | 100 | TGSPDCL gives [about 1,000 to 1,200 a year](https://tgsouthernpower.org/solarfaqs) for south-facing panels | `[CONFIRM with client's installs]` |
| Roof area per kW | 108 sq ft (10 m²) | [TGSPDCL](https://tgsouthernpower.org/solarfaqs) | |
| Subsidy (homes) | ₹30,000 per kW up to 2 kW, ₹18,000 for the third, cap ₹78,000 (general-category CFA) | [PM Surya Ghar portal](https://pmsuryaghar.gov.in) and [MNRE operational guidelines (July 2025 amendment)](https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf). Verified 8 December 2026 (report in `Docs/research/`) | Official sources replaced the Delhi page on 8 December 2026. Re-check when MNRE or the portal changes |
| Subsidy shown until | `2027-03-31` | The scheme's stated goal runs to FY 2026-27 | After this date hide it unless an extension is confirmed. Check the date in the visitor's browser, not only at build time (calculator and FAQ); test with a faked date |
| `tariffVerified`, `subsidyVerified`, `tariffVerifiedAt`, `tariffValidFrom`, `tariffValidThrough`, `subsidyVerifiedAt`, sources | `true`, with dates `2026-12-08`; tariff year 1 April 2026 to 31 March 2027 | Telangana verification report, 8 December 2026: TGSPDCL FY 2026-27 schedule (O.P. 79 and 80 of 2025) and MNRE guidelines | Savings show only when `tariffVerified` is true and today is in the tariff year. The bill input is off outside the tariff year. The subsidy shows only when `subsidyVerified` is true and today is on or before `subsidyExpiryDate`. Net-metered rooftop solar uses net units for the slab (report section 1) |

**Domestic energy rates, ₹ per unit.** The whole bill uses one group, chosen by the month's units:

| Group (monthly units) | Slabs |
| --- | --- |
| Up to 100 | 0–50: 1.95 · 51–100: 3.10 |
| 101 to 200 | 0–100: 3.40 · 101–200: 4.80 |
| Above 200 | 0–200: 5.10 · 201–300: 7.70 · 301–400: 9.00 · 401–800: 9.50 · above 800: 10.00 |

These come from third-party summaries ([electricbill.in](https://electricbill.in/en/tariffs/telangana), [rajuginni.com](https://rajuginni.com/telangana/telangana-electricity-slab-rates/)), not the official order. `[CONFIRM against the current TGERC tariff order or a recent bill]` Fixed charges, customer charges and duty are left out because the sources disagree.

**Source record (F7, updated 8 December 2026).** The rates are verified against the official TGSPDCL FY 2026-27 retail-supply schedule and the TGERC order record (O.P. 79 and 80 of 2025). The subsidy is verified against the MNRE guidelines and the national portal. The full report is `Docs/research/telangana-solar-verification-2026-12-08.md`. The 101 and 201 unit steps are category changes under the schedule, and the figures are energy charges only, not the complete payable bill (fixed charges, duty and taxes are not included). The official PDFs are filed in `Docs/official-sources/` (PR #51): `TGERC_Tariff_Schedule_FY_2026-27.pdf` and `MNRE_PM_Surya_Ghar_Guidelines.pdf`. Teja keeps them current when the tariff year or the guidelines change.

### 11.4 Formulas (`lib/estimate.ts`, pure functions)

```
energy(u)    = slab charge for u units, using the group for u
unitsFromBill(b) = largest whole u (0..5000) with energy(u) <= b
suggestedKw  = clamp( ceil(units / 100 × 2) / 2, 1, 10 )
generated    = kW × 100
saving       = energy(units) − energy( max(0, units − generated) )     // per month
yearly       = saving × 12
subsidy      = home ? min(78000, 30000 × min(kW,2) + 18000 × clamp(kW−2, 0, 1)) : 0
roofSqFt     = kW × 108
```

Billing on **net** units matches Telangana's net metering, which [reports say](https://www.thehansindia.com/telangana/no-power-tariff-hike-for-202627-tgerc-1061820) applies again for FY 2026-27. `[CONFIRM]` Extra exported units are not counted as income. Show money rounded **down** to the nearest ₹10.

Cost and payback appear only when the client supplies confirmed per-kW prices (payback also needs `tariffVerified`): `cost − subsidy`, divided by `yearly`.

### 11.5 Messages

| When | Show |
| --- | --- |
| Always | "Estimate only, based on energy charges. Your actual figure depends on your bill, roof, sanctioned load and eligibility." |
| Home, 200 units or fewer | "If your home gets free power under Gruha Jyothi, solar may not lower your bill. Ask us before you decide." |
| Business | Do not apply domestic tariff savings or residential subsidy. Show size/roof guidance and explain that commercial tariffs differ. |
| Units need more than 10 kW | "For larger systems, talk to us." |
| Subsidy shown | "For eligible homes, installed by a registered vendor with Indian-made (DCR) panels. Checked <date>." |

`[CONFIRM: is Thriveni a registered PM Surya Ghar vendor?]` If not, do not suggest Thriveni can get the subsidy for the customer.

### 11.6 Test values (units tests must match)

| Units | kW | Saving per month | Per year | Subsidy | Roof sq ft |
| --- | --- | --- | --- | --- | --- |
| 100 | 1 | 252.50 | 3,030 | 30,000 | 108 |
| 150 | 1.5 | 580.00 | 6,960 | 45,000 | 162 |
| 200 | 2 | 820.00 | 9,840 | 60,000 | 216 |
| 250 | 2.5 | 1,405.00 | 16,860 | 69,000 | 270 |
| 300 | 3 | 1,790.00 | 21,480 | 78,000 | 324 |
| 300 (size set to 2) | 2 | 1,537.50 | 18,450 | 60,000 | 216 |
| 500 | 5 | 3,640.00 | 43,680 | 78,000 | 540 |
| 1,000 | 10 | 8,490.00 | 101,880 | 78,000 | 1,080 |

Values are before display rounding. Bill to units: ₹300 → 100, ₹1,000 → 200, ₹1,790 → 300, ₹3,640 → 500.

"Get an exact quote" goes to the form with service Solar and adds to the message: "Solar estimate: 3.0 kW for about 300 units a month."

---

## 12. Pricing

**Heading:** "Prices" **Line:** "Clear starting points. Your written quote follows a call or site visit."

- The calculator is the top visual inside the same #pricing navigation section, separated from Prices by the approved dashed divider. Five service buttons are sourced from `content/services.ts`; the active service is selected without changing the URL hash. On phones, use the accessible topic dropdown with Arrow keys, Home, End and Escape.
- **Plan names, units and counts are the design's, word for word** (`PL` and `U` in `design/pricing.html`; checked by `tests/unit/pricing-content-parity.test.ts`): Solar 3, Construction 3, Drawings 2, Accounts 2, Websites 2 plans, then "Something else?".
- **The grid is the design's own** `repeat(auto-fit, minmax(250px, 1fr))` with a 16px gap. No column count is forced. On 5 December 2026 Teja reversed the earlier T19.1 rule that avoided a card alone on a row; a last row with fewer cards is now normal, as in the design.
- Show one card per proposed plan, followed by "Something else?". Each plan card has its name, approved unit, price state and a "Get a quote" link. The section ends with the three-step "How you get a price" strip from `design/pricing.html`.
- Plan 12 remains the source of plan names, units and prices. Until a plan is confirmed, its card says "Quote after a call"; no price and no GST treatment is invented. The card points ("includes" and "not included") and the "Most asked" card are the design's own, shown as in the design (owner's instruction, 6 December 2026).
- No note or extra paragraph is added inside a plan card: the design has none (the earlier scope note was removed on 6 December 2026).
- Responsive visual parity is checked against the approved reference at 1440, 1024, 768, 640, 390 and 320 px. The browser test compares computed font size, weight, line-height and paragraph spacing; it does not compare the raw `font-family` serialization because Next.js appends its generated fallback family name. The 0.3% pixel-difference threshold is the final rendered-font and layout check and must not be raised to make a test pass.
- A price is visible only when `canShowPrice(plan)` is true (confirmed, a price is supplied and GST treatment is supplied). The card points and the "Most asked" card come from `content/pricing.ts`, which copies the design's PL table. "Prices updated <month year>" appears only when at least one plan can show a price and `PRICES_UPDATED` has a date.
- A plan quote link goes to `#contact` with `data-service`, `data-source="pricing"` and `data-message="Plan: <plan name>"`. "Something else?" uses `data-service="other"` and `data-source="pricing"`. No values go in the URL.
- The sample figures, market-rate notes and "Show sample prices" switch in `design/pricing.html` are reference/demo content only and are **not shipped**. The design's default view ("Quote after a call", the card points, "Most asked") is what ships.
- Calculator: "Enter as: Units / Bill in ₹" is always shown. For a home, "Bill in ₹" is clickable while `solarConfig.tariffVerified` is true. In Business mode it stays disabled (approved deviation 8: a business roof is never sized from the home tariff). The savings lines, the government panel, "See government support" and the subsidy line show while the flags are on.
- Calculator note for a home (one line, as in the design): free power when up to 200 units; "For larger systems, talk to us." above 1,000 units; the subsidy line only when `subsidyVerified` is true. For a business, the line "Business tariffs differ…" is always shown and no note is printed.

| Service | Proposed plans | Unit | Client supplies `[CONFIRM]` |
| --- | --- | --- | --- |
| Solar | 1 kW system, 3 kW system, 5 kW and above | per system | Price, panel and inverter brands, warranty, net-meter charges, subsidy handling |
| Construction | Basic structure, Standard turnkey, Premium villa | per sq ft | Rate, materials per level, exclusions |
| Drawings | Floor plan · Full ready-to-build set | per floor, up to 1,000 sq ft | Rate, revisions, delivery days |
| Accounts | Tally set-up and audit (one-time) · Monthly bookkeeping (per month) | one-time or per month | Rate, limits |
| Websites | Business landing page · Full business site | starting price | Rate, hosting, upkeep |

```ts
type Plan = { id: string; service: ServiceId; name: string;
  price: number | null; prefix: 'from' | 'fixed'; unit: string;
  includes: string[]; excludes?: string[];
  gst: 'included' | 'extra' | null; popular?: boolean; confirmed: boolean };
```

Rules: a number appears **only** when `confirmed` is true and `gst` is set; otherwise "Get a quote". Show "Prices updated <month year>". Never estimate or copy market prices. If no plan in a tab is confirmed, show only the plan names with their units as a short ruled list (no prices, no inclusions) and one "Get a quote" button.

---

## 13. Work, About, Reviews

### 13.1 Work

**Heading:** "Our work". Real photos only, never AI pictures. Desktop: first photo large (spans two columns and two rows), others in a three-column grid; phone: two columns. Under each photo a leader-line caption: service, area, size, year. `[CONFIRM per photo]` Hover: photo scales 1.03 inside its frame. Tap opens a lightbox (arrows, swipe, Escape, focus trapped). Filter pills by service appear only when two or more services have photos. Whole section hidden until three real photos exist.

### 13.2 About

**Heading:** "A Hyderabad team you can call". Two columns: text left, team photo 4:5 right (text only if no photo).

Draft text `[CONFIRM]`: "Thriveni Enterprise works on rooftop solar, home construction and AutoCAD drawings in Hyderabad, and also helps with Tally accounting and websites. Tell us what you need, and we will explain what it takes and put the price in writing."

Below, up to three facts on leader lines (start year, projects, areas), **only** verified ones. No counters that animate.

### 13.3 Reviews

Only real quotes with written permission: quote, name, area, service. Ruled layout, up to three across; no carousel, no stock faces, no star graphics unless taken from a real rating. Hidden if none.

---

## 14. FAQ

**Heading:** "Questions". Accordion with plus/minus text controls; one column, maximum 760 px; grouped into four topics: Solar, Building and drawings, Pricing, Working with us. All answers are drafts until confirmed.

| Question | Draft answer `[CONFIRM]` |
| --- | --- |
| What happens after I send the form? | Your details reach us straight away. We call you, visit the site if needed, and give you a written quote. |
| Is asking for a quote free? | Yes. Asking for a quote costs nothing. |
| How much roof space does solar need? | About 10 square metres (108 sq ft) of shade-free roof for each kW. |
| How much subsidy can a home get? | Under PM Surya Ghar, eligible homes get ₹30,000 per kW for the first 2 kW and ₹18,000 for the third, up to ₹78,000. Rules apply; check the date shown. |
| Does solar work on cloudy days? | It makes less power then. With net metering, your bill counts units taken from the grid minus units sent back. |
| How long does a solar installation take? | The old site says 5 to 10 days. Include only if still true. |
| Can I order only drawings? | Yes, drawings can be ordered on their own. |
| Which areas do you serve? | Hyderabad and nearby areas. |

Subsidy and metering answers carry "Checked <date>". Show the subsidy answer only while the calculator may show the subsidy (flag and date in 11.3).

---

## 15. Contact section and lead form

### 15.1 Section

**Heading:** "Tell us what you need" **Line:** "Three details are enough. We will call you."

Two columns on desktop. Left: the form on a white sheet. Right, as leader lines: Call +91 97046 18853 · WhatsApp · Email thrivenienterprise@gmail.com · Hours (old site: Monday to Saturday, 9 AM to 7 PM `[CONFIRM]`) · Hyderabad, Telangana, with a plain map **link** (no embedded map). Phone: form first.

### 15.2 Fields

| Field | Required | Rule | In popup | Error message |
| --- | --- | --- | --- | --- |
| name | Yes | 2 to 80 characters | Yes | Enter your name |
| phone | Yes | Accept spaces, `+91`, leading `0`; save as 10 digits matching `^[6-9]\d{9}$` | Yes | Enter a 10-digit mobile number |
| service | Yes | five IDs or `other` | Yes | Choose a service |
| location | No | up to 100 characters | No | |
| email | No `[CONFIRM client accepts optional]` | valid if given, up to 120 | No | Check the email address |
| message | No | up to 1,000 characters | No | Keep it under 1,000 characters |
| submissionId | Auto | UUID, created once per filled form, reused on retry | | |
| source | Auto | `popup`, `hero`, `header`, `floating`, `services`, `calculator`, `pricing`, `direct` (what led the visitor to the form) | | |
| company_website | Trap | hidden from people and screen readers; must stay empty | | |

Phone inputs use `type="tel"`, `inputmode="tel"`, `autocomplete="tel"`; name uses `autocomplete="name"`. Font size at least 16 px so iPhones do not zoom.

### 15.3 States

| State | Behaviour |
| --- | --- |
| Idle | Button "Request a callback" |
| Checking | Errors under fields, focus moves to the first one |
| Sending | Button shows "Sending…" with spinner, fields locked, no double send |
| Success | "Thank you, <name>. We have your request." plus Call and WhatsApp |
| Failure | "We couldn't send that. Your details are still here." with "Try again" and "Send on WhatsApp" (details prefilled) |

Success is shown only when the server answers `ok: true`. Typed values are shared between popup and contact form and kept for the tab session. Request a Turnstile token at submit time and reset it after every attempt; tokens [work once and expire after 300 seconds](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/). Load Turnstile only when a form is opened or near view.

Consent line under every form: "By sending, you agree that we may contact you about your enquiry. [Privacy Policy](/privacy)." Until T13.1.3 builds the page, show the sentence without the link.

### 15.4 Quote links and prefill

Every "Get a quote", "Ask about this" and "Get this quote" control is a normal link to the form that carries its values as data attributes:

```html
<a href="#contact" data-quote data-service="solar" data-source="pricing" data-message="Plan: 3 kW">Get this quote</a>
```

- **Never put values in the address.** `#contact?service=solar` points to nothing.
- `lib/quote.ts` listens for clicks on `a[data-quote]` (one listener, set up once), saves `{ service, message, source }` in `sessionStorage` under `te.quote.v1`, and sends the window event `te:prefill` with the same values. If storage is blocked, the event still works.
- The form (T10.1) reads the saved value when it loads and listens for the event. It selects the service, adds the message once and remembers the source.
- Without JavaScript the link still reaches the contact section.
- Only `data-service` is required with `data-quote`; `data-source` uses the list in 15.2.

---

## 16. Popup and floating buttons

### 16.0 Floating buttons: frozen (version 5.0)

Teja finalised the two floating buttons, Contact and WhatsApp, in one horizontal row at the bottom right (`components/floating`). He asked for them to be **frozen as they are** on 7 December 2026. The row has no visible capsule.

- Contact scrolls to the contact form and saves the source `floating`. WhatsApp opens the chat.
- **Do not change the look, the order, the size or the wording of these buttons.** Changing them needs a new sub-task that Teja asks for in the chat.
- Part F4 verifies them and records the check. Part F20 checks them at 320 px and on the device list.
- **Verified in F4 (7 December 2026):** Contact scrolls to `#contact` and saves source `floating`; WhatsApp opens a new tab with the design's text; no footer link or copyright line is covered at 320 px; four mutation checks caught (PROGRESS 'Part log: F4'). The look was not changed.
- The tests that protect them are `tests/e2e/floating-icons-layout.spec.ts` and the floating-button checks in `tests/e2e/controls.spec.ts` and `tests/e2e/links.spec.ts`. Those tests may be strengthened, never weakened.

### 16.1 Popup: shown once

Settings: the popup is on when the Netlify variable `NEXT_PUBLIC_POPUP_ENABLED` is `true` (read in `content/site.ts`). The delay is `POPUP_DELAY_MS` in `lib/popup.ts` (15000 ms, allowed 10,000 to 20,000).

| Rule | Behaviour |
| --- | --- |
| Timing | After 15 s of **visible** time. The timer stops in a hidden tab |
| Once only | On opening, save `te.popup.v1` in `localStorage`. Never open by itself again on that browser. If storage is blocked, once per page load |
| Cancel for good | The visitor has already reached the contact section (30% visible), pressed any quote or form button, or typed in a form |
| Wait 5 s and retry | A field is focused, the mobile menu or lightbox is open, or the calculator slider is being dragged |
| Pages | Home only |
| Desktop (≥ 768 px) | Panel 380 px at the bottom right, rises 350 ms. No dark overlay; the page stays usable |
| Phone | Bottom sheet, at most 60% of screen height (`svh`), no overlay. Swipe down or ✕ |
| Content | "Tell us what you need" · "We will call you back." · Name, Phone, Service · "Request a callback" · "Add more details" · consent line |
| "Add more details" | Closes the popup, scrolls to the contact form, keeps typed values |
| Close | 44 px ✕ and Escape. Not closed by tapping outside |
| Focus | Does **not** take focus or open the keyboard. `role="dialog"`, labelled, announced politely, placed so keyboard users can reach it |
| After first close | The floating form button shows the label "Form is here" for 4 s, once |

Why it is gentle: Google [advises against dialogs that block the page](https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials) and prefers small banners. A short, closable, non-blocking sheet shown once lowers that risk but does not remove it. If mobile search traffic drops, change the phone version to a slim bar that opens the form on tap, after client agreement.

### 16.2 Floating buttons (bottom right)

| | Chat / Contact button (top) | WhatsApp button (bottom) |
| --- | --- | --- |
| Look | Ink `#0F1D18` circle, existing chat/contact icon | Deep green `#1D6B45` circle, existing WhatsApp glyph |
| Label on hover and focus | "Contact us" | "WhatsApp us" |
| Action | **Scrolls to `#contact`** and selects the service of the section in view | Opens WhatsApp in a new tab |

- Size 46 px each, with an 8 px vertical gap: chat/contact above, WhatsApp below. Preserve the existing circle appearance, glyphs, individual shadow, hover/focus, ripple and actions. Move the pair 4 px closer to the right edge than the previous capsule's visible circle position: responsive right inset plus 3 px; bottom 20 px plus safe area. The shared `.fc` wrapper remains layout-only: transparent, with no padding, border, background, shared shadow or backdrop blur.
- Each hover/focus name sits 14 px to the left of its own visible circle, vertically centred on that circle; it slides horizontally into place and never sits above/below or between the stacked buttons. On hover, offset the label to account for the existing 105% button scale and 3 px lift so the visible gap stays 14 px; keyboard-focus-only placement remains 14 px without scaling.
- After scrolling to the form: with a mouse, focus the first empty field; on touch, do not open the keyboard, give the form a 1 s green outline instead.
- **When visible:** at 1024 px and wider, 2 s after load, sitting above the hero's step strip. Narrower: after half the hero has scrolled past, or as soon as the popup is closed.
- **Hidden** while the popup, menu or lightbox is open, and while the contact form is on screen.
- Must not cover any button, tab, field, link or the footer's copyright line (footer gets bottom padding).
- No new pulsing, bouncing or fake notification dots. The currently implemented WhatsApp pulse is retained unchanged as part of the existing icon treatment; do not add further effects.
- The logo file lives at `public/images/brand/whatsapp.svg` (or `.png`), supplied by Teja. Never draw a substitute.
- WhatsApp [brand rules](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/): use a logo file from Meta's pack unchanged; match the theme with the circle behind it. If the pack's rules do not allow this pairing, use the official green logo on a white circle.

### 16.3 WhatsApp link

`https://wa.me/919704618853?text=` + URL-encoded "Hi Thriveni Enterprise, I would like to know about <service>." (or "your services"). `[CONFIRM this number is on WhatsApp]`

### 16.4 Acceptance

- [ ] Popup opens once at 15 s; reload and revisit show no popup
- [ ] No popup after the visitor has used a quote button or reached the form
- [ ] Page scrolls and clicks work while it is open
- [ ] Form button lands on the form with the heading visible and the right service
- [ ] Nothing is covered at 320, 390, 768, 1024 and 1440 px
- [ ] Tested on a real Android phone and iPhone, with the keyboard open

---

## 17. Footer (final, T21: ported from `design/footer.html` and checked against it)

Where it lives: `components/footer/site-footer.tsx` (markup), `footer.css` (styles), `ascii-wordmark.tsx` (the drawn word), the shared `components/effects/click-ring.tsx` (the ring), and `content/site.ts` (`FOOTER_TAGLINE`). It sits outside `<main>`, on every page that has a footer.

- **Parts, in order** (ids and class names are the design's): `footer.foot#site-footer` > `canvas#ring`, `div.wrap` > `div.ftop` (`a.brand` with `i` and the two names `span.bn-full` "Thriveni Enterprise" and `span.bn-short` "Thriveni"; `p.ftag`; `nav.flinks` with Services, Pricing, About and Contact us; `div.fmeta` with `span.fcopy` "© <year> Thriveni" and the pill `a.fpriv` "Privacy Policy" with a shield icon), then `div.fstage#stage` with the drawn word `canvas#fcv` and, for visitors without JavaScript, `p.wordmark-fallback`. The full name shows above 600 px, "Thriveni" only on phones.
- **Links:** `#home` (brand), `#services`, `#pricing`, `#about`, `#contact`, `/privacy`. Work is not a link (Fix 9). Anchors land just below the fixed header.
- **The word:** **Thriveni**, eight letters (cap height 100), painted once on a hidden canvas and read as how much of each character cell is covered: `%` (80% or more), `#` (42%; also the texture patches), `.` (10%, 18% on narrow screens), and a dotted baseline of `.`. The "e" is one even-odd shape (outer and inner ellipse), a bar, and the opening cut out of the ring. A lone `.` that touches no other character is dropped. Characters per stem: `max(4, round(20·s / 5.6))`. Narrow screens use taller cells (1.15 under 520 px, 1.2 under 700 px). The © line sits beside the word when it fits, under it otherwise.
- **Rebuild rule:** the word is rebuilt only when the stage's width or the pixel ratio changes (never on height), and again when the mono face has loaded (asked for with the label text). Everything is removed when the component unmounts.
- **Hover and touch:** only when the pointer is on or within one cell of a letter. Nearby letter characters turn the darker green, grow and tilt, and `#` and `%` swap. Dots, the © line and empty space do nothing. On touch the effect fades 700 ms after lifting. Vertical page scrolling still works (`touch-action: pan-y`). With reduced motion the colour change stays, without tilt or easing, as in the design.
- **Click ring:** one shared component for the hero and the footer, the design's code: 25 frames, `radius += max/25`, max = `round(min(130, max(84, width·0.13)))`, characters `+` on a 7 × 12 grid drawn twice half a pixel apart, ink `15,29,24`, opacity `1-(r/max)^2.4`. The first picture is drawn inside the press; a second press moves the origin and restarts the radius with no new loop and no immediate picture. Presses on links and buttons start nothing. None with reduced motion.
- **Look and motion:** the footer's own easing curve is the design's `cubic-bezier(.22,1,.36,1)`. Links and the privacy pill lift 2 px and turn green on hover (pointer devices only); the pill's icon grows; the brand's dashed rule runs on hover.
- **Accessibility:** the canvas has `role="img"` and the label "Thriveni. © <year> Thriveni enterprise all rights reserved"; the plain-text word for no-JavaScript visitors; focus ring 2 px solid ink, 4 px away.
- **Differences from `design/footer.html`** are listed, with reasons, in `CHECKS.md` section 8b ("Footer approved differences"). Everything else is held by `footer-style.test.ts`, `footer-design-parity.spec.ts`, the ring specs and `tests/visual/footer.spec.ts`.

**Done when:** `npx playwright test tests/visual/footer.spec.ts` passes at all four widths; the word reads "Thriveni"; the hover rules pass; the word redraws correctly after resize and font load; the ring matches the design on all 25 frames.

---

## 18. Lead API and Apps Script

### 18.1 Flow

```
Browser: Zod check, trap field, Turnstile token
  → POST /api/lead (Netlify function): re-check, verify Turnstile, add secret key
  → Apps Script doPost: check key, validate, lock, skip duplicates, save row, flush, unlock
  → try the email at once → mark SENT, or leave PENDING
Timer every 5 minutes → retryPendingEmails()
```

The browser never sees the script URL or key.

### 18.2 `/api/lead`

- POST with JSON only; reject bodies over 10 KB and requests from other origins. "Same origin" means the `Origin` header matches the host that received the request, so previews and branch deploys work too.
- Trap field filled: answer success, save nothing.
- Call the script with `redirect: 'follow'` (Apps Script answers through a redirect) and a 15 s timeout. Netlify's [synchronous limit is 60 s](https://docs.netlify.com/build/functions/configuration/).
- Replies: `200 {ok:true}` · `400 {ok:false,code:'VALIDATION'}` · `403 'BOT'` · `502 'UPSTREAM'` · `504 'TIMEOUT'`. Treat a non-JSON answer from the script as `UPSTREAM`.
- After a timeout the row may already exist; retrying with the same `submissionId` is safe.
- Never log names, phones, emails or messages. Never return internal error text.

Script request: `{ key, submissionId, name, phone, email, location, service, message, source }`.
Script reply: `{ ok: true, id }` or `{ ok: false, code: 'AUTH' | 'VALIDATION' | 'BUSY' | 'SERVER' }`.

### 18.3 Script requirements

One project `thriveni-leads`, one web app deployment (runs as the owner; access "Anyone"; every request must carry the key).

| File | Functions |
| --- | --- |
| `Code.gs` | `doGet` (health text only), `doPost`, `validate_`, `clean_`, `safeText_`, `saveLead_` |
| `Email.gs` | `sendLeadEmail_`, `retryPendingEmails`, `alertDeveloper_` |
| `Setup.gs` | `setupSheet`, `installTrigger`, `sendTestEmail` |

Script Properties: `API_KEY` (new, long, random), `SHEET_ID`, `SHEET_TAB`, `NOTIFY_TO`, `ALERT_TO`. Nothing secret in code.

Saving rules:

1. Validate again, with the length limits of 15.2.
2. Text columns are plain text; values starting `=`, `+`, `-` or `@` get a leading apostrophe.
3. Use `tryLock`; on failure answer `BUSY`.
4. If `submissionId` already exists, answer success without a new row.
5. Random Lead ID (not based on row number). Store a real date, formatted in IST.
6. `SpreadsheetApp.flush()` before releasing the lock.
7. Log details inside the script; return only a code.

New tab **Leads** (the old tab stays untouched as an archive):

`A Lead ID · B Received (IST) · C Name · D Phone (text) · E Email · F Location · G Service · H Message · I Source · J Submission ID · K Email status · L Attempts · M Last attempt · N Follow-up (New, Contacted, Quoted, Won, Lost) · O Notes`

### 18.4 Email

1. Claim the row under lock: `SENDING`, attempts + 1, time.
2. Check `MailApp.getRemainingDailyQuota()`. Send. Success → `SENT`; failure → `PENDING`.
3. The 5-minute timer retries `PENDING`, and `SENDING` older than 10 minutes.
4. After 5 attempts → `FAILED` and one alert to the developer.
5. Hand-typed rows with a name and phone and blank status count as `PENDING`.

A rare crash between sending and marking may send one email twice. That is better than losing a lead.

- Subject: `New enquiry: <Service> | <Name> | <Location or "Location not given">`
- Body (HTML and plain text, all user text escaped): heading "New website enquiry", Lead ID, date and time; table of Name, Phone, Email, Service, Location, Message, Came from; buttons Call, WhatsApp the customer, Open sheet.
- Reply-To is the customer's email when given.
- Customer thank-you email (sent only when the customer gave an email, after the team email is marked SENT): subject `Thank you for your enquiry, <first name> | Thriveni Enterprise`; reference box (Reference, Service, Area, Received); three steps (we call you, we explain what it takes, you get a written quote); Call and WhatsApp buttons; signature with the business name, Hyderabad, Telangana, phone, email and website. Replies go to the team's inbox (`NOTIFY_TO`). A failure here is alerted to the developer by Lead ID only and never resends the team email. No sheet column is added.

Why not only watch for new rows: [script writes do not fire edit triggers](https://developers.google.com/apps-script/guides/triggers). Free accounts allow [100 email recipients a day, 90 minutes of trigger time a day and 6 minutes per run](https://developers.google.com/apps-script/guides/services/quotas).

### 18.5 Safe switch-over

The same code runs in two places, each with its own script properties, key, URL and 5-minute timer:

| Copy | Sheet | Used by | Created |
| --- | --- | --- | --- |
| `thriveni-leads-test` | Test sheet | Staging and previews | T9.1 |
| `thriveni-leads` (live) | Real sheet, new `Leads` tab | Production | At launch |

The old script and site keep running until launch. Never point the test copy at the real sheet. Later changes: test first, then edit the live deployment and choose "New version" so its URL does not change.

### 18.6 Tests

**Script (T9.1.5), sent straight to the test copy:** valid lead · each required field missing · bad phone and email · wrong key · name starting `=` · 2,000-character message · same `submissionId` twice · two leads at once · email failure then retry · no email quota · Telugu text and emoji.

To force an email failure, set the test copy's `NOTIFY_TO` to `not-an-email`, send, restore it, and watch the retry. To test the quota branch, support a script property `SIMULATE_NO_QUOTA = true`. Set it only in the test copy and remove it afterwards.

**Website API (T10.1):** trap field filled · timeout then retry · non-JSON answer from the script · every reply code of 18.2.

---

## 19. SEO, analytics, privacy, 404

### 19.1 Redirects (`next.config.ts`, `permanent: true`)

| From (with and without `.html`) | To |
| --- | --- |
| `/about` | `/#about` |
| `/services` | `/#services` |
| `/contact` | `/#contact` |
| `/index.html` | `/` |

Delete the old `_redirects` file.

### 19.2 Search

- Title: "Solar, Construction & AutoCAD in Hyderabad | Thriveni Enterprise". Description under 160 characters. `[CONFIRM lead service]`
- One h1; each section an h2. Canonical URL, `sitemap.ts`, `robots.ts`.
- `LocalBusiness` structured data from `content/site.ts` (only confirmed facts; no review markup).
- Sharing image 1200 × 630.
- Staging and preview deploys send `noindex` (how: section 22).
- After launch: update Google Business Profile and submit the sitemap in Search Console. One page may rank for fewer searches than four; review after three months.

### 19.3 Analytics (no personal data, production only)

`quote_click{source}` · `popup_shown` · `popup_closed` · `lead_success{source,service}` · `lead_error{code}` · `whatsapp_click{source}` · `call_click{source}` · `calculator_use` (once per visit) · `pricing_tab{service}`. Load Analytics after the page is interactive.

### 19.4 Privacy page and 404

- Header and footer on other pages (`/privacy`, 404): the header works outside the hero (7.1), and every link to a home section starts with `/#`. On the home page plain `#` links stay.
- `/privacy`: Appendix A text, same header and footer, plain readable column. Leave out any line or phrase that still needs confirming; never show the marker. `PRIVACY.approved` in `content/site.ts` is true (client approval, 11 December 2026); while false, non-production builds would show a small "Draft" note. Launch requires approval (section 25).
- 404: "This page has moved." with buttons to Home, Services and Contact.

---

## 20. Quality rules

**Accessibility (WCAG 2.2 AA):** skip link; visible focus; full keyboard use; labels on all fields; errors announced; correct dialog behaviour; sticky header never covers the focused item; 44 px targets; reduced motion respected; information never by colour alone.

**Responsive:** design phone first. Check 320, 360, 390, 768, 901, 1024, 1366, 1440, 1920 px and phone landscape. Use `svh` for full-height pieces; respect safe areas.

**Performance:** first-load JavaScript aim ≤ 170 KB compressed; each image ≤ 200 KB with explicit size; only listed font weights; no layout shift when fonts load; no timers running off screen.

**Writing:** plain words, sentence case, short sentences. A button says what happens.

**Browsers:** current Chrome, Edge, Firefox, Safari (iOS and Mac), Android Chrome.

---

## 21. Images and brand files

**Required: 5 files made from the design (no AI). Real photos: up to 7, when available. AI pictures: none required.**

### 21.1 Made from the design (AI agent can create these)

| File | Size | Content |
| --- | --- | --- |
| `app/icon.svg` | Vector, square | Dashed green mark and "T" on an ink square |
| `app/apple-icon.png` | 180 × 180 | Same, on `--bg` |
| `public/images/brand/icon-192.png`, `icon-512.png` | 192, 512 | Same |
| `app/opengraph-image.png` | 1200 × 630 | Headline, drawing and brand from the hero |

The logo itself is the design's wordmark: dashed vertical mark and "Thriveni" in Bricolage Grotesque, built in code (also export `brand/logo.svg` for the client to use elsewhere).

### 21.2 Real photographs (never AI)

| ID | File | Size | Subject |
| --- | --- | --- | --- |
| R1 | `about/team.webp` | 1600 × 2000 (4:5) | Owner or team at work |
| R2 to R7 | `work/work-01.webp` to `work-06.webp` | 1600 × 1200 (4:3) | Completed solar, building or drawing work |

Daylight, clean lens, landscape for work. Get permission; hide faces, house numbers and number plates where not permitted.

### 21.3 Optional AI pictures (only if the client later wants them)

For social posts or a future gallery of ideas, **never presented as completed work**. All 4:3, 1600 × 1200. Start every prompt with:

> Isometric miniature model with thin dark green outlines (#4B6358) and pale matte fills, on a plain sage off-white background #EBEEE8. Colours only #F8FAF5, #C7E8D2, #AADBBB, #1D6B45, with one small warm sun #F3D597. Flat soft light, calm, wide empty margin, same camera angle in every image. No text, letters, numbers, logos or people.

| ID | File | Add |
| --- | --- | --- |
| G1 | `extra/solar.webp` | "A flat-roofed Indian home with neat rows of solar panels." |
| G2 | `extra/construction.webp` | "A two-storey house frame with partly built brick walls." |
| G3 | `extra/drawings.webp` | "A floor plan sheet with a small model of the rooms rising from it." |
| G4 | `extra/accounts.webp` | "A stack of ledger books and a calculator with blank keys." |
| G5 | `extra/websites.webp` | "A laptop and phone showing the same blank block layout." |

Generate G1 first and attach it as the style reference for the others. Reject garbled text or odd geometry. Check the tool's usage terms.

---

## 22. Environment, hosting and security

| Variable | Secret | Production | Staging and previews |
| --- | --- | --- | --- |
| `APPS_SCRIPT_URL` | Yes | Live script | Test script |
| `APPS_SCRIPT_KEY` | Yes | Live key | Test key |
| `TURNSTILE_SECRET_KEY` | Yes | Real key from the Cloudflare dashboard | Cloudflare test key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Real key from the Cloudflare dashboard (a test key shows "For testing only") | Cloudflare test key |
| `NEXT_PUBLIC_GA_ID` | No | Existing ID | Empty |
| `NEXT_PUBLIC_SITE_URL` | No | `https://thrivenienterprise.com` | Unset; at build time use Netlify's `DEPLOY_PRIME_URL` |

Set values in the Netlify UI per deploy context, never in `netlify.toml`: values in that file [do not reach functions](https://docs.netlify.com/build/functions/environment-variables/). A change needs a new deploy. Commit only `.env.example`, holding the six names with **nothing after `=`** (not even a test key).

**Keeping staging out of search:** the newest branch deploy [can be indexed](https://docs.netlify.com/deploy/deploy-types/branch-deploys/). In `next.config.ts`, when the build variable `CONTEXT` is not `production`, send `X-Robots-Tag: noindex` on every page. Test both cases. Do not rely on `CONTEXT` inside server functions.

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"
[build.environment]
  NODE_VERSION = "22"
[[plugins]]
  package = "@netlify/plugin-nextjs"
```

- Netlify [adapts Next.js automatically](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/). The `@netlify/plugin-nextjs` block stays in `netlify.toml`: it builds the server and serves the app, and without it the site showed Page not found. Do not remove it. Confirm Next 16.4 works on the first preview (T1.1).
- Netlify [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/): 300 credits a month on Free, **15 per production deploy**, previews and branch deploys free, and sites pause when credits run out. Merge to `main` only for real releases. `[CONFIRM the account's plan]`
- Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, a restrictive `Permissions-Policy`.
- Turn on two-step sign-in for GitHub, Google, Netlify and Spaceship. Keep the lead sheet shared only with people who need it.

---

## 23. Git workflow

The tag `v1-legacy` and the branch `Final-production` exist. **Never merge the documents or design files into `main` before launch:** the old site publishes the repo as it is.

| Rule | Detail |
| --- | --- |
| Branch | One per part, from the latest `Final-production`: `task/F<n>-<short-name>`, for example `task/F3-hero` |
| Commit | One per sub-task, starting with its ID: `F3.1: match the hero drawing`. A fix to it: `F3.1: fix ...` |
| Each commit holds | The work, plus the `PROGRESS.md` and `HANDOVER.md` update |
| Push | The AI pushes its task branch at the end of its part (step 8 of 24.0). It pushes with `git push -u origin <task branch>` and never names `Final-production` or `main` |
| Pull request | One per part, into `Final-production`, titled `F<n>: <name>`, with the description in 24.3 |
| Before merging | The GitHub check is green, the preview has been opened, and Teja's manual steps for the part are done |
| Merge | **Teja creates a merge commit** (not squash), so the sub-task IDs stay in the history. He deletes the task branch |
| A part is merged when | Its sub-task IDs appear in `git log origin/Final-production`. Merged does not mean frozen |
| Release | Pull request `Final-production` → `main` with a merge commit, only after Teja's approval (part F24) |
| Urgent live fix | `hotfix/name` from `main`, then merge into `Final-production` too |
| Only Teja | Merges pull requests, changes hosting, touches the live sheet |

If GitHub's GraphQL interface is blocked in the session, the AI opens the pull request with the REST route (`POST /repos/{owner}/{repo}/pulls`, as a draft only if Teja asks). Exact commands and settings are in `DEVELOPER.md`.

---

## 24. Tasks: the F parts (version 5.0)

The work from here to launch is 24 parts, **F1 to F24**. One part is done in one chat: the AI does the whole cycle in that chat and then stops. The earlier T numbers are kept as history in Appendix C.

### 24.0 How a part works

1. **One part, one chat.** Teja sends "F<number>" (for example "F3"), or "F<number>.<sub-task>" to redo one sub-task. The AI does the whole part in that reply: analysis, plan, code, review, tests, end-to-end review, docs, push, pull request, freeze decision and report. Then it stops.
2. **The full cycle, in this order, for every part:**

| Step | What the AI does | Proof it leaves |
| --- | --- | --- |
| 1 Analysis | Reads the part's plan sections, its design file (if any), the code and tests it touches, and `CHECKS.md`. Lists what is wrong or missing | A numbered findings list in the reply and in PROGRESS |
| 2 Plan | Writes the plan: sub-tasks `F<n>.<k>`, files, tests, what Teja must do | The plan at the top of the reply |
| 3 Code | One commit per sub-task, starting with its ID | `git log` lines |
| 4 Review | Re-reads its own diff against the plan and the design, line by line. Runs a mutation check for every rule the part touches (CHECKS 11) | Mutation results: `CAUGHT` or `MISSED` |
| 5 Tests | Adds the tests the part needs. Runs lint, typecheck, unit tests, build, end-to-end tests, and the look checks the part names | Result lines (for example "209 passed") |
| 6 End-to-end review | Runs the full browser suite and the look checks of the part. Opens every picture it names and says what it sees | Picture names and what was seen |
| 7 Docs | Updates PROGRESS, HANDOVER, and any plan, CHECKS or DEVELOPER text the part changed. Adds a line to section 29 if a decision changed | The docs commit |
| 8 Push and pull request | Pushes `task/F<n>-<name>` and opens the pull request into `Final-production` with the description in 24.3 | Branch name and pull request link |
| 9 Freeze decision | Freezes the part only if the review in step 4 has zero open items. Records the freeze in PROGRESS with the date and commit | "Frozen" or "Not frozen, because ..." |
| 10 Report | Uses the report shape in AGENTS.md, with the preview link and the list of Teja's manual steps | The report |

3. **Chat limit.** A part is sized to fit one chat. If a chat is about to run out, the AI commits what is done, writes the exact next sub-task into HANDOVER and PROGRESS, and reports "partly done". The next chat starts from those two files.
4. **Sub-tasks and numbers.** `F<n>.<k>` is one commit. A sub-task can have its own sub-tasks, `F<n>.<k>.<j>`. Numbers only go up. A redone sub-task gets a new number, and the old one stays with a note.
5. **Findings from the test review and the repo review** (F2, F21, F22) each get their own sub-task ID, for example `F7.4`. The finding is written in PROGRESS with its file and line. It is fixed in the part that owns it, or in the review part itself when it is small. Nothing is dropped silently.
6. **Freeze.** A part is **frozen** when its own review passes with zero open items. A frozen part changes only by a new sub-task that Teja asks for in the chat. Its tests are never weakened (AGENTS, hard rules). **Frozen parts stay frozen, and the list is in PROGRESS.**
7. **Order.** Parts run in number order. A part may start when every part in its "Needs" column is **merged** into `Final-production`. Merged means on staging. It does not mean frozen. Teja merges; the AI never merges.
8. **Pauses.** When a part needs something only Teja or the client can supply, the AI finishes everything else, marks the part "partly done" with exactly what is missing, and reports it. The next part may start once its own "Needs" are merged.
9. **Teja's own work** (merges, Netlify, Google and Cloudflare settings, photos, client answers, real-phone checks) is listed in the report under "Manual for Teja". The AI never does it.

### 24.1 The parts

| Part | Work | Branch | Needs merged | State at v5.0 (7 December 2026) |
| --- | --- | --- | --- | --- |
| F1 | Baseline: run every check on `Final-production`, record the numbers, reconcile the status | `task/F1-baseline` | v5 docs | Merged (PR #44, 7 December 2026) and frozen |
| F2 | Test review, code by code: every test read, verdict per file, findings with IDs, mutation checks | `task/F2-test-review` | F1 | Review done and merged (PR #45, `c432a51`). Row corrected in F23 |
| F3 | Hero: review, match `design/hero.html`, compare at four widths, freeze | `task/F3-hero` | F2 | Built and merged (PRs #34, #39). Frozen in F3 (7 December 2026, PR open) |
| F4 | Floating buttons (Contact and WhatsApp): **frozen as Teja finalised them**. Verify and record, do not change | `task/F4-floating` | F3 | Built and merged (PR #37). **Frozen by Teja's instruction, 7 December 2026. Verified in F4** |
| F5 | Footer: compare `design/footer.html` at four widths, freeze | `task/F5-footer` | F4 | Built and merged (PRs #18, #41). Frozen in F5 (7 December 2026, PR open); font-load redraw test open in F20 |
| F6 | Services: five services, open and closed states, four widths, freeze | `task/F6-services` | F5 | Built and merged (PRs #35, #39). Frozen in F6 (7 December 2026, PR open); fixed waits and a real Tab test open in F20 |
| F7 | Solar calculator: slab and boundary tests, flag record, freeze | `task/F7-calculator` | F6 | Built and merged (PRs #22, #32, #42, #50). Flags on since 6 December 2026. Not frozen: waiting for Teja's tariff source record (section 27) |
| F8 | Pricing: review each tab and plan card against `design/pricing.html`, freeze | `task/F8-pricing` | F7 | Built and merged (PRs #36, #38, #42). Frozen in F8 (pull request open) |
| F9 | About: test fix, rain fix, match `design/about.html`, pictures | `task/F9-about` | F8 | Built with the four illustrations (PR 58, merged). Frozen |
| F10 | Work section: hidden-until-content rules, tests, freeze | `task/F10-work` | F9 | Built, hidden until three confirmed photos. Frozen hidden |
| F11 | Reviews section: hidden-until-permission rules, tests, freeze | `task/F11-reviews` | F10 | Built, hidden until a permitted review exists. Frozen hidden |
| F12 | FAQ: four-confirmed rule, subsidy rule, tests, freeze | `task/F12-faq` | F11 | Shown with 17 confirmed answers. Frozen |
| F13 | Apps Script: testable logic, duplicate and UUID tests, email check | `f13-squash` (PR #68, base `Final-production`) | F12 | Tested by 37 unit tests (`tests/unit/apps-script.test.ts`). Both lead emails match the final template (team and customer). Header is one PNG; icons and footer corners attached inline (`apps-script/Art.gs`). 18 of 18 guard mutations caught. Teja's manual check of the live copy after deploy |
| F14 | Lead form and API: quote-link default test, failure states, Turnstile wiring | `task/F14-lead-form-v2` (PR #69) | F13 | Merged and frozen. Every visible quote link tested in the browser at 1440 and 390 px; focus tests; Turnstile names checked. Fixes: About picture cursor, phone services list can be closed |
| F15 | Popup: opens once after 15 seconds, one form, tests | `task/F15-popup` | F14 | Merged as PR #70 (`d60cda7`). Off on the live site until the Netlify variable `NEXT_PUBLIC_POPUP_ENABLED` is set to `true` (preview first). Wording approved by Teja on 10 December 2026. Tests: `tests/unit/popup.test.ts`, `tests/unit/popup-config.test.ts`, `tests/e2e/popup.spec.ts` (14 browser tests) |
| F16 | Final designs: all six files, all states, four widths, every percentage reported | `task/F16-final-designs` | F15 | Built and checked. 105 look checks pass at the 0.3% limit (highest 0.19%, footer at 320 px). New states added: all five hero tabs at four widths, and the contact service dropdown on phones. Full browser suite: 343 passed. Merged as PR #71 (`17c4e90`) |
| F17 | Contact: review, sheet link and Cloudflare test values in Netlify, freeze | `task/F17-contact` | F16 | Done and frozen (11 December 2026). Teja set the Netlify test values and tested the popup and contact forms on the preview. Docs-only pull request #72 merged (`80b5aa2`) |
| F18 | Brand and photos: icons, favicon and social images (the earlier images, kept at Teja's request); About, work and reviews hidden for the first deploy | `task/F18-brand` | F17 | Built on `task/F18-brand` (pull request #73). Files kept: `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png`, `app/twitter-image.png` (with alt text). The newer uploaded images were not used (Teja's decision). About pictures shown (`ABOUT_PHOTOS_SHOWN = true`, 11 December 2026). Work section hidden (`WORK_PHOTOS` empty). Reviews hidden (`REVIEWS` empty). Work and reviews stay hidden in the first deploy |
| F19 | SEO, privacy, redirects, 404, noindex on staging only | `task/F19-seo-privacy` | F18 | Merged (PR #74, `0cc2b3c`). Frozen in F19 by Teja's instruction. Robots, sitemap (production only), manifest, JSON-LD, canonical links, redirects checked, 404 with the new wording, header and footer, `/privacy` with the approved full text and the home header and footer, analytics code that loads only on production with `NEXT_PUBLIC_GA_ID`. Full browser suite: 361 passed. Look checks: 61 passed |
| F20 | Quality: full browser suite, every look check, keyboard pass, device list | `task/F20-quality` | F19 | Merged as PR #75 (`3956d77`, base `Final-production`). Full browser suite 361 passed, plus 41 new checks (keyboard pass 10, sideways scroll 30, accessibility scan 3); look checks 61 passed; mutation checks M1 to M12, 12 of 12 caught; About file test 5 passed. Workflow line for the contact look check in PR #76 (Teja). Accessibility scanner added (`@axe-core/playwright`, WCAG 2.2 AA, Teja approved). Accepted by Teja: first-load JavaScript (R16), fixed waits to F21 (R7). Open to F21: R17 |
| F21 | Test review, final, code by code, after all the changes | `task/F21-test-review` | F20 | Parts 1, 2 and 3 merged (#77, #78, #79; part 3 is `7babe39`). Not frozen until Teja decides the items listed in PROGRESS (F21 part 3) |
| F22 | Repo review, file by file and line by line; freeze everything; mark production ready | `task/F22-repo-review` | F21 | Complete on `task/F22-repo-review` (pull request #81, ready for Teja to merge). All 217 findings closed, 0 open (`Docs/F22-REVIEW.md`); gate in 24.4 and 25 met. Apps Script redeployed by Teja. Frozen after Teja merges |
| F23 | Launch readiness: checklist item by item, rollback, merge plan for `main` | `task/F23-launch-readiness` | F22 | Partly done (`Docs/F23-READINESS.md`): checks run and recorded; Lighthouse performance not met (80 to 83, target 95); Teja to decide the items listed there |
| F24 | Launch: Teja merges to `main`; the AI checks the live site and records the result | `task/F24-launch` | F23 and Teja's approval | Not started |

Twenty-four parts means twenty-four chats, plus the chat that produced this version of the docs. Parts can be split into more sub-tasks, but the count of parts does not grow unless Teja adds one in section 29.

### 24.2 What each part must deliver

Every part also runs the full cycle in 24.0. The lines below say what is **added** to it.

**F1 Baseline.**
- F1.1 Run lint, typecheck, unit tests, build, end-to-end tests and the look checks on `Final-production`. Record the exact result lines in PROGRESS.
- F1.2 Scan the tracked files for secrets, keys, script addresses and sheet IDs. Record "none found" only with the command and its output.
- F1.3 Reconcile PROGRESS and HANDOVER with the merge history (pull requests #33 to #42 and what they changed).
- F1.4 Check that the latest GitHub check on `Final-production` is green. Record the run number.
- **Done when:** the numbers and the scan are recorded and the status tables match the merge history.
- **Manual for Teja:** confirm branch protection on `main` and `Final-production` (DEVELOPER 4); open the Netlify test site for `Final-production`.

**F2 Test review (code by code).**
- F2.1 Inventory every file in `tests/` and every test helper. For each file write one verdict line: keep, fix, merge, or remove. Count the tests in each file.
- F2.2 Find tests that cannot fail: no assertion, an assertion that always passes, a skipped test, a test that only checks that code runs. Read each one. A text scan is not evidence (CHECKS 11.1).
- F2.3 Find duplicate tests and dead code in the test helpers.
- F2.4 Run the mutation table in CHECKS 11.2 again. Every `MISSED` row gets a sub-task in the part that owns it.
- F2.5 Re-check the ten weak points in CHECKS 11.4. Each is closed, or given its part.
- F2.6 Fix the findings that belong here. Remove a dead test only after Teja says yes in the chat, because the test files are protected (AGENTS).
- **Done when:** every test file has a verdict; every finding has an ID; the mutation table has no unexplained `MISSED`; PROGRESS lists what was removed and why.

**F3 Hero.** Review `components/hero` against `design/hero.html` in every state: tabs, layers, Pause and Play, the four steps, the menu, the phone link. Run the hero look check at 1440, 1024, 390 and 320 px and report each percentage. Decide and report the 390 px overlap of the floating buttons on step 4 (the design has it too; keep it and say so). Mutation check on the hero style rules. **Manual for Teja:** look at the hero on a real phone.

**F4 Floating buttons (frozen).** Do not change the buttons. Check: Contact scrolls to the form and saves source `floating`; WhatsApp opens the chat with the agreed text; the buttons do not hide any content at 320 px; the bottom space they need is in the page. Record the check in PROGRESS and in PLAN 16.0. The existing `tests/e2e/floating-icons-layout.spec.ts` is part of the check. Freeze is recorded on 7 December 2026 by Teja's instruction. **Manual for Teja:** look at them on a real phone.

**F5 Footer.** Compare `components/footer` with `design/footer.html` at four widths. Check the character wordmark, the two links and the year. Freeze when the review passes.

**F6 Services.** Finish the look check for all five services in both open and closed states at four widths (CHECKS 8b). Review the tabs, the list layout under 900 px, the arrow keys and the "Pairs well with" buttons. Freeze when the review passes.

**F7 Calculator.** (a) Unit tests that pin each electricity slab alone (0, 1, 50 units) and each boundary (50, 200, 300, 400, 800 units). (b) Mutation check: change the first-slab rate by 0.01 and confirm a test fails. Today nothing fails (CHECKS 11.2, M11). (c) Test that the subsidy row and the government panel stop after `subsidyExpiryDate`. (d) Record where the tariff and the subsidy figures came from (see section 27). Review the panels, the stepper and the messages. Freeze when the review passes. **Manual for Teja:** keep the TGSPDCL tariff and MNRE subsidy sources on file.

**F8 Pricing.** Review each topic tab and plan card against `design/pricing.html`. Keep "Quote after a call" wherever a price is not confirmed. Check that no rupee sign appears while no price is confirmed. Check the pricing parity test (CHECKS 8c) still passes. Freeze when the review passes.

**F9 About.** (a) Replace the test in `tests/unit/final-content.test.ts` that requires `.svg` picture paths (CHECKS 11.4, weak point 4). The new test requires a picture file of an allowed type and a description. (b) Fix the rain animation: the visibility observer must act on the latest notice, not the first. The audit saw the rain stop for good in 3 of 40 page loads. (c) Match the About section to `design/about.html` at four widths. (d) Pictures: if the four photos are in `public/images/`, put them into `content/about.ts` and remove the SVG placeholders. If not, report the four files needed (name, size, place, alt text) and leave the placeholders showing. **Freeze only when the pictures are in.** Until then the part is "partly done". **Manual for Teja:** the four photos and their alt texts, and approval of the About wording.

**F10 Work.** The Work section is built from the design's pattern with content in `content/work.ts`. It stays hidden until three projects each have a picture, a caption, and `confirmed: true` (section 13.1 and T8.1.1; `WORK_MIN_PHOTOS` in `lib/work.ts`). Tests for the hidden state and the shown state. Freeze with the hidden state. **Manual for Teja:** project photos and written permission.

**F11 Reviews.** The same pattern for reviews in `content/reviews.ts`. Hidden until a review has written permission. Never invent a review. Tests for hidden and shown. Freeze with the hidden state. **Manual for Teja:** reviews with permission.

**F12 FAQ.** Check the four topic groups and the rule of at least four confirmed answers in `content/faq.ts`. Tests: hidden under four; shown at four; unconfirmed answers never shown; the subsidy answer hidden while `subsidyVerified` is false or after `subsidyExpiryDate`. Freeze when the review passes. **Manual for Teja:** the client confirms at least four answers (`confirmed: true`).

**F13 Apps Script.** Move the script's decisions (the duplicate check on `submissionId`, the UUID check, the row building) into functions that Vitest can call, without changing what the script does. Tests: a repeated `submissionId` is not added twice; a bad UUID is refused; each guard fails its test when removed (mutation check M12). Review the email layout. **Manual for Teja:** deploy the test copy and send one enquiry from the preview; check the row and the email.

**F14 Lead form and API.** Add the quote-link default test (no `data-source` sends `direct`; each link's values reach the form; mutation check M10). Test the failure states and focus. Check the Turnstile wiring with test keys set in Netlify (the AI never writes keys). Freeze when the review passes. **Manual for Teja:** set the test keys in Netlify for the preview.

**F15 Popup.** Build the popup once, using the one enquiry form (D9): opens 15 seconds after arrival; never opens again in the same browser; closes by its button, Escape or a tap outside; remembers that it was shown. Tests for each. It never blocks the floating buttons. Freeze when the review passes. **Manual for Teja:** the popup wording (`[CONFIRM]`) and a real-phone check.

**F16 Final designs.** Run the look check and the behaviour check for all six files (hero, footer, services, pricing, about, contact) at 1440, 1024, 390 and 320 px, including every state. Fix any difference that section 7.3 does not allow. Report every percentage. Done when every check passes at the limit of 0.3%. The limit is never raised.

**F17 Contact.** Review the section once more against `design/contact.html`. Connect the sheet test address and the Cloudflare Turnstile test values in Netlify (the AI writes no key). Check the thank-you and failure states on the preview. Freeze when the review passes. **Manual for Teja:** give the sheet test address and the Cloudflare keys to Netlify; name them in the report, never their values.

**F18 Brand and photos.** Place the logo, favicon and any other pictures Teja supplies in `public/images/` and wire them into `content/`. Check width, height, alt text and lazy loading below the fold. If nothing has arrived, report what is needed and stop as "partly done". **Manual for Teja:** send the files.

**F19 SEO and privacy.** Build `robots`, the sitemap, the redirects from the old static pages to `/`, `X-Robots-Tag: noindex` on staging only, the `/privacy` page (text marked `[CONFIRM]` until the client approves), and the 404 wording. Analytics only when a real approved ID is set in Netlify. Tests for each rule. **Manual for Teja:** the client's privacy text and retention period.

**F20 Quality.** Run the full browser suite in parts, and every look check. Run the mutation table again. Run a keyboard pass on every part. Check sideways scrolling at 320, 390, 1024 and 1440 px. Propose in the report the exact new `check.yml` lines so that the contact and About look checks run in GitHub too (`check.yml` is protected; Teja applies it). Propose any accessibility scanner in the report and ask before adding a package. Write the device list for Teja: real Android and iPhone, Safari, screen-reader spot check, slow network, reduced motion, JavaScript off. Freeze the parts that are not frozen yet and still pass. **Manual for Teja:** the device list.

**F21 Test review, final.** Repeat F2 for every test file, including the tests added in F3 to F20. Every finding gets an ID and is fixed or assigned. Done when the verdict table of F2 is updated for every file, and the test suite is frozen.

**F22 Repo review, file by file and line by line.** Read every tracked file: code, content, configuration, workflows, scripts, documentation. For each file, record what was checked and the result. Look for dead code, unused exports and packages, secrets, leftover debug output, placeholder text, `TODO` comments, wrong comments, accessibility basics, and package versions with known security fixes (`npm audit`). Every finding gets an ID and is fixed. The `/styleguide` page (`app/styleguide`) is decided here: remove it, or record in PROGRESS why it stays. If the repo is too large for one chat, the part is split into F22.1 to F22.n by folder, and each is committed and frozen on its own. **Freeze everything, then write "production ready" in PROGRESS and HANDOVER, and only if there are zero open findings.**

**F23 Launch readiness.** Work through section 25 item by item, recording each item as done, not done, or waiting for Teja or the client. Write the rollback steps (section 26). Write the merge plan for `main`: the pull request from `Final-production` with a merge commit. Done when every item is recorded, including the `/styleguide` decision from F22. **Manual for Teja:** the production Netlify variables, the live Apps Script, the client's written approval.

**F24 Launch.** Only after Teja has approved F23 and merged `Final-production` into `main`. The AI then checks the live site in the chat (the old URLs redirect, `/privacy` loads, the form and the floating buttons are present, no `[CONFIRM]` text is visible) and records each result, with the date and the command or fetch used. **The AI never merges and never changes Netlify, the domain or the live script.** If a check fails, the AI reports it and the rollback in section 26 is used.

### 24.3 Pull request description (every part)

The pull request into `Final-production` has this text, in this order:

1. **Part:** `F<n>: <name>`, and the list of its sub-tasks with their commit IDs.
2. **What changed:** one line per sub-task.
3. **Proof:** the result lines (lint, typecheck, unit, build, end-to-end, look checks) with their numbers, and the pictures that were opened.
4. **Review:** the findings from step 4 of 24.0, each with its outcome.
5. **Mutation checks:** each row `CAUGHT` or `MISSED`.
6. **Frozen:** yes or no, with the reason.
7. **Not checked:** each item, with the reason.
8. **Manual for Teja:** each item, marked before merging.
9. **Preview:** the Netlify preview link from the pull request checks.

### 24.4 The gates before production

The site is **production ready** only when all of these are true, and the F22 entry says so with the evidence:

- Every part F3 to F20 is frozen, or is "partly done" with its missing item named and accepted by Teja in the chat.
- F21 (test review) and F22 (repo review) have zero open findings.
- F22 has a line for every tracked file and the `npm audit` output with counts (section 25).
- F23 has every checklist item recorded.
- The CI check is green on the `Final-production` head.
- Teja has done his manual steps (section 27) and approved the launch in the chat.

---

## 25. Testing and launch checklist

### Proof for every sub-task

| Command | When it must pass | From |
| --- | --- | --- |
| `npm run lint`, `npm run typecheck`, `npm run build` | Every AI sub-task | Now |
| `npm run test` | Every AI sub-task. Includes the design guard | T1.2.1 |
| `npm run e2e` | Every AI sub-task | T1.2.2 |
| `npm run shots`, then **open the pictures** | Every sub-task that changes anything visible | T1.2.3 |
| `npm run compare` (hero) | Any change to the hero, header, `globals.css` or layout | T3.3.1 |
| `npm run compare` (footer) | The same, for the footer | T4.1.3 |

Before a command exists, say so; never claim it passed. Tests that find nothing to run are not a pass. Proof means: the command, its result line (for example "9 passed"), and which pictures were looked at and what was seen. If the model cannot see pictures, it says so and asks Teja to look before the box is ticked.

### Proof for the review parts (F2, F21, F22)

| Review | Proof required |
| --- | --- |
| F2 and F21 test review | A verdict line for every test file (keep, fix, merge or remove, with the reason); the count of tests in each file; the mutation table with every row `CAUGHT`, or a sub-task for each `MISSED` row |
| F22 repo review | A line for every tracked file with what was checked and the result, and the `npm audit` output. The file list is complete: the AI lists the files it read, and the count matches `git ls-files` |
| F23 readiness | Each checklist item in this section marked done, not done, or waiting for Teja or the client |

### What the tests cover

| Type | Covers |
| --- | --- |
| Unit (Vitest) | Design files unchanged, `iso`, `contour`, `estimate` (11.6), pricing data, lead schema, popup rules |
| End to end (Playwright) | Page styled and fitting at four widths; nested controls; links; repeated ids; tabs and sun; Pause and Play; click ring; footer hover only on letters; menu; calculator; form success and each failure with a mocked script; popup once; floating button scroll |
| Comparison | Hero, footer, services and contact against their designs (`npm run compare`, 0.3% limit at 1440, 1024, 390, 320 px). The pricing calculator and Prices are compared with `design/pricing.html` by `tests/e2e/pricing-design-parity.spec.ts` (run by `npm run e2e`, not by `npm run compare`) at 1440, 1024, 768, 640, 390 and 320 px, 0.3% limit, only for the regions that are the same on both pages; the rest is compared by words and attributes (CHECKS 8c) |
| By hand | Real Android and iPhone, keyboard only, screen reader spot check, slow network, reduced motion, JavaScript off |

**Before launch**

- [ ] No `[CONFIRM]` item visible; hidden items are intended
- [ ] Client verified claims, services, prices, tariff, subsidy, hours, WhatsApp number
- [ ] Popup, floating buttons and form tested on real phones
- [ ] Production variables set; repo has no secrets
- [ ] Privacy page approved and linked
- [ ] Redirects, sitemap, analytics checked
- [ ] No sideways scrolling at 320 px
- [ ] Lighthouse targets met on the staging URL (its SEO "blocked from indexing" finding is expected there; check SEO again on the live site)
- [ ] Rollback understood
- [ ] F2 and F21 test reviews and the F22 repo review recorded, with zero open findings
- [ ] The floating buttons are unchanged since their freeze (16.0)

---

## 26. Launch and rollback

These steps run in part F24, after Teja has approved the readiness checklist in F23. The AI never runs steps 1 to 5 itself, except the checks.

1. Create the live script (18.5) and set its properties. Run `setupSheet`, `installTrigger` and `sendTestEmail`, deploy it, then set the Netlify production variables.
2. Merge `Final-production` → `main`. Check the deploy log.
3. Send one real test lead from a phone. Check sheet and inbox.
4. Check old URLs, popup, WhatsApp and call links.
5. Keep the old script active for 48 hours, then archive its deployment.

**Rollback:** in Netlify, publish the previous successful deploy, then [lock publishing](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview) so a later push cannot replace it. The old script is still active, so the old site keeps saving leads. Fix on a branch. `v1-legacy` holds the old code.

**After launch:** monthly, check that a test lead arrives, run `npm audit` and apply security updates. Before 31 March 2027, review the subsidy. When a new tariff order appears, update the rates. Make the repo private again once the work is done, if wanted (read `DEVELOPER.md` section 16 first: branch protection and Netlify builds can be affected).

---

## 27. Inputs needed `[CONFIRM]`

Work does not stop for these. Use the default until the answer arrives.

| Input | Default while missing | Needed by |
| --- | --- | --- |
| Lead service and order | Order in section 10 | T5.1, T13.1 |
| Included items per service | Old-site lists, held for approval | T5.1 |
| Quotes free? Step wording | Design wording, flagged | Launch |
| Prices, inclusions, GST | "Get a quote" | T7.1 |
| Units per kW, tariff order, net metering | Confirmed by Teja on 6 December 2026; `tariffVerified: true`. Source record in PLAN 27 (F7). Filed in `Docs/official-sources/` (PR #51) | F7 |
| Subsidy check and vendor registration | Confirmed by Teja on 6 December 2026; `subsidyVerified: true`. The panel stops after 31 March 2027. Source record in PLAN 27 (F7). Filed in `Docs/official-sources/` (PR #51) | F7 |
| About text, start year, project count | Draft text without numbers, flagged | T8.1 |
| Work and team photos, permission | Sections or photo hidden | T8.1, T12.1 |
| Reviews with permission | Section hidden | T8.1 |
| FAQ approval, response time | Only approved answers | T8.1 |
| Hours, address, areas, WhatsApp number | Hide hours and address; keep phone | T8.1, T11.1 |
| Email field optional or required | Optional | T10.1 |
| Lead email recipients, developer alert email | Teja's test inbox | T9.1 |
| Old sheet column meanings; sheet owner account | Old tab left untouched | T9.1 |
| Netlify plan | Assume credit plan | T1.1 |
| Privacy approval, retention period, contact person | Page built on staging without the unconfirmed lines; launch waits | T13.1, launch |
| English only | English only | T5.1 |
| About pictures (four illustrations) and their alt texts | Shown (`ABOUT_PHOTOS_SHOWN = true`, Teja's decision 11 December 2026). Real photos may replace them later | F9, F18 |
| Popup wording | Wording approved by Teja, 10 December 2026. Off until `NEXT_PUBLIC_POPUP_ENABLED` is `true` in Netlify | F15 |
| Sheet test address and Cloudflare test keys | Set in Netlify by Teja (11 December 2026). Preview only; live sheet and live script untouched | F17 |
| Client's privacy approval, retention period, contact person | Approved (11 December 2026). The text uses 24 months for enquiry records, as proposed in the draft. Closed by Teja on 13 December 2026 ("ignore and mark done"); the text stays as approved | F19, F23 |
| Real phones, Safari, screen reader | Listed for Teja in the F20 report | F20 |
| Tariff and subsidy source records | Confirmed by Teja on 6 December 2026; record in PLAN 27 (F7). Filed in `Docs/official-sources/` (PR #51) | F7 |

---

## 28. Risks

| Risk | Response |
| --- | --- |
| The AI reports work as done when it is not | Proof for every sub-task, GitHub check, Teja looks at every pull request |
| The AI drifts from the design | Design files protected by test, comparison test, copy rules in 7.1, Teja approvals at T3.3.2 and T4.1.4 |
| A weak or changing free model | One fixed strong model, one sub-task per session (DEVELOPER 6.3). If a sub-task fails twice, stop and ask for help |
| The AI changes a check to pass it | Rule 4 of section 3; Teja looks at the pull request's file list for `design/` and `tests/` changes |
| Canvas and SVG behave differently after porting | Copy the numbers as they are; test on real phones |
| Popup annoys visitors or hurts search | Once only, non-blocking; slim-bar fallback |
| Wrong solar figures | Official check before showing; clear "estimate" wording; unit tests |
| Subsidy ends or changes | Date switch and verification flag |
| Missing prices or photos | Sections degrade safely |
| Email quota or script failure | Row saved first, retry, alert |
| Netlify credits run out | Few production deploys; watch usage |
| Security flaws in packages | Monthly updates; at least Next 16.4.6 |
| Personal data exposed | No secrets or real data in repo; restricted sheet |
| The test suite passes but misses a break | Test review (F2, F21) and mutation checks (CHECKS 11) |
| A part is frozen too early | Freeze needs zero open review items and a line in PROGRESS; the repo review (F22) re-checks every freeze |
| The chat runs out in the middle of a part | One commit per sub-task; PROGRESS and HANDOVER name the next step before the chat stops (24.0 step 3) |
| The AI cannot open the pull request in the session | The REST route (section 23); Teja opens it if that is blocked too |

---

## 29. Changes to the plan

Every change to a decision or a rule is recorded here, with its date and reason. Older text is kept in the file or in Appendix C.

| Date | Version | Change | Reason |
| --- | --- | --- | --- |
| 29 November 2026 | 3.0 | Plan written; tasks split into T numbers | Review of T1 to T7 (`REVIEW-2026-11-28.md`) |
| 4 December 2026 | 3.0 update | Six final designs (T16) | Teja's final designs |
| 5 December 2026 | 4.0 | F parts (F1 to F21) replace the T numbers as the working list; the freeze rule; the test audit in CHECKS 11; the floating buttons "not frozen" | Teja's request for parts that end in a freeze |
| 6 December 2026 | 3.0 update (T24, PR #42) | Tariff and subsidy confirmed by Teja; flags set to true (`content/solar.ts`); the subsidy stops after 31 March 2027 | Teja's answer in the chat |
| 6 December 2026 | 3.0 update (T24, PR #42) | Bill in ₹ clickable for a home. Business keeps it disabled (deviation 8) | Teja's report that the button could not be clicked |
| 7 December 2026 | 5.0 | One part per chat, with the full cycle (24.0). F1 to F24, with a test review (F2, F21), a file-by-file repo review (F22), a launch-readiness part (F23) and a launch part (F24) | Teja's request for a finished, production-ready site |
| 7 December 2026 | 5.0 | The floating buttons are **frozen** as Teja finalised them (16.0). They are the one allowed difference from the design (7.3) | Teja's instruction |
| 7 December 2026 | 5.0 | Rule 1 of section 3 changed from "one sub-task, then stop" to "one part, then stop". The AI now opens the pull request itself; Teja still merges | Teja's instruction |
| 7 December 2026 | 5.0 | The fix IDs of section 7 (formerly F1 to F13) are written as "Fix 1" to "Fix 13", so that they no longer clash with the part numbers F1 to F24 | Name clash found in review |
| 8 December 2026 | 5.1 | Teja's decisions on the F8 follow-ups: (a) hero, footer and sticky header browser tests hardened, test code only (F8.4); (b) "Tariff and subsidy information last checked: 8 December 2026" shown under the estimate (approved deviation 12); (c) "Billed load (kW)" box and a separate fixed-charge line, ₹10 per kW a month up to 800 units and ₹50 above, from the billed load, not the solar size (approved deviation 13); (d) "Quote after a call" kept, no prices or GST shown | Teja's answers in the chat, 8 December 2026. Fixed charge: TGERC FY 2026-27 Appendix A, page 289 |
| 8 December 2026 | 5.2 | F8.7 (Teja's corrections): the estimate has a "Fixed monthly charge" section with an optional "Connection load (kW)" input that starts empty and never copies units or solar size; the fixed charge is ₹10 per kW a month up to 800 units and ₹50 above (LT-I domestic, FY 2026-27, Appendix A), before and with solar, as a separate line from the energy charges; the saving is the energy saving plus the fixed-charge saving; "Bill in ₹" is renamed "Energy Charges (₹)" with helper text for the energy charges only; the small print says "based on the energy charges and the fixed charge" once a load is entered (approved deviations 13 and 14). Prices and GST unchanged ("Quote after a call") | Teja's answers and corrections in the chat, 8 December 2026. Tariff: Appendix A page 1 (OCR and page image checked); clause 2.1(h) and 8.1.3 of Regulation 1 of 2025 |
| 9 December 2026 | 5.3 | F8.8 (Teja's follow-ups): the footer's top edge is snapped to a whole pixel with an empty spacer (under 1 px) before the footer, so the built click ring matches the design's at 1024 px too (footer deviation 12 in CHECKS, section 8 footer table). The "For" and "Enter by" groups sit side by side at every width, with the caption hidden on phones, and "Energy Charges (₹)" is renamed "Charges (₹)" (deviation 15). The government support card has two key-line blocks, each with a PDF link (renamed in F8.9) to the official PDF, served by `app/documents/[file]/route.ts` from an allowlist (deviation 16). The fixed-charge figures were checked against the band rule and the browser (see PROGRESS, F8.8) | Teja's request in the chat, 9 December 2026 |
| 9 December 2026 | 5.4 | F8.9 (Teja's follow-ups on PR 54): the calculations are checked against the official table with an independent oracle; the arithmetic matches, and the rule readings are listed for Teja's decision before freezing. The phone switch is back to the PR 53 stacked layout with "Charges (₹)"; the government card has no empty space (section padding and stretch removed), and its links read "Read the MNRE guideline (PDF)" and "Read the TGERC tariff (PDF)" | Teja's request in the chat, 9 December 2026 |
| 13 December 2026 | 5.5 | Node decision: **Node 22 LTS everywhere**. `netlify.toml` already sets `NODE_VERSION = "22"`; the Node statements in section 5 and the section 22 snippet now say 22 (they said 24) | Decision of 13 December 2026 |
| 13 December 2026 | 5.5 | Review corrections to the status rows (checked against git and PROGRESS), the About pictures (four JPG illustrations, shown), the popup, Apps Script tests, the official copies, the Netlify test values, the FAQ groups, the file tree, the popup settings, the `Code.gs` function names, and the `netlify.toml` plugin block (kept). F22 gets the `/styleguide` decision. Header moved to version 5.5 | Review of this file, 13 December 2026 |
| 7 December 2026 | 5.0 | Decision D8 (floating buttons) now reads: Contact and WhatsApp, frozen (16.0). D11 (branch names) now uses `task/F<n>-<name>`. D17 (approval gates) is replaced by the freeze rule (24.0) | Version 5.0 |
| 7 December 2026 | 5.0 | README and the status rows of section 27 updated to the flags-on state | Review of the docs (see DOCS-REVIEW-V5.md) |

---

## Appendix A: Privacy policy (draft for `/privacy`)

A draft, not legal advice. The client must check and approve it.

**Privacy Policy: Thriveni Enterprise**
Last updated: `[CONFIRM date]`

**Who we are.** Thriveni Enterprise, `[CONFIRM legal name and address]`, Hyderabad. Contact: thrivenienterprise@gmail.com, +91 97046 18853.

**What we collect.** When you send an enquiry: your name, phone number, the service you need and, if you choose to give them, email address, location and message. We also record the date, time and what led you to the form. Our website and service providers may process technical data such as IP address, browser, device and pages visited.

**Why we use it.** To contact you about your enquiry, prepare quotes, deliver services, prevent spam, and understand how the website is used. We do not sell your information.

**Your consent.** By sending the form you agree that we may contact you by phone, WhatsApp or email about your request. You may withdraw consent at any time by contacting us.

**Who processes it.** Google (Sheets, email and Analytics), Netlify (website hosting) and Cloudflare (spam protection). If you contact us through WhatsApp, WhatsApp's own policy applies. These providers may process data outside India. We may also disclose data when the law requires it.

**Cookies and similar storage.** Google Analytics uses cookies to measure visits. Spam protection may use technical signals. Your browser also stores a small setting so the enquiry popup is not shown again, and keeps what you type in the form until you close the tab. You can clear or block these in your browser.

**How long we keep it.** Enquiry details are kept for up to `[CONFIRM: proposed 24 months]` after our last contact, unless a longer period is needed for a contract, accounts or law.

**Security.** Access to enquiry records is limited to authorised people. No method of storage or transmission is completely secure.

**Your rights.** You may ask to see, correct or delete your personal data, or raise a complaint. Write to thrivenienterprise@gmail.com. Contact person: `[CONFIRM name]`. We will reply within `[CONFIRM]` days.

**Children.** The enquiry form is meant for adults.

**Changes.** We may update this policy and will change the date above.

India's [data protection rules](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf), announced in November 2025, phase in over 18 months. Review this page against them before May 2027.

---

## Appendix B: Facts and sources

Checked 26 and 27 November 2026. Check again before launch.

| Topic | Source |
| --- | --- |
| Next.js 16 requirements | https://nextjs.org/docs/app/guides/upgrading/version-16 |
| Node release status | https://nodejs.org/en/about/releases/ |
| Netlify Next.js, functions, credits | Links in sections 18.2 and 22 |
| Apps Script quotas and triggers | Links in section 18.4 |
| Subsidy | https://pmsuryaghar.gov.in and the MNRE guidelines (replaces the Delhi page, 8 December 2026) |
| Solar output, roof area, net metering | https://tgsouthernpower.org/solarfaqs |
| Tariff slabs (third party, to verify) | Links in section 11.3 |
| Popup guidance | https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials |
| OpenCode instruction files | https://opencode.ai/docs/rules/ |

---

## Appendix C: earlier task list (T numbers, history)

This is the earlier list of tasks, kept in full. It is history. The work now is in section 24 (the F parts). The statuses shown in the T list are as they were recorded then; the F table in PROGRESS is the live status.

Do parts in this order, and sub-tasks in number order. **A part may start only when everything in its "Needs" is merged** (T0 has no branch: it is finished when its boxes are ticked). T9.1 may start any time after T1.2. T10.1 also needs the test script deployed. A missing **client answer** does not block work (section 27); it blocks launch. Teja's **hero and footer approvals do block**.

| Part | Work | Branch | Needs |
| --- | --- | --- | --- |
| T0.1 | Repo and tools | none | nothing |
| T0.2 | Client answers | none | nothing |
| T1.1 | Styling, fonts and clean-up | `task/T1.1-styling` | T0.1 |
| T1.2 | Automatic checks | `task/T1.2-checks` | T1.1 |
| T2.1 | Controls and layout | `task/T2.1-controls` | T1.2 |
| T3.1 | Page, drawing and map | `task/T3.1-hero-drawing` | T2.1 |
| T3.2 | Behaviour | `task/T3.2-hero-motion` | T3.1 |
| T3.3 | Match and approval | `task/T3.3-hero-check` | T3.2 |
| T4.1 | Footer (rebuild by porting) | `task/T4.1-footer` | T3.3, including the hero approval |
| T4.2 | Sections, header and links | `task/T4.2-shell` | T4.1, including the footer approval |
| T5.1 | Services section | `task/T5.1-services` | T4.2 |
| T6.1 | Rules and inputs | `task/T6.1-calculator-rules` | T5.1 |
| T6.2 | Look | `task/T6.2-calculator-look` | T6.1 |
| T7.1 | Pricing section | `task/T7.1-pricing` | T5.1 |
| T8.1 | Content sections | `task/T8.1-content` | T6.2, T7.1 |
| T9.1 | New script on a test sheet | `task/T9.1-apps-script` | T1.2 |
| T10.1 | Form and API | `task/T10.1-lead-form` | T5.1, T6.2, T7.1, T9.1 (test script deployed) |
| T11.1 | Popup and buttons | `task/T11.1-popup-floating` | T10.1 |
| T12.1 | Brand and images | `task/T12.1-brand-images` | T8.1 |
| T13.1 | SEO and privacy | `task/T13.1-seo-privacy` | T8.1, T10.1 |
| T14.1 | Testing and fixes | `task/T14.1-quality` | T5 to T13 |
| T15.1 | Launch and handover | none | T14.1 |

**Who:** "AI" is done by the agent. "Teja" is done by Teja; the AI may explain it but never ticks it unasked.

### T0 Setup

#### T0.1 Repo and tools

Read: 23, DEVELOPER 3 to 6.

**T0.1.1 Add the version 3.0 files** (Teja)
- Do: Copy the downloaded files into `Final-production`, with `opencode.jsonc` (DEVELOPER 6.2), commit and push (DEVELOPER 3).
- Done when: GitHub shows the new files on `Final-production`; `design/footer.html` opened in a browser shows the character wordmark.

**T0.1.2 Protect `main` and `Final-production`** (Teja)
- Do: DEVELOPER 4.
- Done when: A direct push to either branch is rejected.

**T0.1.3 Test site on Netlify** (Teja)
- Do: DEVELOPER 5.1.
- Done when: The `Final-production` test address opens.

**T0.1.4 OpenCode safety** (Teja)
- Do: DEVELOPER 6.1 and 6.2.
- Done when: The AI names `AGENTS.md` and `Final-production`; the dry-run push to `main` is refused.

**T0.1.5 Choose the model** (Teja)
- Do: DEVELOPER 6.3: one fixed strong model; check whether it can see pictures.
- Done when: Model name and "sees pictures: yes or no" written in PROGRESS.

#### T0.2 Client answers

Read: 27, DEVELOPER 11.

**T0.2.1 Send the client questions** (Teja)
- Do: DEVELOPER 11. Late answers never block a task, only the launch.
- Done when: Message sent; answers recorded in PROGRESS as they arrive.

### T1 Foundation repair

#### T1.1 Styling, fonts and clean-up

Read: 5, 6, 22; CHECKS 1 to 3.

**T1.1.1 Connect Tailwind** (AI)
- Do: Install `@tailwindcss/postcss` at the same version as `tailwindcss`. Add `postcss.config.mjs`. Change the top of `app/globals.css` and remove the hand-written `@layer utilities` block, replacing any use of its classes (CHECKS 1).
- Done when: `npm run build` passes and prints no CSS error; the built CSS in `.next/static` is larger than 20 KB; the page in the browser is visibly styled.

**T1.1.2 Fonts and base styles** (AI)
- Do: Set up the three fonts and the shared base styles exactly as CHECKS 2.
- Done when: In the browser, headings use Bricolage Grotesque, text uses Instrument Sans and figures use IBM Plex Mono.

**T1.1.3 Clean the repo** (AI)
- Do: Stop tracking `tsconfig.tsbuildinfo`; add `*.tsbuildinfo` and `proof/` to `.gitignore`. Make `.env.example` hold only the six names of section 22, with nothing after `=`.
- Done when: `git ls-files` shows no `tsbuildinfo`; `.env.example` has no values.

**T1.1.4 Update packages** (AI)
- Do: Run the commands of CHECKS 3. Ask before any other major version change.
- Done when: `lint`, `typecheck`, `test`, `build` pass; `npm audit` shows no high or critical item (report the counts).

#### T1.2 Automatic checks

Read: 25; CHECKS 4 to 9.

**T1.2.1 Guard the design files** (AI)
- Do: Add `vitest.config.mjs`, `tests/unit/design.test.ts` and the `test` script (CHECKS 4).
- Done when: `npm run test` passes. Then **Teja** adds one space to a design file by hand, sees the test fail, and runs `git restore design/` (DEVELOPER 7b.4).

**T1.2.2 Browser checks** (AI)
- Do: Add `playwright.config.ts`, `tests/e2e/smoke.spec.ts` and the `e2e` script (CHECKS 5). Run `npx playwright install chromium` once.
- Done when: `npm run e2e`: 4 pass. Then **Teja** renames `postcss.config.mjs` by hand, sees them fail, and renames it back (DEVELOPER 7b.4).

**T1.2.3 Pictures command** (AI)
- Do: Add `tests/shots/shots.spec.ts` and the `shots` script (CHECKS 6).
- Done when: `npm run shots` fills `proof/` with pictures, and you opened them (or asked Teja to).

**T1.2.4 Design comparison** (AI)
- Do: Add the three files in `tests/visual/` and the `compare` script (CHECKS 7).
- Done when: `npm run compare` runs and all 8 checks **fail with clear messages**. That is expected until T3 and T4. Never change these files to make them pass.

**T1.2.5 Robot check on GitHub** (AI)
- Do: Add `.github/workflows/check.yml` (CHECKS 9).
- Done when: The `check` job is green on the pull request. Then Teja makes it required (DEVELOPER 4).

### T2 Design system repair

#### T2.1 Controls and layout

Read: 6, 20; CHECKS 8.

**T2.1.1 Buttons and links** (AI)
- Do: Remove `asChild`. A link that looks like a button is one `<a>` or `<Link>` with `className={buttonVariants(...)}`. Nowhere a button inside a link or a link inside a button. Add `tests/e2e/controls.spec.ts`.
- Done when: The test passes; clicking near the edge of any such button works.

**T2.1.2 Type and section layout** (AI)
- Do: Heading and text styles of 6.3; the section component of 6.4 (heading, supporting line, rule, `paper` or `bg` tone). No all-capital labels.
- Done when: `/styleguide` shows them; pictures at four widths checked.

**T2.1.3 Controls** (AI)
- Do: Tabs, text control, leader line, inputs, ripple, focus and reduced motion per 6.4 and 6.5; 44 px touch areas outside the hero and footer.
- Done when: `/styleguide` shows every state; keyboard checked; pictures checked.

### T3 Hero (rebuild by porting)

#### T3.1 Page, drawing and map

Read: 7, 8.2, 9; all of `design/hero.html`.

**T3.1.1 Markup and styles** (AI)
- Do: Replace the current hero and header code. Copy the design `<style>` rules into `components/hero/hero.css` (7.1). Server components render the same tags, ids and class names as the design. Take the reused hero drawing out of the services section until T5.1.2.
- Done when: Headline, text, buttons, call box, tabs and steps look like the design at four widths: compare `proof/compare/hero-*-1-design.png` with `-2-built.png`.

**T3.1.2 House drawing** (AI)
- Do: Move the drawing code into `lib/iso.ts` so it returns **every** shape of the design: website window, sun with 8 rays, ledger with lines and Dr, Cr, Bal, plan with walls and dimension line, two floors with windows and door, roof with 3 × 3 panels, labels, leader lines, sun hover circle. The server renders them.
- Done when: Unit tests for `lib/iso.ts`; the drawing is visible with JavaScript off; the shape count of `#house` equals the design (`npm run compare` shows it).

**T3.1.3 Contour map** (AI)
- Do: `lib/contour.ts` produces exactly the design's lines and labels; `#map` with its filter and fade, `.ct1`, `.ct2`, `.elv`; then the `#eraser` copy and `#cuts` rectangles.
- Done when: Lines are visible behind the hero and never cross the drawing or controls; line data equals the design (`npm run compare` shows it).

#### T3.2 Behaviour

Read: 7, 8.2, 9.

**T3.2.1 Choosing a layer** (AI)
- Do: Port `pick()`: layer movement and highlight, tabs (mouse hover, focus, click, `aria-pressed`), hover and tap on layers and sun, description line, start after 450 ms, auto-cycle every 5200 ms until the visitor chooses.
- Done when: Browser tests in `tests/e2e/hero.spec.ts` for tabs, sun and the auto-cycle stopping.

**T3.2.2 Pause and steps** (AI)
- Do: Pause and Play under "Accounts" (the numbers in `placeMotion`); it stops auto-cycle, bobbing and steps. Step line measured in pixels; hover holds a step. Reduced motion starts at "Play". Fix F8.
- Done when: Browser tests for Pause and reduced motion; keyboard checked.

**T3.2.3 Header, ring and call box** (AI)
- Do: Sliding pill highlight, ripple, menu button and sheet (closes on link and Escape), click ring (F7), Copy to Copied.
- Done when: Browser tests for menu, Escape and Copy; ring and ripple checked by eye.

#### T3.3 Match and approval

Read: 7, 9.7.

**T3.3.1 Fixes and full match** (AI)
- Do: Apply F1, F2, F5, F6, F13. Work through 9.7. Add `- run: npx playwright test tests/visual/hero.spec.ts` to the workflow, after `npm run e2e`.
- Done when: `npm run compare` passes all four hero checks; every line of 9.7 has proof.

**T3.3.2 Approve the hero** (Teja)
- Do: Compare the preview with `design/hero.html` on a phone and a computer.
- Done when: Teja says "hero approved"; recorded under Approvals in the commit `T3.3.2: record hero approval`. **T4 cannot start without it.**

### T4 Footer and page frame

#### T4.1 Footer (rebuild by porting)

Read: 7, 17; all of `design/footer.html`.

**T4.1.1 Footer layout** (AI)
- Do: Delete `components/layout/footer.tsx`. Build `components/footer/site-footer.tsx` and `footer.css` from the design and use it, outside `<main>`, on every page that had the old one. Fixes F3, F4, F9, F10 (year only).
- Done when: The upper part looks like the design at four widths.

**T4.1.2 Character wordmark** (AI)
- Do: Port the canvas script: letter shapes, character choice, hover and touch only on letters, fade after lifting, redraw on resize and font load, plain text when JavaScript is off. Fix F8.
- Done when: The word reads **Thriveni** at 1440, 1024, 390 and 320 px; the hover rules of section 17 checked.

**T4.1.3 Ring and full match** (AI)
- Do: Use the same click ring as the hero. Add a browser test for "only letters react". Add `- run: npx playwright test tests/visual/footer.spec.ts` to the workflow.
- Done when: `npm run compare` passes all eight checks; section 17 "Done when".

**T4.1.4 Approve the footer** (Teja)
- Do: Compare the preview with `design/footer.html` on a phone and a computer.
- Done when: Teja says "footer approved"; recorded under Approvals in the commit `T4.1.4: record footer approval`. **T4.2 cannot start without it.**

**T21 Final footer** (AI, 5 December 2026, after the T16 rebuild; branch `task/T21-footer-final`)
- Do: check the built footer against `design/footer.html` part by part, fix what differs, add the tests in `CHECKS.md` 8b, and leave the footer ready for Teja's approval. The approval itself is Teja's (T4.1.4 above) and is not recorded by the AI.

#### T4.2 Sections, header and links

Read: 8, 15.4, 19.4, 20.

**T4.2.1 Section list and 404** (AI)
- Do: `content/site.ts` says which sections show. Add `#about` and `#contact` (heading only; contact also Call and WhatsApp links) in the order of 8.1; Work, Reviews and FAQ stay hidden until T8. Fix F9; tones alternate; 404 page.
- Done when: No header, menu or footer link points to a missing section (quote links are fixed in T4.2.4); the 404 page shows.

**T4.2.2 Sticky header** (AI)
- Do: Behaviour of 8.2 (F11): sticky after the top, hide and show, current section, skip link. The header also works on `/privacy` and the 404 page (19.4).
- Done when: Browser tests; `npm run compare` still passes.

**T4.2.3 Mobile menu** (AI)
- Do: F12.
- Done when: Browser tests: closes on link, Escape and outside tap; focus returns.

**T4.2.4 Quote links** (AI)
- Do: Build `lib/quote.ts` and change every quote link as in 15.4. Add `tests/e2e/links.spec.ts` (CHECKS 8).
- Done when: The links test passes; no address contains `#contact?`.

### T5 Services

#### T5.1 Services section

Read: 6, 9.2, 10, 15.4.

**T5.1.1 One service list** (AI)
- Do: `content/services.ts` is the only list; hero tabs and description, pricing tabs and later the form read it.
- Done when: No second list of service names in any component; hero comparison still passes.

**T5.1.2 Drawing for one service** (AI)
- Do: Replace the reused hero house with one enlarged layer from `lib/iso.ts` and leader labels naming the included items. Sticky on desktop; on phones every row has its own drawing. No Pause button. Add `tests/e2e/ids.spec.ts` (CHECKS 8).
- Done when: Pictures at four widths; drawings visible on phones; the ids test passes.

**T5.1.3 Rows and links** (AI)
- Do: Layout of section 10; "See prices" opens that tab; "Ask about this" selects the service; Solar has "Estimate your savings".
- Done when: Browser tests: the right pricing tab opens; "Ask about this" saves the right service (`te.quote.v1`); the calculator link works. Keyboard checked. The form selecting it is proved in T10.1.2.

### T6 Solar calculator

#### T6.1 Rules and inputs

Read: 11, 25; CHECKS 8.

**T6.1.1 Settings and sums** (AI)
- Do: Set `tariffVerified` and `subsidyVerified` to `false`; remove `registeredVendor`; add `subsidyCheckedOn`. The calculator reads the flags. Round money as 11.4. Keep `lib/estimate.ts` sums.
- Done when: Unit tests for **all 8 rows** of 11.6, the bill examples and the rounding; with the flags `false` no saving or subsidy shows.

**T6.1.2 Inputs** (AI)
- Do: Typing works (limit the value on leaving the box or pressing Enter, not on each key). Hide the bill input while the tariff is unverified. Subsidy date rule of 11.3, checked after the page loads. Add `tests/e2e/calculator.spec.ts`.
- Done when: Typing 300 gives 300; date tests on both sides of midnight pass; no hydration error.

#### T6.2 Look

Read: 6, 11, 15.4.

**T6.2.1 Layout and messages** (AI)
- Do: Layout of 11.1 with leader-line results; messages of 11.5; no small label above the heading; quote link per 15.4.
- Done when: Pictures at four widths; keyboard checked.

**T6.2.2 Roof drawing** (AI)
- Do: Isometric roof from `lib/iso.ts` with `round(kW × 2)` panels (maximum 20) and the caption.
- Done when: Panel count follows the size; pictures checked.

### T7 Pricing

#### T7.1 Pricing section

Read: 12, 15.4.

**T7.1.1 Honest data** (AI)
- Do: Replace the plans with the names and units of section 12. Remove all made-up inclusions, exclusions and every "Popular". Nothing confirmed.
- Done when: Unit test: no price, inclusion or "popular" on an unconfirmed plan; each tab shows plan names and one "Get a quote" button.

**T7.1.2 Plan cards and confirmed details** (AI)
- Do: Port the current approved Prices final from `design/pricing.html`: one card per Plan 12 plan, the custom card, five service controls and the three-step quote strip. Keep sample data out of production.
- Done when: Responsive screenshots at 1440, 1024, 390 and 320 px; confirmed sample-state unit tests; no unconfirmed amount or detail is rendered.

**T7.1.3 Tabs and links** (AI)
- Do: Tabs from the service list; "See prices" opens the right tab; "Get this quote" per 15.4.
- Done when: Browser tests; keyboard checked.

### T8 Work, About, Reviews, FAQ

#### T8.1 Content sections

Read: 6, 11.3, 13, 14.

**T8.1.1 Work** (AI)
- Do: Grid and lightbox of 13.1; hidden until three real photos exist.
- Done when: Hidden now; behaviour shown on `/styleguide` with plain placeholder boxes.

**T8.1.2 About** (AI)
- Do: 13.2, verified facts only.
- Done when: Pictures; nothing unconfirmed.

**T8.1.3 Reviews** (AI)
- Do: 13.3; hidden if none.
- Done when: Hidden section and link when empty.

**T8.1.4 FAQ** (AI)
- Do: Section 14; only confirmed answers; the subsidy answer follows the flag and date.
- Done when: Hidden below four confirmed answers; no marker visible.

### T9 Apps Script

#### T9.1 New script on a test sheet

Read: 15.2, 18.

**T9.1.1 Saving leads** (AI)
- Do: `apps-script/Code.gs` (18.3).
- Done when: Rules 1 to 7 of 18.3 pointed to in the code.

**T9.1.2 Email and retries** (AI)
- Do: `apps-script/Email.gs` (18.4).
- Done when: All steps of 18.4 present; user text escaped.

**T9.1.3 Setup** (AI)
- Do: `apps-script/Setup.gs` and `appsscript.json`.
- Done when: No secret, address or sheet ID in any file.

**T9.1.4 Deploy the test copy** (Teja)
- Do: DEVELOPER 9.
- Done when: Test copy deployed and trigger installed.

**T9.1.5 Script tests** (Teja)
- Do: With the AI giving each case: script tests of 18.6.
- Done when: All pass; `SIMULATE_NO_QUOTA` removed; the email reads well on a phone.

### T10 Lead form

#### T10.1 Form and API

Read: 6, 15, 16.3, 18, 22.

**T10.1.1 Shared rules** (AI)
- Do: `lib/lead-schema.ts` for 15.2.
- Done when: Unit tests for every field rule.

**T10.1.2 Form** (AI)
- Do: Section, form, states of 15.3, quote values of 15.4.
- Done when: Every state shown in browser tests with a mocked reply; "Ask about this", "Get this quote" and "Get an exact quote" fill the form.

**T10.1.3 API route** (AI)
- Do: Replace the stub with 18.2.
- Done when: API tests of 18.6 with a mocked script; a junk request is refused.

**T10.1.4 Spam protection** (AI)
- Do: Turnstile and trap field.
- Done when: Tests for both; no key in the repo.

**T10.1.5 Real test enquiry** (Teja)
- Do: Add Netlify variables (DEVELOPER 5.3), send one enquiry from the preview.
- Done when: Exactly one row and one email.

### T11 Popup and floating buttons

#### T11.1 Popup and buttons

Read: 6, 15, 16.

**T11.1.1 Popup rules** (AI)
- Do: 16.1, with a short delay for tests only.
- Done when: Tests for "once only" and every cancel rule.

**T11.1.2 Popup look** (AI)
- Do: Desktop panel and phone sheet; mark it `data-added`.
- Done when: Pictures; page usable while open.

**T11.1.3 Floating buttons** (AI)
- Do: 16.2 and 16.3; WhatsApp logo from Teja; mark `data-added`; footer space through `--float-space` (7.2).
- Done when: Browser tests; `npm run compare` still passes.

**T11.1.4 Nothing covered** (AI)
- Do: Check 320, 390, 768, 1024 and 1440 px.
- Done when: Pictures at each width.

**T11.1.5 Real phones** (Teja)
- Do: Android and iPhone, keyboard open.
- Done when: 16.4 complete.

### T12 Brand files and photos

#### T12.1 Brand and images

Read: 6, 13.1, 21.

**T12.1.1 Brand files** (AI)
- Do: 21.1.
- Done when: Files exist at the listed sizes.

**T12.1.2 Photos** (AI)
- Do: Add Teja's photos with alt text and sizes; without photos leave sections hidden.
- Done when: No image above 200 KB; no layout shift.

### T13 Search, privacy, analytics

#### T13.1 SEO and privacy

Read: 4, 19, 22, Appendix A.

**T13.1.1 Page details** (AI)
- Do: Metadata and structured data (19.2).
- Done when: Checked in the page source.

**T13.1.2 Search files** (AI)
- Do: Sitemap, robots, manifest; check the redirects of 19.1.
- Done when: Each old address lands correctly in a test.

**T13.1.3 Privacy page** (AI)
- Do: Appendix A; links in forms and footer (F10, `data-added`).
- Done when: No marker or placeholder; header and footer links on `/privacy` lead to the home sections (new test `tests/e2e/privacy.spec.ts`); `npm run compare` still passes.

**T13.1.4 Analytics** (AI)
- Do: Events of 19.3, production only.
- Done when: Tests show nothing loads outside production.

### T14 Quality

#### T14.1 Testing and fixes

Read: 1, 20, 25.

**T14.1.1 All tests** (AI)
- Do: Add whatever section 25 lists and is missing.
- Done when: All pass.

**T14.1.2 Accessibility and sizes** (AI)
- Do: Section 20 checks.
- Done when: Findings fixed or listed for Teja.

**T14.1.3 Speed** (AI)
- Do: Section 1 targets on the test site.
- Done when: Lighthouse numbers recorded.

**T14.1.4 Tidy up** (AI)
- Do: Remove `/styleguide`; replace the old README.
- Done when: Build and tests pass.

**T14.1.5 Real phone checks** (Teja)
- Do: DEVELOPER 13.
- Done when: All boxes of DEVELOPER 13.

### T15 Launch

#### T15.1 Launch and handover

Read: 25, 26.

**T15.1.1 Before-launch list** (Teja)
- Do: Section 25 "Before launch".
- Done when: All ticked.

**T15.1.2 Live script and settings** (Teja)
- Do: DEVELOPER 9.6 and 5.3.
- Done when: Test email received from the live copy.

**T15.1.3 Release** (Teja)
- Do: Pull request `Final-production` to `main` (DEVELOPER 14).
- Done when: The new site is live.

**T15.1.4 Live test** (Teja)
- Do: One real enquiry; old addresses; popup; WhatsApp; call; analytics.
- Done when: All work.

**T15.1.5 After 48 hours** (Teja)
- Do: Archive the old script; hand over to the client; update documents.
- Done when: Done and recorded.

---
