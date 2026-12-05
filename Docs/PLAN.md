# PLAN.md: Thriveni Enterprise website

**Version 4.0 (final master plan), 5 December 2026.** Replaces version 3.0 and every earlier draft, including the T16 update. Parts are numbered F1 to F21 (section 24). Nothing is frozen at the start; the AI freezes each part after its own review (section 24.0). Test audit: `CHECKS.md` section 9.

Owner: Teja. Repo: `EaruvaTeja/Thriveni-Enterprise`. Staging: `Final-production` and its Netlify test site. Live site: https://thrivenienterprise.com (`main`, not yet changed).

---

## Contents

0 How to use and the F map · 1 Project · 2 Locked decisions · 3 Rules for the AI · 4 Status at the start of v4.0 · 5 Stack and structure · 6 Design system · 7 Design files: exact match · 8 Page map and header · 9 Hero (F3) · 10 Services (F6) · 11 Solar calculator (F7) · 12 Pricing (F8) · 13 About (F9) · 14 Work, Reviews, FAQ (F10 to F12) · 15 Contact and lead form (F14, F17) · 16 Popup (F15) and floating buttons (F4) · 17 Footer (F5) · 18 Lead API and Apps Script (F13, F14) · 19 SEO, privacy, 404 (F19) · 20 Quality rules · 21 Images and brand (F18) · 22 Environment and security (F1) · 23 Git workflow · 24 Tasks · 25 Testing and launch checklist · 26 Launch and rollback · 27 Inputs needed · 28 Risks · 29 Changes to the plan

---

## 0. How to use this file

- This is the single source for **what** to build and **why**. Status lives in `Docs/PROGRESS.md`. Where work stands lives in `Docs/HANDOVER.md`.
- **The design files are the final designs.** The six files in `design/` (`hero`, `footer`, `services`, `pricing`, `about`, `contact`) are read only. The built website must match them **exactly**, in layout, spacing, type, colour, motion, states and behaviour. The only exceptions are listed in section 7.3.
- **Order of authority:** Teja's message in the current session → `AGENTS.md` → section 7 (exact match) → the design file → this plan → `CHECKS.md`.
- `[CONFIRM]` marks a fact that Teja or the client must supply. Never invent it. The marker never appears on the website. Section 27 says what to use while it is missing.
- To change a decision, edit this file in its own commit and add a line in section 29.

### Naming: F numbers

- **Part** `F3` (one branch, one pull request, one reply). **Sub-task** `F3.1` (one commit, the message starts with the ID). Example: `F3.2: match the hero pause button focus`.
- Numbers only go up. A sub-task that is redone gets a new number and the old one stays with a note.
- A commit message starts with the sub-task ID: `F3.2: match the hero pause button focus`.

### Old ID to F ID

Work merged under the earlier numbering is reviewed again in the part that now owns it.

| Earlier ID | Now | Work |
| --- | --- | --- |
| T0.1, T0.2 | F1 | Repo, branches, client answers |
| T1.1, T1.2, T2.1 | F2 and F3 (foundation, controls) | Styling, fonts, checks, controls (merged) |
| T3.1 to T3.3, T17.1 | F3 | Hero |
| T11.1 floating buttons | F4 | Contact and WhatsApp buttons |
| T4.1 to T4.2 | F5 (footer) and F16 (frame and links) | Footer, page frame, header, links |
| T5.1, T18.1 | F6 | Services |
| T6.1 to T6.2 | F7 | Solar calculator |
| T7.1, T19.1 | F8 | Pricing |
| T8.1 | F9 (About), F10 (Work), F11 (Reviews), F12 (FAQ) | Content sections |
| T9.1 | F13 | Apps Script |
| T10.1 | F14 | Lead form and API |
| T11.1 popup | F15 | Popup |
| T12.1 | F18 | Brand and images |
| T13.1 | F19 | SEO and privacy |
| T14.1 | F20 | Testing and fixes |
| T15.1 | F21 | Launch |
| T16 | F16 | Six final designs |
| T20.1 | F17 | Contact |

---

## 1. Project

Thriveni Enterprise is a Hyderabad business offering rooftop solar, home construction, AutoCAD drawings, Tally accounting and websites.

**Goal:** one light, fast page that turns visitors into enquiries, plus a small privacy page. Every enquiry is saved to Google Sheets and emailed to the client.

| Measure | Target |
| --- | --- |
| Valid enquiry saved | Every time, exactly once |
| Lead email | Sent on save; retried automatically if it fails |
| Mobile Lighthouse: performance, accessibility, best practices, SEO | 95 or more each |
| LCP / INP / CLS | 2.5 s or less / 200 ms or less / 0.1 or less |
| Smallest width | 320 px with no sideways scrolling |
| Match to the design files | Exact, except section 7.3 |

Expected traffic: about 10 to 20 visitors and fewer than 10 forms a month. **Keep the system simple.**

---

## 2. Locked decisions

| # | Decision |
| --- | --- |
| D1 | One page (`/`) plus `/privacy`. Old URLs redirect permanently |
| D2 | Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4 |
| D3 | Hosting stays on Netlify. Domain stays at Spaceship |
| D4 | Google Sheets stays the database, through Google Apps Script |
| D5 | One live Apps Script project and one web app URL, with two jobs: save a lead and email it (with retries). A test copy serves staging |
| D6 | **The six design files in `design/` are the final designs.** The built site matches them exactly (section 7) |
| D7 | The enquiry popup opens **once** per browser, 15 seconds after arrival. It never reopens by itself |
| D8 | Floating buttons at the bottom right: **Contact** (scrolls to the form) and **WhatsApp**. Teja called them finalised; **not frozen** until reviewed (section 4) |
| D9 | One enquiry form component, used in the popup and the contact section. No other dialog |
| D10 | Only confirmed numbers are published. Prices show as "Quote after a call" until confirmed |
| D11 | Branches: `task/F<part>-<name>` per part → pull request into `Final-production` (staging) → `main` (live, only after the client approves) |
| D12 | No animation library, no 3D library. CSS, canvas and inline SVG only where the design uses them |
| D13 | No new SVG illustrations. Pictures are real photos that Teja supplies (section 21). Until then the site shows the design's own frames |
| D14 | The separate process section is dropped. The hero's four-step strip does that job |
| D15 | The design files are protected by automatic tests. Style, behaviour and layout are compared with them (section 20) |
| D16 | Nothing is "done" without proof: command output, and pictures for anything visible |
| D17 | A part is **frozen** when the AI's own review of it passes, and recorded in `PROGRESS.md`. Nothing is frozen at the start of v4.0. Teja reviews everything at F20 and F21 |
| D18 | One sub-task at a time, each its own commit. One fixed, strong AI model for the whole project |

Hosting note: a Netlify staff member [stated in 2021](https://answers.netlify.com/t/can-we-use-netlify-free-plan-for-commercial-purposes/41545/2) that the free plan can be used for commercial projects. Vercel's [terms](https://vercel.com/terms) limit its free Hobby plan to non-commercial use, so it is not the fallback.

---

## 3. Rules for the AI agent

1. Teja sends a short instruction such as "F3". Do that part **end to end in one reply**: plan at the top, then the work, the tests, the review, the docs, the commit, the push and the report. Do not start the next part.
2. Do not wait for approval inside a part. Write the plan, then carry it out. Anything that needs Teja goes into the report's "Manual work for Teja" section.
3. Read the sections and `CHECKS.md` parts the part lists before writing code. Do not guess.
4. **Match the design files exactly** (section 7). Copy, do not redesign.
5. **Never edit anything in `design/`.** Never change, skip, delete or loosen a protected test (see `AGENTS.md`).
6. Never invent content: no prices, inclusions, claims, reviews, years, counts, photos or addresses. Use the defaults in section 27.
7. All business text and numbers live in `content/`.
8. Add only packages section 5 lists.
9. This repo can be public. Never commit keys, script addresses, sheet IDs or real customer data. Test data is fake.
10. A part is done only when its "Done when" is proved (section 25). Zero tests run is not a pass.
11. Push the task branch to the remote first; bundle only as the last resort. Never push to `main` or `Final-production`, never merge, never change Netlify, domain, GitHub, Google or Cloudflare settings, never touch the live sheet or script.
12. Test trust is the AI's job: for each rule a part touches, run a mutation check and report it (`CHECKS.md` section 9).
13. A part is frozen when the AI's own review passes (section 24.0). Teja reviews the whole site at F20 and F21.

---

## 4. Status at the start of v4.0 (5 December 2026)

Status is taken from the merge history of `Final-production` at `08ce526` (pull request #40 merged). **Nothing is frozen.** Each part is reviewed by the AI in its own part (section 24). Older "frozen" notes are superseded.

| Part | What | State at start of v4.0 |
| --- | --- | --- |
| F1 Baseline | Repo and checks | To do: record numbers |
| F2 Test trust | Test hardening | To do |
| F3 Hero | Final hero | Built and merged (PR #34). Not frozen. Review in F3 |
| F4 Floating buttons | Contact and WhatsApp | Built and merged (PR #37). Teja called it finalised. Not frozen. Review in F4 |
| F5 Footer | Footer | Built and merged (PRs #18, #20). Not frozen. Review in F5 |
| F6 Services | Final services | Built and merged (PR #35). Teja said work in progress. Review in F6 |
| F7 Calculator | Rules and look | Built and merged (PRs #22, #32). Savings and subsidy hidden until verified. Tests to harden in F7 |
| F8 Pricing | Final prices | Built and merged (PR #36). Teja said work in progress. Prices stay "Quote after a call". Review in F8 |
| F9 About | Final About | Built, not merged as final. Teja said work in progress. Four pictures needed from Teja. Review in F9 |
| F10 Work | Work section | Built in code (PR #24). Hidden until content. Review in F10 |
| F11 Reviews | Reviews | Built in code (PR #24). Hidden until permission. Review in F11 |
| F12 FAQ | FAQ | Built in code (PR #24). Hidden until four answers confirmed. Review in F12 |
| F13 Apps Script | Script on test copy | Built on test copy (PRs #25, #27). Not tested by any automated check. Work in F13 |
| F14 Lead form | Form and API | Built and merged (PRs #26, #28 to #31) |
| F15 Popup | Popup | Not built |
| F16 Final designs | Six finals | Merged (PR #33). Full check in F16 |
| F17 Contact | Contact | Built and merged (PR #40). Sheet link and Cloudflare not yet set. Review in F17 |
| F18 Brand | Logo, favicon, photos | Not started. Needs files from Teja |
| F19 SEO and privacy | Sitemap, robots, privacy | Not started |
| F20 Quality | Full checks | Not started as a part |
| F21 Launch | Cut-over to `main` | Not started |

**Needed from Teja across the parts:** the four About pictures (F9); the sheet test address and Cloudflare keys, set only in Netlify (F17); real-phone checks (F20); client confirmations (section 27).

---

## 5. Stack and structure

| Path | Holds |
| --- | --- |
| `app/` | Pages (`page.tsx`, `privacy/`, `styleguide/`), `api/lead`, `layout.tsx`, `globals.css`, `not-found.tsx` |
| `components/hero/` | Final hero: `hero.tsx`, `hero-header.tsx`, `hero-motion.tsx`, `house-drawing.tsx`, `contour-map.tsx`, `map-cuts.tsx`, `hero.css` |
| `components/footer/` | `site-footer.tsx` and its styles |
| `components/floating/` | Contact and WhatsApp buttons (not frozen) |
| `components/sections/` | Services, calculator, pricing, work, about, reviews, FAQ, contact, `sections.tsx` (the one page frame) |
| `components/lead/` | The lead form and Turnstile |
| `components/v4/` | Shared parts for the finals, and `te4.css` (every section style, scoped under `.te4`) |
| `components/effects/` | Quote listener, popup (F15) |
| `components/ui/` | Shared controls |
| `content/` | All business text, prices, settings (`site.ts`, `services.ts`, `pricing.ts`, `about.ts`, `faq.ts`, `solar.ts`) |
| `lib/` | Pure functions with unit tests: `estimate.ts`, `lead-schema.ts`, `lead-api.ts`, `turnstile.ts`, `quote.ts`, `about.ts`, `prices.ts` |
| `apps-script/` | Google Apps Script source |
| `design/` | The six final design files. **Read only** |
| `public/images/` | Pictures (section 21) |
| `Docs/` | This plan, `CHECKS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`, `REVIEW-2026-11-28.md` |
| `tests/` | `unit`, `e2e`, `visual`, `shots` |
| `proof/` | Test pictures. Never committed |

**Packages.** Next.js, React, TypeScript, Tailwind CSS, React Hook Form, zod, Vitest, Playwright, ESLint, PostCSS, postcss. Anything else needs Teja's yes (rule 7).

---

## 6. Design system

The six design files define the look. Put their values in `te4.css` and `hero.css` as they are. Do not add colours or fonts.

- **Colours:** background `#EBEEE8`, paper `#F6F8F3`, card `#FDFEFB`, ink `#0F1D18`, soft text `#47564F`, line `rgba(15,29,24,.14)`, green `#62CE8F`, deep green `#1D6B45`, light green `#E3F5EA`, error `#A33B2A`. Green `#62CE8F` is never text on a light background.
- **Type:** Bricolage Grotesque (headings), Instrument Sans (text), IBM Plex Mono (figures, labels). Loaded with `next/font`.
- **Motion:** the design's own timings and easings. Under reduced motion, every transition and animation stops (`app/globals.css`).
- **No** all-capital labels, emoji icons, section fade-ins, or new fonts.

---

## 7. Design files: exact match

### 7.1 How to match: copy, do not rewrite

- Use the design's **tags, ids, class names, styles, numbers and behaviour**. Where the design has a rule, the built site has the same rule with the same value.
- Where a design section is ported into React, the React output must produce the same DOM structure (same elements, same order, same classes) apart from the exceptions in 7.3.
- Apply every state the design shows: hover, focus, pressed, open, closed, empty, error, success, and phone and tablet layouts.

### 7.2 How it is checked

Every final section has three checks, all automatic:

1. **Style check (unit):** every CSS declaration in `design/<file>.html` exists in the built stylesheet with the same value.
2. **Behaviour check (end to end):** the design file and the built page get the same actions, and the result is the same.
3. **Look check (pixels):** the design and the built page are screenshotted at 1440, 1024, 390 and 320 px and compared. Limit: **0.3 %** of pixels differing (`tests/visual/compare.ts`). The limit is never raised.

The pixel check needs the site's real fonts on both pages. `openBoth` in `tests/visual/compare.ts` does that. Without it the design page falls back to another font and fails.

### 7.3 Allowed differences (the only ones)

| Item | Why it may differ |
| --- | --- |
| Google Sheet link and any sheet or script address | Kept out of the design and the repo (section 22) |
| Cloudflare Turnstile keys and wiring | Set per deploy in Netlify (section 22) |
| Lead form endpoint and where the lead goes | Built to plan section 15 |
| Form success and failure messages | Plan 15.3 wording where the design has only one line |
| WhatsApp prefilled text | Carries the enquiry details (plan 15.3) |
| Phone number as a `tel:` link | Needed on a real site |
| Sample prices and the "Show sample prices" switch in `pricing.html` | Prices are not confirmed by the client; not shipped |
| Photos in `about.html` and the three plan pictures | Teja's own photos replace the design's pictures (section 21); until then the frame shows |
| Sticky header wrapper | Needed for the fixed header (plan 8.2) |
| Drawing stops moving while off screen | Saves battery; the design's look is unchanged (plan 9.7) |
| Only one `h1` on the page (the hero's) | Section titles are `h2` |
| `[CONFIRM]` wording | Until Teja approves it |

Anything not in this table must match the design exactly. If you find a difference, that is a bug: fix it or ask.

### 7.4 Where a design file and the plan disagree

The design wins for look and behaviour. The plan wins for content, rules, data and privacy. If they conflict on a rule (for example, a price shown), ask Teja.

---

## 8. Page map and header

### 8.1 Order (one page)

1. Hero (F3)
2. Services: "Start from what you want" and "What we do" (F6)
3. Solar calculator (F7)
4. Pricing (F8)
5. Work (F10), About (F9), Reviews (F11)
6. Contact and form (F17, F14)
7. FAQ (F12)
8. Footer (F5)
Floating Contact and WhatsApp buttons (F15), above all sections.

Work, Reviews and FAQ stay hidden until their content is confirmed (section 14).

### 8.2 Header

Fixed at the top, sticky, same look as the design. Links: Services, Pricing, About, Contact. Under 900 px it becomes a menu (burger). Escape closes the menu. A tap outside closes it. A link closes it.

---

## 9. Hero (F3)

Source: `design/hero.html`. Frozen status: not frozen (section 4). The hero matches the design exactly (section 7).

### 9.1 Content

- Headline, sub-line, two buttons, command line, and a phone link as in the design.
- Four-step strip (the "process" of the page, decision D14).
- Five layers on the house drawing (solar, plan, construction, drawings, accounts, websites) with their captions from the design.

### 9.2 Exploded house

The drawing lifts one layer at a time. A layer lifts when its tab is pressed, or when a mouse pointer enters it on a laptop. A touch on the drawing does not choose a layer; a tap does.

### 9.3 Pause and Play

The button pauses the bobbing and the rain. Its label and its accessible name change with the state, as in the design.

### 9.4 Background map

A contour map (`contour-map.tsx`) behind the drawing, drawn from the design's numbers.

### 9.5 Click ring

The ring that follows a click on the footer letters and on the hero (shared with the footer).

### 9.6 Four-step strip

Hover or focus on a step holds it. The line moves to the same place as in the design.

### 9.7 Acceptance

- `npm run compare` hero check passes at 1440, 1024, 390 and 320 px (limit 0.3 %).
- The style check and the behaviour check pass (F3).
- Looked at on a real phone (not checked yet, see HANDOVER).

---

## 10. Services (F6)

Source: `design/services.html`. Status: **in progress** (Teja, 5 December 2026).

- "Start from what you want": five lines, each opens its service in "What we do". The sixth line goes to the form.
- "What we do": tabs on wide screens (left rail, detail on the right); on screens up to 900 px a list where the detail opens under the chosen row.
- Each service shows: the line, what is included (from `content/services.ts`), "Good for", "Pairs well with" (buttons that open another service), a step list, and three actions: ask about it (opens the form), see prices (opens Pricing on that tab), and for solar, estimate savings (opens the calculator).
- Keyboard: arrow keys move through the tabs on wide screens.

Included items per service are `[CONFIRM]` until the client confirms them (section 27).

---

## 11. Solar savings calculator (F7)

Source: the Solar section in `components/sections/calculator.tsx` and `design/pricing.html`'s calculator notes. Status: done (merged).

### 11.1 Layout

Panels, a kW stepper, a "How we worked this out" list. Matches the design.

### 11.2 Inputs

Monthly bill, kW, roof, tariff choice. Typing 300 units gives 300 units (a bug fixed in T6.1.1).

### 11.3 Settings (`content/solar.ts`)

Units per kW, tariff order, net metering, subsidy amount and date. Each has a `verified` flag.

- `tariffVerified: false` hides savings and the bill input.
- `subsidyVerified: false` hides the government support panel.

### 11.4 Formulas (`lib/estimate.ts`)

Pure functions. All sums are here and nowhere else.

### 11.5 Messages

Plain words. No claims until verified.

### 11.6 Test values

Unit tests in `tests/unit/estimate.test.ts` use fixed values. They must match.

---

## 12. Pricing (F8)

Source: `design/pricing.html`. Status: **in progress** (Teja, 5 December 2026).

- Topic buttons (a dropdown on phones) and one card per plan.
- A price shows only when `canShowPrice(plan)` is true. Otherwise "Quote after a call".
- The four columns from 1130 px, two from 600 to 1129 px, one below. No card alone on its last row.
- Sample prices and the "Show sample prices" switch are **not** shipped (section 7.3).
- Inclusions per plan are `[CONFIRM]`. Never invent them.

---

## 13. About (F9)

Source: `design/about.html`. Status: **in progress** (Teja, 5 December 2026). Wording `[CONFIRM]`.

### 13.1 Sections (in order)

1. Page header: "Who we are", the title "About", the quote.
2. Intro: heading "A Hyderabad team you can call", paragraph, three points, the picture, two buttons (Call, Tell us what you need).
3. "What we help with": five cards. Each card opens its service in Services (F6).
4. "From plan to finished work": three cards with a picture each.
5. "How we work": three numbered steps and a "What you can expect" list (four items).
6. The "Start here" band: "Tell us what you need", three tags, and three buttons (Send your details, Call, WhatsApp). The rain behind the band stops when off screen and when reduced motion is on.

### 13.2 Pictures (decision D13)

- **No SVG pictures.** The four SVG drawings in `public/images/about-*.svg` are placeholders and are removed when the photos arrive (F9).
- Teja supplies **four images**. Part F9 lists in its report exactly what is needed: file names, sizes, which picture goes where, and the alt text (part F9).

### 13.3 Facts

No numbers, years or counts appear. `ABOUT_FACTS` stays empty until verified (plan 13.2).

---

## 14. Work, Reviews, FAQ (F10 to F12)

- **Work (F10):** a grid of project pictures. Hidden until real pictures and the owner's permission exist. Team pictures need written permission.
- **Reviews (F11):** shown only with the reviewer's permission. Never invent a review.
- **FAQ (F12):** four topic groups (solar, building, pricing, working). Hidden until at least four answers have `confirmed: true` in `content/faq.ts`.

---

## 15. Contact and lead form (F14, F17)

Source: `design/contact.html`. Status: **built; review in F17**. Form and API: built, reviewed in F14.

### 15.1 Section

Service pills on wide screens, a dropdown on phones. Right column: call, WhatsApp, email, location. The right column is short until the client confirms hours and address (open question).

### 15.2 Fields

Name, phone (with the `91` mobile prefix), email (optional, `[CONFIRM]`), service, location (optional), message. Errors per field. Email is validated by zod (`lib/lead-schema.ts`).

### 15.3 States

- Start: empty form.
- Sending: the form is disabled; focus is kept.
- Thank-you: a short line and the WhatsApp link (prefilled with the details; the one intended difference in 7.3).
- Failure: the message and a **Try again** button. After a failure, focus returns to **Try again**.

### 15.4 Quote links and prefill

Quote links carry their values in data attributes, never in the address. A click saves the values to `sessionStorage` (if allowed) and sends a window event. The form reads them when it loads (`lib/quote.ts`).

### 15.5 What is left (F17)

1. **The sheet link.** The form posts to `/api/lead`; the API calls the Apps Script web app. The script's address and key are set only in Netlify variables (section 22). **Nothing is written in the repo.** Teja gives the test address to Netlify; the AI never sees it.
2. **Cloudflare Turnstile.** Site key in `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, secret in `TURNSTILE_SECRET_KEY`, both per deploy. Tests use a made-up string for the secret (section 22). The widget must render where the design shows it.

Both are Teja's to supply. The AI does not guess them.

---

## 16. Popup and floating buttons (F15 popup, F4 floating)

### 16.1 Floating buttons (F4): finalised by Teja, not frozen

Two circles, Contact and WhatsApp, in one horizontal row at the bottom right (`components/floating`). The row has no visible capsule. Contact scrolls to the form and saves the source `floating`. WhatsApp opens the chat. **Do not change this part.**

### 16.2 Popup (F15): not built

- Opens **once** per browser, 15 seconds after arrival (D7). Never reopens by itself.
- Uses the one enquiry form (D9).
- Closes with a button, Escape, or a tap outside. Remembers that it was shown.
- Not started. Built in F15. Waits for the popup wording (section 16).

---

## 17. Footer (F5)

Source: `design/footer.html`. Status: done (merged). Teja has not yet said it is frozen.

- Wordmark **Thriveni**, eight letters, the character style of the design.
- Links: Contact us (to `#contact`), Privacy Policy (to `/privacy`).
- Hover on the letters only, with the click ring (section 9.5).
- Passes the footer look check (F5).

---

## 18. Lead API and Apps Script (F13, F14)

### 18.1 Flow

Form → `/api/lead` (checks Turnstile, validates with zod, adds a spam check) → Apps Script web app (saves one row, sends emails, retries on failure). The live script and sheet are never touched by the AI.

### 18.2 Rules

- A valid enquiry is saved **exactly once**. A retry must not create a second row.
- The API route returns a clear result the form shows. No stack traces to the visitor.
- The script's address and key come from the environment (section 22).
- Test data only (section 22).

### 18.3 Apps Script

Source in `apps-script/`. Test copy first. Live copy only at launch (`DEVELOPER` section 9).

---

## 19. SEO, privacy, 404 (F19)

Not started. Needed before launch:

- `robots` and sitemap for the live site; **no indexing** on staging (`X-Robots-Tag: noindex` when `CONTEXT` is not `production`, plan 22).
- Redirects from the four old static pages to `/`.
- Privacy page at `/privacy`, text approved by the client (`[CONFIRM]`).
- Analytics only with an approved ID (`NEXT_PUBLIC_GA_ID`).
- `not-found.tsx` exists; check it against the design wording.

---

## 20. Quality rules

- **Look:** exact match to the design files (section 7). Limit 0.3 %.
- **Behaviour:** the same actions give the same result as the design.
- **Layout:** no sideways scrolling at 320, 390, 1024 and 1440 px.
- **Access:** one `h1`; every image has an `alt`; every control has a name; focus is visible; keyboard works; reduced motion stops motion.
- **Speed:** no layout jumps when pictures load (width and height set, lazy below the fold).
- **Code:** TypeScript strict. No `any`, no `@ts-ignore` without a reason. Server components by default. Comments say why.
- **Content:** all text and numbers in `content/`.
- **Never** a button inside a link, or a link inside a button.

---

## 21. Images and brand (F18)

- **Four About pictures:** supplied by Teja (F9). The report of F9 says exactly what is needed.
- **Work and team pictures:** Teja supplies them with written permission (F10).
- **Format:** photos as WebP or JPEG; no SVG for any picture on the site (D13). Each picture has width and height, an `alt` text, and lazy loading below the fold.
- **Brand files:** logo and favicon from Teja (F18). The design's favicon is the default until then.
- **Location:** `public/images/`. Paths in `content/about.ts` (`heroSrc`, `plan[].src`).

---

## 22. Environment and security (F1)

| Variable | Secret | Production | Staging and previews |
| --- | --- | --- | --- |
| `APPS_SCRIPT_URL` | Yes | Live script | Test script |
| `APPS_SCRIPT_KEY` | Yes | Live key | Test key |
| `TURNSTILE_SECRET_KEY` | Yes | Live | Cloudflare test key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Live | Cloudflare test key |
| `NEXT_PUBLIC_GA_ID` | No | Approved ID | Empty |
| `NEXT_PUBLIC_SITE_URL` | No | `https://thrivenienterprise.com` | Unset; the build uses Netlify's `DEPLOY_PRIME_URL` |

- Names only in the repo (`.env.example`). **No values, anywhere in the repo, the chat or a test.**
- Set values in the Netlify interface per deploy context. Never in `netlify.toml`.
- A change to a variable needs a new deploy.
- Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, a restrictive `Permissions-Policy`.
- Turn on two-step sign-in for GitHub, Google, Netlify, Cloudflare and Spaceship.
- Keep the lead sheet shared only with people who need it.

`netlify.toml` (build command `npm run build`, publish `.next`, Node 24). Netlify adapts Next.js automatically.

---

## 23. Git workflow

- Start every part from `Final-production`: `git switch -c task/F<number>-<name> --no-track origin/Final-production`.
- One commit per sub-task, message starts with the ID.
- The AI never pushes to `main` or `Final-production`, never merges, never force-pushes, never deletes a branch.
- Push order, every part: (1) push the task branch to the remote, the first priority; (2) if that fails, try again after fixing the error; (3) if it still fails, make a bundle in the outputs folder and give Teja the fetch, push, pull request and merge commands. The report says which route was used (AGENTS.md "Pushing").
- Teja opens the pull request for each part and merges it into `Final-production` when ready. The AI never merges.
- Pictures in `proof/` are never committed.
- A frozen part is changed only when a later part needs it, and the report says why. Nothing is frozen at the start of v4.0.

---

## 24. Tasks

### 24.0 How parts work

- **One part, one branch, one reply.** Teja sends "F<number>". The AI plans, builds, tests, reviews, documents, commits, pushes the branch and reports. The report lists what Teja must do by hand.
- **Order.** Parts run in number order. A part may start when every part it depends on is **merged** into `Final-production` (Teja merges the pull requests). Merged means done and on staging, not frozen.
- **Branch name:** `task/F<number>-<short-name>`, created from `Final-production`.
- **Commits:** one per sub-task, starting with its ID, for example `F3.2: match the hero pause button focus`.
- **Freeze:** the AI freezes a part when its review passes, and records it in `PROGRESS.md`. Nothing is frozen at the start of v4.0.
- **Pushing:** the AI pushes the branch first (priority 1), retries if it fails (priority 2), and only then makes a bundle with commands for Teja (priority 3). Section 23 has the detail.
- **Pauses:** when a part needs something only Teja can supply, the AI finishes everything else, marks the part "partly done" with exactly what is missing, and reports it. The next part can still start once its dependencies are merged.

### 24.1 The parts

| Part | Work | Branch | Needs merged |
| --- | --- | --- | --- |
| F1 | Baseline: check the repo and record the numbers | `task/F1-baseline` | v4.0 docs |
| F2 | Test trust: hardening that spans parts, and the CI proposal | `task/F2-test-trust` | F1 |
| F3 | Hero: review, match, freeze | `task/F3-hero` | F2 |
| F4 | Floating buttons: review, freeze | `task/F4-floating` | F3 |
| F5 | Footer: review, match, freeze | `task/F5-footer` | F4 |
| F6 | Services: five states, review, freeze | `task/F6-services` | F5 |
| F7 | Solar calculator: tests of every slab, review, freeze | `task/F7-calculator` | F6 |
| F8 | Pricing: review, freeze (prices stay "quote after a call") | `task/F8-pricing` | F7 |
| F9 | About: review, match, rain fix, real pictures | `task/F9-about` | F8 |
| F10 | Work section: built, hidden until content | `task/F10-work` | F9 |
| F11 | Reviews section: built, hidden until permission | `task/F11-reviews` | F10 |
| F12 | FAQ: built, shows at four confirmed answers | `task/F12-faq` | F11 |
| F13 | Apps Script: testable logic, duplicate guard tests, email check | `task/F13-apps-script` | F12 |
| F14 | Lead form and API: quote-link tests, failure states, Turnstile wiring | `task/F14-lead-form` | F13 |
| F15 | Popup: opens once after 15 seconds, one form | `task/F15-popup` | F14 |
| F16 | Final designs: all six files compared, all states, all widths | `task/F16-final-check` | F15 |
| F17 | Contact: sheet link and Cloudflare, review, freeze | `task/F17-contact` | F16 |
| F18 | Brand and photos: logo, favicon, remaining pictures | `task/F18-brand` | F17 |
| F19 | SEO, privacy, redirects, 404, noindex on staging | `task/F19-seo-privacy` | F18 |
| F20 | Quality: every check, every state, device list for Teja | `task/F20-quality` | F19 |
| F21 | Launch readiness: checklist, rollback, merge plan for `main` | `task/F21-launch` | F20 |

### 24.2 What each part must deliver

**F1 Baseline.** Run every check on `Final-production` (lint, typecheck, unit, build, e2e in parts, compare). Record the exact numbers in `PROGRESS.md`. Fix anything red that is caused by the repo. Check for secrets. Done when: the numbers are recorded and the report lists them. Manual for Teja: confirm branch protection on `main` and `Final-production` (DEVELOPER section 2); confirm the Netlify test site opens.

**F2 Test trust.** (a) Re-run the mutation checks in `CHECKS.md` section 9.2 and update the results. (b) In `hero-acceptance.spec.ts`, replace the loose label match with exact labels. (c) Write the proposed new `check.yml` in the report so that all look checks run in CI (Teja applies it). Done when: every mutation row has a result; the keyboard test checks exact labels; the proposal is in the report.

**F3 Hero.** Review `components/hero` against `design/hero.html` in every state (tabs, layers, pause, steps, menu, phone). Run `npm run compare` for the hero and report each percentage. Decide and report the 390 px floating-pill overlap on step 4 (the design does the same; keep it and say so). Mutation check on the hero style rules. Freeze when the review passes. Manual for Teja: look at the hero on a real phone.

**F4 Floating buttons.** Review Contact and WhatsApp against the design and the behaviour rules. Check that the buttons do not hide any content at 320 px. Mutation check on the link targets. Freeze when the review passes. Manual for Teja: look at them on a real phone.

**F5 Footer.** Compare `components/footer` with `design/footer.html` at four widths (the footer look check). Check the character wordmark and the two links. Freeze when the review passes.

**F6 Services.** Finish the look check for all five services in both open and closed states at four widths (today only the resting state is compared). Review the tabs, the list layout under 900 px, the arrow keys and the "Pairs well with" buttons. Freeze when the review passes.

**F7 Calculator.** Add unit tests that pin each electricity slab alone (0, 1, 50 units) and each boundary (50, 200, 300, 400, 800 units). Mutation check: change the first-slab rate by 0.01 and confirm a test fails (today nothing fails). Review the panels, the stepper and the messages. Freeze when the review passes.

**F8 Pricing.** Review each topic tab and plan card against `design/pricing.html`. Keep "Quote after a call" wherever a price is not confirmed. Check that no rupee sign appears while no price is confirmed. Freeze when the review passes.

**F9 About.** (a) Replace the test in `tests/unit/final-content.test.ts` that requires `.svg` picture paths: it must require a picture file of any allowed type and a description. (b) Fix the rain animation: the visibility observer must act on the latest notice, not the first (the bug stopped the rain for good in 3 of 40 page loads in the audit). (c) Match the About section to `design/about.html` (style, behaviour, four-width look check). (d) Pictures: if the four photos are in `public/images/`, put them into `content/about.ts` and remove the SVG placeholders. If they are not, report the four files needed (names, sizes, which goes where, alt text) and leave the frames showing. Freeze the part only when the pictures are in. Manual for Teja: the four photos and their alt texts.

**F10 Work.** Build the Work section from the design's pattern with content in `content/`. It stays hidden until at least one project has a picture, a caption and written permission marked in the content file. Tests for the hidden state and the shown state. Freeze when the review passes with the hidden state. Manual for Teja: project photos and permission.

**F11 Reviews.** Build the Reviews section from the same pattern. Hidden until a review has written permission marked. Never invent a review. Tests for hidden and shown states. Freeze when the review passes. Manual for Teja: reviews with permission.

**F12 FAQ.** Check the four topic groups and the at-least-four-confirmed rule in `content/faq.ts`. Tests: hidden under four, shown at four, unconfirmed answers never shown, subsidy answer hidden while the subsidy is unverified. Freeze when the review passes. Manual for Teja: the client confirms at least four answers (`confirmed: true`).

**F13 Apps Script.** Move the script's decisions (duplicate check on `submissionId`, UUID check, row building) into functions that Vitest can call, without changing what the script does. Add tests: a repeated `submissionId` is not added twice; a bad UUID is refused; each guard fails its test when removed (mutation check). Review the email layout. Manual for Teja: deploy the test copy and send one enquiry from the preview; check the row and the email.

**F14 Lead form and API.** Add the quote-link default test (no `data-source` sends `direct`; each link's values reach the form). Test the failure states and focus. Check the Turnstile wiring in the form with test keys set in Netlify (the AI never writes keys). Freeze when the review passes. Manual for Teja: set the test keys in Netlify for the preview.

**F15 Popup.** Build the popup once: opens 15 seconds after arrival, never opens again in the same browser, closes by its button, Escape or a tap outside, and shows the one enquiry form (D9). Tests for each of these. Check that it never covers the floating buttons in a way that blocks them. Freeze when the review passes. Manual for Teja: check it on a real phone.

**F16 Final designs.** Run the look check and the behaviour check for all six files (hero, footer, services, pricing, about, contact) at four widths, including every state. Fix any difference the plan does not allow. Report every percentage. Done when every check passes at the limit of 0.3 %.

**F17 Contact.** Review the section once more against `design/contact.html`. Connect the sheet link and Cloudflare Turnstile with test values in Netlify (the AI writes no key). Check the thank-you and failure states on the preview. Freeze when the review passes. Manual for Teja: give the sheet test address and the Cloudflare keys to Netlify, as names only in the report.

**F18 Brand and photos.** Place the logo, favicon and any further pictures Teja supplies in `public/images/` and wire them into `content/`. Check width and height on each picture, alt text, and lazy loading below the fold. If nothing has arrived, report what is needed and stop this part as "partly done". Manual for Teja: send the files.

**F19 SEO and privacy.** Build `robots`, the sitemap, the redirects from the old static pages to `/`, `X-Robots-Tag: noindex` on staging only, and the `/privacy` page (text marked `[CONFIRM]` until the client approves). Check the 404 page wording. Analytics only when a real approved ID is set in Netlify. Tests for each rule. Manual for Teja: the client's privacy text and retention period.

**F20 Quality.** Run the full browser suite in parts and every look check. Run the mutation table from `CHECKS.md` section 9 again. Run a keyboard pass on every part. Check sideways scrolling at 320, 390, 1024 and 1440 px. Propose (in the report) any accessibility scan that needs a package, and ask Teja before adding it. Write the device list for Teja: real Android and iPhone, Safari, screen reader spot check, slow network, reduced motion, JavaScript off. Freeze the parts that were not frozen and still pass. Manual for Teja: the device list in the report.

**F21 Launch readiness.** Work through `PLAN.md` section 25 item by item and record each as done, not done, or waiting for Teja or the client. Write the rollback steps. Write the merge plan for `main` (the pull request from `Final-production`). Done when every item is recorded. Manual for Teja: the production Netlify variables, the live Apps Script, the client's written approval, the merge to `main`.

---

## 25. Testing and launch checklist

### Proof for every sub-task

| Command | When it must pass |
| --- | --- |
| `npm run lint` | Every AI sub-task (zero errors) |
| `npm run typecheck` | Every AI sub-task |
| `npm run test` | Every AI sub-task (includes the design guard and the style checks) |
| `npm run build` | Every AI sub-task |
| `npm run e2e` | Every AI sub-task (run in parts if the sandbox is slow; say so) |
| `npm run compare` | Any change to a design section (percentage printed for each check) |
| `npm run shots`, then open the pictures | Any change that is visible |

A command that does not exist yet has not passed. Zero tests run is not a pass.

### What the tests cover

| Type | Covers |
| --- | --- |
| Unit (Vitest) | Design files unchanged; every CSS declaration of each design file exists in the built styles (hero, services, contact, about); pricing data and format; lead schema; the calculator sums; the quote links |
| End to end (Playwright) | Each section's behaviour against its design file; links; ids; tabs; the form states; the menu; sideways scrolling at four widths; keyboard |
| Comparison (pixels) | Each final section against its design file at 1440, 1024, 390, 320 px (limit 0.3 %) |
| By hand (Teja) | Real Android and iPhone, keyboard only, screen reader spot check, slow network, reduced motion, JavaScript off |

### Before launch

- [ ] No `[CONFIRM]` item visible; hidden items are intended.
- [ ] The client has verified claims, services, prices, tariff, subsidy, hours, WhatsApp number.
- [ ] Popup, floating buttons and form tested on real phones.
- [ ] Production variables set; the repo has no secrets.
- [ ] Privacy page approved and linked.
- [ ] Redirects, sitemap and analytics checked.
- [ ] No sideways scrolling at 320 px.
- [ ] Lighthouse targets met on the staging URL (its "blocked from indexing" finding is expected there; check SEO again on the live site).
- [ ] Rollback understood.

---

## 26. Launch and rollback

- The old site and the old script keep running until launch. Nobody changes them.
- Launch: Teja merges `Final-production` into `main` after the client's written approval, and deploys the live variables.
- Rollback: Netlify keeps the previous deploy; Teja restores it from the Netlify interface. The live script stays as it was.

---

## 27. Inputs needed `[CONFIRM]`

Work does not stop for these. Use the default until the answer arrives.

| Input | Default while missing | Needed by |
| --- | --- | --- |
| About pictures (four) | The design's frames, no pictures | F9 (listed in its report) |
| About wording | Draft text without numbers, flagged | F9 |
| Lead service and order | Order in section 8 | F6, F14 |
| Included items per service | Hidden until confirmed | F6 |
| Quotes free? Step wording | Design wording, flagged | Launch |
| Prices, inclusions, GST | "Quote after a call" | F8 |
| Units per kW, tariff order, net metering | Savings hidden | F7 |
| Subsidy check and vendor registration | Subsidy hidden | F7 |
| Work and team photos, permission | Section hidden | F10 |
| Reviews with permission | Section hidden | F11 |
| FAQ approval, response time | Only confirmed answers | F12 |
| Hours, address, areas, WhatsApp number | Hide hours and address; keep phone | F17 |
| Google Sheet link (test and live) | Set in Netlify only | F17, F21 |
| Cloudflare Turnstile keys | Set in Netlify only | F17 |
| Email field optional or required | Optional | F14 |
| Lead email recipients, developer alert email | Teja's test inbox | F13 |
| Old sheet column meanings; sheet owner account | Old tab left untouched | F13 |
| Netlify plan | Assume credit plan | F1 |
| Privacy approval, retention period, contact person | Waits; launch waits | F19, launch |
| English only | English only | F6 |

---

## 28. Risks

| Risk | What to do |
| --- | --- |
| The design page falls back to another font and the pixel check fails | Use `openBoth` with the site's real fonts (section 7.2) |
| Browser tests are slow in the sandbox and time out | Run them in parts; say which part; never claim a part that did not run |
| A reconnect or a late notice stops an animation | The animation follows the latest notice, not the first (the rain fix in F9 work) |
| A secret reaches the repo | Names only; the no-secrets test; Teja rotates any key that leaks |
| Staging is indexed by search | `X-Robots-Tag: noindex` on staging (section 19) |

---

## 29. Changes to the plan

| Date | Change | Why |
| --- | --- | --- |
| 28 November 2026 | Version 2.1: staging branch `Final-production`; rules for test-site indexing, form origin check, Netlify variables and Lighthouse on staging | Branch already existed |
| 29 November 2026 | Version 3.0: sub-tasks, one commit each; T1 to T7 redone or repaired; automatic checks; proof required | Review found T1 to T7 unfinished |
| 4 December 2026 | T16: six final designs in `design/`; floating buttons changed | Teja's final designs |
| 5 December 2026 | **Version 4.0 (final).** Task IDs changed from T to F and the work regrouped into 21 parts (F1 to F21). Each part is done end to end by the AI in one reply, with a report of what Teja must do by hand. Nothing frozen at the start; the AI freezes parts after its review. Design files are the exact target (section 7). No SVG pictures; real photos from Teja. Test audit added (CHECKS section 9). Status rewritten from git at `08ce526`. | Teja's instructions; one clear process |
