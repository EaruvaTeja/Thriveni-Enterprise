# PROGRESS.md: what is done

The single place for task status. What to build is in `PLAN.md`; where work stopped is in `HANDOVER.md`.

**Status words:** `todo` not started · `doing` in progress · `blocked` waiting (say why) · `review` pushed or ready for Teja · `done` merged. A `done` task may still have open approval boxes; they must be ticked before launch.

**Rules for updating**
- Tick a box only after checking it. Write "not checked" and why otherwise.
- Boxes marked **(Teja)** are ticked only by Teja, or by the AI when Teja says he checked them.
- Never remove a task or a box. If the plan changes, add a line under "Changes to the plan".

---

## Overview

| ID | Task | Status | Pull request | Date done | Note |
| --- | --- | --- | --- | --- | --- |
| T00 | Repo preparation and inputs | done | | 28 Nov 2026 | Verified by Teja and Claude |
| T01 | Project foundation | review | | | |
| T02 | Design system | review | | | |
| T03 | Hero | review | | | |
| T04 | Header, footer, sections, 404 | todo | | | |
| T05 | Services | review | | | |
| T06 | Solar calculator | todo | | | |
| T07 | Pricing | todo | | | |
| T08 | Work, about, reviews, FAQ | todo | | | |
| T09 | Apps Script | todo | | | |
| T10 | Lead form and API | todo | | | |
| T11 | Popup and floating buttons | todo | | | |
| T12 | Brand files and photos | todo | | | |
| T13 | SEO, privacy, analytics | todo | | | |
| T14 | Testing and fixes | todo | | | |
| T15 | Launch and handover | todo | | | |

**Before the build (finished):** hero and footer designs approved (27 November 2026); plan written; these guides written (28 November 2026).

---

## Task checklists

### T00 Repo preparation and inputs (Teja)
- [x] (Teja) Tag `v1-legacy` pushed
- [x] (Teja) `AGENTS.md`, `docs/`, `design/` on `Final-production`, not on `main`
- [x] (Teja) `design/footer.html` reads "Thriveni" in the browser
- [ ] (Teja) Branch protection on `main` and `Final-production`
- [ ] (Teja) Netlify branch deploy for `Final-production`
- [ ] (Teja) OpenCode loads `AGENTS.md`; safety settings tested
- [ ] (Teja) Questions sent to the client
- [x] (Teja) No secrets committed

### T01 Project foundation
- [x] Old site files removed on the task branch; `docs/`, `design/`, `AGENTS.md` and `opencode.jsonc` (if present) kept
- [x] Next.js app, TypeScript strict, Tailwind; exact versions pinned
- [x] Folders of plan section 5
- [x] Scripts `lint`, `typecheck`, `test`, `build`, `e2e`; `test` and `e2e` pass with no tests yet
- [x] `netlify.toml`, `.env.example`, `.gitignore` (ignores `.env*` but keeps `.env.example`)
- [x] `design/` excluded from lint and format
- [x] Security headers; `noindex` outside production (plan 22)
- [x] All scripts pass
- [ ] (Teja) Netlify preview serves a blank page

### T02 Design system
- [x] Colour tokens match plan 6.2
- [x] Fonts and type styles (6.3)
- [x] Buttons, tabs, text control, leader line, inputs, section component (6.4)
- [x] Temporary `/styleguide` shows every state
- [x] Reduced motion and focus styles

### T03 Hero
- [x] `lib/iso.ts` and `lib/contour.ts` with tests
- [x] Drawing, map and headline render on the server (visible with JavaScript off)
- [x] Tabs, auto-cycle, sun linked to Solar, Pause/Play, steps strip, call box
- [x] Shared click ring; no mouse-move effect
- [x] Header and mobile menu as in the design
- [x] Fixes F1, F2, F5, F6, F7, F8
- [x] All acceptance lines of plan 9.7
- [ ] (Teja) Approved on a phone and a computer

### T04 Header, footer, sections, 404
- [x] Header: sticky behaviour, current section, mobile menu
- [x] Footer with wordmark: reads "Thriveni" at 1440, 1024, 390 and 320 px
- [x] Footer hover and touch only on letters; click ring; page scrolls
- [x] Redraws after resize and font load
- [x] Empty anchored sections; 404 page
- [x] Fixes F3, F4, F8 (footer), F9, F10 (year only), F11, F12
- [x] Anchors and keyboard work at all widths
- [ ] (Teja) Footer approved

### T05 Services
- [x] `content/services.ts` is the only service list, ready for form and pricing
- [x] Rows, sticky drawing, phone layout
- [x] Links to pricing, calculator and form; hidden when their target is hidden
- [ ] (Teja) Included items checked with the client

### T06 Solar calculator
- [ ] `content/solar.ts` with `enabled` and the two verification flags
- [ ] `lib/estimate.ts`; every row of plan 11.6 and the bill examples pass as unit tests
- [ ] Inputs, results, roof drawing, messages (11.5)
- [ ] Works by keyboard
- [ ] Nothing unverified shows in a production build
- [ ] Subsidy hides after the end date, checked in the browser (tested with a faked date)

### T07 Pricing
- [ ] Data model, five tabs, quote sheet, phone layout
- [ ] Unconfirmed plans show "Get a quote"; no empty tables
- [ ] "Get this quote" prefills the form (finished in T10)

### T08 Work, about, reviews, FAQ
- [ ] Work grid and lightbox
- [ ] About, reviews, FAQ
- [ ] Empty sections and their links hidden
- [ ] No placeholder, marker or invented text visible

### T09 Apps Script
- [ ] `Code.gs`, `Email.gs`, `Setup.gs`, `appsscript.json` (plan 18.3, 18.4)
- [ ] No secrets in the code
- [ ] (Teja) Test sheet and test copy deployed, trigger installed
- [ ] (Teja) All script tests of plan 18.6 pass; `SIMULATE_NO_QUOTA` removed
- [ ] (Teja) Test email reads well on a phone

### T10 Lead form and API
- [ ] Shared schema; form with all states (15.3)
- [ ] `/api/lead` with checks and reply codes (18.2)
- [ ] Turnstile and trap field
- [ ] Prefill from services, calculator and pricing
- [ ] Every failure state and the API tests of plan 18.6 pass
- [ ] (Teja) Netlify variables added for previews and branch deploys
- [ ] (Teja) One enquiry from the preview: one row, one email

### T11 Popup and floating buttons
- [ ] Popup rules of plan 16.1, with a short delay for tests only
- [ ] Floating buttons (16.2) and WhatsApp link (16.3)
- [ ] Automated checks for "once only" and form scroll
- [ ] Nothing covered at 320, 390, 768, 1024, 1440 px
- [ ] (Teja) WhatsApp logo file supplied
- [ ] (Teja) Tested on real Android and iPhone with the keyboard open

### T12 Brand files and photos
- [ ] Icons, logo file, sharing image (21.1)
- [ ] Real photos added with alt text and sizes, or sections left hidden
- [ ] No image above 200 KB; no layout shift
- [ ] (Teja) Photos supplied with permission

### T13 SEO, privacy, analytics
- [ ] Metadata, structured data, sitemap, robots, manifest
- [ ] Redirects of 19.1; old `_redirects` file gone
- [ ] `/privacy` from Appendix A, linked from forms and footer (F10); no marker or placeholder
- [ ] Events of 19.3, production only
- [ ] (Teja) Client approved the privacy text

### T14 Testing and fixes
- [ ] Unit and browser tests of plan 25
- [ ] `/styleguide` removed
- [ ] Accessibility and responsive checks (plan 20)
- [ ] Lighthouse targets (see `DEVELOPER.md` section 13)
- [ ] (Teja) Real phone checks done

### T15 Launch and handover
- [ ] (Teja) Plan section 25 "Before launch" list complete
- [ ] (Teja) Live script and production variables ready
- [ ] (Teja) Released with a merge commit
- [ ] (Teja) Live test enquiry: row and email
- [ ] (Teja) Redirects, popup, WhatsApp, call links, analytics checked
- [ ] (Teja) Old script archived after 48 good hours
- [ ] (Teja) Client handover done

---

## Client inputs

Status: `waiting`, `received`, `not needed`. While waiting, use the default in plan section 27. Do not write private data here.

| Input | Needed by | Status | Confirmed value or note |
| --- | --- | --- | --- |
| Lead service and order | T05, T13 | waiting | |
| Included items per service | T05 | waiting | |
| Quotes free? Step wording | Launch | waiting | |
| Prices, inclusions, GST | T07 | waiting | |
| Units per kW, tariff order, net metering | T06 | waiting | |
| Subsidy check and vendor registration | T06 | waiting | |
| About text, start year, project count | T08 | waiting | |
| Work and team photos, permission | T08, T12 | waiting | |
| Reviews with permission | T08 | waiting | |
| FAQ approval, response time | T08 | waiting | |
| Hours, address, areas, WhatsApp number | T08, T11 | waiting | |
| Email field optional or required | T10 | waiting | |
| Lead email recipients, developer alert email | T09 | waiting | Set in script properties only |
| Old sheet column meanings; sheet owner account | T09 | waiting | |
| Netlify plan | T01 | waiting | |
| Privacy approval, retention period, contact person | T13, launch | waiting | |
| English only | T05 | waiting | |

---

## Approvals

| What | By | Date |
| --- | --- | --- |
| Hero design file | Teja | 27 November 2026 |
| Footer design file | Teja | 27 November 2026 |
| Built hero (T03) | Teja | |
| Built footer (T04) | Teja | |
| Content, prices and claims | Client | |
| Privacy policy | Client | |
| Launch | Teja and client | |

---

## Known problems

| Found in | Problem | Status |
| --- | --- | --- |
| Design files | Not yet tested on real phones or Safari | Check in T03, T04 and T14 |

---

## Changes to the plan

| Date | Change | Why |
| --- | --- | --- |
| 28 November 2026 | Version 2.1: staging branch is `Final-production`; added rules for test-site indexing, form origin check, Netlify variables and Lighthouse on staging | Branch already exists; setup checks |
| 28 November 2026 | Task needs, reading lists and "Done when" lines corrected; script and API tests split; subsidy date checked in the browser; privacy links move to T13 | Review before first use |
