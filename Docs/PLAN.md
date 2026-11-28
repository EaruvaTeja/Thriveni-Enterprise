# PLAN.md: Thriveni Enterprise website

**Version 2.1 (master plan), 28 November 2026.** Replaces versions 1.0 and 2.0.
Owner: Teja. Repo: `EaruvaTeja/Thriveni-Enterprise`. Live site: https://thrivenienterprise.com/

## Contents

0 How to use · 1 Project · 2 Locked decisions · 3 Rules for the AI agent · 4 Starting point · 5 Stack and structure · 6 Design system · 7 Design files and required fixes · 8 Page map and header · 9 Hero · 10 Services · 11 Solar calculator · 12 Pricing · 13 Work, About, Reviews · 14 FAQ · 15 Contact form · 16 Popup and floating buttons · 17 Footer · 18 Lead API and Apps Script · 19 SEO, privacy, 404 · 20 Quality rules · 21 Images · 22 Environment and security · 23 Git workflow · 24 Tasks · 25 Testing and checklist · 26 Launch and rollback · 27 Inputs needed · 28 Risks · A Privacy policy · B Sources

---

## 0. How to use this file

- This is the single source for **what** to build and **why**.
- It lives at `docs/PLAN.md`. Save the two approved design files as `design/hero.html` (from `thriveni-hero-final.html`) and `design/footer.html` (from `thriveni-footer-final.html`).
- **Order of authority:** section 7 fixes → design files (look and behaviour of hero and footer) → this plan (everything else). If something is still unclear, ask Teja.
- `[CONFIRM]` marks a fact that Teja or the client must supply. **Never invent it. Never show the marker or a placeholder on the website.** Section 27 says what to do while it is missing.
- To change a decision, edit this file in its own commit and note it in section 2.
- Companion files: `AGENTS.md` (top folder: rules for the AI), `docs/PROGRESS.md` (task status), `docs/HANDOVER.md` (where work stands), `docs/DEVELOPER.md` (Teja's manual steps).
- **Staging** in this plan means the `Final-production` branch and its Netlify test site. `main` is the live site.

### Starting an AI session

With `Final-production` checked out, paste this into a new OpenCode session, changing the task number:

```
Follow AGENTS.md. Do task T01 only.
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
| D11 | Branches: `task/Txx-name` → `Final-production` (staging) → `main` |
| D12 | No animation library and no 3D library. SVG, canvas and CSS only |
| D13 | The services section reuses the hero's drawings, so the site needs no AI-generated pictures |
| D14 | The separate "process" section is dropped. The hero's four-step strip does that job |

Hosting note: a Netlify staff member [stated in 2021](https://answers.netlify.com/t/can-we-use-netlify-free-plan-for-commercial-purposes/41545/2) that the free plan can be used for commercial projects. Vercel's [terms](https://vercel.com/terms) limit its free Hobby plan to non-commercial use, so it is **not** the fallback.

---

## 3. Rules for the AI agent

1. Do **one task** at a time, on its own branch. Do not start the next task.
2. Read the sections the task lists before writing code. Do not guess.
3. **Port the design files. Do not redesign** the hero or footer. Copy their numbers, colours and behaviour. Do not use theme or redesign skills on them.
4. Never invent content: no prices, claims, reviews, years, project counts, photos or addresses.
5. All business text and numbers live in `content/`. Components never hard-code them.
6. Ask before adding any package not listed in section 5.
7. This repo can be public. Never commit keys, script URLs, sheet IDs or real customer data. Use fake test data such as "Test Person", 9000000000.
8. Run `npm run lint`, `typecheck`, `test` and `build` before saying a task is done. Report failures honestly.
9. Never merge a pull request, never push to `main` or `Final-production`, never change Netlify or domain settings, never touch the live sheet or live script.
10. At the end, update `PROGRESS.md` and `HANDOVER.md`, then report: what changed, how it was checked, what was not checked, what is left, and any `[CONFIRM]` items hit.

---

## 4. Starting point (checked 26 November 2026)

- `main` holds 4 HTML pages, 1 CSS file, 2 JavaScript files and about 13 MB of images, published as a static site.
- The owner reports the current form saves rows to a Google Sheet. The script lives outside the repo and sends no email.
- The old site's form settings are retired at launch. Create **new** ones.
- Branches seen on 28 November 2026: `main` and `Final-production` at the same commit; `add-readme` and `seo-phase1` already merged.

**Carry over:** Google Analytics ID (copy from the old `index.html`; after T01 use `git show v1-legacy:index.html`), business structured data, phone `+91 97046 18853`, email `thrivenienterprise@gmail.com`, Hyderabad service area. `[CONFIRM all current]`

**Do not carry over unless verified:** "12+ years" (the old site also says "Since 2010"), project counts, satisfaction percentages, testimonials, response-time promises. `[CONFIRM]`

### 4.1 Scope

**In:** the one page, privacy page, 404, five services, solar calculator, pricing, work gallery, about, reviews, FAQ, enquiry form, popup, floating buttons, new Apps Script with email, SEO, analytics, redirects, brand files.

**Out for now:** login, dashboard, online payment, blog, CMS, second language, dark theme, other databases. `[CONFIRM: English only]`

---

## 5. Tech stack and project structure

| Need | Choice | Notes |
| --- | --- | --- |
| Runtime | Node.js 24 LTS | Next 16 [needs 20.9 or later](https://nextjs.org/docs/app/guides/upgrading/version-16) |
| Framework | Next.js 16.4.x (**16.4.6 or later**), React 19 | Use the newest patch at setup; pin exact versions |
| Language | TypeScript, `strict: true` | |
| Styling | Tailwind CSS 4 | Tokens as CSS variables in `globals.css`. Ported hero and footer CSS may stay as CSS modules |
| Components | shadcn/ui: Input, Select, Textarea, Tabs, Accordion, Dialog (lightbox) | Restyle to section 6. Buttons and links follow the design files |
| Forms | React Hook Form + Zod | One schema for browser and server |
| Icons | Lucide, 1.75 px stroke | No emoji. WhatsApp uses its official logo file |
| Fonts | `next/font/google` | Bricolage Grotesque 600/700, Instrument Sans 400/500/600, IBM Plex Mono 400/500. Latin subset |
| Spam | Cloudflare Turnstile + hidden trap field | |
| Quality | ESLint CLI, Prettier, Vitest, Playwright | Next 16 has no `next lint` |
| Package manager | npm, lock file committed | |

```
app/
  layout.tsx  page.tsx  globals.css  not-found.tsx
  privacy/page.tsx
  api/lead/route.ts
  sitemap.ts  robots.ts  manifest.ts  icon.svg  apple-icon.png  opengraph-image.png
components/
  layout/    header, mobile-menu, section, floating-actions
  hero/      hero, contour-map, house-stage, motion-toggle, steps-strip, call-box
  footer/    site-footer, ascii-wordmark
  effects/   click-ring            (shared by hero and footer)
  sections/  services, calculator, pricing, work, about, reviews, faq, contact
  lead/      lead-form, popup, turnstile
  ui/        shadcn components
content/     site.ts services.ts solar.ts pricing.ts faq.ts work.ts reviews.ts
lib/         iso.ts contour.ts estimate.ts lead-schema.ts analytics.ts
public/      images/brand  images/work  images/about
apps-script/ Code.gs  Email.gs  Setup.gs  appsscript.json
design/      hero.html  footer.html        (reference only, never served)
docs/        PLAN.md  PROGRESS.md  HANDOVER.md  DEVELOPER.md
tests/       unit/  e2e/
AGENTS.md  netlify.toml  next.config.ts  .env.example  opencode.jsonc (optional)
```

**Server components by default.** `"use client"` only for: house stage, motion toggle, steps strip, call box, click ring, ASCII wordmark, header menu, calculator, pricing tabs, lead form, popup, floating buttons, lightbox. The hero headline, house drawing and contour map must appear **without JavaScript**.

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

`design/hero.html` and `design/footer.html` are working prototypes. Rebuild them as React components that look and behave the same, with these **fixes applied during the build**:

| # | Where | Fix |
| --- | --- | --- |
| F1 | Hero "WhatsApp us" | Link to the WhatsApp URL (16.3), not `#whatsapp` |
| F2 | All "Get a quote" and "Contact" links | Go to the contact form section `#contact` |
| F3 | Footer element | Its id becomes `site-footer`. `contact` belongs to the form section only |
| F4 | Footer | Remove `min-height: 100svh` |
| F5 | Hero drawing labels | Add a background halo (`paint-order: stroke; stroke: var(--bg); stroke-width: 4px`) so "Solar" stays readable over the website window |
| F6 | Call box at ≤ 360 px | Smaller text and button padding so the full phone number shows |
| F7 | Click ring | Drive it by time (about 420 ms to radius 200) so it runs at the same speed on 60 and 120 Hz screens |
| F8 | Timers | Pause timers and animation when the tab is hidden or the hero or footer is off screen; remove listeners when components unmount |
| F9 | Navigation | Links to hidden sections (for example Work) are not rendered, in header, menu and footer |
| F10 | Footer links | Add "Privacy" (in T13, with the page). The year in both © lines comes from the build date |
| F11 | Header | Add the sticky behaviour and current-section marker (section 8.2) |
| F12 | Mobile menu | Close on link, Escape and outside tap; move focus back to the menu button |

The footer wordmark must read **Thriveni**, eight letters ending in "i". (An earlier draft lacked the last "i"; the final file has it.)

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
| Colour | Ink `#0F1D18`, opacity `1 − (r/200)^2.4` |
| Size | Radius 0 to 200 px; `max(10, r·0.5)` characters |
| Trigger | Pointer press anywhere except links, buttons and drawing layers |
| Off | Reduced motion |

There is **no** mouse-move effect in the hero.

### 9.6 Four-step strip

1 Tell us what you need · 2 Site visit or call · 3 Clear written quote · 4 Build and support `[CONFIRM wording with client]`
Along the bottom of the hero; a green line moves to the next step every 2600 ms; hovering a step holds it. It stays four columns on phones.

### 9.7 Acceptance

- [ ] Side by side with the design file at 1440, 1024, 390 and 320 px it looks the same, apart from the section 7 fixes
- [ ] Headline and drawing appear with JavaScript off
- [ ] Sun reacts with Solar, never with Websites
- [ ] Keyboard can use tabs, Pause, links and Copy
- [ ] No sideways scrolling; no text hidden behind the drawing or strip
- [ ] No console errors, no hydration warnings

---

## 10. Services

**Heading:** "What we do". **Line:** "Five services from one team. Pick the one you need."

```
Desktop                                          Phone
┌ What we do ─────────── line ┐                  What we do
│ Solar                        │   ┌─────────┐   [drawing]
│ one line · 4 items           │   │ drawing │   Solar
│ See prices   Ask about this  │   │ of the  │   one line, items
├──────────────────────────────┤   │ active  │   See prices · Ask
│ Construction …               │   │ service │   ─────────
├──────────────────────────────┤   └─ sticky ┘   [drawing]
```

| Service | Line | Includes `[CONFIRM each]` |
| --- | --- | --- |
| Solar | Rooftop solar designed around your roof. | Rooftop systems · Net metering · Installation · Maintenance |
| Construction | Homes and buildings, floor by floor. | House construction · Villas · Structural work · Turnkey projects |
| Drawings | Plans and AutoCAD drawings, ready to build from. | Architectural · Structural · MEP · 3D modelling |
| Accounts | Tally accounting, kept in order. | GST filing · Bookkeeping · Payroll · Accounting support |
| Websites | Fast websites that turn visits into enquiries. | Business sites · Corporate sites · Landing pages · SEO |

- Left: ruled rows. Right (desktop): a sticky large drawing of the single active layer from `lib/iso.ts`, with leader-line labels naming its included items. The row in the middle of the screen is active; hover or focus overrides. The drawing changes with a 700 ms layer move.
- Phone: every row shows its own small drawing; nothing is hidden in accordions.
- "See prices" opens the matching pricing tab. "Ask about this" goes to the form with the service selected. Solar also has "Estimate your savings" → `#calculator`.
- Each row has an id `service-<id>`. IDs used everywhere: `solar`, `construction`, `drawings`, `accounts`, `websites`, plus `other` in the form.
- Order may change if the client names a lead service. `[CONFIRM]`

**Rule:** one data file drives rows, drawings, form options and pricing tabs. Later tasks reuse it.

---

## 11. Solar savings calculator

**Heading:** "How much solar does your roof need?" **Line:** "Move the slider to match your electricity use."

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
| `enabled` | `true` | Set `false` to hide the section and every link to it | |
| Units per kW per month | 100 | TGSPDCL gives [about 1,000 to 1,200 a year](https://tgsouthernpower.org/solarfaqs) for south-facing panels | `[CONFIRM with client's installs]` |
| Roof area per kW | 108 sq ft (10 m²) | [TGSPDCL](https://tgsouthernpower.org/solarfaqs) | |
| Subsidy (homes) | ₹30,000 per kW up to 2 kW, ₹18,000 for the third, cap ₹78,000 | [Government figures](https://solar.delhi.gov.in/page/central-subsidy) | `[CONFIRM on pmsuryaghar.gov.in before launch]` |
| Subsidy shown until | `2027-03-31` | The scheme's stated goal runs to FY 2026-27 | After this date hide it unless an extension is confirmed. Check the date in the visitor's browser, not only at build time (calculator and FAQ); test with a faked date |
| `tariffVerified`, `subsidyVerified` | `false` | | Savings and subsidy show only when `true`. While `tariffVerified` is `false`, also hide the bill input |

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
| Business | Show size and roof space only: "Business tariffs differ. We will work out your saving." |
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

"Get an exact quote" goes to the form with service Solar and adds to the message: "Calculator: 300 units a month, 3 kW."

---

## 12. Pricing

**Heading:** "Prices" **Line:** "Clear starting points. Your written quote follows a call or site visit."

- Five tabs, one per service, same pill style as the hero. The URL hash is not changed by tabs.
- Under the tabs, a **quote sheet**: a ruled table, one column per plan (up to four), rows for price, unit, included and not included. Figures in mono, dashed dividers. On phones each plan becomes a ruled block, stacked.
- Each plan ends with "Get this quote" → form, service selected, message prefilled with the plan name.
- A plan is highlighted only if the client names it as popular.

| Service | Proposed plans | Unit | Client supplies `[CONFIRM]` |
| --- | --- | --- | --- |
| Solar | 1 kW, 2 kW, 3 kW, 5 kW or more | Per system | Price, panel and inverter brands, warranty, net-meter charges, subsidy handling |
| Construction | Basic, Standard, Premium | Per sq ft | Rate, materials per level, exclusions |
| Drawings | Floor plan · Plan and elevation · Full set | Per sq ft or sheet | Rate, revisions, delivery days |
| Accounts | Setup · Monthly bookkeeping · Training | One-time or monthly | Rate, limits |
| Websites | One page · Business site · Custom | Starting price | Rate, hosting, upkeep |

```ts
type Plan = { id: string; service: ServiceId; name: string;
  price: number | null; prefix: 'from' | 'fixed'; unit: string;
  includes: string[]; excludes?: string[];
  gst: 'included' | 'extra' | null; popular?: boolean; confirmed: boolean };
```

Rules: a number appears **only** when `confirmed` is true and `gst` is set; otherwise "Get a quote". Show "Prices updated <month year>". Never estimate or copy market prices. If no plan in a tab is confirmed, show the included list and one "Get a quote" button instead of an empty table.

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

Consent line under every form: "By sending, you agree that we may contact you about your enquiry. [Privacy Policy](/privacy)." Until T13 builds the page, show the sentence without the link.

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

| | Form button (top) | WhatsApp button (bottom) |
| --- | --- | --- |
| Look | Ink `#0F1D18` circle, white form icon | Deep green `#1D6B45` circle, white official WhatsApp glyph |
| Label on hover and focus | "Get a quote" | "WhatsApp us" |
| Action | **Scrolls to `#contact`** and selects the service of the section in view | Opens WhatsApp in a new tab |

- Size 56 px (52 px phone), 12 px gap, right 16 px, bottom 16 px plus safe area. A 2 px white edge and one soft shadow separate them from any background. Labels slide out to the left as small ink pills.
- After scrolling to the form: with a mouse, focus the first empty field; on touch, do not open the keyboard, give the form a 1 s green outline instead.
- **When visible:** at 1024 px and wider, 2 s after load, sitting above the hero's step strip. Narrower: after half the hero has scrolled past, or as soon as the popup is closed.
- **Hidden** while the popup, menu or lightbox is open, and while the contact form is on screen.
- Must not cover any button, tab, field, link or the footer's copyright line (footer gets bottom padding).
- No pulsing, bouncing or fake notification dots.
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

## 17. Footer (approved: port from `design/footer.html`)

- Top: brand, line "Thriveni is a Hyderabad team for rooftop solar, construction, drawings, accounts and websites.", links Services, Pricing, Work, About, Call us, Privacy (thin underlines), and "© <year> Thriveni" on the link row.
- Bottom: the **Thriveni** wordmark drawn in characters on a dotted baseline, ending in "© <year> Thriveni enterprise all rights reserved". Only the wordmark: no buildings or other character art. Keep both © lines.
- Wordmark method (see the file): eight letter shapes (cap height 100) painted on a hidden canvas; each character cell's coverage picks `%` (80% or more), `*` (42%), `:` (10%; 18% on narrow screens), with `#` and `@` texture patches. Narrow screens use fewer, taller cells. Below a width limit the © line moves under the word.
- **Hover and touch:** only when the pointer is on or within one cell of a letter. Nearby letter characters turn green, grow and tilt. Dots, the © line and empty space do nothing. On touch the effect fades 700 ms after lifting. Vertical page scrolling must still work.
- **Click ring:** same as 9.5, anywhere in the footer except links.
- Accessibility: canvas has `role="img"` and a label with the brand and © line. Draw a plain-text "Thriveni" fallback in HTML for no-JavaScript visitors.

**Done when:** the word reads "Thriveni" at 1440, 1024, 390 and 320 px; hover rules pass; it redraws correctly after resize and font load.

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
| `thriveni-leads-test` | Test sheet | Staging and previews | T09 |
| `thriveni-leads` (live) | Real sheet, new `Leads` tab | Production | At launch |

The old script and site keep running until launch. Never point the test copy at the real sheet. Later changes: test first, then edit the live deployment and choose "New version" so its URL does not change.

### 18.6 Tests

**Script (T09), sent straight to the test copy:** valid lead · each required field missing · bad phone and email · wrong key · name starting `=` · 2,000-character message · same `submissionId` twice · two leads at once · email failure then retry · no email quota · Telugu text and emoji.

To force an email failure, set the test copy's `NOTIFY_TO` to `not-an-email`, send, restore it, and watch the retry. To test the quota branch, support a script property `SIMULATE_NO_QUOTA = true`. Set it only in the test copy and remove it afterwards.

**Website API (T10):** trap field filled · timeout then retry · non-JSON answer from the script · every reply code of 18.2.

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

Set values in the Netlify UI per deploy context, never in `netlify.toml`: values in that file [do not reach functions](https://docs.netlify.com/build/functions/environment-variables/). A change needs a new deploy. Commit only `.env.example`.

**Keeping staging out of search:** the newest branch deploy [can be indexed](https://docs.netlify.com/deploy/deploy-types/branch-deploys/). In `next.config.ts`, when the build variable `CONTEXT` is not `production`, send `X-Robots-Tag: noindex` on every page. Test both cases. Do not rely on `CONTEXT` inside server functions.

```toml
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"
[build.environment]
  NODE_VERSION = "24"
```

- Netlify [adapts Next.js automatically](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/); do not pin its plugin. Confirm Next 16.4 works on the first preview (T01).
- Netlify [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/): 300 credits a month on Free, **15 per production deploy**, previews and branch deploys free, and sites pause when credits run out. Merge to `main` only for real releases. `[CONFIRM the account's plan]`
- Security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, a restrictive `Permissions-Policy`.
- Turn on two-step sign-in for GitHub, Google, Netlify and Spaceship. Keep the lead sheet shared only with people who need it.

---

## 23. Git workflow

**First steps (Teja, before any AI work):**

1. Tag the current `main` as `v1-legacy` and push the tag.
2. Use the existing `Final-production` branch as staging; check it has everything `main` has.
3. On `Final-production` only, add `AGENTS.md`, the four files in `docs/`, `design/hero.html`, `design/footer.html`. **Do not add them to `main` yet:** the old site publishes the repo as it is, so they would appear on the public website.
4. Protect `main` and `Final-production`. In Netlify, add `Final-production` as a branch deploy, so that pull requests into it get previews. Until T01 is merged it shows the old site, so do not test its form.

| Rule | Detail |
| --- | --- |
| Branches | `task/T03-hero` from the latest `Final-production` |
| Commits | `T03: add house drawing` |
| Before a pull request | `lint`, `typecheck`, `test`, `build` pass; phone and desktop checked; progress notes updated |
| Merge | Squash into `Final-production` with a title starting `Txx:`, delete the task branch |
| Release | Pull request `Final-production` → `main` with a merge commit |
| Urgent live fix | `hotfix/name` from `main`, then merge into `Final-production` too |
| Only Teja | Merges pull requests, changes hosting, touches the live sheet |

Exact commands and settings are in `docs/DEVELOPER.md`.

---

## 24. Tasks

Do them in order. T09 may start any time after T01. A task's "Needs" are met when those tasks are merged; T10 also needs the test script deployed. Waiting for a client answer or approval does not block the next task (section 27); it blocks launch.

| ID | Branch | Work | Who | Needs | Read sections |
| --- | --- | --- | --- | --- | --- |
| T00 | none | Repo preparation and inputs | Teja | | 0, 23, 27 |
| T01 | `task/T01-setup` | Project foundation | AI | T00 | 5, 22 |
| T02 | `task/T02-design-system` | Tokens, fonts, controls | AI | T01 | 6, 20 |
| T03 | `task/T03-hero` | Hero with static header | AI, Teja approves | T02 | 6, 7, 8.2, 9, 16.3 |
| T04 | `task/T04-shell` | Header behaviour, footer, section shell, 404 | AI, Teja approves footer | T03 | 6, 7, 8, 17, 19.4 |
| T05 | `task/T05-services` | Services | AI | T04 | 6, 9.2, 10 |
| T06 | `task/T06-calculator` | Solar calculator | AI | T05 | 6, 11 |
| T07 | `task/T07-pricing` | Pricing | AI | T05 | 6, 12 |
| T08 | `task/T08-content` | Work, about, reviews, FAQ | AI | T05, T06 | 6, 11.3, 13, 14 |
| T09 | `task/T09-apps-script` | New script on a test sheet | AI writes, Teja deploys | T01 | 15.2, 18 |
| T10 | `task/T10-lead-form` | Form, API route, spam checks | AI | T05, T06, T07, T09 | 6, 15, 16.3, 18, 22 |
| T11 | `task/T11-popup-floating` | Popup and floating buttons | AI | T10 | 6, 15, 16 |
| T12 | `task/T12-brand-images` | Brand files and photos | AI + Teja | T08 | 6, 13.1, 21 |
| T13 | `task/T13-seo-privacy` | SEO, redirects, privacy, analytics | AI | T08, T10 | 4, 19, 22, A |
| T14 | `task/T14-qa` | Testing and fixes | Both | T05 to T13 | 1, 20, 25 |
| T15 | release | Launch and handover | Teja, AI helps | T14 | 25, 26 |

### Steps and "done when"

**T00 Preparation**
- Follow `DEVELOPER.md` sections 3 to 6. Send the section 27 questions to the client.
- Done: the tag exists; the files are on `Final-production` and not on `main`; no secrets committed.

**T01 Foundation**
- Remove the old site files on the task branch (the tag keeps them; keep `AGENTS.md`, `docs/`, `design/`, `apps-script/` and `opencode.jsonc` if present, and exclude `design/` from lint and format). Create the app, folders of section 5, scripts `lint typecheck test build e2e`, `netlify.toml`, `.env.example`, `.gitignore`, security headers, `noindex` outside production (section 22). `test` and `e2e` must pass while there are no tests (Vitest `--passWithNoTests`, Playwright `--pass-with-no-tests`).
- Done: all scripts pass; the Netlify preview serves a blank page.

**T02 Design system**
- Tokens, fonts, type styles, buttons, tabs, text control, leader line, inputs, section component; temporary `/styleguide` page (removed in T14).
- Done: every state visible; colours match 6.2.

**T03 Hero**
- `lib/iso.ts` and `lib/contour.ts` with tests, server-rendered drawing and map, tabs, auto-cycle, sun link, Pause, steps strip, call box, shared click ring, the header and mobile menu as drawn in the design (static only: sticky behaviour and menu fixes are T04), fixes F1, F2, F5 to F8.
- Done: all of 9.7; **Teja approves on a phone and a computer**.

**T04 Shell**
- Header with sticky behaviour and menu, footer with wordmark, empty anchored sections, 404; fixes F3, F4, F8 (footer), F9 to F12; the Privacy link of F10 waits for T13.
- Done: the "Done when" of section 17 passes; anchors and keyboard work at all widths; **Teja approves footer**.

**T05 Services**
- `content/services.ts`, rows, sticky drawing, links to pricing, calculator and form.
- Done: `content/services.ts` is the only service list, ready for the form (T10) and pricing (T07).

**T06 Calculator**
- `content/solar.ts`, `lib/estimate.ts`, inputs, results, roof drawing, messages, flags.
- Done: every row of 11.6 passes as a unit test; works by keyboard; nothing unverified shows in a production build.

**T07 Pricing**
- Data model, tabs, quote sheet, prefill.
- Done: unconfirmed plans show "Get a quote".

**T08 Content**
- Work grid and lightbox, about, reviews, FAQ; hide empty sections.
- Done: no placeholder or invented text visible.

**T09 Apps Script**
- Code per 18.3 and 18.4. Teja: create the test sheet and the test copy (18.5), add code, set properties, authorise, deploy, run `setupSheet` and `installTrigger`.
- Done: all script tests of 18.6 pass; the email reads well on a phone.

**T10 Lead form**
- Schema, form, states, `/api/lead`, Turnstile, trap field, prefill from other sections.
- Done: one lead sent from staging reaches the test sheet and inbox exactly once; every failure state shown.

**T11 Popup and floating buttons**
- Section 16, with a short delay setting for tests only.
- Needs the WhatsApp logo file from Teja at `public/images/brand/whatsapp.svg` (or `.png`).
- Done: all of 16.4.

**T12 Brand and images**
- Section 21 files; photos with alt text and sizes. If photos are missing, finish the brand files and leave sections hidden.
- Done: no image above 200 KB; no layout shift.

**T13 SEO and privacy**
- Metadata, structured data, sitemap, robots, redirects, `/privacy`, events.
- Also add the Privacy links (footer and forms).
- Done: each old URL lands correctly; `/privacy` shows no marker or placeholder.

**T14 Quality**
- Section 25. Remove `/styleguide`.
- Done: section 1 targets met; the tests of section 25 pass. The "Before launch" list belongs to T15.

**T15 Launch**
- Complete the section 25 "Before launch" list, then section 26. Client handover.
- Done: live lead confirmed; documents updated.

---

## 25. Testing and launch checklist

| Type | Covers |
| --- | --- |
| Unit (Vitest) | `iso`, `contour`, `estimate` (11.6), lead schema, popup rules |
| End to end (Playwright) | Tabs and sun; Pause and Play; click ring; footer hover only on letters; menu; section links; calculator; form success and each failure with a mocked script; popup once; floating button scroll |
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
| Lead service and order | Order in section 10 | T05, T13 |
| Included items per service | Old-site lists, held for approval | T05 |
| Quotes free? Step wording | Design wording, flagged | Launch |
| Prices, inclusions, GST | "Get a quote" | T07 |
| Units per kW, tariff order, net metering | Savings hidden (`tariffVerified: false`) | T06 |
| Subsidy check and vendor registration | Subsidy hidden (`subsidyVerified: false`) | T06 |
| About text, start year, project count | Draft text without numbers, flagged | T08 |
| Work and team photos, permission | Sections or photo hidden | T08, T12 |
| Reviews with permission | Section hidden | T08 |
| FAQ approval, response time | Only approved answers | T08 |
| Hours, address, areas, WhatsApp number | Hide hours and address; keep phone | T08, T11 |
| Email field optional or required | Optional | T10 |
| Lead email recipients, developer alert email | Teja's test inbox | T09 |
| Old sheet column meanings; sheet owner account | Old tab left untouched | T09 |
| Netlify plan | Assume credit plan | T01 |
| Privacy approval, retention period, contact person | Page built on staging without the unconfirmed lines; launch waits | T13, launch |
| English only | English only | T05 |

---

## 28. Risks

| Risk | Response |
| --- | --- |
| Free AI models drift from the design | Design files in the repo, one task per session, tests, human approval at T03 and T04, a stronger model for T03, T04, T09, T10 |
| Canvas and SVG behave differently after porting | Port the numbers as they are; compare side by side; test on real phones |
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
