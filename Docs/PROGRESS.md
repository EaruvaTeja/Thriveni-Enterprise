# PROGRESS.md: what is done

**Version 4.0 (final), 5 December 2026.** The single place for part status. What to build is in `PLAN.md` section 24. Where work stopped is in `HANDOVER.md`.

**Status words:** `todo` not started · `doing` in progress · `partly done` finished except for items listed under "Waiting for Teja" · `done` built and checked · `merged` merged into `Final-production` by Teja · `frozen` the AI's review passed (date recorded).

**Freeze line:** every part starts "not frozen". The AI writes "frozen (AI review, date)" when its review passes.

**Rules for updating**
- The AI updates its own part in the same commit as the work. It writes the proof line: the command, its result line, and the pictures it looked at.
- "Not checked" stays with the reason written.
- Never remove a part or a line. If the plan changes, add a row under "Changes to the plan".

**Evidence at the start of v4.0:** `Final-production` at `08ce526` (pull request #40 merged). Unit tests **172 passed** (re-run). Typecheck clean. Lint 0 errors, 1 warning. Browser suite with stub fonts **191 passed, 2 failed of 193**; the two failures pass with real fonts (5 of 5 in those two files). The look checks were not re-run at the start.

---

## Overview

| Part | Work | Status | Frozen | Pull request | Branch |
| --- | --- | --- | --- | --- | --- |
| F1 | Baseline | todo | not frozen | | `task/F1-baseline` |
| F2 | Test trust | todo | not frozen | | `task/F2-test-trust` |
| F3 | Hero | merged earlier (PR #34), review todo | not frozen | #34 (earlier) | `task/F3-hero` |
| F4 | Floating buttons | merged earlier (PR #37), review todo | not frozen | #37 (earlier) | `task/F4-floating` |
| F5 | Footer | merged earlier (PRs #18, #20), review todo | not frozen | #18, #20 | `task/F5-footer` |
| F6 | Services | merged earlier (PR #35), review todo | not frozen | #21, #35 | `task/F6-services` |
| F7 | Calculator | merged earlier (PRs #22, #32), tests todo | not frozen | #22, #32 | `task/F7-calculator` |
| F8 | Pricing | merged earlier (PR #36), review todo | not frozen | #23, #36 | `task/F8-pricing` |
| F9 | About | built, not merged as final, pictures waiting | not frozen | | `task/F9-about` |
| F10 | Work | built in code, review todo | not frozen | #24 | `task/F10-work` |
| F11 | Reviews | built in code, review todo | not frozen | #24 | `task/F11-reviews` |
| F12 | FAQ | built in code, review todo | not frozen | #24 | `task/F12-faq` |
| F13 | Apps Script | built on test copy, tests todo | not frozen | #25, #27 | `task/F13-apps-script` |
| F14 | Lead form and API | merged earlier (PRs #26, #28 to #31), tests todo | not frozen | #26, #28 to #31 | `task/F14-lead-form` |
| F15 | Popup | todo | not frozen | | `task/F15-popup` |
| F16 | Final designs check | todo | not frozen | #33 (earlier) | `task/F16-final-check` |
| F17 | Contact | merged earlier (PR #40), review todo, sheet and Cloudflare waiting | not frozen | #40 | `task/F17-contact` |
| F18 | Brand and photos | todo, files waiting | not frozen | | `task/F18-brand` |
| F19 | SEO and privacy | todo | not frozen | | `task/F19-seo-privacy` |
| F20 | Quality | todo | not frozen | | `task/F20-quality` |
| F21 | Launch readiness | todo | not frozen | | `task/F21-launch` |

**Superseded records (kept for history):** earlier notes that the hero and floating buttons were "frozen" are superseded. Nothing is frozen at the start of v4.0.

---

## Parts

### F1 Baseline
- **Status:** todo. **Freeze:** not frozen.
- Proof: —
- Waiting for Teja: confirm branch protection on `main` and `Final-production`; confirm the Netlify test site opens.

### F2 Test trust
- **Status:** todo. **Freeze:** not frozen.
- Mutation checks in `CHECKS.md` section 9.2 re-run: —
- Keyboard test made exact: —
- CI proposal written in the report: —
- Proof: —

### F3 Hero
- **Status:** merged earlier (PR #34, commits `T17.1`, `T17.1` follow-up `d8a75ef`). Review todo.
- Earlier proof (4 December 2026): lint 0 errors; typecheck clean; unit 145 passed; hero look 0.00 / 0.00 / 0.00 / 0.11 %; e2e in parts 124 passed. Two tests shown to fail when the feature was broken.
- Review in F3: —
- Freeze: not frozen.
- Not checked: real phone. At 390 px the floating pill covers hero step 4; the design does the same.
- Waiting for Teja: look at the hero on a real phone.

### F4 Floating buttons
- **Status:** merged earlier (PR #37, commit history `T11.1.3`). Review todo. Teja called it finalised; the AI checks it again.
- Review in F4: —
- Freeze: not frozen.
- Waiting for Teja: look at it on a real phone.

### F5 Footer
- **Status:** merged earlier (PRs #18, #20). Review todo.
- Earlier proof: footer look check 0.00 to 0.19 % at four widths (recorded 4 December 2026).
- Review in F5: —
- Freeze: not frozen.

### F6 Services
- **Status:** merged earlier (PR #35, commit `T18.1`). Review todo. Teja said work in progress.
- Earlier proof (4 December 2026): unit 149 passed; e2e 141 passed; services look 0.00 to 0.13 %; shots 8 passed. Only the resting state was compared.
- Five states at four widths in F6: —
- Freeze: not frozen.

### F7 Calculator
- **Status:** merged earlier (PRs #22, #32). Tests to harden todo.
- Gap found in the audit: the first electricity slab is untested (mutation M11 passes). Fix in F7: —
- Freeze: not frozen.

### F8 Pricing
- **Status:** merged earlier (PR #36, commit `T19.1`). Review todo. Teja said work in progress.
- Earlier proof (5 December 2026, `38bdbe7`): unit 163 passed; e2e in parts 140 passed, 3 failed (sandbox font issue; same failures on the untouched commit).
- Review in F8: —
- Freeze: not frozen.

### F9 About
- **Status:** built, not merged as final. Teja said work in progress.
- Test to replace (requires SVG pictures): —
- Rain fix (the animation stopped for good in 3 of 40 page loads in the audit): —
- Match to `design/about.html`: —
- Pictures: **waiting for Teja.** Four photos needed; the report of F9 lists names, sizes, positions and alt texts.
- Freeze: not frozen until the pictures are in.

### F10 Work
- **Status:** built in code (PR #24). Review todo. Hidden until content.
- Review in F10: —
- Waiting for Teja: project photos and written permission.

### F11 Reviews
- **Status:** built in code (PR #24). Review todo. Hidden until permission.
- Review in F11: —
- Waiting for Teja: reviews with written permission.

### F12 FAQ
- **Status:** built in code (PR #24). Review todo. Hidden until four answers confirmed.
- Review in F12: —
- Waiting for the client: at least four answers with `confirmed: true`.

### F13 Apps Script
- **Status:** built on the test copy (PRs #25, #27). No automated test reads `apps-script/`.
- Testable logic and duplicate tests: —
- Email layout check: —
- Waiting for Teja: deploy the test copy and send one enquiry from the preview.

### F14 Lead form and API
- **Status:** merged earlier (PRs #26, #28 to #31; commits `T10.1.1` to `T10.1.7`). Quote-link default untested.
- Test enquiry recorded by Teja on 1 December 2026 (PRs #28, #31).
- Quote-link default test: —
- Failure states and focus: —
- Turnstile wiring with test keys: —

### F15 Popup
- **Status:** todo. Not built.
- Proof: —

### F16 Final designs check
- **Status:** todo. The six design files are merged (PR #33).
- Look and behaviour check for all six at four widths, all states: —

### F17 Contact
- **Status:** merged earlier (PR #40, commits `T20.1`). Review todo.
- Earlier proof (5 December 2026, after merge `4c654a4`): lint 0 errors (6 warnings); typecheck clean; unit 172 passed; e2e 192 passed, 1 failed (sandbox font issue, recorded earlier); contact look 0.08 / 0.15 % at 1440 px.
- Intended differences: PLAN section 7.3.
- Not checked: real phone, Safari, screen reader, the Netlify preview.
- Waiting for Teja: sheet test address and Cloudflare keys, set in Netlify only.

### F18 Brand and photos
- **Status:** todo. Waiting for Teja: logo, favicon and remaining photos.

### F19 SEO and privacy
- **Status:** todo. No sitemap, robots, analytics or redirects code in the repo yet.
- Waiting for the client: privacy text and retention period.

### F20 Quality
- **Status:** todo. Full checks, mutation table, keyboard pass, sideways scrolling, device list.
- Waiting for Teja: device checks (listed in the report).

### F21 Launch readiness
- **Status:** todo.
- Waiting for Teja: production variables, live script, client approval, the merge to `main`.

---

## Chosen AI model

| | |
| --- | --- |
| Model | |
| Can it see pictures? | |
| OpenCode version | |

---

## Client inputs

Status: `waiting`, `received`, `not needed`. While waiting, use the default in PLAN section 27. Never write private data here.

| Input | Needed by | Status | Confirmed value or note |
| --- | --- | --- | --- |
| About pictures (four) | F9 | waiting | Teja supplies |
| Lead service and order | F6, F14 | waiting | |
| Included items per service | F6 | waiting | |
| Quotes free? Step wording | F21 | waiting | |
| Prices, inclusions, GST | F8 | waiting | |
| Units per kW, tariff order, net metering | F7 | waiting | |
| Subsidy check and vendor registration | F7 | waiting | |
| About text, start year, project count | F9 | waiting | |
| Work and team photos, permission | F10, F18 | waiting | |
| Reviews with permission | F11 | waiting | |
| FAQ approval, response time | F12 | waiting | |
| Hours, address, areas, WhatsApp number | F17 | waiting | |
| Google Sheet link (test and live) | F17, F21 | waiting | Netlify only |
| Cloudflare Turnstile keys | F17 | waiting | Netlify only |
| Email field optional or required | F14 | waiting | |
| Lead email recipients, developer alert email | F13 | test copy uses Teja's test inbox | Script properties only |
| Old sheet column meanings; sheet owner account | F13 | waiting | |
| Netlify plan | F1 | waiting | |
| Privacy approval, retention period, contact person | F19, F21 | waiting | |
| English only | F6 | waiting | |

---

## Approvals

| What | By | Date |
| --- | --- | --- |
| Hero design file | Teja | 27 November 2026 |
| Footer design file | Teja | 27 November 2026 |
| Built footer (T4.1.4) | Teja | 29 November 2026 |
| Content, prices and claims | Client | |
| About wording | Client | |
| Privacy policy | Client | |
| Launch | Teja and client | |

---

## Known problems

| Problem | Part | Status |
| --- | --- | --- |
| Calculator first slab not pinned by a test (a 1-paisa change passes) | F7 | open |
| Quote-link default source not tested | F14 | open |
| No test reads the Apps Script (duplicate guard untested) | F13 | open |
| About picture test requires SVG (contradicts D13) | F9 | open |
| Only the hero look check runs in CI | F2, F20 | open |
| Keyboard test uses loose label matches | F2 | open |
| 28 fixed waits in browser tests | F20 | open |
| Stub fonts make 2 browser tests fail in the sandbox | F1 | passes with real fonts; confirm on GitHub |
| On a 390 px phone the floating pill covers hero step 4 (the design does the same) | F3 | decide and report |
| Pixel check for the other four service states not written | F6 | open |
| No popup | F15 | open |
| No SEO, sitemap or analytics code | F19 | open |
| About photos are SVG placeholders | F9 | open |

---

## Changes to the plan

| Date | Change | Why |
| --- | --- | --- |
| 28 November 2026 | Version 2.1 | Branch set up |
| 29 November 2026 | Version 3.0; T1 to T7 redone or repaired | Review found T1 to T7 unfinished |
| 4 December 2026 | Final designs (T16); hero follow-up (T17) | Teja's final designs |
| 5 December 2026 | **Version 4.0 (final).** T numbers become F numbers; work regrouped into 21 parts. Nothing frozen at the start; the AI freezes each part after its review. Each part is done end to end in one reply | Teja's instructions |
