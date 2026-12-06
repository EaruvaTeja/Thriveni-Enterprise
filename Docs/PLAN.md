# PLAN.md: Thriveni Enterprise website

**Version 3.0 (master plan), 29 November 2026.** Replaces version 2.1. Tasks are now split into small sub-tasks, and T1 to T7 are redone or repaired.
Updated 4 December 2026 for the six final designs (T16), and 5 December 2026 for the approved floating icon and final Prices layouts. Owner: Teja. Repo: `EaruvaTeja/Thriveni-Enterprise`. Live site: https://thrivenienterprise.com/

## Contents

0 How to use · 1 Project · 2 Locked decisions · 3 Rules for the AI agent · 4 Starting point · 5 Stack and structure · 6 Design system · 7 Design files and required fixes · 8 Page map and header · 9 Hero · 10 Services · 11 Solar calculator · 12 Pricing · 13 Work, About, Reviews · 14 FAQ · 15 Contact form · 16 Popup and floating buttons · 17 Footer · 18 Lead API and Apps Script · 19 SEO, privacy, 404 · 20 Quality rules · 21 Images · 22 Environment and security · 23 Git workflow · 24 Tasks · 25 Testing and checklist · 26 Launch and rollback · 27 Inputs needed · 28 Risks · A Privacy policy · B Sources

---

## T16 update (4 December 2026): final designs

Teja replaced the look of the hero, footer, services, pricing, about and contact sections with six final files, now in `design/`: `hero.html`, `footer.html`, `services.html`, `pricing.html`, `about.html`, `contact.html`. **Where this block and an older section below disagree, this block wins.** Nobody edits those six files. The test in `tests/unit/design.test.ts` protects all six.

| Plan section | What the final design changes |
| --- | --- |
| 9 Hero, 17 Footer | New hero buttons and brand name ("Thriveni Enterprise", "Thriveni" on small screens), new footer wordmark, "Contact us" link to `#contact`, Privacy Policy link to `/privacy`. The pixel compare uses the new files (limit 0.3%) |
| 10 Services | "Start from what you want" (five lines, each opens a service) and "What we do" (tabs on wide screens, a list on screens up to 900 px). Each service shows what is included, who it suits and what it pairs with |
| 11 Calculator | New layout with panels, kW stepper and a "How we worked this out" list. **Flags on (6 December 2026):** Teja confirmed the tariff and the subsidy, so `tariffVerified` and `subsidyVerified` are `true`. The savings lines, the government panel and the subsidy row show. The subsidy hides itself after 31 March 2027 (`subsidyExpiryDate`). The gates stay in the code; only Teja changes the flags. Business mode never uses the home tariff. The calculator sits inside the single Pricing section (#pricing). All sums stay in `lib/estimate.ts` |
| 12 Pricing | Five service buttons (a dropdown on phones), one card per proposed plan, a "Something else?" card and a three-step quote process. A price shows only when `canShowPrice(plan)` is true, otherwise "Quote after a call". The sample prices and "Show sample prices" switch in `design/pricing.html` are **not shipped** |
| 13 About | New About section with a "Who we are" quote, "What we help with", "From plan to finished work" (three pictures), "How we work" and a "Start here" band. Pictures are placeholders in `public/images/about-*.svg`. The wording is `[CONFIRM]` until Teja approves it |
| 14 FAQ | Four topic groups (solar, building, pricing, working). Still hidden until at least four answers are `confirmed: true` |
| 15 Contact | New contact section and form markup. Same lead stack: React Hook Form, zod, Turnstile, `/api/lead`, draft and quote prefill. Service pills on wide screens, a dropdown on phones. New optional "location" field |
| 16 Floating buttons | Two independent Contact and WhatsApp circles in one horizontal row at the bottom right (`components/floating`); the wrapper is layout-only, with no visible capsule. Contact saves source `floating` |

New code lives in `components/v4` (shared parts and `te4.css`, the stylesheet for the services, pricing, about and contact finals, scoped under `.te4`) and `components/floating`. Business text for these sections lives in `content/` (`services.ts`, `pricing.ts`, `about.ts`, `faq.ts`, `solar.ts`).

**Hero frozen (4 December 2026, T17).** **Services checked against its design and tested like the hero (T18, same date):** About cards open their service, the detail title is bold, and design and built page are compared in three ways (CSS values, actions, pixels). **Contact done the same way (T20, 5 December):** focus after a failed send, form height, the small "(optional)" and placeholder look, and a `91` mobile prefix now match the design. Pricing, calculator and about get the same treatment when Teja says.

Still needed from Teja: confirm the About wording, replace the About placeholder pictures with real photos, confirm prices, tariff, subsidy and FAQ answers so those parts switch on.

---

## 0. How to use this file

- This is the single source for **what** to build and **why**.
- It lives at `Docs/PLAN.md`. The approved designs are already in the repo: the six files in `design/` (see the T16 update above). **Nobody edits them.** An automatic test protects them (T1.2.1).
- **Order of authority:** section 7 fixes → design files (look and behaviour of hero and footer) → this plan (everything else). If something is still unclear, ask Teja.
- `[CONFIRM]` marks a fact that Teja or the client must supply. **Never invent it. Never show the marker or a placeholder on the website.** Section 27 says what to do while it is missing.
- To change a decision, edit this file in its own commit and note it in section 2.
- Companion files:

| File | What it holds |
| --- | --- |
| `AGENTS.md` (top folder) | Rules for the AI |
| `Docs/CHECKS.md` | Ready-made setup and test code. Copy it exactly |
| `Docs/PROGRESS.md` | Status of every sub-task |
| `Docs/HANDOVER.md` | Where work stands now |
| `Docs/DEVELOPER.md` | Teja's manual steps |
| `Docs/REVIEW-2026-11-28.md` | Why tasks T1 to T7 are being redone |

- **Staging** in this plan means the `Final-production` branch and its Netlify test site. `main` is the live site.
- **Numbering:** task `T1`, part `T1.1` (one branch, one pull request), sub-task `T1.1.1` (one commit). The list is in section 24.

### Starting an AI session

Follow DEVELOPER 7.1 and 7.2. Open a **new** OpenCode session and paste, changing the number (the AI creates or switches the branch itself):

```
Follow AGENTS.md. Do sub-task T1.1.1 only.
First tell me your plan, then wait for my OK.
```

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
| D8 | Floating buttons at the bottom right: **form** (scrolls to the contact form) and **WhatsApp** |
| D9 | One enquiry form component, used in two places: popup and contact section. There is no other dialog |
| D10 | Pricing section and solar calculator. Only confirmed numbers are published |
| D11 | Branches: `task/T1.1-name` (one per part) → `Final-production` (staging) → `main` |
| D12 | No animation library and no 3D library. SVG, canvas and CSS only |
| D13 | The services section reuses the hero's drawings, so the site needs no AI-generated pictures |
| D14 | The separate "process" section is dropped. The hero's four-step strip does that job |
| D15 | The approved design files are protected by an automatic test. The hero and footer must pass an automatic comparison with them |
| D16 | Nothing is "done" without proof: command output, and pictures for anything visible |
| D17 | Teja's approval of the hero (T3.3.2) and of the footer (T4.1.4) blocks the work after it |
| D18 | One sub-task at a time, each its own commit. One fixed, strong AI model for the whole project (DEVELOPER 6.3) |

Hosting note: a Netlify staff member [stated in 2021](https://answers.netlify.com/t/can-we-use-netlify-free-plan-for-commercial-purposes/41545/2) that the free plan can be used for commercial projects. Vercel's [terms](https://vercel.com/terms) limit its free Hobby plan to non-commercial use, so it is **not** the fallback.

---

## 3. Rules for the AI agent

1. Do **one sub-task** (for example T1.1.1), commit it, show the proof and **stop**. Do not start the next one.
2. Read the sections and CHECKS parts the sub-task lists **before** writing code. Do not guess.
3. **Port the design files by copying. Do not redesign** the hero or footer (section 7). Do not use theme or redesign skills on them.
4. **Never edit** anything in `design/`, and never change, skip or delete a test from `CHECKS.md` to make it pass.
5. Never invent content: no prices, inclusions, claims, reviews, years, project counts, photos or addresses.
6. All business text and numbers live in `content/`. Components never hard-code them.
7. Ask before adding any package not listed in section 5 or in `CHECKS.md`.
8. This repo can be public. Never commit keys, script URLs, sheet IDs or real customer data. Use fake test data such as "Test Person", 9000000000.
9. A sub-task is done only when its "Done when" is proved (section 25). Zero tests run is not a pass. Report failures honestly.
10. Never merge a pull request, never push to `main` or `Final-production`, never change Netlify or domain settings, never touch the live sheet or live script.
11. In the same commit, update `PROGRESS.md` and `HANDOVER.md`. Report: what changed, the proof, what was not checked, what is left, and any `[CONFIRM]` items hit.

---

## 4. Starting point

### 4.1 The old live site (checked 26 November 2026)

- `main` holds 4 HTML pages, 1 CSS file, 2 JavaScript files and about 13 MB of images, published as a static site.
- The owner reports the current form saves rows to a Google Sheet. The script lives outside the repo and sends no email.
- The old site's form settings are retired at launch. Create **new** ones.
- Branches seen on 28 November 2026: `main` and `Final-production` at the same commit; `add-readme` and `seo-phase1` already merged.

**Carry over:** Google Analytics ID (copy from the old `index.html`; in this repo use `git show v1-legacy:index.html`), business structured data, phone `+91 97046 18853`, email `thrivenienterprise@gmail.com`, Hyderabad service area. `[CONFIRM all current]`

**Do not carry over unless verified:** "12+ years" (the old site also says "Since 2010"), project counts, satisfaction percentages, testimonials, response-time promises. `[CONFIRM]`

### 4.2 Where the rebuild stands (28 November 2026, commit `67853be`)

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
| Runtime | Node.js 24 LTS | Next 16 [needs 20.9 or later](https://nextjs.org/docs/app/guides/upgrading/version-16) |
| Framework | Next.js 16.4.x (**16.4.6 or later**), React 19 | Use the newest patch at setup; pin exact versions |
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
  layout/    header, mobile-menu, section, floating-actions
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

`design/hero.html` and `design/footer.html` are working prototypes. Rebuild them as React components that look and behave the same, with these **fixes applied during the build** (and the porting rules in 7.1 and 7.2):

| # | Where | Fix |
| --- | --- | --- |
| F1 | Hero "WhatsApp us" | Link to the WhatsApp URL (16.3), not `#whatsapp` |
| F2 | All "Get a quote" and "Contact" links | Go to the contact form section `#contact` |
| F3 | Footer element | Its id becomes `site-footer`. `contact` belongs to the form section only |
| F4 | Footer | Remove `min-height: 100svh`. Done and held by `footer-style.test.ts` (T21) |
| F5 | Hero drawing labels | Add a background halo so "Solar" stays readable over the website window. Exact CSS below |
| F6 | Hero at ≤ 360 px | Smaller headline, call text and button padding so the full phone number shows. Exact CSS below |
| F7 | Click ring | Match the approved HTML's 25 requestAnimationFrame increments exactly, including the immediate first increment on pointerdown; keep the responsive radius in section 9.5 |
| F8 | Timers | Pause timers and animation when the tab is hidden or the hero or footer is off screen; remove listeners when components unmount. For the footer the word and the ring only ask for frames while they are used, and clean up on unmount (`footer-behaviour.spec.ts`, T21) |
| F9 | Navigation | Links to hidden sections (for example Work) are not rendered, in header, menu and footer. Footer checked in `footer-design-parity.spec.ts` (T21) |
| F10 | Footer links | Add "Privacy" (in T13.1.3, with the page). The year in both © lines comes from the build date. Held by `footer-year.test.ts` (T21) |
| F11 | Header | Add the sticky behaviour and current-section marker (section 8.2) |
| F12 | Mobile menu | Close on link, Escape and outside tap; move focus back to the menu button |
| F13 | Hero call box number | The number is a `tel:+919704618853` link marked `data-fix`. It looks exactly the same |

**Exact CSS for F5 and F6** (add at the end of `hero.css`):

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
| Hidden sections | A link may be missing only because its section is hidden (F9) |
| Added on purpose | Anything visible that the design does not have gets the attribute `data-added`: Privacy link, skip link, floating buttons, popup |
| Fix F13 | The phone link gets `data-fix` |
| Sticky bar | The wrapper that becomes sticky gets `data-sticky` (8.2) |
| Footer space | Room for floating buttons is written as `calc(<design value> + var(--float-space, 0px))` |
| Reduced motion | Nothing moves; Construction is selected; the motion control reads "Play" |

The test checks looks at rest. Hover, touch, timing and keyboard behaviour need their own tests and Teja's eyes.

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
| Subsidy (homes) | ₹30,000 per kW up to 2 kW, ₹18,000 for the third, cap ₹78,000 | [Government figures](https://solar.delhi.gov.in/page/central-subsidy) | `[CONFIRM on pmsuryaghar.gov.in before launch]` |
| Subsidy shown until | `2027-03-31` | The scheme's stated goal runs to FY 2026-27 | After this date hide it unless an extension is confirmed. Check the date in the visitor's browser, not only at build time (calculator and FAQ); test with a faked date |
| `tariffVerified`, `subsidyVerified` | `true` | Teja's answer, 6 December 2026 | Savings and subsidy show only when `true`. While `tariffVerified` is `false`, also hide the bill input. The subsidy also stops after `subsidyExpiryDate` (31 March 2027) |

**Domestic energy rates, ₹ per unit.** The whole bill uses one group, chosen by the month's units:

| Group (monthly units) | Slabs |
| --- | --- |
| Up to 100 | 0–50: 1.95 · 51–100: 3.10 |
| 101 to 200 | 0–100: 3.40 · 101–200: 4.80 |
| Above 200 | 0–200: 5.10 · 201–300: 7.70 · 301–400: 9.00 · 401–800: 9.50 · above 800: 10.00 |

These come from third-party summaries ([electricbill.in](https://electricbill.in/en/tariffs/telangana), [rajuginni.com](https://rajuginni.com/telangana/telangana-electricity-slab-rates/)), not the official order. `[CONFIRM against the current TGERC tariff order or a recent bill]` Fixed charges, customer charges and duty are left out because the sources disagree.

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

**Heading:** "Questions". Accordion with plus/minus text controls; one column, maximum 760 px; grouped Solar and General. All answers are drafts until confirmed.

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

### 16.1 Popup: shown once

Settings in `content/site.ts`: `popup = { enabled: true, delayMs: 15000 }` (allowed 10,000 to 20,000).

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
- **Links:** `#home` (brand), `#services`, `#pricing`, `#about`, `#contact`, `/privacy`. Work is not a link (F9). Anchors land just below the fixed header.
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
| `Code.gs` | `doGet` (health text only), `doPost`, `validate_`, `sanitize_`, `saveLead_` |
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
- `/privacy`: Appendix A text, same header and footer, plain readable column. Leave out any line or phrase that still needs confirming; never show the marker. `content/site.ts` holds `privacyApproved: false`; while false, non-production builds show a small "Draft" note. Launch requires approval (section 25).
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
| `TURNSTILE_SECRET_KEY` | Yes | Live | Cloudflare test key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | No | Live | Cloudflare test key |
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
  NODE_VERSION = "24"
```

- Netlify [adapts Next.js automatically](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/); do not pin its plugin. Confirm Next 16.4 works on the first preview (T1.1).
- Netlify [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/): 300 credits a month on Free, **15 per production deploy**, previews and branch deploys free, and sites pause when credits run out. Merge to `main` only for real releases. `[CONFIRM the account's plan]`
- Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, a restrictive `Permissions-Policy`.
- Turn on two-step sign-in for GitHub, Google, Netlify and Spaceship. Keep the lead sheet shared only with people who need it.

---

## 23. Git workflow

The tag `v1-legacy` and the branch `Final-production` exist. Teja finishes the remaining setup in T0.1. **Never merge the documents or design files into `main` before launch:** the old site publishes the repo as it is.

| Rule | Detail |
| --- | --- |
| Branch | One per part, from the latest `Final-production`: `task/T1.1-styling` (names in section 24) |
| Commit | One per sub-task, starting with its ID: `T1.1.1: connect Tailwind`. A fix to it: `T1.1.1: fix ...` |
| Each commit holds | The work, plus the `PROGRESS.md` and `HANDOVER.md` update |
| Push | The AI pushes its task branch only |
| Pull request | One per part, into `Final-production`, titled `T1.1: styling, fonts and clean-up`, when the AI sub-tasks are done |
| Teja's sub-tasks inside a part | Done on that pull request's preview, **before** merging. When Teja confirms, the AI records it in a commit with that ID |
| Before merging | The GitHub check is green (from T1.2.5), Teja has looked at the preview and pictures |
| Merge | **Create a merge commit** (not squash), so the sub-task IDs stay in the history. Delete the task branch |
| A part is merged when | Its sub-task IDs appear in `git log origin/Final-production` |
| Release | Pull request `Final-production` → `main` with a merge commit |
| Urgent live fix | `hotfix/name` from `main`, then merge into `Final-production` too |
| Only Teja | Merges pull requests, changes hosting, touches the live sheet |

Exact commands and settings are in `DEVELOPER.md`.

---

## 24. Tasks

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
- Done when: `npm run test` passes. Then **Teja** adds one space to a design file by hand, sees the test fail, and runs `git restore design/` (DEVELOPER 7.4).

**T1.2.2 Browser checks** (AI)
- Do: Add `playwright.config.ts`, `tests/e2e/smoke.spec.ts` and the `e2e` script (CHECKS 5). Run `npx playwright install chromium` once.
- Done when: `npm run e2e`: 4 pass. Then **Teja** renames `postcss.config.mjs` by hand, sees them fail, and renames it back (DEVELOPER 7.4).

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

---

## 26. Launch and rollback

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
| Units per kW, tariff order, net metering | Savings hidden (`tariffVerified: false`) | T6.1 |
| Subsidy check and vendor registration | Subsidy hidden (`subsidyVerified: false`) | T6.1 |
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
| Subsidy | https://solar.delhi.gov.in/page/central-subsidy |
| Solar output, roof area, net metering | https://tgsouthernpower.org/solarfaqs |
| Tariff slabs (third party, to verify) | Links in section 11.3 |
| Popup guidance | https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials |
| OpenCode instruction files | https://opencode.ai/docs/rules/ |
