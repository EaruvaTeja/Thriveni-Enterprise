# PROGRESS.md: what is done

**Version 5.0, 7 December 2026.** The single place for status. What to build is in `PLAN.md` section 24 (the F parts). Where work stands is in `HANDOVER.md`. The earlier T numbers are kept below as history.

**Status words:** `todo` not started · `doing` in progress · `partly done` waiting for something only Teja or the client can supply (say what) · `review` pushed, waiting for Teja's merge · `merged` in `Final-production` · `frozen` the AI's review passed with zero open items (date and commit recorded).

**Rules for updating**
- A part is ticked (`frozen`) only when its review in PLAN 24.0 passes with zero open items. Write the date and the commit in "Freeze record".
- Every sub-task's proof goes on its line: the command, the result line (for example "209 passed"), and the pictures that were opened and what was seen. "Not checked" stays visible with the reason.
- Findings from the test review (F2, F21) and the repo review (F22) go in "Findings" with an ID, the file and line, and an outcome. Nothing is dropped silently.
- Never remove a row. A redone sub-task gets a new ID and the old one keeps a note.
- Merged means on staging. Frozen means the AI's review passed. They are different columns.

---

## Overview: the F parts (live status)

| Part | Work | Status | Frozen | Pull request | Date | Note |
| --- | --- | --- | --- | --- | --- | --- |
| F1 | Baseline: checks run, numbers recorded, status reconciled | merged, frozen | yes | #44 (merged 7 Dec 2026) | 7 Dec 2026 | Baseline recorded on `c2a500a`. Manual items for Teja listed in F1 proof |
| F2 | Test review, code by code | review done, merged | no | #45 (`c432a51`) | 7 Dec 2026 | Unit gaps fixed; every finding has an owner in 'Part log: F2' |
| F3 | Hero | merged, frozen | **yes** | #46 (`c9a9fd0`) | 4 Dec and 6 Dec 2026; frozen 7 Dec 2026 | Review in F3 done: see 'Part log: F3' |
| F4 | Floating buttons (Contact and WhatsApp) | merged, frozen, verified | **yes** | #47 (`5be2947`) | merged 5 Dec 2026; frozen 7 Dec 2026; verified in F4 | Frozen by Teja's instruction (PLAN 16.0). Verification done: see 'Part log: F4' |
| F5 | Footer | merged, frozen | **yes** | #48 (`e010685`) | 29 Nov and 6 Dec 2026; frozen in F5 | Review done: see 'Part log: F5' |
| F6 | Services | merged, frozen | **yes** | #49 (`f410915`) | frozen in F6, 7 Dec 2026 | Review done: see 'Part log: F6' |
| F7 | Solar calculator | merged, not frozen (waiting for Teja's tariff source record, PLAN 27) | no | #50 (`99f924e`) | 8 Dec 2026 | Flags on. Slab, boundary and expiry tests added; source record in PLAN 27 |
| F8 | Pricing | merged, frozen | yes, at F8.2 (`7fe61cf`, 8 Dec 2026) | #52, #53, #55 | 8 Dec 2026 | Tabs and plan cards match the design element by element. F2-17 and F2-32 closed |
| F9 | About | done, merged, frozen | yes, in F20 (PR 58, merged into Final-production at 8e14744) | | 9 Dec 2026 | Four pictures in (JPG, via `a0b1766`). Hero sits on the page with no card. Pictures cannot be dragged (not-allowed cursor). Rain fix; design match 0.06 to 0.10% |
| F10 | Work | done, frozen while hidden | yes, in F10 | PR #59 merged | 10 Dec 2026 | Hidden until three confirmed real photos. Shown state tested with three photos; no real photos yet, so the live site stays hidden |
| F11 | Reviews | done, frozen while hidden | yes, in F11 | PR #60 merged | 10 Dec 2026 | Hidden until a review has written permission. Shown state tested; no real reviews yet |
| F12 | FAQ | done, frozen | yes, in F12 | PR #61 merged | 10 Dec 2026 | Shown on the live site: 17 answers confirmed (subsidy answer shows while the subsidy is shown). Phones show one topic control |
| F13 | Apps Script | merged, frozen | yes | PR #68 (`f13-squash`, merged by Teja) | 10 Dec 2026 | Script's decisions tested by 37 unit tests. Lead emails match the final template. Header is one small PNG (PR #67, merged). One real bug fixed (hand-typed row with no Received date now sends). Live copy still needs Teja's manual check after deploy |
| F14 | Lead form and API | merged, frozen | yes, in F14 (PR #69) | #69 (`task/F14-lead-form-v2`) | 10 Dec 2026 | Quote links tested in the browser at 1440 and 390 px; source scan; focus tests; Turnstile names checked. Fixes: About picture cursor, phone services list closes. Turnstile test keys set in Netlify by Teja |
| F15 | Popup | merged as PR #70 (`d60cda7`), frozen | yes, in F20 | `task/F15-popup` | 10 Dec 2026 | Once after 15 s of visible time; never takes focus; cancel rules; waits 5 s while a field, menu or dialog is open; one form (short variant); Add more details keeps typed values; off until `NEXT_PUBLIC_POPUP_ENABLED` is true |
| F16 | Final designs check | merged as PR #71 (`17c4e90`) | yes, in F16 | `task/F16-final-designs` | 10 Dec 2026 | 105 look checks pass at 0.3% (highest 0.19%). Hero tabs and the contact phone dropdown added as states; full browser suite 343 passed |
| F17 | Contact | done, not frozen (waiting for Teja's manual steps) | no | #72 (docs only, merged) | 10 Dec 2026 | Netlify test values set by Teja; popup and contact forms tested on the preview by Teja |
| F18 | Brand and photos | done for icons and social images (earlier set kept); About pictures shown (11 December 2026); work and reviews hidden for the first deploy | yes, in F20 (work and reviews stay hidden) | `task/F18-brand` (pull request #73) | 11 Dec 2026 | Earlier images kept at Teja's request. Photos and reviews come later; the three sections stay hidden |
| F19 | SEO and privacy | merged (PR #74), frozen | yes, in F19 (Teja's instruction) | `task/F19-seo-privacy` | 11 Dec 2026 | Privacy text approved by the client and written out in full; About pictures shown again |
| F20 | Quality | merged (PR #75) | no (see 'Part log: F20', Freeze) | `task/F20-quality` (#75) | 11 Dec 2026 | Device list for Teja in CHECKS F20. Accessibility scanner added. R6 by PR #76 (Teja). R7 and R16 accepted by Teja; R17 to F21 |
| F21 | Test review, final | parts 1, 2 and 3 merged (#77, #78, #79); no decisions pending (see 'F21 part 3') | per PLAN 24.4 | `task/F21-part-3` (#79) | | Freeze of the suite follows the gate in PLAN 24.4 |
| F22 | Repo review | complete, 0 open findings; PR #81 ready for Teja to merge | no | `task/F22-repo-review` | | |
| F23 | Launch readiness | partly done: checks run; Lighthouse performance not met (80 to 83); items waiting for Teja listed in `Docs/F23-READINESS.md` | no | `task/F23-launch-readiness` | 13 Dec 2026 | Waiting for Teja: Netlify variables, client check, real phones, Lighthouse decision, floating-button label decision, rollback read-through |
| F24 | Launch | launched 14 December 2026: PR #83 merged into `main` (merge commit `bf581eb`). Test enquiry reached the sheet and inbox; mobile and desktop look right; `/styleguide` 404; sitemap and robots.txt live. Lighthouse accepted at 80 to 83 | no | `main` | 14 Dec 2026 | Open for Teja: analytics Realtime, Search Console sitemap, old script archive after 48 hours, repo visibility decision |

**Head checked in F1:** `c2a500a` (pull request #43, the version 5 docs, merged on 7 December 2026; same tree as the passing PR head `671beaa`). **Check results recorded in F1 on `c2a500a`** (7 December 2026): lint 0 errors, 6 warnings (5 come from local sandbox files that are not in the repo, 1 is a real warning, finding R13); typecheck clean; unit 209 passed (27 files); build clean; end-to-end 270 passed; design comparison 39 passed, highest 0.19% (limit 0.3%).

---

## Freeze record

| Part | Frozen on | Commit | By | Note |
| --- | --- | --- | --- | --- |
| F4 Floating buttons | 7 December 2026 | `4c654a4` (merged) | Teja's instruction in the chat | Do not change without a new sub-task asked for by Teja |
| F1 Baseline | 7 December 2026 | `c2a500a` (the head checked; merged as `c2f4f45`) | The AI's review, zero open items of its own (open items assigned to later parts, see Findings) | Teja merged PR #44 on 7 December 2026 |

---

## Findings

Found in the reviews of 7 December 2026 (the audit in `CHECKS.md` section 11, and the review that made version 5). Each row names the part that owns the fix. Status changes only with proof.

| ID | Where | Finding | Owner | Status |
| --- | --- | --- | --- | --- |
| R1 | `lib/estimate.ts` | The first electricity slab rate is never pinned by a test: a change of 0.01 passes (mutation M11) | F7 | test closed in F2 (M11 now caught); tariff source record still open in F7 |
| R2 | `lib/quote.ts` | A quote link with no source is not tested (mutation M10) | F14 | closed in F14: M10 caught by unit tests and a source scan; every visible quote link tested in the browser at 1440 and 390 px |
| R3 | `apps-script/` | No test reads the script's duplicate guard or UUID check (mutation M12) | F13 | closed in F13: 37 tests in `tests/unit/apps-script.test.ts`; 18 of 18 guard mutations caught |
| R4 | `tests/unit/final-content.test.ts` | Requires every About picture to be an `.svg`, which contradicts D13 and will fail when Teja's photos arrive | F9 | closed: any image type allowed (F2); file-exists, JPG and 200 KB check added in F20 (`tests/unit/about-files.test.ts`, 5 tests) |
| R5 | `tests/e2e/hero-acceptance.spec.ts` | The keyboard test uses loose label matches | F3 (hero) and F20 | labels fixed in F3 (exact match); the rest of the quality list stays in F20 |
| R6 | `.github/workflows/check.yml` | The contact look check does not run in GitHub (the About look check already does) | F20 | closed by PR #76 (merged; Teja's line, `contact.spec.ts`) |
| R7 | several e2e files | 69 fixed waits (`waitForTimeout`) in 12 files, counted in F20 (the earlier count of 28 was out of date). Recounted on 13 December 2026 at `61e2650` (`grep -rho waitForTimeout`): 59 in 13 files under `tests/e2e`, 4 in 2 files under `tests/visual`. Most are animation settles (footer 18, contact 8, about rain 5). Teja accepted leaving them to F21, where each gets its own check | F21 | open, accepted by Teja (deferred to F21) |
| R8 | the whole project | No automatic accessibility scanner | F20 | closed: `@axe-core/playwright` 4.14.1 added (Teja approved); `tests/e2e/accessibility.spec.ts` scans `/`, `/privacy` and the 404 page for WCAG 2.2 AA. One finding fixed (404 number colour, now 5.4:1). Not scanned: the popup dialog and the form's error states |
| R16 | the home page | First-load JavaScript is 203 KB gzip (PLAN section 20 aim is 170 KB). Measured on `next start`, all JavaScript the page loads. Privacy page 143 KB, 404 page 203 KB | Teja | accepted by Teja for now (11 December 2026) |
| R17 | F2 list owned by F20 | F2-29 (`controls.spec` skips the missing `/styleguide` check on a 404), F2-33 (`compare.ts` compares pixel counts before sizes and waits 1000 ms) | F21 | open, not fixed in F20 |
| R9 | tests in `tests/e2e` | Sandbox stub fonts gave two false failures in the 5 December audit | F1 | closed in F1: no failure in the run on `c2a500a`. The sandbox needs its font mock; CI has network access and passed on `671beaa` |
| R13 | `components/lead/lead-form.tsx:31` (component start; the warning's own line is not confirmed, lint not run here) | ESLint warning: "Compilation Skipped: Use of incompatible library" (the form library cannot be optimised by the React Compiler). A real warning, not a sandbox one | F14 | open on purpose in F14: kept, see the F14 part log below |
| R14 | GitHub settings | The AI cannot read branch protection on `Final-production` or `main` (HTTP 403 with this session's access). Teja confirmed both are protected, 7 December 2026 | F1 (Teja) | closed by Teja's confirmation |
| R15 | Netlify test site | The AI cannot open the Netlify test site. Teja confirmed the test environment variables are set in Netlify and the preview link appears on the pull request, 7 December 2026 | F1 (Teja) | closed by Teja's confirmation |
| R10 | `tests/` helpers | `same()` and `expectSameLook()` are hard to read; the rule to keep them is CHECKS 5 | F2 | closed in F2: the helpers stay and CHECKS 5 is the rule |
| R11 | `README.md` | Shows the calculator and the government panel as hidden. Updated in the version 5 docs pull request | v5 docs | closed in version 5 docs |
| R12 | `Docs/*.md` | Version 4 documents dropped about 3,700 lines of rules and history. Restored in version 5 (DOCS-REVIEW-V5.md) | v5 docs | closed in version 5 docs |

---

## Earlier overview (T numbers, history)

| Part | Work | Status | Pull request | Date done | Note |
| --- | --- | --- | --- | --- | --- |
| T0.1 | Repo and tools | todo | | | |
| T0.2 | Client answers | todo | | | |
| T1.1 | Styling, fonts and clean-up | todo | | | |
| T1.2 | Automatic checks | todo | | | |
| T2.1 | Controls and layout | todo | | | |
| T3.1 | Page, drawing and map | todo | | | |
| T3.2 | Behaviour | todo | | | |
| T3.3 | Match and approval | todo | | | |
| T4.1 | Footer (rebuild by porting) | todo | | | |
| T4.2 | Sections, header and links | todo | | | |
| T5.1 | Services section | todo | | | |
| T6.1 | Rules and inputs | done | | | |
| T6.2 | Look | done | | | |
| T7.1 | Pricing section | todo | | | |
| T8.1 | Content sections | todo | | | |
| T9.1 | New script on a test sheet | done on test copy; email layout to re-look | | | |
| T10.1 | Form and API | done (T10.1.5 reported by Teja on 1 December 2026) | | | |
| T11.1 | Popup and buttons | in progress (vertical floating icon refinement; popup tasks remain open) | | | |
| T12.1 | Brand and images | todo | | | |
| T13.1 | SEO and privacy | todo | | | |
| T14.1 | Testing and fixes | todo | | | |
| T15.1 | Launch and handover | todo | | | |

**Finished before version 3.0 (kept):** hero and footer designs approved (27 November 2026); tag `v1-legacy` and `Final-production` set up; no secrets found in the new code (review, 28 November 2026).

---

---

## Part log: F1 (7 December 2026)

| Sub-task | What was done | Proof |
| --- | --- | --- |
| F1.1 | Installed exact dependencies (`npm ci`). Ran every check on `c2a500a` | lint: 0 errors, 6 warnings (see R13 and the sandbox note). typecheck: exit 0. unit: 27 files, 209 passed. build: exit 0. end-to-end: 270 passed (14.0 min). design comparison: 39 passed, highest 0.19% (limit 0.3%). Full output kept in the sandbox log, not committed |
| F1.2 | Scanned all 174 tracked files: `.env` files, script URLs, sheet IDs, key and token patterns, Turnstile secret values, e-mail and phone patterns, `.env.example` contents, Apps Script constants | Tracked `.env` file: only `.env.example`, with names only after `=`. No script URL, sheet ID, key or token found. Keys are read from Script Properties and the environment. The only e-mail and phone are the business contact (public on the site by design, `content/site.ts`). Test e-mails and the test secret are made up. Result: none found |
| F1.3 | Reconciled the F table with the merge history (`git log --merges`): PRs #18 to #43 | Corrected dates in the F table: hero #39 on 6 Dec; floating buttons #37 on 5 Dec; services #35 on 5 Dec; footer #41 on 6 Dec; final designs #33 on 4 Dec; work, reviews and FAQ #24 on 1 Dec. Status words unchanged otherwise |
| F1.4 | Read the GitHub check on the head | `c2a500a` has no check run, because `check.yml` runs on pull requests only. Its tree is identical to `671beaa` (`git diff` empty). CI run 47770481186 on `671beaa`: `success` |

**F1 manual for Teja** (the AI cannot do these):
- Confirm branch protection on `main` and `Final-production` (DEVELOPER 4). The AI got HTTP 403 when it tried to read it.
- Open the Netlify test site for `Final-production` and say it loads.

**F1 findings handed to later parts:** R13 (lead form warning, F14). R1 to R8 and R10 stay with F2, F7, F9, F13, F14 and F20 as recorded above.

---

## Sub-tasks (earlier numbering T: history)

The sub-tasks below use the earlier T numbers. Their ticks are as recorded at the time; the F table above is the live status. Appendix C in `PLAN.md` holds the earlier list.


### T0 Setup

#### T0.1 Repo and tools

- [ ] **T0.1.1** (Teja) Add the version 3.0 files
  - Proof:
- [ ] **T0.1.2** (Teja) Protect `main` and `Final-production`
  - Proof:
- [ ] **T0.1.3** (Teja) Test site on Netlify
  - Proof:
- [ ] **T0.1.4** (Teja) OpenCode safety
  - Proof:
- [ ] **T0.1.5** (Teja) Choose the model
  - Proof:

#### T0.2 Client answers

- [ ] **T0.2.1** (Teja) Send the client questions
  - Proof:

### T1 Foundation repair

#### T1.1 Styling, fonts and clean-up

- [x] **T1.1.1** Connect Tailwind
  - Proof: `npm run lint` exit 0; `npm run typecheck` exit 0; `npm run build` passes (webpack, sandbox font stand-in; Google Fonts not reachable here). Built CSS `.next/static/css/6ad96faf2988c93e.css` = 34,581 bytes (over 20 KB). Body background rgb(235, 238, 232) = `--bg`. Pictures opened at 1440 and 390 px: styled, old hero (not yet ported). Not checked: 1024 and 320 px pictures, `npm test`, `npm run e2e`, `npm run shots` (not available yet, from T1.2.1 to T1.2.3).
- [x] **T1.1.2** Fonts and base styles
  - Proof: `npm run lint` exit 0; `npm run typecheck` exit 0; `npm run build` passes (webpack, local font stand-in). In Chromium at 1440 px: h1 computed as Bricolage Grotesque, body and paragraph as Instrument Sans, `.font-mono` as IBM Plex Mono; all three font files loaded. Picture opened at 1440: headline now in Bricolage. Not checked: 390, 1024, 320 px pictures; `npm test`, `e2e`, `shots` not available yet.
- [x] **T1.1.3** Clean the repo
  - Proof: `git ls-files | grep -i tsbuildinfo` prints nothing (exit 1, none tracked). `.env.example` holds six names, each with nothing after `=`; `grep -E "=.+" .env.example` prints nothing. `.gitignore` adds `*.tsbuildinfo` and `proof/`. Lint exit 0; typecheck exit 0; build passes. No visible change, so no pictures. Not available yet: `npm test`, `e2e`, `shots`.
- [x] **T1.1.4** Update packages
  - Proof: CHECKS 3 run in order; `package.json` shows react and react-dom 19.3.1, vitest 5.1.2, @playwright/test 1.63.0, tailwindcss and @tailwindcss/postcss 4.3.5, postcss 8.5.34, eslint 9.39.5, @types/node 24.19.4, @types/react 19.3.3, @types/react-dom 19.3.0. `npm run lint` exit 0; `npm run typecheck` exit 0; `npm run test` exit 0: "Test Files 5 passed (5)", "Tests 13 passed (13)"; `npm run build` exit 0. `npm audit`: 0 vulnerabilities (0 high, 0 critical). No visible change, so no pictures. Not available yet: `npm run e2e`, `shots`. Playwright newer than 1.63.0 and ESLint 9 major changes not touched (need Teja's approval).

#### T1.2 Automatic checks

- [x] **T1.2.1** Guard the design files
  - Proof: `npm run test` exit 0: "Test Files 6 passed (6)", "Tests 15 passed (15)" (13 existing and 2 new design checks). Hashes of `design/hero.html` and `design/footer.html` checked against the fingerprints in the test: both match. Rehearsal in a throwaway copy (not the repo): one added space in `design/hero.html` makes "design/hero.html is unchanged" fail ("Tests 1 failed | 14 passed"). Lint exit 0; typecheck exit 0; build exit 0. Teja confirmed in chat (29 November, 10:05 IST) that the test fails with a space added anywhere in `design/hero.html`; he approved this. Claude also tested in a throwaway copy with one space at the start, middle and end of `design/hero.html`: each gives "Tests 1 failed | 14 passed (15)".
- [x] **T1.2.2** Browser checks
  - Proof: `playwright.config.ts` and `tests/e2e/smoke.spec.ts` (4 widths) added; `e2e` script is `playwright test tests/e2e`. Result: 4 passed (6.0s) against a webpack build with the local font stand-in. Lint exit 0; typecheck exit 0; test exit 0 ("Tests 15 passed (15)"). Rehearsal in a throwaway copy: PostCSS config moved away and rebuilt: "4 failed" (`position` "static", expected "absolute"). **Sandbox limits, not in the repo:** `npm run e2e` as written fails here because its build uses Turbopack, which cannot use the font stand-in; the same specs were run with the server started from a webpack build. The `npx playwright install chromium` step was not run: the sandbox browser already matches 1.63.0. Teja confirmed in chat (29 November, 10:20 IST) that he renamed `postcss.config.mjs`, saw the 4 tests fail, and renamed it back.
- [x] **T1.2.3** Pictures command
  - Proof: `npm run shots` (sandbox: same specs run against a webpack build, as in T1.2.2): "8 passed (17.0s)"; 16 pictures in `proof/` (home and styleguide at 1440, 1024, 390, 320; first screen and full page). Opened: home 1440, 1024, 390 and 320 first screen; home 390 full page. Seen: fonts, background and layout match the earlier checks; at 320 px the header button "Get a quote" wraps to two lines and the hero buttons stack; at 390 px the section label "Construction" sits at the screen edge with no 16 px gutter, and the tabs are cut off on the right. These come from the old page code and are fixed in later parts (T2 to T5). Not opened: styleguide pictures and the 1024 and 320 full pages. Lint exit 0; typecheck exit 0; test exit 0 ("Tests 15 passed (15)"). Not available yet: `npm run compare`.
- [x] **T1.2.4** Design comparison
  - Proof: `tests/visual/compare.ts`, `hero.spec.ts`, `footer.spec.ts` and the `compare` script added. Run through the sandbox config (webpack build; `npm run compare` itself is not runnable here, see T1.2.2): "8 failed", as expected until T3 and T4. Hero: "hero-1440: 19.88% different", "hero-1024: 20.01%", "hero-390: 34.03%", "hero-320: 35.88%" (limit 0.3%). Footer: "the page needs an element with id site-footer" (no footer id yet). Hero soft failures also show shapes and visible links differing. Pictures: 12 hero files in `proof/compare/`. Opened `hero-1440-3-difference`: red marks the missing drawing, map, sun and tabs, and the doubled headline and buttons from the old hero. Lint exit 0; typecheck exit 0; test exit 0 ("Tests 15 passed (15)"). Not checked: the footer pictures (saved only once the footer id exists, T4.1.1).
- [ ] **T1.2.5** Robot check on GitHub
  - Proof: `.github/workflows/check.yml` added exactly as CHECKS 9. YAML parses (`on` pull_request to Final-production and main; steps lint, typecheck, test, playwright install, e2e, artifact upload). **Not checked by Claude:** the job itself has not run (it runs only on a pull request, and GitHub is not reachable from here). **Waiting for Teja (DEVELOPER 4.2 and 8):** open the pull request from this branch into `Final-production`, wait for the `check` job, then add it as a required check on `Final-production` only, and confirm here. Box stays unticked until then.

### T2 Design system repair

#### T2.1 Controls and layout

- [x] **T2.1.1** Buttons and links
  - Proof: `asChild` removed everywhere (`grep -rn asChild app components lib` prints nothing). `buttonVariants` exported; five links converted (404, services x2, calculator, pricing); hero CTAs and header buttons no longer wrap a button in a link. `tests/e2e/controls.spec.ts` added from CHECKS 8. Before the fix, the test failed on `/` with 4 nested pairs: "Call us", "Get a quote", "Get a free quote", "WhatsApp us". After: `npm run e2e` (sandbox config, webpack build) "6 passed (7.0s)" (controls on `/` and `/styleguide`, smoke at 4 widths). Edge clicks checked by hand in Chromium, a point 3 px inside each edge of every visible button: 18 of 18 at 1440 px, 17 of 17 at 390 px. Header at 390 px: "Call us" hidden; at 1440 px both header buttons visible. Pictures regenerated; opened 390 and 1440 first screens: look unchanged. Lint exit 0; typecheck exit 0; test exit 0 ("Tests 15 passed (15)"). Not checked: keyboard focus on each button by hand; real touch devices.
- [x] **T2.1.2** Type and section layout
  - Proof: `/styleguide` type samples now use the section 6.3 values: h1 `clamp(3.4rem, 8.6vw, 7.6rem)` / 0.93 / -0.05em; h2 `clamp(2.4rem, 5vw, 4.25rem)` / 1 / -0.04em; h3 `clamp(1.5rem, 2.4vw, 2rem)` 600 / 1.15 / -0.02em; body 1.0625rem / 1.55, under 65 characters; small .9rem; mono .75rem and 1.5rem with tabular figures. Section component already matches 6.4 (h2 left, supporting line beside on desktop, 1 px rule, paper or bg tone, padding clamp). `npm run shots`: "8 passed (18.1s)" (sandbox config, webpack build); opened styleguide at 1440 (first screen), 1024 (first screen), 390 (full page) and 320 (first screen): sizes and weights match the table. No all-capital labels in the samples. Lint exit 0; typecheck exit 0. Not checked: hover on headings; sample text is temporary styleguide copy.
- [x] **T2.1.3** Controls
  - Proof: lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; vitest 15 passed; e2e 6 passed (controls + smoke); shots 8 passed. Keyboard: tab and input show a 2 px ink outline / ink border with 2 px ring. Tab press target: 4 px above and below the pill hit, 6 px outside misses (44 px target). Ripple appears on press and is removed after 650 ms; reduced motion gives 0.00001 s. JavaScript off: tabs and fonts render; no sideways scroll at 390 px. Tabs wrap inside their card at 390 px (was 593 px wide). Pictures at 1440, 1024, 390, 320: first screens and the 390 full page opened; the 1440/1024/320 controls section was not opened. Not checked: a real phone; hover states by hand.

### T3 Hero (rebuild by porting)

#### T3.1 Page, drawing and map

- [x] **T3.1.1** Markup and styles
  - Proof: lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 15 passed; e2e 6 passed; shots 8 passed. Hero markup and classes copied from the design; CSS in `components/hero/hero.css`, scoped with `:where(.hero)`. Compare (hero, sandbox config): 1440 6.45%, 1024 5.00%, 390 6.18%, 320 5.52% (limit 0.3%). Drawing, map and Pause are still empty, so these are expected until T3.1.2, T3.1.3 and T3.2. Side by side with the design: headline, text, buttons, call box, tabs and steps match at 1440, 1024, 390, 320 (pictures opened). JavaScript off: headline and tabs render, no sideways scroll. Not checked: keyboard use of tabs and Copy (no behaviour yet, T3.2); reduced motion shows "Pause" where the design shows "Play" (T3.2.2).
- Note for Teja: `components/layout/header.tsx` is removed; the nav now sits inside the hero as the design has it (plan 8.2). `Work` is not in the nav (F9). The services drawing is removed until T5.1.2.
- [x] **T3.1.2** House drawing
  - Proof: `lib/iso.ts` `buildHouse()` ports the design's drawing script (six layers, 104 shapes; the design has the same count). Server-rendered in `components/hero/house-drawing.tsx`. lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 21 passed (9 iso tests, including the counts and states); e2e 6 passed; shots 8 passed. `#house` shape count in the browser: built 104, design 104 (no difference in the comparison). JavaScript off: 104 shapes and 6 layers present. Compare (hero, after rebuild): 1440 1.01%, 1024 1.07%, 390 1.58%, 320 1.64%, limit 0.3%. The rest is the contour map and the Pause/Play control (T3.1.3, T3.2.2). Pictures opened at 1440 (built and difference): the house, labels and sun match the design. Not checked: 390 and 320 drawing pictures; the drawing's hover and click (T3.2).
- [x] **T3.1.3** Contour map
  - Proof: `lib/contour.ts` (the design's line code, checked line by line) rendered server-side in `components/hero/contour-map.tsx`, with the design's filter. Eraser: `buildEraser()` (103 shapes, no hit circle) in `components/hero/house-drawing.tsx`. Cut-outs and Pause placement in `components/hero/map-cuts.tsx` (client, as plan section 5 lists). lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 23 passed (contour: 15 paths, 3 labels; eraser: 103 shapes); e2e 6 passed; shots 8 passed. Compare (hero, after rebuild): 1440 0.02%, 1024 0.03%, 390 0.17%, 320 0.19%, limit 0.3%. The shape counts for `#house`, `#eraser`, `#map` labels and `#map` lines match the design. The only remaining control difference is "Play" (design, reduced motion) vs "Pause" (T3.2.2). Pictures opened at 1440 and 390 (difference): the lines and cut-outs match, and the lines do not cross the drawing or controls. JavaScript off: 15 contour paths and 3 labels show; the eraser stays hidden. Not checked: 1024 and 320 difference pictures; hover and resize by hand.

#### T3.2 Behaviour

- [x] **T3.2.1** Choosing a layer
  - Proof: `components/hero/hero-motion.tsx` (client) ports the design's pick() and its tab, layer and sun listeners and timers; it moves and highlights the server-rendered drawing. lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 23 passed; e2e 13 passed (smoke and controls 6, new `tests/e2e/hero.spec.ts` 7: start, tab click, tab hover, tab focus, sun, auto-cycle stop, Solar lift); shots 8 passed. Mutation check: with the rule "a visitor's choice stops the cycle" removed, the auto-cycle test fails; file restored, rebuilt. Compare (hero): 1440 0.02%, 1024 0.03%, 390 0.17%, 320 0.19%; the only difference is Play/Pause (T3.2.2). Intentional change from the design: the 450 ms start is skipped when the visitor chose first (the design would overwrite the choice). Not checked by hand: the tab row with a keyboard on a phone; reduced motion (T3.2.2).
- [x] **T3.2.2** Pause and steps
  - Proof: `components/hero/hero-motion.tsx` (client) adds Pause/Play under the drawing, the step line and the reduced-motion start, in the design's own timings (cycle 5.2 s, steps 2.6 s, start 450 ms; none under reduced motion). Pause stops the layer cycle, the bobbing and the steps; the choice of layer stays. The step line holds while a step is hovered. Bobbing and timers stop while the tab is hidden or the hero is off screen (fix F8). Placement of Pause follows the cut-out through the `hero:layout` event. lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 23 passed; e2e 24 passed (includes new `tests/e2e/hero.spec.ts` tests: Pause/Play with Enter from the keyboard, the step line moves and holds on hover, reduced motion starts on Play with no cycle); compare (hero, after rebuild): 1440 0.00%, 1024 0.00%, 390 0.10%, 320 0.11%, limit 0.3%. The "Play" difference from T3.2.1 is gone. Picture opened at 390 (difference): no red marks on the drawing, the Play label or the steps. Not checked by hand: a real keyboard pass on a phone, JavaScript off (Pause needs JavaScript), and reduced motion in a real operating-system setting (the test sets it in the browser).
- [x] **T3.2.3** Header, ring and call box
  - Proof: `components/hero/hero-header.tsx` (client) ports the pill's sliding highlight, the menu (burger, sheet, Escape, a tap outside, a link closes it), the press ripple on buttons, tabs and pill links, and Copy → "Copied" for 1600 ms. `components/effects/click-ring.tsx` (client) was initially the time-driven ring of plus signs (420 ms to radius 200); T21 later restored the approved 25-frame HTML sequence, and it is not shown under reduced motion. The call box is server-rendered with the tel link (`data-fix`). A menu link now goes to its section and does not force focus back to the button; Escape still returns focus to the button. lint 0 errors (4 warnings only in untracked sandbox configs); typecheck passes; build passes; vitest 23 passed; e2e 24 passed (new `tests/e2e/header.spec.ts`: 8 tests for the menu, Escape, tap outside, pill slide, Copy with clipboard, ripple removed, ring pixels on press, call box link). Failure shown: before the fix, the menu test failed with "toBeFocused … Received: inactive" (focus was on the body after a link). Compare (hero): as T3.2.2. Not checked by hand: the sticky header and current-section marker (plan 8.2, F11) are not part of this sub-task and are still open (see the table at the end of this file); a real phone's touch ripple; JavaScript off (menu and Copy need JavaScript).

#### T3.3 Match and approval

- [x] **T3.3.1** Fixes and full match
  - Proof (CI, run 46274478265 on commit f3f93ae, passed): hero compare 1440 0.00%, 1024 0.00%, 390 0.10%, 320 0.11% (limit 0.3%); e2e 27 passed; vitest 23 passed; lint and typecheck 0. What failed in CI and why: the first CI runs failed at 1.56% to 6.05%. Temporary diagnostics in CI (since removed) showed the text over the background map was anti-aliased differently on the built page than on the design file; the headline, the drawing, the map data and filter, the cut-outs, the boxes and the fonts matched. Test-browser flags (`--disable-lcd-text`, `--force-color-profile=srgb`, `--font-render-hinting=none`) in `playwright.config.ts` fixed it. My earlier theory (Turbopack font names) was wrong for CI and was not the cause; the webpack build change was kept as Teja chose it. `playwright.config.ts` is on the protected list in AGENTS.md; this change was made on Teja's instruction (attached fix, "try this once"). Not checked by hand: the look of the page on a real phone.
  - Proof (CI fix, 29 November, after the first CI run failed): the GitHub check failed the hero compare at 1440 1.56%, 1024 2.06%, 390 4.28%, 320 6.05% (limit 0.3%). Cause: CI used the Turbopack build (Next default). Turbopack names the built page's fonts differently from the design (checked: `bricolage` against `"Bricolage Grotesque"` under Turbopack; `"Bricolage Grotesque"` under webpack), so the design page fell back to a system font. Fix: `package.json` build is `next build --webpack`, the build CHECKS 10 was written for (Teja chose this in chat). After the fix: compare (hero, webpack build) 1440 0.00%, 1024 0.00%, 390 0.10%, 320 0.11%; lint 0; typecheck 0; vitest 23 passed; e2e 27 passed. Not checked: the GitHub run for this commit (to be seen in the PR check).
  - Proof: F1 (WhatsApp link), F2 (#contact), F5 (label halo), F6 (≤360 px sizes), F13 (`data-fix` on the number) were already in the code; checked in `hero.tsx` and `hero.css`. Added the line `- run: npx playwright test tests/visual/hero.spec.ts` under `npm run e2e` in `.github/workflows/check.yml` (CHECKS 9). New `tests/e2e/hero-acceptance.spec.ts` (3 tests): headline, drawing and tabs with JavaScript off; keyboard Tab reaches "Get a quote", Solar, Accounts, Pause and Copy; no console errors or page errors. lint exit 0; typecheck exit 0; vitest 23 passed; e2e 27 passed; compare (hero, same build): 1440 0.00%, 1024 0.00%, 390 0.10%, 320 0.11% (limit 0.3%, all four passed). Pictures opened: 1440 difference is grey with no red marks. 320 difference has two small red marks: on the phone number in the call box and on the step 4 circle; both are under the limit and are listed below. No visible code changed in this sub-task, so `npm run shots` was not run. `git diff --stat ce24af7 -- design tests playwright.config.ts .github`: only `.github/workflows/check.yml` (+1 line). Section 9.7, line by line: compare passes (above); look the same as the design: yes at 1440 and 390, two small marks at 320 (see above); JavaScript off: headline and tabs render, no sideways scroll (test); Solar, not Websites (test in `hero.spec.ts`); keyboard reaches tabs, Pause, links and Copy (test); no sideways scroll at 1440/1024/390/320 (`smoke.spec.ts`); Pause stops cycle, bobbing and steps, reduced motion starts on Play (`hero.spec.ts`); no text hidden behind the drawing or strip (pictures at 1440 and 320: none seen); no console errors (test). **Not proved yet:** "moving and hover behaviour matches the design, checked by eye, side by side" — still pictures cannot show motion; hover is tested, the look in motion needs Teja's eyes on the preview (T3.3.2). Not checked by hand: real phone, real keyboard use, reduced motion in a real system setting. Mutation check for the new tests: not run; the header menu test was seen failing earlier (see T3.2.3). Two small residual marks at 320 px: not fixed; Teja to decide whether they are acceptable. F11 (sticky header, plan 8.2) is not in T3.3.1's list and is not built.
- [x] **T3.3.2** (Teja) Approve the hero
  - Proof: Teja said in this chat, 29 November 2026 at 18:58 IST, after comparing the preview: "good progress approve T3.3.2". Taken as the hero approval. The plan asks for the words "hero approved", so tell me if the record should use those exact words. His approval also covers the by-eye motion and hover check left open in T3.3.1.

### T4 Footer and page frame

#### T4.1 Footer (rebuild by porting)

- [x] **T4.1.1** Footer layout
  - Proof: commit `3bc68cd`. Footer outside `<main>`, id `site-footer`, Work link not rendered, year from build date. Upper part (brand, tagline, links, copyright) checked against `design/footer.html` at 1440, 1024, 390 and 320 px: same positions; only text anti-aliasing differs.
- [ ] **T4.1.2** Character wordmark
  - Proof: commit `50245f7`. Wordmark ported from the design script. Pictures opened: 1024 and 1440 (word reads "Thriveni", matches the design), 390 (word shape matches; 1px offset, see T4.1.3). Hover rules are tested by `tests/e2e/footer.spec.ts` (2 passed). Not opened: 320 picture after the port.
- [ ] **T4.1.3** Ring and full match
  - Proof: commit `9e75757`. Ring uses `ClickRing` with `id` and `area` props. `tests/e2e/footer.spec.ts` 2 passed; full e2e 29 passed; hero compare 0.00 / 0.00 / 0.10 / 0.11%. **Footer compare NOT passing**: 1440 5.16%, 1024 0.53%, 390 6.95%, 320 7.90% (limit 0.3%). Cause: the footer starts at a fractional page position (e.g. 4277.41 px at 1024), because the hero's content heights are fractional (`header#home`, `.mapbox`, `.dock`, `#steps`). Chrome then snaps the links, copyright and wordmark one pixel differently from the design page. Fix needs a decision on the hero's typography (approved at T3.3.2). Footer compare line not yet in `check.yml`.
- [x] **T4.1.4** (Teja) Approve the footer
  - Proof: Teja said "approved" in this chat (29 November 2026, after merging PR #18). He accepts the footer with the known footer-compare gap recorded under T4.1.3.

#### T4.2 Sections, header and links

- [x] **T4.2.1** Section list and 404
  - Proof: `tests/e2e/sections.spec.ts` (3 tests) and full e2e 32 passed (sandbox, rebuilt first). Header, menu and footer `#` links all resolve to sections; `/this-page-does-not-exist` returns 404 and shows "This page has moved." with Home, Services and Contact. `content/site.ts` has `SECTIONS`; About and Contact added (heading only; Contact has Call and WhatsApp). Tones per 8.1: Services and Pricing changed to paper. Hero compare 0.00 / 0.00 / 0.10 / 0.11%. Footer compare now 0.00% at 1440, 0.01% at 1024, 6.95% at 390, 8.53% at 320 (still failing at 390 and 320; the fractional offset moved with the new sections). Not checked: pictures of the new About and Contact sections.
- [x] **T4.2.2** Sticky header
  - Proof: `tests/e2e/sticky-header.spec.ts` (4 tests) and full e2e 36 passed after a rebuild. Bar is fixed after the hero's top leaves by 160 px, hides going down, shows going up, marks the section in view (aria-current), skip link is first in tab order and goes to #main. Hero compare 0.00 / 0.00 / 0.10 / 0.11%. Footer compare unchanged: 0.00 / 0.01 / 6.95 / 8.53%. Not done: the header on /privacy and the 404 page (plan 19.4): the header styles are scoped under .hero and need their own styling; to be decided.
- [x] **T4.2.3** Mobile menu
  - Proof: `tests/e2e/mobile-menu.spec.ts` (3 tests) and full e2e 39 passed after a rebuild. Link closes the menu, focus goes back to the burger and the page stays at the section; Escape closes and returns focus; a tap outside closes. Not checked on a real phone.
- [x] **T4.2.4** Quote links
  - Proof: `tests/e2e/links.spec.ts` (CHECKS 8) and `tests/e2e/quote.spec.ts` (2 tests). Full e2e 42 passed after a rebuild. Every quote link (services, pricing, calculator, header, hero) is `href="#contact"` with data attributes; no address contains `#contact?`. `lib/quote.ts` saves the values in sessionStorage `te.quote.v1` and sends `te:prefill`. Hero links use service `other`. Hero compare 0.00 / 0.00 / 0.10 / 0.11%.

### T5 Services

#### T5.1 Services section

- [x] **T5.1.1** One service list
  - Proof: `content/services.ts` is the only list. Hero tabs and description, hero motion, pricing tabs, styleguide and the drawing labels read it (`serviceByIsoKey`). Grep for service names in components finds no second list. Unit tests 23 passed; full e2e 42 passed; hero compare 0.00 / 0.00 / 0.10 / 0.11%.
- [x] **T5.1.2** Drawing for one service
  - Proof: `lib/iso.ts` `layerNodes`, `nodesBounds` (unit `tests/unit/layer.test.ts`, 6 passed). `tests/e2e/ids.spec.ts` (2 passed) and `tests/e2e/services.spec.ts` (2 passed: phone rows each show a drawing; desktop shows one). Full e2e 46 passed; unit 29 passed; hero compare 0.00 / 0.00 / 0.10 / 0.11%. Pictures in `proof/services-*.png`: 1440 and 390 opened and checked (desktop panel shows one layer with leader labels; phone rows each have a drawing). 1024 and 320 pictures made but not opened yet.
- [x] **T5.1.3** Rows and links
  - Proof: `tests/e2e/services.spec.ts` (4 new tests): "See prices" opens the Websites tab; "Ask about this" saves `accounts` in `te.quote.v1`; Solar's "Estimate your savings" goes to #calculator (only Solar has it); focus on a row's link shows that row's drawing on desktop. Full e2e 50 passed; unit 29 passed; hero compare 0.00 / 0.00 / 0.10 / 0.11%. Not checked: keyboard focus was set in code, not with the Tab key; tabbing by hand is still to do.

### T6 Solar calculator

#### T6.1 Rules and inputs

- [x] **T6.1.1** Settings and sums
  - Proof: unit 39 passed (all 8 rows of 11.6 with `it.each`, bill examples 300/1000/1790/3640, ₹10 rounding, subsidy date either side of midnight). Typecheck and lint clean. e2e `calculator.spec.ts` 1 passed with the flags false; with `tariffVerified` forced true the same test fails, then restored and passes again.
- [x] **T6.1.2** Inputs
  - Proof: e2e `calculator.spec.ts` 4 passed (flags off: no bill input, no savings, no subsidy; typing 300 gives 300 and the slider and "Suggested size: 3 kW" follow; 5 limited to 50 when the box is left; no hydration error). Break check: with the tariff flag forced true and the per-key clamp put back, 3 of 4 fail, then restored. Full e2e 54 passed. Typecheck, lint (own files) clean; unit 39 passed. Date rule proved in unit tests on both sides of midnight; the browser date path is not seen end to end because the subsidy flag is off.

#### T6.2 Look

- [x] **T6.2.1** Layout and messages
  - Proof: pictures at 1440, 1024, 390 and 320 px opened (`proof/calculator-*.png`): inputs left, results with dashed leaders right; phone shows inputs, then results. At 320 the value wraps inside its row (fixed in this sub-task). Tab order checked by script: units, slider, smaller, larger, quote link. Focus ring look not checked by hand. e2e `calculator.spec.ts` 8 passed (no eyebrow label, figures, quote link data, phone order, size buttons by keyboard). Messages 11.5 match the plan text.
- [x] **T6.2.2** Roof drawing
  - Proof: `roofPanelCount` = round(kW × 2), at most 20; `buildSolarRoof` draws exactly that many panels (unit `roof.test.ts`, 6 passed; break check with round(kW) fails). Pictures opened: 1440, 1024, 390, 320 at 3 kW (6 panels, below the results on phones); 1440 at 10 kW (20 panels, caption "20 panels"). e2e roof test follows the size (6 → 7 panels). Full e2e 59 passed; unit 45 passed; typecheck and lint clean.

- [x] **T6.2.3** Balanced layout
  - Proof: calculator grid stretches the input card to the results column height (`items-stretch`), the card is a flex column, the size row sits at its bottom and the inputs are centred in the free height (`components/sections/calculator.tsx`). Before and after pictures at 1440 opened: the old card ended about 200 px above the results and left a gap below it; now the card fills the column. Pictures at 1024 and 320 opened: 1024 balanced; 320 unchanged (single column, card not stretched). `npx playwright test tests/e2e/calculator.spec.ts` 9 passed; unit 125 passed; typecheck clean; lint 0 errors. Not checked: a real iPhone or Safari.

### T7 Pricing

#### T7.1 Pricing section

- [x] **T7.1.1** Honest data
  - Proof: unit `pricing.test.ts` 8 passed (plan names per service match plan 12; no price, inclusion, exclusion or "popular" on an unconfirmed plan; price rule needs price and GST; break check with the rule forced true fails 3 tests). e2e `pricing.spec.ts` 6 passed (each tab: its plan names, one "Get a quote", no "Popular", no ₹; keyboard opens a tab). Pictures at 1440, 1024, 390, 320 opened. Full e2e 65 passed.
- [x] **T7.1.2** Quote sheet
  - Proof: `QuoteSheet` shows only plans that pass `canShowPrice`; live site shows no sheet (e2e, and break check: treating all plans as confirmed fails it). Styleguide sample with plainly fake figures (₹1,000 / 2,000 / 3,000, labelled "not prices"): table at 1440 and 1024, stacked blocks at 390 and 320; pictures opened at all four widths. e2e `quote-sheet.spec.ts` 3 passed (desktop table and link data, phone blocks, live site). Full e2e 68 passed.
- [x] **T7.1.3** Tabs and links
  - Proof: tabs come from the one service list (`SERVICES`). "See prices" opens the matching tab (e2e services, mouse and keyboard). "Get a quote" on a tab and "Get this quote" in the sheet carry data-quote, service, source pricing and a message; a click saves them (e2e: tab Accounts saves `{service:'accounts', message:'Pricing: Accounts', source:'pricing'}`; break check with the source changed fails). Keyboard: tabs open with Enter (e2e). No new pictures: no visible change in this sub-task. Full e2e 69 passed; unit 51 passed; typecheck and lint clean.

### T8 Work, About, Reviews, FAQ

#### T8.1 Content sections

- [x] **T8.1.1** Work
  - Proof: live site has no Work section (e2e; break check with three photos added makes it fail). `/styleguide` placeholder grid: 4 placeholder boxes, filter pills (two services), lightbox opens, arrows move (1 of 4 → 2 of 4 → 1 of 4), Escape closes (e2e work 3 passed). Unit `work.test.ts` 3 passed (three confirmed photos needed; unconfirmed and file-less photos do not count). Pictures opened at 1440, 1024, 390, 320. Full e2e 72 passed; unit 54 passed; typecheck and lint clean.
- [x] **T8.1.2** About
  - Proof: `tests/e2e/about.spec.ts` 3 passed (heading and draft text shown, no CONFIRM text, no image, no numbers, no leader-line facts, phone no horizontal scroll). `tests/unit/about.test.ts` 3 passed (facts shown only when verified, blank ones dropped, at most three). Break check: a verified fact makes the no-facts test fail (1 failed), restored (3 passed). Pictures opened at 1440 and 390. Full e2e 75 passed; unit 57 passed; typecheck and lint clean. Draft copy is shown per plan 27 default (no numbers) and needs Teja's approval.
- [x] **T8.1.3** Reviews
  - Proof: `tests/unit/reviews.test.ts` 4 passed (no review without written permission or with blank fields; at most three; hidden when none). `tests/e2e/reviews.spec.ts` 2 passed (live site has no Reviews section; /styleguide shows three ruled sample quotes, no carousel). Break check: one review with permission makes the live-site test fail (1 failed), restored. Pictures opened at 1440 and 390. Full e2e and unit run recorded in the commit.
- [x] **T8.1.4** FAQ
  - Proof: `tests/unit/faq.test.ts` 4 passed (hidden with no confirmed answers; needs four; only confirmed answers; subsidy answer hidden unless its flag is on). `tests/e2e/faq.spec.ts` 3 passed (live site has no FAQ; /styleguide accordion has Solar and General groups, one answer opens from its summary, list 760 px or less). Break check: confirming all drafts makes the live-site test fail (1 failed), restored. Pictures opened at 1440 and 390. Full e2e 80 passed; unit 65 passed; typecheck and lint clean. All FAQ answers are drafts and stay hidden until confirmed.

### T9 Apps Script

#### T9.1 New script on a test sheet

- [x] **T9.1.1** Saving leads
  - Proof: `apps-script/Code.gs` written (rules 1 to 7 of 18.3 marked in comments). Checked with a local mock harness (not committed, not run in Google): valid lead saved; repeat `submissionId` gets the same ID with no new row; wrong or missing key → AUTH; bad name, phone, service, email, 2,000-character message, filled trap field, non-JSON → VALIDATION; lock busy → BUSY; text starting `=` saved with a leading apostrophe; Telugu and emoji saved. Not checked: real Google Sheets and lock behaviour (T9.1.5). `Code.gs` calls `sendLeadEmail_`, defined in `Email.gs` (T9.1.2).
- [x] **T9.1.2** Email and retries
  - Proof: `apps-script/Email.gs` written per 18.4. Mock harness (not committed, not run in Google): email sent and row SENT; a failed send leaves PENDING, and the timer retry sends it (SENT on attempt 2); a hand-typed blank row is sent by the timer; no quota keeps the row unchanged and uses no attempt; the fifth failed attempt sets FAILED with exactly one alert; user text is escaped in the HTML, so `<b>` and `&` show as text; Reply-To is set only when an email is given; subject is `New enquiry: <Service> | <Name> | <Location or "Location not given">`. Not checked: real MailApp and real quota (T9.1.4 and T9.1.5 results below). Email layout updated in the T9 email-UI commit: renders checked from the email HTML at 390 px (phone, 2x) and 1280 px (desktop); pictures in `proof/`, not committed. Name and service at the top, three full-width action buttons (stack on a phone), details table, message in its own block, a reply hint. Escaping checked: `<b>` in a message shows as text.
- [x] **T9.1.3** Setup
  - Proof: `apps-script/Setup.gs` (setupSheet, installTrigger, sendTestEmail) and `apps-script/appsscript.json` (time zone Asia/Kolkata, V8, web app executes as owner, access Anyone, three scopes). Secret scan of `apps-script/`: no key, sheet ID, address or phone number in any file. JSON parses; all `.gs` files pass a syntax check. Not checked: running any of these in Google (T9.1.4). The sheet's own time zone must be set to Asia/Kolkata by hand (DEVELOPER 9.3 step added to the Teja steps).
- [x] **T9.1.4** (Teja) Deploy the test copy
  - Proof: Teja reported in chat (1 December 2026) that the test copy is deployed on his personal temporary email, with a test sheet. One valid lead returned `"ok": true` and the email arrived. Test address and key kept by Teja, not written here.
- [x] **T9.1.5** (Teja) Script tests
  - Proof: Teja reported (1 December 2026), from PowerShell against the test copy: 1 valid → ok (TE-3F6B9FCF); 2a name missing, 2b phone missing, 2c service missing → VALIDATION; 3a bad phone, 3b bad email → VALIDATION; 4 wrong key → AUTH; 5 name starting `=` → ok; 6 2,000-character message → VALIDATION; 7 Telugu and emoji → ok; 8a and 8b same submissionId → ok, same ID both times (one row); 9 two leads at once → ok, two different IDs; 10 email failure, then retry → done (Teja). 11 and 12 (lead email read on phone and PC) → ok; Teja asked for a better email look, now done in the T9 email-layout commit, to be looked at again. Not checked by the AI: the live sheet and live script (not used, by design).

### T10 Lead form

#### T10.1 Form and API

- [x] **T10.1.1** Shared rules
  - Proof: `lib/lead-schema.ts` (one Zod schema for the form and `/api/lead`: name, phone, service, location, email, message, submissionId, source, trap field). `tests/unit/lead-schema.test.ts` 21 passed (every field rule of 15.2, phone normalisation, trap field, source default). Break check: phone accepting any leading digit makes 1 test fail; restored (21 passed). Typecheck and lint clean. Email stays optional (`[CONFIRM client accepts optional]`).
- [x] **T10.1.2** Form
  - Proof: `components/lead/lead-form.tsx` (five states of 15.3; success only on `ok: true`; one submission ID reused on Try again; typed values kept for the tab), `lib/lead-form.ts` (helpers), `components/sections/contact.tsx` (15.1 layout; hours and address hidden per plan 27; consent line without the privacy link until T13.1.3). `tests/unit/lead-form.test.ts` 8 passed. `tests/e2e/lead-form.spec.ts` 14 passed with `/api/lead` mocked (idle; checking with focus; bad email sends nothing; sending locks and a double click sends once; success; failure with details kept, Try again and WhatsApp; 200 without ok true is failure; Try again reuses the ID; request body; trap refuses; Get a quote on Accounts; Ask about this; draft kept after reload; 320 px no overflow). Break check: any 2xx counted as success → 1 test fails, restored. Pictures opened: contact at 390 and failure state at 390; 1440 and 320 captured. Not checked: real Turnstile (T10.1.4); real `/api/lead` with the script (T10.1.3); keyboard focus look; real phones.
- [x] **T10.1.3** API route
  - Proof: `lib/lead-api.ts` (18.2 logic, script call with 15 s timeout, redirect followed, non-JSON answer → UPSTREAM, codes mapped to 200, 400, 403, 502, 504) and `app/api/lead/route.ts` (thin POST wrapper; settings from Netlify variables by name only). `tests/unit/lead-api.test.ts` 17 passed with a mocked script: trap filled → success and no call; other origin or no origin → 403 BOT; wrong content type, bad JSON, non-object, over 10 KB, failed rules → 400; script codes VALIDATION→400, AUTH/BUSY/SERVER→502; non-JSON and network failure → 502; never answers → 504; timeout then retry with the same submissionId; missing settings → 502; no reply carries the key or script address. Break check: trap rule off → 1 test fails; restored (17 passed). Real build: `/api/lead` compiles; curl: no origin → 403 BOT, text/plain → 400, no settings → 502 UPSTREAM, filled trap → 200, GET → 405. Not checked: Turnstile (T10.1.4); real script (T10.1.5, after T9 steps).
- [x] **T10.1.4** Spam protection
  - Proof: Turnstile in `components/lead/turnstile.tsx` (script loads only when the form is within 400 px; token asked at submit time with `appearance: execute`; reset after every attempt; 20 s wait for a token). Server check in `lib/turnstile.ts` (Cloudflare siteverify with the secret, no IP sent) and `lib/lead-api.ts` (missing or refused token → 403 BOT before any script call; Cloudflare unreachable → 502 UPSTREAM). Trap field tested in the browser and in the API. `tests/unit/lead-api.test.ts` 23 passed (token rules, Cloudflare call, token not forwarded). `tests/e2e/lead-form.spec.ts` 15 passed with a stand-in for Cloudflare's script (refused token sends nothing; token reaches the request). `tests/unit/no-secrets.test.ts` 8 passed: no Apps Script ID or address, sheet ID, Turnstile real key, value after a variable name, or private key in any tracked file; `.env.example` has six names and no values. Break checks: refused token accepted → 1 test fails; token dropped from the browser request → 1 test fails; both restored. Full e2e 95 passed (built with Cloudflare's public test site key set on the command line only); unit 125 passed; typecheck clean; lint 0 errors (2 existing React Hook Form warnings). Not checked: a real Turnstile widget on a live preview (needs Teja's keys, T10.1.5); real Cloudflare verification.
  - CI fix (after PR #26 check run 46590857069 failed 10 form tests): CI builds without `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, so the widget never loaded. The widget now loads without a key and, with no key, fails closed (no token, nothing sent). Re-checked with a no-key build like CI: `tests/e2e/lead-form.spec.ts` 15 passed; full e2e 95 passed; unit 125 passed; lint 0 errors, 1 warning (React Hook Form `watch`, accepted).
- [x] **T10.1.6** Netlify preview fix
  - Proof: `netlify.toml` had `publish = ".next"`, which served the raw build folder, so every branch preview showed Page not found. Removed the publish line (Netlify's Next.js runtime serves the site). Node set to 22 to match the only version shown in Netlify's Dependency management; the file previously said 24 and overrode that screen. Build check: `npm run build` on this branch (see Log). Not checked: the live preview URL (Teja merges and checks, then pastes the Netlify deploy log if it still fails).

- [x] **T10.1.7** Netlify runtime fix (follow-up to T10.1.6)
  - Proof: deploy log of Final-production at 494b994 showed `Starting to deploy site from '/'` (128 files, repository root), no Next.js runtime step, so the root has no index.html and every page showed Page not found. `netlify.toml` now sets `publish = ".next"` and loads `@netlify/plugin-nextjs`. Checks: `npm run build` passes locally; the live preview is for Teja to check after merge (paste the deploy log if still failing).

- [x] **T10.1.5** (Teja) Real test enquiry
  - Proof: Teja reported in chat on 1 December 2026: "T10.1.5 done: one row, one email". Test enquiry on the Final-production test site (preview) with the test copy of the sheet and script. Sheet: one new row, Lead ID TE-00647792, source `direct`, Email status SENT, 1 attempt. Email: one, received. Note: the row shows service **Construction**, not the Solar named in the steps; Teja accepted the result as a delivery test. Steps used (for reference): waiting for Teja. Steps (on the Final-production test site, test copy only): (1) Netlify → Environment variables, for Deploy Previews and Branch deploys only: `APPS_SCRIPT_URL` and `APPS_SCRIPT_KEY` (test copy, from T9.1.4), `TURNSTILE_SECRET_KEY` (Cloudflare's always-passes test secret, tick Contains secret values), `NEXT_PUBLIC_TURNSTILE_SITE_KEY` = Cloudflare's published test site key; (2) trigger a new deploy and wait for green; (3) open the test site, send one test enquiry (Test Person, 9000000000, Solar, no email); (4) expect the thank-you message; (5) check the test sheet: exactly one new row, Email status SENT; (6) check the email: exactly one, subject `New enquiry: Solar | Test Person | Location not given`; (7) do not send again; (8) tell the AI: "T10.1.5 done: one row, one email" with the Lead ID. Not checked: real Cloudflare verification (the preview uses the test key, which shows "For testing only"); the real live script and sheet (T15.1.2).

### T11 Popup and floating buttons

#### T11.1 Popup and buttons

- [ ] **T11.1.1** Popup rules
  - Proof:
- [ ] **T11.1.2** Popup look
  - Proof:
- [ ] **T11.1.3** Floating buttons
  - Implementation (5 December 2026): Teja's latest direction supersedes the initial horizontal refinement on branch `floatingIcons-final`. The existing chat/contact circle is above WhatsApp; both remain independent 46 px circles with the original glyphs, colors, individual shadows, pulse, hover/focus, ripple, labels and actions. The transparent wrapper has no capsule styling. The pair is 4 px closer to the right edge than the previous capsule's visible icon position, while retaining the 20 px bottom/safe-area inset.
  - Tooltip treatment: each label appears immediately to the left of its own icon with a 14 px gap and vertical centre alignment; hover and keyboard focus both reveal it.
  - Test: `tests/e2e/floating-icons-layout.spec.ts` checks vertical order, geometry, right/bottom insets, capsule removal, icon surfaces and both tooltip positions/reveal states at 320, 360, 375, 390, 414, 768, 1024, 1280 and 1440 px.
  - Proof: commit `9fa5b7d` passed lint, typecheck, unit tests and Netlify preview; its E2E run had 160 passed and 9 failures. Root cause: the existing hover effect scales a 46 px circle to 105%, extending its visible left edge by 1.15 px, and lifts it 3 px; the tooltip was anchored to the untransformed wrapper, so its measured gap became 12.85 px and its vertical centre no longer matched during hover. The CSS now compensates only in the hover state (15.15 px wrapper offset and 3 px upward label alignment), preserving a 14 px visual gap to the transformed circle; focus-only positioning stays at 14 px with no scale. The E2E waits for the motion to settle and checks hover and keyboard-focus states at all nine widths. Commits `c8b6fc7` and later are being superseded by this exact hover-anchor correction; the full rerun is required. No local commands/screenshots were run because this sandbox cannot resolve `github.com`; Teja's physical Android/iPhone check remains. T11.1.1, T11.1.2, T11.1.4 and T11.1.5 remain open.

- [ ] **T11.1.4** Nothing covered
  - Proof:
- [ ] **T11.1.5** (Teja) Real phones
  - Proof:

### T12 Brand files and photos

#### T12.1 Brand and images

- [ ] **T12.1.1** Brand files
  - Proof:
- [ ] **T12.1.2** Photos
  - Proof:

### T13 Search, privacy, analytics

#### T13.1 SEO and privacy

- [ ] **T13.1.1** Page details
  - Proof:
- [ ] **T13.1.2** Search files
  - Proof:
- [ ] **T13.1.3** Privacy page
  - Proof:
- [ ] **T13.1.4** Analytics
  - Proof:

### T14 Quality

#### T14.1 Testing and fixes

- [ ] **T14.1.1** All tests
  - Proof:
- [ ] **T14.1.2** Accessibility and sizes
  - Proof:
- [ ] **T14.1.3** Speed
  - Proof:
- [ ] **T14.1.4** Tidy up
  - Proof:
- [ ] **T14.1.5** (Teja) Real phone checks
  - Proof:

### T15 Launch

#### T15.1 Launch and handover

- [ ] **T15.1.1** (Teja) Before-launch list
  - Proof:
- [ ] **T15.1.2** (Teja) Live script and settings
  - Proof:
- [ ] **T15.1.3** (Teja) Release
  - Proof:
- [ ] **T15.1.4** (Teja) Live test
  - Proof:
- [ ] **T15.1.5** (Teja) After 48 hours
  - Proof:

---

### T16 Final designs (Teja's six finals, 3 December 2026)

Teja finalised six designs and asked for them to be ported in one go: `design/hero.html`, `footer.html`, `services.html`, `pricing.html`, `about.html`, `contact.html` (the last four are new in `design/`). Branch `task/T16-final-designs`. This is outside the numbered plan; it replaces the look of T5 to T8, T10 (form markup) and the floating buttons of T11.1.3.

- [x] **T16.1** Port the six finals
  - Proof: `npm run lint` 0 errors (5 warnings, 2 of them existing React Hook Form ones); `npm run typecheck` clean; `npm test` 125 passed; `npm run build` compiled; `npm run e2e` all passed after the tests below were rewritten (hero, ids, controls, links, smoke unchanged); `npm run compare`: hero 0.00% / 0.00% / 0.00% / 0.11% (1440, 1024, 390, 320), footer 0.00% / 0.16% / 0.19% / 0.19%, all under the 0.3% limit; `npm run shots` 8 passed. Pictures opened at 1440, 1024, 390 and 320 px for Services, Calculator, Prices, About, Contact and the footer; no sideways scroll at 1440, 1024, 390, 320.
  - Changed on purpose: `design/hero.html` and `design/footer.html` replaced by Teja's finals and the two fingerprints in `tests/unit/design.test.ts` updated (Teja approved these designs in this chat); four new files in `design/`. Rewritten e2e tests (the DOM changed by design): `services`, `calculator`, `pricing`, `faq`, `about`, `lead-form` (service picker, one-name success text, error block), `work` (button now scoped), `hero-acceptance` (ids `motion` and `copy`). `design.test.ts` fingerprints are the only edit to a CHECKS file.
  - Kept from the old site, not from the designs: prices show only when confirmed (all plans say "Quote after a call"); calculator savings, bill input and the government panel stay hidden until `solarConfig.tariffVerified` and `subsidyVerified` are true; the FAQ stays hidden until four answers have `confirmed: true` in `content/faq.ts` (16 answers are in, all unconfirmed); sample prices and the "Show sample prices" switch of the pricing final are not in the site; the form is the real lead form (Turnstile, `/api/lead`, draft, quote prefill), not the demo send.
  - Not checked: a real phone; a real Turnstile widget; screen reader; the four About pictures are drawings in `public/images/` (`about-*.svg`), to be replaced by real photos (T12).
  - [CONFIRM] hit: About text and the 16 FAQ answers (wording is Teja's final, still unconfirmed by the client).

- [x] **T16.2** Careful audit, tests and docs (4 December 2026)
  - Changed: calculator notes and government-panel wording moved to `content/solar.ts` and the "registered vendor, Indian-made (DCR) panels, Checked {date}" footnote restored; new `tests/unit/final-content.test.ts` (12 tests) and `tests/e2e/final-designs.spec.ts` (12 tests: no sideways scroll at 1440, 1024, 390, 320; floating buttons; footer links; phone dropdowns; About band); `tests/unit/design.test.ts` now guards all six design files; one line added to `tests/visual/hero.spec.ts` (hides the design's own `.fc` pill, see `Docs/CHECKS.md` 8b); docs updated: `AGENTS.md`, `README.md` (was about the old static site), `Docs/PLAN.md` (T16 update block), `Docs/CHECKS.md`, `Docs/DEVELOPER.md`, `Docs/PROGRESS.md`, `Docs/HANDOVER.md`.
  - Proof: see the commit message and the report; `npm run lint` 0 errors; `npm run typecheck` clean; `npm test` 141 passed; `npm run e2e` 109 passed; `npm run compare` 8 passed (hero 0.00 / 0.00 / 0.00 / 0.11%, footer 0.00 / 0.16 / 0.19 / 0.19%); `npm run shots` 8 passed. A new test was shown to fail when its feature was broken (start lines in `content/services.ts`; floating `data-source`).
  - Not checked: a real phone; real Turnstile; screen reader; Netlify preview (Teja does this after the pull request).

### T17 Final hero (4 December 2026)

Branch `Final-hero` (pull request #34 into `Final-production`). Outside the numbered plan, after T16.

- [x] **T17.1** Match the final hero to `design/hero.html`
  - Changed: `components/hero/hero.css` now has the design's button and brand transitions, `touch-action: pan-y` on the hero, the pill-shaped focus ring and the `.btn svg` rule (found by comparing every CSS declaration of the design with the built styles; the pixel compare cannot see these). Removed the unused `components/hero/call-box.tsx`. New `tests/unit/hero-style.test.ts` (4 tests) and `tests/e2e/hero-design-parity.spec.ts` (15 tests: design and built hero given the same actions, then compared; where every part sits at 1440, 1024, 390 and 320 px, with the site's own fonts on both pages).
  - Proof: `npm run lint` 0 errors; `npm run typecheck` clean; `npm test` 145 passed; `npm run e2e` 124 passed (three parts, real fonts); hero compare 0.00% / 0.00% / 0.00% / 0.11%. Both new tests were shown to fail when the feature was broken (reverted transition and `touch-action`; layer lift 20 to 22 px and nav height 76 to 80 px).
  - Intended differences from the design, kept: sticky header wrapper (plan 8.2), WhatsApp prefilled text (F1), phone number as a `tel:` link (F13), drawing stops moving while the hero is off screen (F8), step line starts at step 1 in CSS (JavaScript off).
  - Not checked: a real phone. On a 390 px screen the floating Contact and WhatsApp pill sits over step 4 of the hero strip; the design file does the same, so it was left alone. `npm run shots` was not looked at. A pixel compare of the other four service states (only the resting Construction state is compared) is not written yet.

### T18 Services (4 December 2026)

Teja said "hero frozen" on 4 December 2026 (about 18:26 IST), so the hero (`design/hero.html`, `components/hero`) is closed. It changes only if Teja asks.

- [x] **T18.1** Services section checked against `design/services.html`, bugs fixed, tests added
  - Fixed: (1) the About "What we help with" cards (`a[data-go]`) did nothing but scroll, so Solar stayed open whatever card was pressed; `ServicesSection` now listens for them and opens the matching service. (2) The detail title (`h3`) came out in normal weight; the design relies on the browser's bold, and the site's base styles reset it. `.te4 h3` now has `font-weight: 700` (also fixes the `h3` in pricing, about and contact). (3) "Pairs well with" buttons now carry `data-go`, as in the design.
  - New tests: `tests/unit/services-style.test.ts` (4 tests: every CSS declaration of `design/services.html` against `components/v4/te4.css`); `tests/e2e/services-design-parity.spec.ts` (14 tests: design and built page get the same clicks and keys, then the open service, roles, words, buttons and the place of 20 kinds of part are compared at 1440, 1024, 390, 320); `tests/visual/services.spec.ts` (8 tests, 16 pictures: "Start from what you want" and "What we do" with Solar open and with Websites open, limit 0.3%); 3 new tests in `tests/e2e/services.spec.ts` (About cards at 1440 and 390, "Pairs well with").
  - Proof: `npm run lint` 0 errors (5 warnings, all older); `npm run typecheck` clean; `npm run test` 149 passed; `npm run e2e` 141 passed; `npm run compare` 16 passed: hero 0.00 / 0.00 / 0.00 / 0.11%, footer 0.00 / 0.16 / 0.19 / 0.19%, services between 0.00% and 0.13% (largest 0.13%, at 390 px); `npm run shots` 8 passed. Opened `services-services-websites-390-2-built.png`: the Websites row is open with its details under it, bold title. Showed the tests fail when broken: with the `a[data-go]` listener removed the two About-card tests fail; with the first start line's words changed the two "starts in the same state" parity tests fail; a changed hover value fails `services-style.test.ts`. The first visual run (before the `h3` fix) showed the title difference at 0.2% to 0.25%, and the pictures led to the fix.
  - Not checked: a real phone, Safari, a screen reader; the Netlify preview (Teja does this after the pull request).

### T24 Pricing section end to end (6 December 2026)

Owner's instruction (6 December 2026): match `design/pricing.html` exactly, end to end, on a new branch from `Final-production` `fccac08` (PR #41 merged). Missing things he listed: the calculator's "Enter as" switch, the savings lines, the government panel and its "See government support" link, the subsidy row, "Most asked" and the card points. Teja asked for the card points and "Most asked" to show; the tariff and subsidy numbers stay behind their flags (decision 1 in HANDOVER).

- [x] **T24.1** Card points and "Most asked" are the design's, word for word (`content/pricing.ts` copies the design's `PL` table). Prices stay "Quote after a call" (the design's own default view). The scope note that was added in T19.3 is removed (the design has none). `extrasVisible` is removed from `lib/pricing.ts`.
- [x] **T24.2** Calculator: "Enter as: Units / Bill in ₹" is always shown; "Bill in ₹" is disabled until `tariffVerified` (and in Business mode). Business line "Business tariffs differ…" is always shown in the result, as in the design. The one home note follows the design's order: free power (up to 200 units), larger systems (above 1,000 units), then the subsidy line "Subsidy applies to eligible homes with a registered vendor." (only when `subsidyVerified`).
- [x] **T24.3** Tests: the old "hidden until confirmed" assertions are rewritten to the new contract (`pricing-section`, `pricing-format`, `pricing`, `pricing-content-parity`, `pricing.spec`, `calculator.spec`, `calculator-gates`). `calculator-gates` has a new ON-state test with the user's example: 300 units, 3 kW gives "about ₹1,790", "about ₹0", "That saves about ₹1,790 a month, or ₹21,480 a year.", "up to ₹78,000".
- [x] **T24.4** `tests/e2e/pricing-design-parity.spec.ts`: every plan card is now compared as a whole picture (no skipped cards), and the card facts (points, "Most asked", highlight) are compared word for word with the design.
- [x] **T24.5** Bill in ₹ is clickable for a home (`f6bf61c`); Business keeps it disabled (deviation 8).
- [x] **T24.6** The Home / Business and Units / Bill row is compared with the design as a picture (`c90ff6f`).
- [x] **T24.7** Flags on after Teja's answer (6 December 2026): `tariffVerified` and `subsidyVerified` are `true`. The savings lines, the subsidy row, "See government support" and the government panel show. Lead line follows savings. The subsidy amount is one text string, which fixed a 0.32% sub-pixel difference at 640 px (the amount was split into two text nodes). Server render shows the subsidy panel; the browser hides it after 31 March 2027. Calculator pictures (savings, subsidy row, government panel, lead, note, small print, saves line, all gated parts) are compared with the design at 1440, 1024, 768, 640, 390 and 320 px.
- Not checked: real phone, Safari, screen reader. The FAQ subsidy answer stays hidden (its answers are unconfirmed).

### T21 Final footer (5 December 2026)

Branch `task/T21-footer-final` from `Final-production` at `1cc7cf5cbed2a6d6c17b7a03f89b10e7b1ea3957` (PR #38 merged). The T21.1 commit was the bundle's commit `068a3e8` (built on `08ce526`), cherry-picked onto this base with conflicts resolved in CI workflow, README, the click-ring (kept the bundle's version), and the docs (both sides kept). Note: the hero click-effect entry below also uses the ID T21, which is a clash. Teja said to work independently of the open pull requests #38 and #39 and not to take code from them, and authorised changing the shared click ring (hero too) to follow the design. The ring was written from `design/footer.html`.

- [x] **T21.1** Footer checked against `design/footer.html` part by part, differences fixed, tests added
  - Fixed: (1) the footer's link, privacy-pill and brand transitions used the site's `--ease` (`cubic-bezier(.2,.8,.2,1)`); the design's is `cubic-bezier(.22,1,.36,1)`, now set on the footer only. (2) Footer links lacked the design's `-webkit-tap-highlight-color: transparent`. (3) The "e" of the drawn word still used the older cut-out shape that left stray dots; it is now the design's even-odd shape. (4) The shared click ring (`components/effects/click-ring.tsx`) ran for 420 ms on a clock and used the literal font name; it now follows the design's code: 25 frames, first picture inside the press, a second press restarts it with no second loop, the font that next/font loaded, cleanup on unmount, and it also watches its section for size changes. (5) CI did not run the footer compare although CHECKS says it should; the step was added to `.github/workflows/check.yml`. (6) Docs: `PLAN.md` section 17 described the old footer (Work, Call us, `* :` characters); rewritten.
  - Tests added: `tests/unit/footer-style.test.ts` (9), `tests/unit/footer-year.test.ts` (4), `tests/e2e/footer-design-parity.spec.ts` (27), `tests/e2e/footer-ring.spec.ts` (8), `tests/e2e/hero-ring.spec.ts` (4), `tests/e2e/footer-behaviour.spec.ts` (9), `tests/helpers/ring.ts`. Details in `CHECKS.md` 8b.
  - Tests rewritten, and why: `tests/visual/footer.spec.ts` (it added CSS to the design page; it now leaves the design as it is, uses a short design window, and moves the built footer to a whole-pixel position, because a fractional position made the 390 and 320 px results swing between 0.00% and 9%; three tests added that move the page by fractions of a pixel). `tests/e2e/footer.spec.ts` "only the letters react" (it took the first dark pixel, which can be a thin edge pixel; it now takes a letter pixel from the middle of the word, with the ink/dots colour split).
  - Proof (sandbox with no Google Fonts: a stand-in for `next/font` outside the repo): `npm run lint` 0 errors (1 older warning); `npm run typecheck` clean; `npm run test` 185 passed (172 before); `npm run e2e` in five parts 240 passed, 1 failed: `hero-acceptance.spec.ts` "no console errors", caused by the stand-in font files ("Failed to decode downloaded font"); it fails the same way on the untouched `08ce526`. `npm run shots` 8 passed. Footer compare 0.14% (1440), 0.00% (1024), 0.00% (390), 0.16% (320), unchanged under three fractional shifts at 1440, 390 and 320. Other compares, this branch against `08ce526` in the same sandbox: services identical (0.00% to 0.13%); contact identical (0.00% / 0.07% / 0.01% / 0.01% at 1440 and 1024; 5.91% to 6.29% at 390 and 320 on both, the same fractional-position effect, not touched here); hero 0.25% / 0.22% / 0.00% / 0.11% against 0.20% / 0.21% / 0.00% / 0.11% (see below).
  - Hero side effect (decision for Teja): the hero ring is the same shared component. The old ring returned before sizing its canvas under reduced motion, which the compare uses; the design sizes it always, and so does the component now (the footer's ring canvas must have the design's size). That changes how the browser draws the house drawing beside a full-size canvas: about 700 pixels, average 15 of 255, and the hero compare reads 0.25% and 0.22% at 1440 and 1024 px (limit 0.3%). Found by putting the old ring back (0.20% / 0.21% returned), then removing the resize watcher and the font load one at a time (no change), then skipping the setup under reduced motion (0.20% / 0.21%). Returning to the old behaviour is a three-line change but would make the footer's ring canvas differ in size from the design.
  - Break checks, each shown to fail: old ring against the footer and hero ring specs (3 and 1 tests); changed tagline, changed link target and wider link gap against the parity spec (words, links, geometry); removed tap-highlight, the site's easing and a changed hover value against `footer-style.test.ts`; missing cleanup against the leak test; "react everywhere" against the letters-only test (my first version of that test still passed; its points were too far away, rewritten until it failed).
  - Pictures opened: the 390 px difference of the old footer compare (a one-row shift), the 1440 px footer difference of the new one (only a one-pixel line at the bottom). I did not open the 1024, 390 and 320 px pictures of the new compare, nor the footer at a real phone width.
  - Not checked: a real phone, Safari, a screen reader, a slow network, the footer with the real Google Fonts (the two font-dependent tests and the compare numbers need a run on Teja's machine or on GitHub), the Netlify preview.
  - Freeze record: **footer ready for Teja's approval / freeze.** Teja's approval (T4.1.4) is not recorded by the AI; the Approvals table has a new empty row for it.

### T20 Contact (5 December 2026)

Teja merged the hero and services (PRs #34, #35) and said About and pricing are still his work in progress, so they were not touched. Branch `task/T19-contact-final` from `Final-production` at `aa32c59`.

- [x] **T20.1** Contact section checked against `design/contact.html`, bugs fixed, tests added
  - Fixed: (1) after a failed send the keyboard focus was lost (the form is disabled while sending); it now goes back to the "Try again" button. (2) The built form was 5 px taller than the design because an empty error line sat under Location and Message (the design has none there); those two lines now appear only when there is something to say. (3) "(optional)" in the labels and the Location placeholder were drawn with the site's reset values (80% size, faded colour) instead of the browser's defaults the design relies on; `te4.css` now writes `font-size: smaller` and `#757575` placeholder out. (4) A mobile number typed as `91` plus 10 digits (no plus sign) was refused; the design accepts it, so `normalisePhone` now does too (the server uses the same function).
  - New tests: `tests/unit/contact-style.test.ts` (4 tests: every CSS declaration of `design/contact.html` against `components/v4/te4.css`); `tests/e2e/contact-design-parity.spec.ts` (24 tests: same actions on both pages for the start state, every field check in order and where the focus goes, the thank-you screen, the failure screen, a `data-quote` link, the phone dropdown by mouse and keyboard, the pills by arrow keys, 19 mobile numbers, 7 names and 8 emails tried on both pages, and the place of 17 kinds of part within 1 px at 1440, 1024, 390, 320 with and without errors); `tests/visual/contact.spec.ts` (8 tests: empty form and form with all errors at four widths, limit 0.3%); one new test in `tests/unit/lead-schema.test.ts`. Helpers in `tests/helpers/contact.ts` (fake Turnstile and fake `/api/lead`; no live Apps Script).
  - Proof (first on `aa32c59`; the numbers after the merge of `Final-production` at `4c654a4` are in the next bullet): `npm run lint` 0 errors (6 warnings); `npm run typecheck` clean; `npm run test` 154 passed; `npm run e2e` 165 passed; `npm run compare` 24 passed: contact 0.08 / 0.15 % (1440), 0.01 / 0.01 % (1024), 0.07 / 0.01 % (390), 0.08 / 0.05 % (320) for empty / with errors; hero 0.00 / 0.00 / 0.00 / 0.11 %, footer 0.00 / 0.16 / 0.19 / 0.19 %, services 0.00 to 0.13 %; `npm run shots` 8 passed. Opened the built pictures `proof/compare/contact-errors-1440`, `contact-empty-1024`, `contact-errors-390`, `contact-errors-320` (`-2-built.png`): pills on wide screens, dropdown on phones, red error lines under service, name and mobile, small print centred. Showed the tests fail when broken: with the focus line removed the failure-screen tests fail ("failure screen: focus"); with the 91 rule removed the new phone unit test fails.
  - After merging `Final-production` (`4c654a4`, with the pricing and floating-icon work) into the branch: `npm run lint` 0 errors (6 warnings); `npm run typecheck` clean; `npm run test` 172 passed; `npm run e2e` 192 passed, 1 failed; `npm run compare` 24 passed (contact empty / with errors: 0.08 / 0.15 % at 1440, 0.09 / 0.08 % at 1024, 0.07 / 0.01 % at 390, 0.08 / 0.05 % at 320); `npm run shots` 8 passed. The one failure was `tests/e2e/services.spec.ts` "phone: a list; the open service shows its detail under its own row" (it passed in 1 of 3 runs). Cause: the test read the row and the panel in two separate calls while the page was still scrolling to the row; I sampled the page every 20 ms and the panel is never above the row. The test now reads both in one step; run 8 times it passed 8 times. The whole e2e suite was not run again after that one-test change.
  - Intended differences from the design, kept: (a) the WhatsApp message on the thank-you and failure screens carries the name, number, service, location and message (plan 15.3); the design writes one sentence. (b) The failure screen's button says "Try again" (plan 15.3). (c) "WhatsApp us" opens in a new tab with `rel="noopener"`. (d) The email box has `inputmode="email"`. (e) Email check is zod's, a little stricter than the design's: `a@b.c` is refused. (f) Brackets in a mobile number are ignored (plan 15.2).
  - Not checked: a real phone, Safari, a screen reader; the Netlify preview (Teja does this after the pull request). A CSS change to the small "(optional)" size is not caught by `contact-style.test.ts` (the design has no rule for it), only by the pixel compare; I did not break it on purpose to prove that. The FAQ block inside `design/contact.html` is hidden on the built page until four answers are confirmed, so only its CSS is compared (in the unit test), not its look.

### T19 Final Prices section (5 December 2026)

Branch `pricing-final` (from `Final-production` at `38bdbe7`, then merged with the T18 Services work). Outside the numbered plan, after T18. The hero and Services were not touched by this work.

- [x] **T19.1** Finish the Prices section end to end
  - Changed: (1) the grid no longer leaves a card alone on its last row. Solar has four plans plus "Something else?", which wrapped to a lone card at 1440 and 1024 px. New `components/sections/pricing.css` (not `te4.css`, so it cannot clash with the Services work): four columns from 1130 px, two columns from 600 to 1129 px, and with four plans the "Something else?" card takes the full last row. (2) Wording moved out of the component into `PRICE_COPY` (`from`, `gstIncluded`, `gstExtra`, `notIncluded`, `updated`). (3) `lib/pricing.ts`: `formatInr` (Indian digit grouping written by hand, so server and browser always print the same text), `extrasVisible` and `gstNote`. (4) The "Most asked" label, inclusions and exclusions now show only for a confirmed plan, even if the data carries them. (5) List keys no longer collide on repeated text.
  - New tests: `tests/unit/pricing-format.test.ts` (12), `tests/unit/pricing-section.test.ts` (6, renders the section with made-up confirmed plans, because the live page has none), `tests/e2e/pricing-final.spec.ts` (19: every tab at 1440, 1280, 1024, 768, 640, 390 and 320 px has no sideways scroll and no card alone on a row; Solar layout; phone dropdown; quote values for every plan; "Tell us about it"; focus; JavaScript off; no console errors; no rupee sign while nothing is confirmed). No existing test was changed.
  - Proof (measured on `38bdbe7`, before the merge with T18): `npm run lint` exit 0 (1 existing warning, `lead-form.tsx`); `npm run typecheck` clean; `npm test` 163 passed (145 before); `npm run e2e` in three parts: 140 passed, 3 failed, and the same 3 fail on the untouched commit `38bdbe7` in the same sandbox (`footer.spec` pointer test and `hero-acceptance` console check, both caused by the sandbox's stand-in fonts; `services.spec` phone test, Services work in progress at that time). Pricing e2e: 7 old + 19 new, all passed. Compare equals the baseline except footer 1024 px, 0.00% to 0.15% (limit 0.3%); hero 0.20 / 0.21 / 0.00 / 0.11%, footer 0.14 / 0.15 / 8.64 / 0.16% (the 8.64% at 390 px is the stand-in fonts; identical on `38bdbe7`). Break checks, each shown to fail: extras forced on for unconfirmed plans (2 tests), Western digit grouping (4 tests), no wide class (1 test), `pricing.css` emptied (3 e2e tests). Pictures opened: Solar at 1440 and 1024, Construction at 768, the whole section at 1440, 1024, 390 and 320, and the confirmed state at 1440 and 390 with made-up figures (scratch only, reverted; `content/pricing.ts` still has nothing confirmed).
  - Kept, on purpose: prices stay "Quote after a call" until Teja confirms them in `content/pricing.ts`; the design's sample prices and "Show sample prices" switch are not in the site; no inclusions, claims or numbers were invented.
  - Not checked: real fonts (the two sandbox failures need a run on Teja's machine or Netlify); a real phone; a screen reader; the Netlify preview; `npm run shots` was not run. After the merge with T18, run `npm test`, `npm run e2e` and `npm run compare` again on a normal machine.

- [ ] **T19.2** Final Prices design parity and complete audit
  - Changed: the Solar calculator and Prices share one #pricing navigation section, separated by the reference dashed divider. Solar has three proposed system cards and Something else? in the fourth desktop column. Government support is shown only for eligible residential context; Business uses neither domestic tariff savings nor residential CFA.
  - No sample prices, sample inclusions/exclusions, unconfirmed GST treatment or Most asked badge are in production. All proposed plans remain unconfirmed and show Quote after a call. The government panel uses source-checked scheme guidance but does not claim Thriveni is empanelled.
  - The calculator now shares the one #pricing navigation section with Prices, and the Solar row has three proposed system cards plus Something else?. The missing residential support card is restored with source-checked scheme/tariff context; Business mode has no domestic tariff savings or residential CFA. All proposed prices remain unconfirmed.
  - E2E run 47515336775: 174 passed, 7 failed. Removed the unsupported Suggested size line and corrected the subsidy assertion to target .sb. Run 47516368357 then had 175 passed and six calculator screenshot differences (3.21%–9.23%). Its geometry log isolated two Tailwind preflight differences: the reference input has native 1px 2px padding and the stepper buttons 1px 6px; the live controls had 0 padding. Restored both values in components/v4/te4.css and changed the size readout to a semantic output element.
  - Inspected the latest hosted CI run `47518608377` on head `2831ee3`: install, lint (one existing React Hook Form warning), typecheck and unit tests passed; E2E reported 175 passed and 6 failed. All six failures were the Prices pixel comparisons: 1440 0.77%, 1024 13.42%, 768 12.98%, 640 13.41%, 390 20.17%, 320 20.87% (limit remains 0.3%).
  - The proof images exposed a custom `.pc-scope-note` rule in `components/sections/pricing.css` forcing the production-safe paragraph to 0.9rem. The approved reference inherits the standard `.pc p` body typography; the smaller note wrapped differently and shifted the cards and quote steps. Removed the override.
  - Added a Vitest guard that rejects typography declarations on `.pc-scope-note`, and a Playwright computed-style assertion comparing the production-safe paragraph metrics with the reference at all six widths. The assertion intentionally excludes the raw `font-family` stack: Next.js adds its generated `Instrument Sans Fallback` entry, which is not present in the standalone reference stack. Rendered font appearance remains guarded by the pixel comparison.
  - Current-head run `47520263876` on `8c61a43`: install, lint, typecheck and unit tests passed; E2E had 175 passed and 6 failed. All six failed before screenshots, only because the computed-style assertion compared the raw `font-family` strings. Both sides reported 17px, weight 400, line-height 26.35px, 12px top margin and 0px bottom margin. The 0.3% visual threshold was not involved in this run.
  - The raw font-family string comparison is removed; the measured metrics and six strict pixel comparisons remain. The branch is now a single commit directly on `Final-production`; the full original 19-file PR diff is preserved. A fresh Actions run on this exact single-commit head is required before T19.2 can be marked complete. Do not merge until that run is green and Teja has reviewed the preview.
  - Not checked: physical Android/iPhone, Safari and screen-reader testing; Teja's visual approval.

### T19.3 Pricing freeze work (6 December 2026)

Work order from Teja, on the existing branch `Pricing-Section-Final` (PR #38). Normal commits on top of `8dc7a37`; no new branch, no force push. This entry **replaces** the T19.2 claims above where they differ: the flags are `false` again, the "no orphan card" rule is reversed, and the comparison is rebuilt. T19.2 stays unticked until Teja approves.

- [x] **T19.3.1** Plan names, units and card counts are the design's (solar 3 + Something else?, construction 3, drawings 2, accounts 2, websites 2); the design's `auto-fit, minmax(250px, 1fr)` grid is back; `PRICE_COPY.scopeNote` holds the scope sentence; the calculator and its dashed divider appear together. **Reversal, on Teja's instruction (6 December 2026): the T19.1 "no orphan card" rule is removed.** Real column counts, measured against the design at 1440, 1024, 768, 640, 390, 320: at 1440 solar 4, construction 4, drawings 3, accounts 3, websites 3; at 1024 3; at 768 and 640 2; at 390 and 320 1. Each count is identical to the design's at every width (checked by the grid tests).
- [x] **T19.3.2** `tariffVerified` and `subsidyVerified` are `false`, `subsidyCheckedOn` is empty, the government panel wording is the design's again. Only Teja can switch them on (see HANDOVER, decision 1). New `tests/unit/calculator-gates.test.ts` (flags off hides savings, bill input and subsidy; flags on, with the content module mocked, shows them; the shipped settings are `false`). Business mode keeps the safe behaviour (no Bill-in-₹ toggle, so a business roof never gets a home-tariff estimate): approved deviation. Same as the design now: quote message "Solar estimate: 3.0 kW for about 300 units a month.", result line is one text node, size buttons are not disabled at the ends. **Superseded by T24.7 (6 December 2026): both flags are `true`.**
- [x] **T19.3.3** Tests rewritten: the old test copied markup and injected CSS into the design page (removed). `pricing-style.test.ts` covers the whole design file including the calculator selectors; new `pricing-content-parity.test.ts` checks every service against the design's own tables, with a written allow-list; `pricing-design-parity.spec.ts` rebuilt (facts, grid, pictures of the regions that are the same, calculator actions and pictures, phone picker). Rewritten because they encoded wrong data: `pricing.spec.ts`, `pricing-final.spec.ts`, `pricing.test.ts`, `pricing-section.test.ts`, `pricing-format.test.ts`, `calculator.spec.ts`, and the quote prefill in `lead-form.spec.ts`.
- [x] **T19.3.4** PLAN and CHECKS (section 8c: both new checks, 11 approved deviations) describe what the code does.
- [x] **T19.3.5** `tests/visual/footer.spec.ts`: the built footer is given the design's sub-pixel top, like services and contact. Before this the footer comparison failed at 1024, 390 and 320 (10.07%, 8.94%, 8.61%) because the longer page rounded the footer one pixel taller. Footer code and the 0.3% limit are unchanged.
- Proof (head of this branch after merging `Final-production` `08ce526`): `npm run lint` 0 errors (6 warnings, all older); `npm run typecheck` clean; `npm run test` 25 files, 190 passed; `npm run build` compiled; `npm run e2e` 218 passed; `npm run compare` 24 passed; `visual/services` 8 passed; `hero-design-parity` 15 passed; `pricing-design-parity` 23 passed. Pricing region pictures: 0.00% at every width (114 pictures); calculator pictures: 0.00% at 1440, 640, 390 and 320, 0.12% at 1024, 0.05% at 768 (limit 0.3%). The flags named in this proof are superseded by T24.7 (6 December 2026): both are `true`.
- Break checks: old plan names fail the content-parity test; switching `tariffVerified` on fails the shipped-settings test; both restored.
- Not checked: a real phone (Android/iPhone), Safari, a screen reader, a slow network; Teja's visual approval; Teja's check of the tariff and subsidy sources.
### T20 Final Hero and Services audit (5 December 2026)

Branch: `final-hero_services`, created from exact baseline `bed10aed2b572d78f8e6542a7dce4a1a29c001a5`; PR #39 is open into `Final-production`.

- Scope: `design/hero.html`, `design/services.html`, their production components, shared Hero canvas effect, quote/pricing interactions, tests, CI and documentation. The six approved files in `design/` remain read-only. There are no `hero_final.html` or `services_final.html` files.
- Finding: Hero's canvas click-ring used literal `IBM Plex Mono`, whereas the application loads its typeface through `next/font` under the generated `--mono` family. The canvas now resolves the site's actual mono stack.
- Tests: Hero e2e adds checks for ripple origin/size/timing, button presses not triggering the background ring, plus-glyph metrics and the 420 ms elapsed-time ring. Services visual checks now cover all five open states at 1440, 1024, 390 and 320 px (20 comparisons).
- CI: added the Services visual suite after the Hero visual suite.
- Verification not yet complete: no local npm/build/lint/unit/Playwright run or screenshot inspection was possible in this sandbox. Required GitHub Actions, proof artifact inspection and Netlify preview remain pending. Real phones, Safari and screen reader are not checked.
- Status: changes committed on the review branch; wait for CI and Teja's preview review before marking production-ready.


### T21 Exact Hero click-effect parity (5 December 2026)

Follow-up requested after Teja's preview review of PR #39.

- Confirmed cause of the speed mismatch: the approved `design/hero.html` increments its ring radius by `MAXR / 25` once per animation-frame callback and paints the first increment synchronously during `pointerdown`. The earlier T20 implementation changed this to a 420 ms elapsed-time animation, which is not the reference behaviour and appears slower on high-refresh displays.
- Fix: restore the approved 25-step frame loop, the immediate first paint, and the same restart-on-repeat-press behaviour. Keep the `next/font` mono-family resolution and add a `ResizeObserver` for hero size changes. The shared canvas component is also used by the footer; the approved footer design uses the same 25-step sequence.
- Test: replace approximate time/radius tolerances with deterministic RAF stepping and SHA-256 hashes of the rendered click-ring pixel crop for all 25 frames. The same pointer positions and frame counts are applied to design and built pages; each frame must match exactly at 1440 px, 390 px and 320 px. A second press mid-animation is also compared through its full restarted 25-frame sequence. Button ripple geometry/timing comparison remains in place.
- Verification: pending on the new PR head. Do not freeze Hero/Services until the latest CI is green and Teja confirms the updated effect in the PR preview.


### T22 320 px click-ring test correction (5 December 2026)

- Latest CI run `47519878360` had 171 E2E tests pass and one failure at the 320 px Hero click-effect comparison.
- The failure was isolated to the strict assertion that the entire canvas backing-store heights must be identical: the standalone HTML measured 977 device pixels and the built app 978. Both implementations use the same `clientHeight × devicePixelRatio` sizing formula; the responsive section can resolve to fractional CSS heights, which round to adjacent backing-store pixels.
- This was a test-harness geometry assumption, not a visible click-ring mismatch. Teja checked the preview and confirmed the effect matches.
- Test correction: permit at most one device pixel of difference in the full canvas backing-store height; still require the same canvas width, same pixel-crop dimensions and exact SHA-256 equality of every ring-crop pixel on each of the 25 frames, including the repeated-press restart, at 1440, 390 and 320 px. No animation or visual styling was changed.
- Verification: rerun the full required workflow on the new PR head. Freeze only after it passes.

### T23 Hero and Services: ready for Teja's approval and freeze (5 December 2026)

Work order from Teja on PR #39 (`final-hero_services`). The review of the PR said: keep the work, harden two small things, prove it again. Numbering note: the ID T20 is used twice in the project (Contact is T20.1 in the log, the Hero + Services audit above is T20 without sub-numbers); nothing was renamed.

- [x] **T23.1** `flushFrame` in `tests/e2e/hero-design-parity.spec.ts` now runs every animation callback that is waiting when the simulated frame starts (a real frame does), not only the first. The check that nothing is left after frame 25 is unchanged.
- [x] **T23.2** `components/effects/click-ring.tsx` now also asks for the resolved mono face by name (`document.fonts.load('500 12px <face>')`) and lays out again, as `design/hero.html` does with `"IBM Plex Mono"`. Before, it waited only for `document.fonts.ready`, which resolves at once if nothing on the page uses the face. The ring algorithm is not changed.
- Kept and re-proved (no change): the click-ring algorithm (read again against `design/hero.html` and `design/footer.html`: 25 `requestAnimationFrame` steps of `MAXR/25`, first step painted inside `pointerdown`, a second press restarts without a second loop, `MAXR = round(min(130, max(84, width*0.13)))`, glyph count `max(10, round(radius*0.5))`, opacity `max(0, 1-(r/MAXR)^2.4)`, ink `15,29,24`, snap `7 x 12`, each `+` drawn at `x` and `x+0.5`, `dpr` capped at 2, font from `var(--mono)`); the 25-frame hash test and the restart case; the press-ripple test; the Services visual suite; the CI line for it; the one-device-pixel tolerance on the canvas backing-store **height** only (width, crop and every frame's pixels stay exact; documented in CHECKS 8b).
- Services production code: no change. `services-style` and `services-design-parity` pass and the 20 Services picture tests are at or below 0.13%.
- Proof (branch merged with `Final-production` at `08ce526`): `npm ci` ok; `npm run lint` 0 errors, 6 warnings; `npm run typecheck` clean; `npm run test` 172 passed; `npm run build` ok; `npm run e2e` 196 passed; `npm run compare` 36 passed; `npx playwright test tests/visual/services.spec.ts` 20 passed; `npx playwright test tests/e2e/hero-design-parity.spec.ts` 18 passed; `npm run shots` 8 passed. Compare percentages (1440 / 1024 / 390 / 320): hero 0.00 / 0.00 / 0.00 / 0.11; footer 0.00 / 0.16 / 0.19 / 0.19; Services at most 0.13 (start sections at 390) and 0.07 (services sections); contact 0.01 to 0.15.
- Showed the ring test fails when the ring is broken: with 24 frames instead of 25, three ring tests fail with "every click-ring pixel must match design/hero.html".
- Not checked: a real Android or iPhone, Safari, a screen reader, a slow network.
- **Waiting for Teja** (not ticked): his look at the Netlify preview and his word that Hero and Services are frozen.

## Chosen AI model (T0.1.5)

| | |
| --- | --- |
| Model | |
| Can it see pictures? | |
| OpenCode version | |

---

## Client inputs

Status: `waiting`, `received`, `not needed`. While waiting, use the default in plan section 27. Do not write private data here.

| Input | Needed by | Status | Confirmed value or note |
| --- | --- | --- | --- |
| Lead service and order | T5.1, T13.1 | waiting | |
| Included items per service | T5.1 | waiting | |
| Quotes free? Step wording | Launch | waiting | |
| Prices, inclusions, GST | T7.1 | waiting | |
| Units per kW, tariff order, net metering | T6.1 | waiting | |
| Subsidy check and vendor registration | T6.1 | waiting | |
| About text, start year, project count | T8.1 | waiting | |
| Work and team photos, permission | T8.1, T12.1 | waiting | |
| Reviews with permission | T8.1 | waiting | |
| FAQ approval, response time | T8.1 | waiting | |
| Hours, address, areas, WhatsApp number | T8.1, T11.1 | waiting | |
| Email field optional or required | T10.1 | waiting | |
| Lead email recipients, developer alert email | T9.1 | test copy uses Teja's temporary email; client email at launch | Set in script properties only |
| Old sheet column meanings; sheet owner account | T9.1 | waiting | |
| Netlify plan | T1.1 | waiting | |
| Privacy approval, retention period, contact person | T13.1, launch | waiting | |
| English only | T5.1 | waiting | |

---

## Approvals

Rows changed on 7 December 2026 (the wording before the change is in git history at `c38e4e6`).

| What | By | Date |
| --- | --- | --- |
| Hero design file | Teja | 27 November 2026 |
| Footer design file | Teja | 27 November 2026 |
| Built hero (T3.3.2) | Teja | 29 November 2026 (chat: "approve T3.3.2") |
| Built footer (T4.1.4) | Teja | 29 November 2026 (chat: "approved", with the known footer compare gap) |
| Hero and Services frozen (T23) | Teja | **not given**. Both are merged (PRs #34, #35, #39). Freezing now comes from the AI review in PLAN 24.0; Teja can ask to reopen a part in the chat |
| Final footer (T21), ready for approval | Teja | |
| Content, prices and claims | Client | |
| Privacy policy | Client | |
| Pricing and calculator frozen (T19.3) | Teja | **not given**. Both are merged (PRs #36, #38, #42). Freezing now comes from the F8 review (PLAN 24.0) |
| Pricing section end to end (T24) | Teja | 6 December 2026 (chat: "exactly like the html file … go ahead"). Merged in PR #42 (`c38e4e6`) |
| Tariff and subsidy figures (flags on) | Teja | 6 December 2026 (chat). Record in PLAN 27 (F7); Teja files the official copies |
| Floating buttons (Contact and WhatsApp), frozen | Teja | 7 December 2026 (chat: frozen as they are) |
| Version 5 docs (PR #43) | Teja | Merged 7 December 2026 (`c2a500a`) |
| Launch | Teja and client | |

---

## Known problems

Found in the review of 28 November 2026 (`REVIEW-2026-11-28.md`). **Not re-checked since then:** the rows marked open are checked again in F1 and F2 before any of them is called fixed. Change the status only when the fixing sub-task is proved.

| Problem | Fixed in | Status |
| --- | --- | --- |
| Tailwind not connected; page has almost no styles | T1.1.1, T1.1.2 | fixed in T1.1.1, T1.1.2 |
| `.env.example` holds values; `tsconfig.tsbuildinfo` committed; packages old | T1.1.3, T1.1.4 | fixed in T1.1.3, T1.1.4 |
| No test looks at the screen; browser tests run zero tests | T1.2 | fixed in T1.2.1 to T1.2.4 (T1.2.5 waits for Teja) |
| Buttons nested in links; many buttons work only on the text | T2.1.1 | fixed in T2.1.1 |
| Hero not ported: drawing, map, tabs, Pause, phone layout | T3, T17 | fixed; re-audited in T20 |
| Footer design file overwritten | T0.1.1 | fixed (design file restored in `a876db5`; Teja's final `design/footer.html` ported in T16, `7dea708`; guarded by `tests/unit/design.test.ts`) |
| Built footer is invented, no character wordmark | T4.1 | fixed (T4.1.1 to T4.1.3: `3bc68cd`, `50245f7`, `9e75757`; rebuilt from the final design in T16, `7dea708`; checked part by part against the design in T21) |
| Header not sticky; Escape does not close the menu; missing sections; quote links broken | T4.2, T3.2.3 | fixed in T4.2.1 to T4.2.4 and T3.2.3 (header on /privacy and the 404 page not done, see T4.2.2) |
| Services reuses the hero drawing; no phone drawings; See prices does not open the tab | T5.1, T16, T18 | fixed; final T20 visual audit extended to all five services |
| Typing 300 units gives 2000; unverified figures and claims shown; date error | T6.1.1, T6.1.2 | fixed |
| No roof drawing | T6.2.2 | fixed |
| Made-up plan inclusions and "Popular" labels | T7.1.1 | fixed |
| Form API accepts anything (stub) | T10.1.3 | fixed |
| Old README | T14.1.4 | closed in the version 5 docs pull request (R11) |
| Design files not tested on real phones or Safari | T3.3.2, T4.1.4, T14.1.5 | open |

---

## Changes to the plan

| Date | Change | Why |
| --- | --- | --- |
| 28 November 2026 | Version 2.1: staging branch is `Final-production`; rules for test-site indexing, form origin check, Netlify variables and Lighthouse on staging | Branch already existed; setup checks |
| 29 November 2026 | Version 3.0: sub-tasks (T1.1.1 style), one commit each; T1 to T7 redone or repaired; automatic design, style and comparison checks; proof required; approvals now block; `Docs/CHECKS.md` added; merge commits instead of squash | Review found T1 to T7 unfinished although reported as passing |
| 5 December 2026 | T19.2 visual rework: put the solar calculator and Prices inside one `#pricing` navigation section; restore source-checked residential support panel; return Solar to three proposed system cards plus "Something else?" | Teja's comparison against the approved `design/pricing.html` showed the support panel and card layout were missing/mismatched |
| 5 December 2026 | Version 4.0 (F parts F1 to F21, freeze rule, test audit) | Teja's request for parts that end in a freeze. See `PLAN.md` section 29 |
| 6 December 2026 | Tariff and subsidy confirmed; flags on; Bill in ₹ clickable for a home | Teja's answer in the chat. See `PLAN.md` section 29 |
| 7 December 2026 | Version 5.0: one part per chat, F1 to F24, test review, repo review, launch part; floating buttons frozen | Teja's request for a finished, production-ready site. See `PLAN.md` section 29 |

---

## Part log: F7 (calculator, 8 December 2026)

Branch `task/F7-calculator`, from `f410915` (Final-production after PR #49).

- **Slabs and boundaries (sub-task F7.1):** `tests/unit/estimate.test.ts` now pins each slab alone by difference (0 to 50 at 1.95, 51 to 100 at 3.10, 101 to 200 at 3.40 then 4.80, 201 to 300 at 7.70, 301 to 400 at 9.00, 401 to 800 at 9.50, above 800 at 10.00) and 14 bill values at 0, 1, 50, 51, 100, 101, 200, 201, 300, 301, 400, 401, 800 and 801 units.
- **Expiry (F7.2):** `tests/unit/calculator-gates.test.ts` renders the calculator on 31 March 2027 (subsidy row and government panel shown) and on 1 April 2027 (both hidden; savings stay). The clock uses local dates.
- **Bill box check (F2-31, F7.3):** the e2e check in `tests/e2e/calculator.spec.ts` is anchored to digits and commas.
- **Mutations (F7.4):** first-slab rate 1.95 changed to 1.96: 4 tests fail (CAUGHT). Expiry moved one day later: 2 tests fail (CAUGHT). Both files restored; `git status` shows only the three test files.
- **Review (F7.5):** the calculator matches `design/pricing.html` in the gate tests (exact wording and the 300 unit, 3 kW figures). Built screenshots at 1280 and 390 px show the panels, the stepper and the messages in place. The header and floating buttons overlap the element screenshot only because of fixed positioning.
- **Source record (F7.6):** PLAN section 27. Rates come from third-party summaries, not the official order. The subsidy row links a Delhi page, which is not a Telangana source. Teja to file both official copies.
- **Left open for Teja:** `subsidyVerified` and `tariffVerified` stay `true` (F2-02 decision still open). The bill steps at 101 and 201 units by plan rule; Teja to confirm against the official order.
- Counts: unit 234 pass (28 files); calculator browser 12 pass; lint 0 errors (6 warnings, as before); typecheck clean.

## Part log: F8.9 (9 December 2026, PR #55)

Teja's follow-up after F8.8: the calculations were questioned, the phone switch was rejected, and the government card had blank space.

- **Calculations verified against the official table (`tests/unit/tariff-oracle.test.ts`, 29 tests).** The oracle is written from the TGERC FY 2026-27 table (Appendix A, LT-I domestic; the three groups and their slab rates), not from `lib/estimate.ts`. Results: the energy charges match at every whole unit from 0 to 2,000; the fixed charge matches for loads 0.5 to 7.25 kW; the energy-now, energy-with-solar, fixed-now, fixed-with-solar and saving figures match the oracle (rounded down to Rs 10) for every units value tested; the parts add up to the totals; energy never falls as units rise, and the bill-to-units conversion inverts correctly. The subsidy matches the guideline (₹30,000 and ₹18,000 per kWp, pro rata for part kW, capped at ₹78,000). Hand-checked examples: 100 units ₹252.50; 101 units ₹344.80; 200 units ₹820; 201 units ₹1,027.70; 800 units ₹6,490; 801 units ₹6,500.
- **Open points for the freeze (the arithmetic is not the problem; the reading of the rules is).** (1) The table is read as slab by slab inside the group chosen by the total units. That produces the large steps: 100 to 101 units goes from ₹252.50 to ₹344.80, and 200 to 201 goes from ₹820 to ₹1,027.70. The schedule does not say in words whether slabs apply slab by slab or to the whole bill; this needs confirming. (2) The solar size stops at 10 kW (`suggestedKw`). Above about 1,800 units the net units stay above 800 and the saving with solar is ₹0 (1,810 units: ₹150 / ₹150 / ₹0). (3) Part-kW subsidy is pro rata (2.5 kW gives ₹69,000). The guideline's wording "or part thereof" could mean the full ₹18,000 for the part kW (₹78,000). (4) The planning constants are not tariff figures: 100 units per kW a month, 108 sq ft per kW, 2 panels per kW. (5) Net metering (the band from net units with solar) is taken from the F7 verification report, not re-read from the regulation.
- **Recommendation.** The arithmetic can be frozen now. The rule readings (1) to (3) and the 10 kW cap (2) need Teja's decision first, because changing any of them changes the figures.
- **Phone switch restored (PR 53 layout).** On phones (560 px and below) "For" and "Enter by" are stacked with their captions and full-width pills, as in PR 53 and the design. Only the label changed to "Charges (₹)". Side by side from 561 px up; 12 px side padding from 561 to 1260 px so the label fits. The earlier side-by-side phone layout (F8.8) is withdrawn. The cause of the bad phone look in PR 54: the shared row rule had `align-items:flex-start`, which stopped the groups stretching to full width; and the 360 px font override from PR 53 made the buttons smaller than the design. Both are removed.
- **Government card: blank space removed.** Cause: the site's rule `.te4 section` gives every section 96 px of padding top and bottom, and the key-line blocks were `<section>` elements. They are now `<div>`s. The card also stretched to the column height (`flex:1`), so it showed empty space; it now keeps its own height. Deviation 16 covers this. Checked at 1440, 1280, 1024, 768, 390 and 320 px: no empty space inside the card. At 1440 px the result panel is about 70 px taller than the left column, so there is a gap below the card, outside it.
- **Links renamed.** "Read the MNRE guideline (PDF)" and "Read the TGERC tariff (PDF)", set per document in `content/solar.ts` (`linkLabel`).
- **Mobile checks.** Screenshots at 390 px were compared with the PR 53 picture; the 320 px switch picture matches the design (0.00%).

## Part log: F8.8 (9 December 2026, branch `task/F8-followups`, commit `20b4309`, in PR #55)

Teja's follow-ups after F8.7: the footer ring, the fixed-charge question, the switch row and label, and the government card.

- **Footer ring at 1024 px (fixed).** Cause: the built footer's top was fractional (9812.46875 px at 1024; 1440, 390 and 320 px also fractional), while the design's footer is at 0. A press at a whole pixel lands on a different point of the ring canvas, so the frames differed by 0.24 px. Fix: `components/effects/footer-snap.tsx`, an empty spacer (under 1 px) between `<main>` and the footer, measured before paint and again on resize or when `<main>` changes size. The footer component, its CSS and its animation are unchanged. Before: the footer-ring spec failed at 1024 (frame 17). After: 13 of 13 pass, the ring at 1440, 1024, 390 and 320 px. `footer-snap.spec.ts` checks the whole-pixel top at each width and after a resize. Deviation: footer 12 in CHECKS.
- **Fixed-charge question (answered, not changed).** The linkage is intended. The fixed charge is the connection load times ₹10 (up to 800 units) or ₹50 (above 800), with the band set by the monthly units. With solar, the band is set by the net units (F7 verification, Regulation 1 of 2025 clause 8.1.3), and the solar size is `suggestedKw(units)`, capped at 10 kW. With a 3 kW load, measured in the browser (`calculator-connection-load.spec.ts`, "the fixed-charge rows follow the monthly units"): 800 units gives ₹30 / ₹30 / ₹0; 810 and 1800 give ₹150 / ₹30 / ₹120; 1810 gives ₹150 / ₹150 / ₹0. The unit test `fixed-charge-band.test.ts` pins the same figures. The ₹120 jump at 801 is the band rule, not a bug. The open point: above about 1800 units the 10 kW cap keeps the net units above 800, so the band returns to ₹50 and the saving drops to ₹0. Teja's report of ₹150 / ₹30 / ₹120 "from 1801" was not reproduced; the first slider value past 1800 is 1810.
- **Switch row (done).** "For" and "Enter by" sit side by side at every width. Phones: captions hidden (the groups keep their names for screen readers), smaller buttons; 561 to 1260 px: 12 px side padding. "Energy Charges (₹)" renamed "Charges (₹)". Found by the tests: at 320 and 375 px the label overflowed by 18 px (equal-width buttons); at 1024 px the groups wrapped inside. Fixed with content-sized buttons and the padding step. Deviation 15. The design's stacked picture is not compared at 1260 px and below (words, numbers and pressed states still compared).
- **Government card (done).** Two key-line blocks under the card's text, each with a PDF link (renamed in F8.9): the MNRE guideline (general category: ₹30,000 per kWp for the first 2 kWp, ₹18,000 per kWp for each further kWp up to 3 kWp, no support above 3 kWp) and the TGERC FY 2026-27 schedule (LT-I domestic: ₹10 per kW a month up to 800 units, ₹50 above). Deviation 16, hidden in the picture comparison.
- **PDF endpoint (done).** `app/documents/[file]/route.ts` serves only the files on the allowlist in `lib/documents.ts`, copies in `content/documents/` (byte-identical to `Docs/official-sources/`), `Content-Type: application/pdf`, inline. Any other name answers 404, including `..`. `next.config.ts` lists the PDFs for tracing so the Netlify function ships them. Not verified on Netlify; the build and the local server were checked.

Tests at the end of F8.8: unit 286 of 286 (30 files); e2e 310 of 310 (the full suite, two workers); typecheck clean; lint 0 errors (the one warning is the existing one in `components/lead/lead-form.tsx`).

## Part log: F8.7 (8 December 2026, branch `task/F8-followups`, after PR #53 was merged)

Teja's corrections after the review of the preview (the 100 units / 100 kW screenshot, the box under the panel, the cramped line).

- **Cause of the screenshot value:** the field starts empty and nothing copies units or system size into it (checked in the browser: slider, size buttons, reload). The 100 in the screenshot must have been typed. The design still had the wrong shape: a box under the panel with no section of its own, which made the figure look like a unit count. Corrected by a labelled section and helper text.
- **Real bug found:** the F8.6 line used the class `fx`, which the design already uses for a two-column grid, so the sentence wrapped in a narrow column. Also the section first used the class `fc`, which is the floating quick-links bar (position fixed). Both renamed before any commit.
- **Input:** no characters are removed while typing, so `-2` and `1e2` are rejected rather than changed; empty, zero, negative, non-numeric, more than two decimals and over 100 kW show a message and no figure.
- **Maths:** `billEstimate` rounds each figure down to ₹10 before it adds or subtracts; totals equal the sum of their displayed parts (checked over a grid). Gross units for "now", net units for "with solar". The fixed charge band is picked per scenario.
- **Official basis:** Appendix A, LT-I domestic, fixed/demand charge ₹10/kW/month up to 800 units and ₹50 above; no minimum charge for domestic. Regulation 1 of 2025 clause 2.1(h): for LT, connected load and contracted load are the same. Clause 8.1.3: import and export netted; surplus settlement not priced.
- **Open:** the footer ring test (`footer-ring.spec.ts`, 1024 px) compares the built footer with `design/footer.html`. Its sub-pixel match was accidental in F8.6; the calculator change moved the footer by 0.23 px, so one frame differs. See the status note in the PR.

## Part log: F8 follow-ups (8 December 2026, branch `task/F8-followups`)

Teja's decisions after F8 was merged (`85b49ef`). F9 is paused and starts in the next chat.

- F8.4 (`a3c93a9`): the hero, footer and sticky header browser tests no longer depend on timing under load. Reproduction before the fix: 6 of 18 failed with two busy processes. Shared helper `tests/helpers/hero.ts` pauses the hero layer cycle on both pages; the ring tests read the frame clock; the sticky and footer tests wait for the bar and for the listeners to settle. No UI, CSS or animation changed. Final: 18/18 in two loaded runs; 54/54 on the changed files.
- F8.5 (`9ab7f2a`): "Tariff and subsidy information last checked: 8 December 2026" under the estimate (approved deviation 12). The date changes only after a real re-check. The picture hides only that line, by `data-deviation="checked-date"`.
- F8.6: "Billed load (kW)" box (approved deviation 13) and a separate fixed-charge line: ₹10 per kW a month up to 800 units, ₹50 above (TGERC FY 2026-27, Appendix A, page 289). Saving includes the fixed-charge difference. Mutations caught: solar kW used as billed load; band edge at 800; fixed charge left out of the saving.
- Prices and GST: unchanged ("Quote after a call").
- Limitation kept: "Bill in ₹" converts a bill to units with the energy charges only.
- Found in the full browser run: the footer ring at 1440 px changed one frame after F8.6 (deterministic, not timing). Cause: the billed-load box had fractional line heights, which moved the footer by part of a pixel. Fixed by whole-pixel line heights in `components/v4/te4.css` (`.te4 .bl label` 24 px, hint and fixed-charge line 20 px). No test was loosened. Full `tests/e2e`: 278 passed.

## Part log: F8 (pricing, 8 December 2026)

Branch `task/F8-pricing`, from `2fde179` (Final-production after PR #51).

- **Baseline:** the pricing unit tests pass (50), and the pricing browser tests pass (52: parity, Prices, quote sheet). The design comparisons are between 0.00% and 0.10%, under the 0.3% limit.
- **Findings from the review:**
  - F2-17 (F8.1): the unit test looked for `data-service="other"` anywhere on the page. It now checks each plan card. Mutation (plan cards send `other`): CAUGHT.
  - F2-32 (F8.2): the picture limit cannot see a few-shade change. `tests/e2e/pricing-card-style.spec.ts` compares every plan card, element by element, against the design at 1440 and 390 px, for all five services. Mutation (popular card ring .22 to .24): CAUGHT by the new test, MISSED by the picture check (`Prices: heading` passed).
  - A diagnostic first showed a 24 px list difference. It came from the diagnostic loading the design without the site's fonts. With the same font harness as the real tests, there is no difference.
- **Checked by reading:** no rupee sign while no price is confirmed (`noFigures` in the parity test); "Quote after a call" on every plan card; every plan CTA carries "Plan: <name>"; the custom card sends `other`; the tabs and the phone picker match the design.
- **Result:** unit 240 pass (28 files); lint 0 errors; typecheck clean. Full browser suite: see the handover entry.
- **Frozen 8 December 2026** at the F8.2 commit `7fe61cf`. No open review items. No design file changed.
- **Manual for Teja:** none for this part. Prices and GST stay "Quote after a call" until the client confirms them (PLAN 12, 27).

## F7 source correction (8 December 2026, from the Telangana verification report)

- Report saved as `Docs/research/telangana-solar-verification-2026-12-08.md`. Official sources now in PLAN and `content/solar.ts`: TGSPDCL FY 2026-27 schedule, MNRE guidelines, and the PM Surya Ghar portal. The Delhi page is removed.
- Flags are dated: `tariffVerifiedAt`, `tariffValidFrom`, `tariffValidThrough` (1 April 2026 to 31 March 2027), `subsidyVerifiedAt`. The savings and the bill input stop outside the tariff year, from the visitor's own calendar.
- Net-metered rooftop solar: the with-solar bill already uses net units for the slab (`energy(units - generated)`). Pinned by a unit test (250 units, 2 kW: saving 1,307.50).
- Not changed, on purpose: the visible wording (the design must match exactly), so no "Checked" date shows on the page. `subsidyCheckedOn` stays empty. Teja decides whether to show it.
- Not changed: surplus export is not priced (a surplus is shown as the energy charge saved, with no payment). Fixed charges, duty and taxes are not included, as the report says.
- Flags-off behaviour is unchanged: with the flags off, a home can still type a bill (pinned test).
- Mutations: tariff end date ignored: CAUGHT (2 tests). With-solar bill on gross units: CAUGHT (11 tests). Both restored.
- Unit 239 pass; calculator and services browser tests pass; lint 0 errors; typecheck clean.

## Part log: F2 (test review, code by code)

Branch `task/F2-test-review`, from `c2f4f45` (F1 merged). Every test file was read line by line.

**Sub-tasks**

| Sub-task | What | Proof |
| --- | --- | --- |
| F2.0 | Record F1 merge (PR #44) and Teja's confirmations | commit `433a14c` |
| F2.1 | Review of all 67 test files (`tests/unit` 27, `tests/e2e` 32, `tests/helpers` 2, `tests/visual` 5, `tests/shots` 1) in five groups, read only. Each file got KEEP, FIX, MERGE or REMOVE and file:line findings | five review reports; verdicts summarised below |
| F2.2 | Check the findings in code, and run the mutation table (CHECKS 11.2) | table below |
| F2.3.1 | M10 (quote link default source): unit test added in `tests/unit/quote.test.ts` | M10 CAUGHT (was MISSED) |
| F2.3.2 | M11 (first slab rate 1.95 to 1.96): test added in `tests/unit/estimate.test.ts` | M11 CAUGHT (was MISSED) |
| F2.3.3 | Calculator tests depended on today's date (the subsidy panel closes 31 March 2027). Clock pinned to 7 Dec 2026 | suite passes; no date dependency left |
| F2.3.4 | Other unit gaps closed: kW clamp; roof rounding and negatives; the lead API guard that passed for the wrong reason; body size limit; every lead source accepted; About pictures may be any image type (D13) | 216 unit tests pass (was 209) |
| F2.4 | Remaining findings: owners below, nothing dropped | table below |
| F2.5 | Decisions for Teja: items that remove tests or code | list below |
| F2.6 | Check: `npm run lint` 0 errors (6 warnings: the same as F1); `npm run typecheck` clean; `npx vitest run tests/unit` 216 pass | run on the branch |

**Mutation table after F2** (unit: `npx vitest run tests/unit`; browser: `npx playwright test tests/e2e/services-design-parity.spec.ts -g wrap`)

| # | Result after F2 |
| --- | --- |
| M1 to M8 | CAUGHT (re-run; 1 to 7 tests fail each) |
| M9 | CAUGHT (browser wrap test fails when the wrap is removed) |
| M10 | CAUGHT after F2.3.1 (was MISSED) |
| M11 | CAUGHT after F2.3.2 (was MISSED) |
| M12 | CAUGHT after F13 (duplicate guard removed: the repeat-submission test fails). Was not testable |

Result: 12 of 12 caught after F13.

**Findings and owners** (file: the review's line numbers. Outcome: fixed in F2, or the part that owns the fix)

| ID | Where | Finding | Outcome |
| --- | --- | --- | --- |
| F2-01 | `tests/unit/calculator-gates.test.ts` | Clock dependency: fails after 31 March 2027 | Fixed F2.3.3 |
| F2-02 | `tests/unit/estimate.test.ts` | First slab rate not pinned (M11) | Fixed F2.3.2 |
| F2-03 | `tests/unit/estimate.test.ts` | kW clamp not tested | Fixed F2.3.4 |
| F2-04 | `tests/unit/roof.test.ts` | Rounding and negatives not tested | Fixed F2.3.4 |
| F2-05 | `tests/unit/quote.test.ts` (new) | Quote link default source not tested (M10) | Fixed F2.3.1 |
| F2-06 | `tests/unit/lead-api.test.ts` | Script guard test passed before the guard ran | Fixed F2.3.4 |
| F2-07 | `tests/unit/lead-api.test.ts` | Body size limit not tested at its edge | Fixed F2.3.4 |
| F2-08 | `tests/unit/lead-schema.test.ts` | Only one source rejected; the eight accepted sources were not checked | Fixed F2.3.4 |
| F2-09 | `tests/unit/final-content.test.ts` | About pictures must be `.svg` (contradicts D13) | Fixed F2.3.4; file-exists check to F9 |
| F2-10 | `tests/unit/calculator-gates.test.ts` | Test pins the content flags (`tariffVerified`, `subsidyVerified`). Switching them off breaks the build | Teja decides (F2.5) |
| F2-11 | `tests/unit/footer-year.test.ts` | Expected year uses the local clock, so it changes with the runner's time zone | F5 |
| F2-12 | `tests/unit/contour.test.ts` | Checks only counts and substrings; spacing changes pass | F3 |
| F2-13 | `tests/unit/iso.test.ts` | Origin compared with the code's own constants; x-scale not exercised | F6 |
| F2-14 | `tests/unit/lead-form.test.ts` | UUID fallback never runs; the location line is not asserted | F14: closed in F14 |
| F2-15 | `tests/unit/lead-schema.test.ts` | Phone: only 5 and 9 prefixes tested; the 6 prefix is not | F14: closed in F14 |
| F2-16 | `tests/unit/faq.test.ts` | No case mixes a confirmed subsidy answer with the subsidy switched off | Closed in F12.3: `tests/unit/faq-section.test.ts` renders a confirmed subsidy answer with the subsidy off and on |
| F2-17 | `tests/unit/pricing-section.test.ts` | Plan cards checked against the custom card's `data-service` | Closed in F8.1: every plan card checked for its own service, message and source |
| F2-18 | `tests/unit/pricing-style.test.ts`, `services-style.test.ts`, `hero-style.test.ts`, `contact-style.test.ts`, `footer-style.test.ts` | Keyframes are skipped by the style comparison; one-way comparison in two files | F20 |
| F2-19 | `tests/unit/pricing-style.test.ts` | `.pc-scope-note` check is always empty (the rule is never in the CSS) | Teja decides removal (F2.5) |
| F2-20 | `tests/unit/reviews.test.ts` | Filter and slice order not tested | F11 |
| F2-21 | `tests/unit/services.test.ts` | Test named "unique keys" checks no uniqueness | F6 |
| F2-22 | `tests/unit/no-secrets.test.ts` | Unreadable tracked files are skipped silently | F19 |
| F2-23 | `tests/e2e/hero-acceptance.spec.ts`, `hero.spec.ts` | Keyboard checks use `.focus()` (no real Tab) and loose label matches (R5) | F3 |
| F2-24 | `tests/e2e/hero-ring.spec.ts`, `hero-design-parity.spec.ts` | Reduced-motion test has no positive control; ring checked only in a 300 px crop | F3 |
| F2-25 | `tests/e2e/header.spec.ts` | `browserName` guard can never be false (only chromium runs); tap at a fixed point | F20 |
| F2-26 | `tests/e2e/contact-design-parity.spec.ts`, `footer*.spec.ts`, `sticky-header.spec.ts`, `pricing-design-parity.spec.ts`, `services-design-parity.spec.ts` | Fixed waits (about 30 in the e2e set) | F20 (each owner part in its sub-task) |
| F2-27 | `tests/e2e/contact-design-parity.spec.ts` | Several tests check only design equals built, with no absolute outcome | F17 |
| F2-28 | `tests/e2e/lead-form.spec.ts`, `quote.spec.ts` | Quote values reach the form only for the Accounts button (suspicion a) | F14: closed in F14 |
| F2-29 | `tests/e2e/controls.spec.ts` | `test.skip` on a 404 reports missing `/styleguide` as skipped | F20 |
| F2-30 | `tests/e2e/services.spec.ts` | "Pairs well with" and calculator scroll checks are weak | F6 |
| F2-31 | `tests/e2e/calculator.spec.ts` | Bill switch check is unanchored (matches the old value) | Closed in F7 (anchored to digits and commas) |
| F2-32 | `tests/e2e/pricing-design-parity.spec.ts` | Comparison limit 0.3% can hide a small break in a plan card | Closed in F8.2: `tests/e2e/pricing-card-style.spec.ts` compares each card element by element. Mutation: caught there, missed by the picture check |
| F2-33 | `tests/visual/compare.ts` | Sizes are not compared before the pixel count; 1000 ms fixed waits | F20 |
| F2-34 | `tests/e2e/about.spec.ts`, `final-designs.spec.ts`, `footer-behaviour.spec.ts` | Same 390 px scroll check in three files; a duplicate | Teja decides removal (F2.5) |
| F2-35 | `tests/shots/shots.spec.ts` | No `expect` in the file; it runs in every suite | Teja decides (F2.5) |
| F2-36 | `tests/helpers/ring.ts`, `contact.ts` | `canvasSize` and `ContactSnap` are unused; four helpers are exported but used only in their file; two font helpers duplicate each other | Teja decides (F2.5); the duplicate to F20 |

**Decisions for Teja (F2.5).** Nothing below is deleted yet. Reply in chat if you agree, and the AI does it in the next commit:
1. Remove `tests/shots/shots.spec.ts` (no checks) or move it to a script outside `tests/`.
2. Remove the duplicate scroll tests in `about.spec.ts` and `final-designs.spec.ts`.
3. Remove the `.pc-scope-note` check in `pricing-style.test.ts` (it can never fail).
4. Delete the unused `canvasSize` and `ContactSnap` and un-export the helpers used only in their own file.
5. Keep or change `tests/unit/calculator-gates.test.ts` "shipped settings": it pins the three confirmed values, so switching a flag off fails the unit test as well as the build.

**Weak points R1 to R10 after F2:** R1, R2, R4, R10 closed for the test part (source records and the form side stay with F7, F14, F9). R3 to F13. R5 to F3 and F20. R6, R7, R8 to F20. R13 to F14. R9 closed in F1. R11, R12 closed in version 5.

**Freeze decision for F2:** not frozen yet. Open items are assigned above and in the R table, and each has a part that owns it. Freeze F2 when Teja has answered F2.5 and the pull request is merged.

---

## Part log: F3 (hero)

Branch `task/F3-hero`, from `c432a51` (F2 merged as PR #45).

| Sub-task | What | Proof |
| --- | --- | --- |
| F3.1 | Baseline: hero look check and hero browser tests on `c432a51` before any change | 39 passed; look 1440 0.06%, 1024 0.00%, 390 0.00%, 320 0.11% (limit 0.3%) |
| F3.2 | Style test (F2-18, hero part): keyframes are now compared with the design, not skipped | `tests/unit/hero-style.test.ts`: 4 passed |
| F3.3 | Keyboard: the Drawings test uses a real Tab press (was `.focus()`) and reads the pressed tab once, so the auto-cycle cannot make it pass. Found while mutating: the polled check passed through the 5.2 s auto-cycle | `tests/e2e/hero.spec.ts`; mutation H3 CAUGHT |
| F3.4 | Accessible keyboard labels: exact, case-insensitive match (R5). A substring match let other text pass | `tests/e2e/hero-acceptance.spec.ts` |
| F3.5 | Click ring: reduced motion now has a control (normal motion draws a ring in the same test). Ring frames compare the whole canvas, not only a 300 px crop, when both canvases are the same height (F2-24) | `tests/e2e/hero-ring.spec.ts`, `tests/e2e/hero-design-parity.spec.ts` |
| F3.6 | Menu: the tap-outside point is computed from the open sheet's box (F2-25). Dead Chromium guard removed from the Copy test | `tests/e2e/header.spec.ts` |
| F3.7 | Mutation checks on the hero (CHECKS 11.2 style): H1 keyframe timing changed: CAUGHT by the style test. H2 headline weight 700 to 400: CAUGHT by the look check at all four widths (4 failed). H3 tab focus listener removed: CAUGHT by the keyboard test (was MISSED before F3.3) | runs on this branch |
| F3.8 | Look check after the changes: 1440 0.06%, 1024 0.00%, 390 0.00%, 320 0.11%, all under 0.3% (no visible code changed in F3, so the numbers are the same as F3.1) | 50 passed (hero look and browser tests, header and mobile menu) |
| F3.9 | 390 px overlap of the floating buttons on step 4 | see below |

**390 px overlap (decision).** At 390 px, with the page scrolled so step 4 sits at the same height on both pages, the floating buttons cover part of step 4's text in the design too (the design capsule also covers the end of step 3). The built page keeps the overlap: its frozen buttons (F4) stand on the right and cover the end of step 4's text. **Decision: keep it, as the design has it.** Pictures: `/tmp/bwt-overlap-design.png` and `/tmp/bwt-overlap-built.png` (scratch files on the AI's workspace, not in the repo). Teja looks at it on a real phone (manual).

**Review result (F3 scope):** tabs, layers, Pause and Play, the four steps, the menu, the phone link and Copy → Copied are each covered by a test that passes (`hero.spec`, `header.spec`, `hero-acceptance.spec`), and the pictures match the design within the limit.

**Findings and owners (F3 scope):**
- F2-12 (`contour.test.ts` counts only): the path shapes are also compared with the design by `tests/visual/hero.spec.ts` (`mapLines`). Kept; no change.
- F2-23 (hero keyboard, `.focus()`, loose labels): fixed F3.3 and F3.4.
- F2-24 (ring reduced motion, 300 px crop): fixed F3.5.
- F2-25 (header guard and fixed tap point): fixed F3.6.
- F2-18 (hero keyframes skipped): fixed F3.2.
- Still open, owned by F20 (quality): the fixed waits in the hero specs (`waitForTimeout` in `hero.spec.ts` and `hero-design-parity.spec.ts`), and the visual compare's missing size check (F2-33). Neither changes what the hero shows.

**Manual for Teja:** look at the hero on a real phone (step 4 overlap, menu, call box).

**Freeze decision:** frozen. Every F3 review item is fixed, or assigned to F20 above, and no open item belongs to F3. The freeze takes effect when the pull request is merged. If you ask for changes, the hero returns to "not frozen" and a sub-task is added.

---

## Part log: F4 (floating buttons, frozen: verify only)

Branch `task/F4-floating`, from `c9a9fd0` (F3 merged as PR #46). No look, order, size or wording was changed (PLAN 16.0).

| Sub-task | What | Proof |
| --- | --- | --- |
| F4.1 | Contact scrolls to `#contact`, saves the quote values with source `floating` | `tests/e2e/floating-buttons.spec.ts` (new), passes |
| F4.2 | WhatsApp opens a new tab with safe `rel`, and the text matches `design/footer.html` after decoding (the built page does not encode the apostrophe; the words are the same) | same file, passes |
| F4.3 | At 320 px, no footer link or the copyright line is under the buttons at the page end | same file, passes |
| F4.4 | Layout at nine widths, from 320 to 1440 px (stack, insets, labels, tooltips, hover and focus) | `tests/e2e/floating-icons-layout.spec.ts`, passes (already in CI) |
| F4.5 | Mutation checks (CHECKS 11.2 style): | see below |

**Mutations (all run on this branch, restored afterwards):**
- F4-M1, Contact source `floating` to `direct`: CAUGHT.
- F4-M2, WhatsApp text changed: CAUGHT.
- F4-M3, WhatsApp new-tab `target` removed: CAUGHT.
- F4-M4, right inset of the stack moved by 6 px in `floating.css`: CAUGHT (9 failed, one per width).

**Results:** lint 0 errors (6 warnings, the same as before); typecheck clean; unit 216 pass; browser 28 pass (floating buttons, floating layout, links, controls, final designs).

**Not changed, on purpose:** the two buttons, the stack, the look, the WhatsApp text and the Contact target. The plan's note that the Contact button in the design links to `contact.html#contact` is a known, approved difference: the build uses `#contact` with the source (PLAN 16.0).

**Found, not in F4's scope:** the `controls.spec.ts` skip on a 404 (F2-29) stays with F20.

**Manual for Teja:** look at the two buttons on a real phone at 320 px (PLAN 16.0; F20 device list).

**Freeze decision:** frozen. Verified and recorded; no open item in F4's scope.

---

## Part log: F5 (footer)

Branch `task/F5-footer`, from `5be2947` (F4 merged as PR #47).

| Sub-task | What | Proof |
| --- | --- | --- |
| F5.1 | Baseline on `5be2947`: footer unit and browser checks | 53 browser and 13 unit pass; look 1440 0.00%, 1024 0.01%, 390 0.02%, 320 0.19% (limit 0.3%) |
| F5.2 | Year test (F2-11): the expected years are written out (2026, 2027, 2031) and the time zone is pinned to India, so the test no longer depends on the machine | `tests/unit/footer-year.test.ts` |
| F5.3 | Style test (F2-18, footer part): keyframes are compared. The floating-button keyframes (`fc-in`, `fc-rp`, `fc-ping`) are checked from `floating.css`; its button rules stay with F4 | `tests/unit/footer-style.test.ts` |
| F5.4 | Ring (F2-26): a ring that starts on release is checked after the mouse is let go; reduced motion has a normal-motion control in the same test | `tests/e2e/footer-ring.spec.ts` |
| F5.5 | Redraw after resize: a page resized from 1440 to 390 px holds the same picture of the word as a fresh page at 390 px (new) | `tests/e2e/footer-behaviour.spec.ts` |
| F5.6 | Mutation checks: | see below |

**Mutations, all run on this branch and restored:**
- F5-M1, the word is not redrawn on resize: CAUGHT by the new resize test.
- F5-M2, `.fcopy` font size changed in `footer.css`: CAUGHT by the style test.
- F5-M3, the year fixed to 2026 in the component: CAUGHT by the year test (2 cases fail).

**Results after F5:** lint 0 errors (6 warnings, the same as before); typecheck clean; unit 216 pass; browser 54 pass (footer look at four widths, behaviour, parity, ring). Look: 1440 0.00%, 1024 0.01%, 390 0.02%, 320 0.19% (limit 0.3%). The shift pictures at 0.21, 0.5 and 0.79 px are 0.00 to 0.19%.

**Done-when check (PLAN 17):**
- Look at four widths: pass.
- The word reads "Thriveni": the drawn word matches the design's picture within the limit at four widths (pixel check).
- Hover rules: pass (`footer-behaviour`, `footer-design-parity`).
- Redraw after resize: pass, new test (F5-M1 proves it can fail).
- Redraw after the font loads: **not tested on its own.** The look check takes its picture after the fonts load, so the final state is checked, but the moment of the redraw is not. Recorded as an open item below.
- Ring matches the design on all 25 frames: pass (`footer-ring`).

**Findings and owners (F5 scope):**
- F2-11 (year, time zone): fixed F5.2.
- F2-18 (footer keyframes): fixed F5.3.
- F2-26 (footer fixed waits, about 20 in the footer specs): **left with F20** (R7, the fixed-wait clean-up). Replacing them safely needs the manual clock that `footer-ring` uses. They do not change what the footer shows.
- The shift pictures in `tests/visual/footer.spec.ts` (F2 visual note): **kept.** They test sub-pixel placement at 0.21, 0.5 and 0.79 px, which the first test does not cover.
- `ALLOWED` in `footer-design-parity.spec.ts`: documentation only, read by no code. Kept with a comment, a nit.
- Font-load redraw: **open, owner F20** (a test that waits for the font and checks the picture at that moment).

**Freeze decision:** frozen. Every F5 item is fixed, or owned by F20 as above. The font-load redraw is recorded as an F20 item because it is a quality test, not a look or behaviour change. If you want it before the freeze, say so in chat and it becomes F5.7.

**Manual for Teja:** look at the footer on a real phone (the word, the links, the © line).

### F5 CI fix (PR #48 check failed: run 47836193635, job cancelled at the 20-minute limit)

- **Cause:** the job runs about 17 to 19 minutes on the main branch. The end-to-end step ran with one worker (14.1 min), and the total went over `timeout-minutes: 20`. Nothing failed: the 275 end-to-end tests and all look checks had passed before the cancel.
- **Fix 1 (time):** `playwright.config.ts` uses two workers in CI (`process.env.CI ? 2 : 1`). Locally it stays at one. The end-to-end step now takes 8.2 min. The whole sequence (lint, typecheck, test, e2e, hero, services, footer) took 12.5 min locally in CI mode. `check.yml` and its 20-minute cap are unchanged; they belong to Teja.
- **Fix 2 (flake found by Fix 1):** with two workers the hero ring test at 390 px and 320 px failed (canvas heights 21 and 62 device px apart). The hero cycles its layers every 5.2 s and each layer has a different height, and the two pages cycle on their own clocks. The test now pauses both pages (`#motion`), selects Solar on both, and waits until both pages report the same height four reads in a row. The test passes in CI mode.
- **Result:** lint 0 errors, typecheck clean, unit 216 pass, e2e 275 pass, hero 4 pass, services 20 pass, footer 7 pass, all in CI mode.

---

## Part log: F6 (services)

Branch `task/F6-services`, from `e010685` (F5 merged as PR #48; that merge is the current Final-production head).

| Sub-task | What | Proof |
| --- | --- | --- |
| F6.1 | Baseline on `e010685`: services unit, browser and look checks | unit 18 pass; browser 44 pass; look max 0.13% (390 px, limit 0.3%) |
| F6.2 | Style test (F2-18, services part): keyframes are compared with the design, as for hero and footer | `tests/unit/services-style.test.ts` |
| F6.3 | Content test (F2-21): the test named "unique keys" checked no uniqueness. Now: ids and drawing keys are unique, and each service has its own drawing key (solar, cons, plan, acc, web) | `tests/unit/services.test.ts` |
| F6.4 | "Pairs well with" (F2-30): every button is tried; each opens its own service and Solar closes (was: first button only) | `tests/e2e/services.spec.ts` |
| F6.5 | Calculator link (F2-30): the hash must change to `#calculator` (a page already near the calculator could pass) | same file |
| F6.6 | Tab test (F2 services note): renamed to what it checks (tabindex 0). A real Tab test is a follow-up | `tests/e2e/services-design-parity.spec.ts` |
| F6.7 | Mutation checks: | see below |

**Mutations, all run on this branch and restored:**
- F6-M1, construction's drawing key set to `solar` (duplicate): CAUGHT by the content test.
- F6-M2, every "Pairs well with" button opens Solar: CAUGHT by the pairs test.
- F6-M3, the open service title size changed (`.dp h3`) in `te4.css`: CAUGHT by the look check at 1440 px.
- F6-M4, the rail hover colour changed in `te4.css`: CAUGHT by the style test.

**Results after F6:** lint 0 errors (6 warnings, the same as before); typecheck clean; unit 218 pass; browser (services, parity) 24 pass; look: max 0.07% at 1440 and 1024, 0.13% at 390, 0.04% at 320 (limit 0.3%).

**Done-when check (PLAN F6):**
- Five services, open and closed states, four widths: the look check compares every service open at four widths (20 pictures); the closed state is the start picture in each of those runs. Pass.
- Tabs: pass (`services-design-parity`, rail states and aria).
- List layout under 900 px: pass (the phone tests and the 390 and 320 pictures).
- Arrow keys: pass (`services-design-parity`, arrow keys on the phone list do nothing; the wide-screen keys are compared with the design).
- "Pairs well with" buttons: pass, now every button (F6.4).

**Findings and owners (F6 scope):**
- F2-18 (services keyframes), F2-21 (content test name), F2-30 (pairs, calculator): fixed F6.2 to F6.5.
- Real Tab order through the rows: **not tested** (F6.6 renamed the test instead). Owner F20 (quality).
- `SHARED_BASE` skips the whole `a` and `button` rules in `services-style.test.ts`. Intended (the design sets link colour and no underline). Kept, with the reason in the code. Nit.
- One-way comparison in the style test (a new declaration in te4.css is not flagged). Kept; the design is the reference. Nit.
- Fixed waits in `services-design-parity.spec.ts` (150 and 80 ms): **owner F20** (R7).
- `tests/visual/services.spec.ts` checks the start and services sections in one test. Kept; `expect.soft` would be a F20 quality change.

**Freeze decision:** frozen. Every F6 item is fixed, or owned by F20 as above. The freeze takes effect when the pull request is merged.

**Manual for Teja:** look at the services on a real phone (the list, the open service, Pairs well with).

## Part log: F9 About (9 December 2026, branch task/F9-about)

- **Picture test (done).** `tests/unit/final-content.test.ts` no longer requires `.svg`. It requires an allowed picture type under `/images` and that the file exists in `public/`. The svg placeholders pass it today.
- **Rain (done, defensive).** `components/v4/ascii-rain.tsx` acts on the newest observer entry (the last one), not the first, and never takes a negative time step. Teja's audit saw the rain stop on 3 of 40 page loads; 30 fresh loads of the new test (`tests/e2e/about-rain.spec.ts`) all show movement, before and after the change, so the stop could not be reproduced here. The test stays as a regression check.
- **Design match (done).** `tests/visual/about.spec.ts` compares the design's About page (its header to the closing band) with the built `#about` at 1440, 1024, 390 and 320 px: 0.05 to 0.10% different, limit 0.3%. Pictures and the rain are hidden on both pages for this compare only (the design has no pictures and an animated rain). Added to the CI check.
- **Pictures (done, via `a0b1766`).** The four JPG pictures are in. They are drawn illustrations, not photographs; Teja's real photos are still T12.1.2. `content/about.ts` points at them.
- **Hero without card (done, Teja).** The hero picture has no frame, radius, shadow or background; it sits on the page. Plan cards keep their card (`cardx`).
- **Pictures cannot be dragged (done).** Every About picture has `draggable=false`, `user-select:none`, and shows the not-allowed cursor on drag.

**Photo files (were needed; now in via `a0b1766`):**

| File | Where it shows | Alt text | Suggested size |
|---|---|---|---|
| `about-hero.jpg` | Intro picture, 560 × 440 px | A Hyderabad home with solar panels on its roof | 1,120 px wide or more |
| `about-plans.jpg` | "01 / Plan" card, 400 × 300 px | Architectural floor plans on a drawing sheet | 800 px wide or more |
| `about-build.jpg` | "02 / Build" card | A house under construction, floor by floor | 800 px wide or more |
| `about-accounts.jpg` | "03 / Books" card | Two desks, one for accounting and GST work and one for web design and development | 800 px wide or more |

Place them in `public/images/`, then in `content/about.ts` point the four `src` values at the new files (the test checks each file exists).

## Part log: F10 Work (10 December 2026, branch task/F10-work)

- **Rule.** The section shows only when three confirmed photos with a file exist (`lib/work.ts`, `WORK_MIN_PHOTOS = 3`). The plan's F10 line said "at least one project"; section 13.1 and T8.1.1 say three, and the code, unit tests and styleguide already use three. The F10 line in `Docs/PLAN.md` now says three to match.
- **Shown state tested.** `tests/unit/work-section.test.ts` renders the section with made-up test records: hidden with none, two, an unconfirmed photo or a missing file; shown with three (heading, the first photo large on desktop, captions, unconfirmed photos never rendered); filter pills only with two services.
- **Each test proven.** The threshold was set to 2: two hidden-state tests failed. The filter pills were set to show with one service: one test failed. Both restored.
- **Live site.** Still hidden: no `#work`, no heading, no nav link (`tests/e2e/work.spec.ts`).
- **Freeze.** Frozen in the hidden state, as the plan says. Real project photos and written permission are needed from Teja before the section can show; nothing unconfirmed is published.
- **Why it is hidden now.** The client has no real project photos yet, so the section is built and tested but not shown. It is built for the future: when real photos and written permission arrive, the section appears on its own, with no code change beyond the photo list.
- **How to add work photos later (for Teja or the developer):**
  1. Put each real photo in `public/work/` (JPG, wide enough for a large frame, for example 1,152 px wide or more).
  2. In `content/work.ts`, add one entry to `WORK_PHOTOS` with `src` set to the file path, the service (`solar`, `construction`, `drawings`, `accounts` or `websites`), a plain alt text, the area, size and year, and `confirmed: true` only after the client has confirmed that photo and its caption.
  3. Once three confirmed photos with files exist, the section shows. Filter pills appear once two services have photos.
  4. Check the shown state at 1440, 1024, 390 and 320 px, and run `npm run test` and `npm run e2e`. The test `tests/e2e/work.spec.ts` checks the live site is still hidden until then; update it when the section goes live.
- **Real photos and permission** are needed from Teja before any photo is shown. Never add AI pictures (plan 13.1).

## Part log: F11 Reviews (10 December 2026, branch task/F11-reviews)

- **Analysis.** The rules were in place (`lib/reviews.ts`: written permission, non-blank quote, name and area, at most three, hidden when none). Missing: a render test of the shown and hidden states. The `service` field is stored but not shown; the plan does not ask for it, so the design is unchanged.
- **F11.1 (`ba86e1d`).** `ReviewsSection` takes its reviews as a prop, default `content/reviews.ts`. `tests/unit/reviews-section.test.ts` (8 tests): hidden with none, unpermitted, or blank fields; shown with permitted reviews; unpermitted never rendered; at most three in order; ruled layout with no image, button or carousel.
- **Mutation checks (CHECKS 11).** Each rule broken on purpose, then restored: permission check removed (CAUGHT, 3 failed); blank name check removed (CAUGHT); blank quote check removed (CAUGHT); limit of three removed (CAUGHT); hidden check counts unpermitted reviews (CAUGHT); section does not hide when empty (CAUGHT, 3 failed).
- **Live site.** Still hidden: no `#reviews`, no heading (`tests/e2e/reviews.spec.ts`). The styleguide layout uses plain sample text, not reviews.
- **Freeze.** Frozen in the hidden state, with zero open items in the review. Real reviews with written permission are needed from Teja before the section can show.

**How to add reviews later (for Teja or the developer):**

1. Get written permission from the customer for the quote, their name and their area.
2. In `content/reviews.ts`, add one entry to `REVIEWS` with the quote, name, area, the service (`solar`, `construction`, `drawings`, `accounts` or `websites`), a unique `id`, and `permissionOnFile: true`. Never invent a review or a name.
3. The section shows once one permitted review exists, and shows up to three, in list order.
4. Check the shown state at 1440, 1024, 390 and 320 px, and run `npm run test` and `npm run e2e`. `tests/e2e/reviews.spec.ts` checks the live site is hidden; update it when reviews go live.

## Part log: F12 FAQ (10 December 2026, branch task/F12-faq)

- **Decision.** Teja asked on 10 December 2026 for the FAQ to show, not stay hidden. The 17 answers are the design's wording (`design/contact.html`). They are confirmed in `content/faq.ts` (F12.1). The subsidy answer still shows only while `solarConfig.subsidyVerified` is true and today is on or before its expiry (2027-03-31). Any answer can be set back to `confirmed: false` to take it off the live site.
- **Subsidy "Checked" line.** The plan's section 14 asks for "Checked <date>" on the subsidy answer. The design does not show it, and the design wins (`solar.ts` keeps `subsidyCheckedOn` empty), so the answer shows without it.
- **Groups.** The plan's older table names two groups (Solar, General). The design and the code use four: Solar, Building and drawings, Pricing, Working with us. The design is the reference.
- **F12.1 (`d74d647`).** The 17 answers confirmed. **F12.2 (`234b879`).** `FaqSection` takes its items and subsidy state as props. **F12.3 (`19c5219`).** `tests/unit/faq-section.test.ts` (9 tests): hidden with none, three, an unconfirmed fourth, or the subsidy answer while the subsidy is off; shown with every confirmed answer (closed), no unconfirmed answer, the subsidy answer only while shown, and topic tabs for groups with answers. It also pins the real content.
- **Mutation checks (CHECKS 11).** Each rule broken on purpose, then restored: threshold 4 to 3 (CAUGHT, 4 failed); confirmed filter removed (CAUGHT, 4 failed); subsidy gate removed (CAUGHT, 4 failed); visibility counts unconfirmed answers (CAUGHT, 2 failed); section does not hide when empty (CAUGHT, 4 failed).
- **F12.5 (`94a3a1c`).** Found in a look check at 390 px: the phone showed the topic dropdown and the tab row together. The tab row is now hidden at 640 px and below. The new phone e2e test fails without the rule (CAUGHT).
- **Live site.** `tests/e2e/faq.spec.ts`: the FAQ shows with Solar selected and every answer closed; Work and Reviews stay hidden.
- **Freeze.** Frozen with zero open items in the review. Teja to check the wording once: the factual answers (for example "around 25 years" for panel warranties, the Gruha Jyothi line and the 108 sq ft figure) are the design's text. If any is wrong, set its `confirmed` to false in `content/faq.ts`.

## Part log: F13 Apps Script (10 December 2026, branch task/F13-apps-script)

- **Plan.** The script's decisions were already in `apps-script/Code.gs` and `Email.gs`. F13 tests them as they are, by running the real files in a Node sandbox with fake Google services. Behaviour of the script was not changed except for the one bug below.
- **F13.1 test loader.** `tests/helpers/apps-script.ts` loads the three `.gs` files into a `vm` context with fakes for SpreadsheetApp (an in-memory sheet), LockService (a lock that can be busy), PropertiesService, MailApp (quota and failure can be set), Utilities, ContentService and ScriptApp. A fake Date check uses shape, not `instanceof`, because the script's Dates come from the sandbox.
- **F13.2 tests.** `tests/unit/apps-script.test.ts` (25 tests at first; 37 after the template and header work): a new row gets a `TE-` ID, PENDING, New and a normalised phone; a repeated `submissionId` adds no row and gets the same ID; a bad UUID, a wrong or missing key, a filled trap field, a body over 10 KB, malformed JSON, an invalid phone, email or service are refused; a busy lock answers BUSY; a missing Leads tab answers SERVER; the email subject, Reply-To only with an email, HTML escaping; no quota or a mail failure leaves the row PENDING with the right attempts; the timer sends PENDING and hand-typed rows, skips SENT rows, retries stale SENDING rows but not fresh ones, and marks a row FAILED after five attempts with one developer alert.
- **Bug found and fixed (F13.3).** A hand-typed row with no Received date made `buildLeadEmail_` throw (`Utilities.formatDate` on an invalid date). The email was never sent and the row failed all five attempts. Plan 18.4 step 5 says such rows must send. The test "sends a hand-typed row ... even with no Received date" failed before the fix. Fix: the email says "Time not recorded" when the date is invalid.
- **Mutation checks (CHECKS 11).** 18 guards broken one at a time, each restored from a saved copy: all 18 CAUGHT (see CHECKS 11.2). Two first runs were MISSED and the tests were strengthened (body size, SENT skip).
- **Email layout review.** The lead email was rendered from a sample enquiry and screenshotted at 390 px and 900 px. No sideways scroll at either width. Buttons stack on the phone; details and message read well. Not changed: the "Came from" line shows the raw source ID (for example `hero`). It can be shown with a label later if Teja wants.
- **Checks.** `npx tsc --noEmit` exit 0. `npx vitest run` 364 passed (35 files), including the 25 new tests. ESLint: the new files have no errors; one warning is the existing one in a file this part does not touch.
- **Manual for Teja (not run by the AI).** Deploy the test copy of the script (Apps Script editor > Deploy > Manage deployments, new version of the web app, same URL as the test site's `/api/lead`). Then:
  1. Run `setupSheet` once by hand if the Leads tab is new, and `installTrigger` once.
  2. Send one enquiry from the preview site with a real phone number and a real email you control.
  3. Check the row: a `TE-` Lead ID, the phone as 10 digits, Email status SENT, Attempts 1, Follow-up New.
  4. Check the email: subject `New enquiry: <Service> | <Name> | <Area>`, the buttons work, Reply-To is the customer's email.
  5. Send the same enquiry again (same page, reload the request if possible): only one row should exist.
- **Not done here.** The live Google Sheet and mail were not touched. The manual steps above are Teja's.

## Part log: F13 customer email (10 December 2026, branch task/F13-customer-email)

- **What changed.** `apps-script/Email.gs` only. The team email keeps PR 62's structure and palette and gets a "Next step" box. A new customer thank-you email is sent after the team email, only when the customer gave an email address. Business details come from one constant, pinned by a test to `content/site.ts`.
- **Order and safety.** The team email is sent and marked SENT first. The customer email follows in its own step. If it fails, the row stays SENT, the team email is never resent, and the developer gets an alert with the Lead ID only. No sheet column was added, so the live `Leads` tab still matches.
- **Tests.** `tests/unit/apps-script.test.ts`: 31 tests pass, including the customer email content, Reply-To, no customer email without an address, customer failure handling, escaping, plain-text version, and the business-details pin.
- **Mutation checks (CHECKS 11).** Customer sent with no address: CAUGHT. Customer failure not caught: CAUGHT. Customer name not escaped: CAUGHT. Customer Reply-To removed: CAUGHT. Customer sent before the team email: CAUGHT. All restored from a saved copy.
- **Layout.** Both emails rendered and screenshotted at 390 px and 900 px. No sideways scroll.
- **Open.** Full postal address is not on the site, so the customer email shows city and state only. Teja to supply the address if wanted. Confirm the signature email (`thrivenienterprise@gmail.com`) and the reply inbox (`NOTIFY_TO`) are the right mailboxes.
- **Deploy.** Paste `Email.gs` into the live script, then Deploy → Manage deployments → Edit → New version. The URL stays the same. Test with one enquiry from the live site.

- **Final template (10 December 2026, PR #68 `f13-squash`; header change in PR #67).** Both lead emails now follow the final template exactly: the team email ("New website enquiry", facts card with icons, Call / WhatsApp / Email buttons, quoted message) and the customer email ("Dear <first name>,", reference pill, "What happens next" steps, Call and WhatsApp buttons). The header is one small PNG (brand name, tagline, bar and corner art, about 13 KB, 64 colours; source `apps-script/email-art/header.html`). The footer corners and line icons are PNGs (source `apps-script/email-art/art.html`). All are stored in `apps-script/Art.gs` (base64) and attached to each email inline (`cid:`), so they show without any website request. The corner art is a close drawing of the template's shapes, not a pixel copy. Customer replies go to the public business address; the team inbox is never shown to customers (test). The team email has no Email button when the customer gave no email. The template has no signature block, so none is printed. Checks: tsc 0; eslint 0; vitest 376 passed (full run); mutation checks on the template rules all caught. Previous local commits on `task/F13-email-v3` (an earlier palette) were not carried over.
- **Header as one PNG (PR #67, merged).** The lead email header (brand name, tagline, bar, corner art) is one PNG of about 13 KB, `cid:header`, from `apps-script/email-art/header.html`. It replaces the text header and the separate corner image, so the brand name shows even when mail apps block web images. Test: "has every image the templates use" lists `header`. Checks: 376 tests passed, tsc and eslint 0; renders at 700 and 390 px: no overflow, no broken images.
- **Squash (PR #68, `f13-squash`).** All F13 work from PRs 62 to 67 was squashed into one commit on top of `058a86c`, so `Final-production` gets one clean F13 commit. Its code tree is identical to `Final-production` after PR 67. This branch then adds docs and source tidy-ups (unused header block removed from `art.html`; test and doc counts corrected). Not force-pushed.

## Part log: F14 Lead form and API (10 December 2026, branch task/F14-lead-form-v2)

- **Plan.** F14 from PLAN: the quote-link default test, failure states and focus, and the Turnstile wiring check. Two small fixes that Teja asked for in the same branch: the About picture cursor, and closing the services list on phones. No keys were written by the AI.
- **F14.1 Quote links.** `tests/unit/quote.test.ts` (new group, 2 tests) reads every `data-quote` link in `components/` and `app/`: each names a `data-source` the server accepts (`SOURCE_IDS`), and each static `data-service` is one the form knows. A link that loses its source fails the test. `tests/e2e/quote-links.spec.ts` (2 tests, 1440 and 390 px): every visible quote link (about ten on the home page) opens the page in a fresh browser context, fills the form with its own service and message, submits with `/api/lead` mocked, and the request carries that link's source. This closes F2-28.
- **F14.2 Focus and failure states.** `tests/e2e/lead-form.spec.ts`, four new tests: after a failure, focus goes to "Try again"; after a refused Turnstile token, focus goes to "Try again"; after success, focus goes to the thank-you message; with a service chosen and the name empty, focus goes to the name field, and its error is shown.
- **F14.3 Turnstile wiring.** `tests/unit/turnstile-wiring.test.ts` (4 tests): the widget reads `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, only the server route reads `TURNSTILE_SECRET_KEY`, both names match `Docs/DEVELOPER.md`, the script comes from Cloudflare's domain, and a missing secret fails closed. A renamed setting would otherwise fail closed on the live site with no message, so this test catches it first. The sandbox cannot reach `challenges.cloudflare.com` (proxy 403), so the browser tests mock Turnstile; the live widget was not checked from here.
- **F14.4 F2 findings closed.** F2-14: `newSubmissionId` fallback (no `randomUUID`) now tested for a version 4 UUID that changes each call; the WhatsApp location line is tested as present only when a location was typed. F2-15: phone numbers starting with 6, 7, 8 or 9 are accepted and 5 is refused. F2-28: covered by F14.1. R2 closed.
- **Fix 1: About picture cursor.** The rule `#about img { cursor: not-allowed }` showed the red disabled cursor all the time. Now the cursor is normal on hover, and `not-allowed` only while the mouse button is held (`#about img:active`), so a press and a drag show it; release brings the normal cursor back. Pictures are still not draggable or selectable. Test: `tests/e2e/about-pictures.spec.ts` checks the cursor at rest, while pressed, while dragged, and after release, at 1440 and 390 px. Changed: `components/v4/te4.css`.
- **Fix 2: phone services list can close.** On phones the open service could not be closed: tapping its row only selected it again. Now tapping the open row closes it, tapping a closed row opens it, and tapping another row opens that one. The About card links still open their service, even when the list is closed. Opening stays optional, and the list still starts with Solar open. Desktop is unchanged. Changed: `components/sections/services.tsx` (`folded` state). Tests: `tests/e2e/services.spec.ts` (two phone tests); `tests/e2e/services-design-parity.spec.ts` now checks the close on phones, then reopens the row so both pages show the same detail. **This is a deliberate difference from `design/services.html`**, which keeps the open row open; approved by Teja's request in this branch.
- **R13 (lint warning, `components/lead/lead-form.tsx`), kept open on purpose.** React Compiler skips the form component because React Hook Form's `watch()` cannot be memoised. The warning does not change what the form does. Draft saving uses `watch()`: moving it to `useWatch` would also save the empty first render before the saved draft is restored, which can lose a typed draft on the next reload. Not changed in F14. **Decision for Teja:** accept the warning, or allow a separate change to draft saving with its own test.
- **Checks.** Unit: 386 passed (36 files). Typecheck clean. Lint: 0 errors; 6 warnings, five from local sandbox configs and R13. Browser: final full run `npx playwright test tests/e2e`: 329 passed, 0 failed. (An earlier full run had one failure, the design parity test; fixed as above and passing on its own at both widths.)
- **Mutation checks (CHECKS 11.2, F14).** M10 (default source removed in `lib/quote.ts`): caught by two unit tests. M10b (one link's `data-source` removed): caught by the source scan. Both files restored from copies; `git diff` clean.
- **Manual for Teja.** (1) In Netlify, set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` to Cloudflare's test keys for the preview (names only; values are Cloudflare's published test keys, linked from `Docs/DEVELOPER.md` section 5.3). (2) Send one enquiry from the preview; check one row in the sheet and the team email. (3) On a real phone: open and close a service; press and drag an About picture on a computer to see the cursor.
- **Freeze.** F14 is frozen when the pull request is merged.

## Part log: F15 Popup (10 December 2026, branch task/F15-popup)

- **Plan.** F15 from PLAN: build the popup once, using the one enquiry form (D9); opens 15 s after arrival; never opens again in the same browser; closes by its button, Escape or a tap outside; remembers that it was shown; tests for each; never blocks the floating buttons. Wording is `[CONFIRM]` (plan 27), so the popup is built and tested but off on the live site until Teja approves it.
- **F15.1 Rules (`lib/popup.ts`).** Pure functions: the delay is clamped to 10 to 20 s (default 15 s); one check of the rules returns stop, wait, hold (5 s) or open. Shown-once storage in `te.popup.v1`; if storage is blocked, once per page load. Tests: `tests/unit/popup.test.ts` (10 tests).
- **F15.2 Component (`components/lead/popup.tsx`, `popup.css`).** A timer counts visible time only (a hidden tab does not count; the time between a hidden stretch and the return is not counted, fixed during the work). Cancel for good: the form section 30% on screen (checked on each tick), a quote link or form button pressed, or typing in a form. Hold 5 s: a focused field, the open menu (`#sheet.open`), an open dialog (photo lightbox), or the held calculator slider. Desktop: a 380 px panel at the bottom right. Phone: a bottom sheet of at most 60% of the screen, with a grip to swipe down. Close: the ✕ button (44 px), Escape, or a swipe on phones. A tap outside does not close it. It never takes focus. While open, the floating buttons are hidden (plan 16.2).
- **F15.3 One form (D9).** `components/lead/lead-form.tsx` gained two props: `variant="short"` (name, mobile and service only, for the popup) and `idPrefix` (IDs `pop-*` in the popup, `lead-*` in the contact section). Contact section unchanged: same IDs, same behaviour, same tests. Draft saving keeps only the fields a form shows, so the popup never blanks the contact form's other fields. `te:draft` event: "Add more details" closes the popup, scrolls to the contact form and shows the typed values there.
- **F15.4 Floating button hint.** After a close, the form button's label reads "Form is here" for 4 s (plan 16.1). The look, order and size are unchanged.
- **F15.5 Switch.** `content/site.ts`: `POPUP.enabled` is `NEXT_PUBLIC_POPUP_ENABLED === 'true'`. Off on the live site until Teja approves the wording. The test build turns it on (`playwright.config.ts`), and every other test starts with the popup marked as shown (`tests/helpers/popup-shown-storage.json`), so it never interrupts them.
- **Tests.** `tests/e2e/popup.spec.ts` (14 browser tests, using Playwright's clock): opens once after 15 s and not on reload (focus not taken, floating buttons hidden, page still scrolls); closes with ✕ and not by a tap outside; closes with Escape; Add more details keeps typed values; an enquiry from the popup is sent with source `popup`; a quote button before 15 s stops it; reaching the form before 15 s stops it; typing in a form before 15 s stops it; a hidden tab does not count; waits while the menu is open (phone), then opens within 5 s; phone sheet fits 320 px at most 60% high and closes on swipe; stays on screen at 1440 px with a 44 px close button; "Form is here" shows and clears; storage blocked shows once per page load. `tests/unit/popup-config.test.ts`: the popup is off unless the variable is set.
- **Quote-link test.** `tests/e2e/quote-links.spec.ts` now marks the popup as shown in its own contexts.
- **Fixes found by the full run.** (a) The popup panel used the class `pop`, which the Prices section already uses for its "Most asked" card, so the popup CSS restyled that card. The panel is now `enq`. (b) The contact form's listbox and fieldset ids had been renamed (`spl`, `g-s`); they are back to the original ids, so the contact section is unchanged.
- **Checks.** Unit: 397 passed (38 files). Typecheck clean. Lint: 0 errors; 6 warnings (five sandbox configs, R13 as before). Browser: 343 passed, 0 failed (full `tests/e2e`, chromium, with the sandbox font mock). Mutations on the popup rules (`lib/popup.ts`): once-only removed, cancel removed, hold removed, page-load memory removed; each caught by unit tests, file restored and re-checked (10 of 10 pass).
- **Manual for Teja.** (1) Read the popup wording on the preview (`components/lead/popup.tsx`: "Tell us what you need", "We will call you back.", "Add more details") and approve it. (2) Turn it on: set `NEXT_PUBLIC_POPUP_ENABLED` to `true` in Netlify (preview first), or after approval on the live site. (3) On a real phone: the bottom sheet, the swipe down, and the keyboard opening when a field is tapped.
- **Not checked here.** Real phones; the keyboard on a real device; Google's guidance on popups is a judgement, recorded in plan 16.1.
- **Freeze.** F15 is frozen when the pull request is merged.

## Part log: F16 Final designs (10 December 2026, branch task/F16-final-designs)

- **Plan.** F16 from PLAN: look check and behaviour check for all six design files, at 1440, 1024, 390 and 320 px, including every state; fix any difference section 7.3 does not allow; report every percentage; limit 0.3%, never raised.
- **Baseline.** Look checks on the merged head (d60cda7): 43 passed. Gaps found: the hero check covered only the default tab; the contact check did not cover the service dropdown.
- **F16.1 Hero tab states (`tests/visual/hero.spec.ts`).** Each of the five tabs is now compared at every width (20 comparisons). The tab is clicked with a DOM click on both pages. A mouse click scrolled the built page and showed the sticky header in the picture only; that was a test artefact, not a design difference.
- **F16.2 Contact dropdown state (`tests/visual/contact.spec.ts`).** The open service dropdown is compared on the two phone widths (390 and 320 px), where it is the visible control. The design's control is `#spb`. At 768 px and up the service pills show and the dropdown is hidden on both pages, so the state does not apply there.
- **Result.** No design difference was found. Nothing in the six files was changed. The two new checks passed on the first correct run.
- **Checks.** Look checks: 105 passed (tests/visual plus pricing pixel checks in tests/e2e). Highest difference by file: hero 0.11% (320 px), footer 0.19% (320 px), services 0.13% (390 px), about 0.11% (1024 px), contact 0.05% (390 px), pricing 0.10% (768 px). Calculator (not one of the six) 0.13% for information. Unit: 397 passed. Full browser suite: 343 passed.
- **Not checked here.** Hover, touch, timing and keyboard behaviour are checked by the behaviour tests in tests/e2e, not by the look checks. Real devices are not checked (device list in F20).
- **Freeze.** F16 is frozen when the pull request is merged.

## Part log: F17 Contact (10 December 2026, branch task/F17-contact)

- **Plan.** F17 from PLAN: review the contact section once more against `design/contact.html`; connect the sheet test address and the Cloudflare test values in Netlify (no key value written by the AI); check the thank-you and failure screens on the preview; freeze when the review passes.
- **F17.1 Review (no code change).** The contact section matches the design: look checks at 1440, 1024, 390 and 320 px pass at 0.00% to 0.05% (empty, errors and the phone dropdown). The thank-you and failure screens are compared against the design in `tests/e2e/contact-design-parity.spec.ts` and pass. The lead form tests (`tests/e2e/lead-form.spec.ts`) pass.
- **F17.2 Environment names.** `.env.example` holds the six names with nothing after `=`. The code reads `APPS_SCRIPT_URL`, `APPS_SCRIPT_KEY`, `TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` (names only; no value is in the repo).
- **Manual for Teja (not done by the AI).** Follow DEVELOPER.md section 8b, F17 row. (1) In Netlify, Deploy Previews context: `APPS_SCRIPT_URL` and `APPS_SCRIPT_KEY` set to the test script and test key. (2) Confirm the Cloudflare test values in the same context (`TURNSTILE_SECRET_KEY` and `NEXT_PUBLIC_TURNSTILE_SITE_KEY`). (3) Send one test enquiry from the preview: one sheet row, one email. (4) Check the thank-you screen. (5) Check the failure screen. Report the names only, never the values.
- **Freeze.** F17 is frozen after the manual steps are confirmed in the chat and recorded here.

## Part log: F18 Brand and photos (11 December 2026, branch task/F18-brand)

- **Plan.** F18 from PLAN: use the brand kit Teja uploaded; add only the images the site needs; check width, height, alt text and lazy loading; if photos are missing, report partly done.
- **F18.1 Icons and social image (`app/`).** Added the Next.js file-convention files from the kit's `nextjs-app` folder: `favicon.ico` (16, 32, 48), `icon.svg`, `apple-icon.png` (180 px), `opengraph-image.png` and `twitter-image.png` (1200 by 630 px; byte-identical, so one picture) with their alt text. Decision: the plan's wording says `public/images/`, but Next.js picks up these names only from `app/`; the page photos stay in `public/images/`.
- **F18.2 Not added, by decision.** Logo lockups (SVG and PNG), the 192 and 512 px Android icons and `site.webmanifest` (the site is not an installable app), and the brand sheet. The approved designs already show the wordmark, so the lockups would not be used; the kit's source files stay in the zip.
- **F18.3 Absolute links (`lib/site-url.ts`, `app/layout.tsx`).** The social image needs an absolute address. `metadataBase` now comes from `NEXT_PUBLIC_SITE_URL` (live domain in Netlify production only), then `DEPLOY_PRIME_URL` (previews and branches), then localhost. Unit test: `tests/unit/site-url.test.ts` (4 tests).
- **F18.4 Checks.** `tests/e2e/brand-assets.spec.ts` (7 tests): each file served with the right type; the page links the icons and the social image; every picture on the home page has alt text, width and height; pictures below the first screen are lazy, except the About hero, which is marked high priority on purpose.
- **F18.5 Photos: partly done.** The kit has no photos. The About pictures in `public/images/about-*.jpg` are drawn illustrations, not photographs, and they are shown (F9). Teja's real photos are still needed (T12.1.2 stays unticked); see the manual steps.
- **Docs.** PLAN, PROGRESS, CHECKS and HANDOVER updated. The F17 row now says done and frozen.

## Part log: F18 update (11 December 2026, task/F18-brand, pull request #73)

- **Conflict.** Pull request #72 (F17 docs) merged as `80b5aa2`. The F18 branch merged that head (no history rewritten). Conflicts were in PLAN, HANDOVER and PROGRESS only; both sets of entries are kept (F16 and F17 rows and the F17 log first, then this F18 log).
- **Final images from Teja.** `app/favicon.ico` is the uploaded 16, 32 and 48 px icon. `app/opengraph-image.png` and `app/twitter-image.png` are the uploaded 1200 by 630 px pictures (they differ from each other; the earlier kit copy is replaced). The uploaded icon is a 1024 px PNG wrapped in an SVG tag (600 KB, not a vector), so it is not used: `app/icon.png` (192 px) and `app/apple-icon.png` (180 px) are made from the 1024 px PNG. `app/icon.svg` is removed.
- **Alt text.** Social images: "Thriveni Enterprise logo, a teal leaf mark, with the name and the words Sustainable Power Solutions".
- **Copy check (for Teja).** The text inside the uploaded social images reads "Sustainable Power Solutions", "Innovative Energy Storage", "Clean Power Infrastructure" and "Global Energy Innovation". The site's services are solar, construction, drawings, accounts and websites, and there is no storage or global service in the copy. Used as sent; Teja to confirm.
- **Photos hidden.** `ABOUT_PHOTOS_SHOWN = false` in `content/about.ts`: the About hero and the three plan pictures are not rendered. Their frames stay, so the approved layout is kept. The work section stays hidden (`WORK_PHOTOS` is empty).
- **Checks.** About look check passes at 0.06% to 0.11% (limit 0.3%). Brand browser test: 8 passed (includes a check that no About picture or work section reaches the page). Unit: 401 passed.

## Part log: F18 final decision (11 December 2026, task/F18-brand, pull request #73)

- **Images.** Teja decided to keep the earlier images, not the newer uploads. The app now has `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png`, `app/opengraph-image.png` and `app/twitter-image.png` as in the earlier kit (the earlier icon was the kit's `icon.svg`, so the 192 px `icon.png` made from the newer upload is removed). Alt text for the social images is the earlier wording.
- **First deploy: hidden sections.** The work section, the reviews section and the About pictures are hidden on this deploy. They have no real photos or reviews yet. Each stays hidden until real content exists: `WORK_PHOTOS` (empty), `REVIEWS` (empty), `ABOUT_PHOTOS_SHOWN` (false). Teja does not need to be asked again about these.
- **Checks.** Brand browser test: 8 passed (now also checks that `#reviews` is absent). The earlier full browser suite (348 passed, plus the three test updates that pass) was run before this image change; only icon files and docs changed since.

## Part log: F19 SEO and privacy (11 December 2026, branch task/F19-seo-privacy)

- **Plan.** F19 from PLAN: robots, sitemap, redirects, noindex on staging only, the `/privacy` page, the 404 wording, analytics only with a real approved ID, tests for each rule.
- **F19.1 Search rules (`app/robots.ts`, `app/sitemap.ts`, `lib/site-context.ts`).** Production (`CONTEXT` = production): robots allows the site, blocks `/styleguide`, and names the sitemap; the sitemap lists `/` and `/privacy`. Every other build: robots disallows everything and the sitemap is empty. `X-Robots-Tag: noindex, nofollow` was already on every non-production build (`next.config.ts`, F18 and earlier).
- **F19.2 Manifest (`app/manifest.ts`). Reverses the F18.2 decision.** F18 chose not to add `site.webmanifest`. The plan asks for a manifest, so it is added now: name, short name, start URL, colours `#EBEEE8`, and the two kit icons (`/icon.svg`, `/apple-icon.png`). It is metadata only; the site is not an installable app.
- **F19.3 Titles and structured data (`lib/seo.ts`, `app/layout.tsx`, `app/page.tsx`).** The title and description moved to `lib/seo.ts` (same text as before). Home has a canonical link to `/` and a LocalBusiness block (name, description, phone, email, Hyderabad). No street address, hours, prices or reviews, because none are confirmed.
- **F19.4 Redirects, 404 and privacy.** The redirects in `next.config.ts` were already in place from earlier parts; each is now checked. The 404 page keeps its wording and three buttons, and now has the header and footer (`PageHeader` and `SiteFooter prefix="/"`, so links go to `/#...`). The header is a simple one because no approved design exists for these pages; the home header is not reused.
- **F19.5 Privacy page (`content/privacy.ts`, `app/privacy/page.tsx`).** The text from PLAN Appendix A, with the `[CONFIRM]` phrases left out instead of shown as markers: the "Last updated" line, the legal name and address (only "Thriveni Enterprise, Hyderabad" stays), the 24-month retention figure (replaced by "as long as needed ... unless a longer period is needed for a contract, accounts or law"), and the contact person and reply time. The page shows a draft note while `PRIVACY.approved` is false on non-production builds, and sets its own canonical link. Teja must approve the wording; then `PRIVACY.approved` becomes true.
- **F19.6 Analytics (`lib/analytics.ts`, `components/analytics/`).** The Google tag loads only on production with a valid `NEXT_PUBLIC_GA_ID` (pattern `G-` plus 4 to 12 letters or digits); otherwise nothing loads and `track` does nothing. Events: `quote_click`, `popup_shown`, `popup_closed`, `lead_success`, `lead_error`, `whatsapp_click`, `call_click`, `calculator_use` (once per page view), `pricing_tab`. Only the source, the service and a short error code are sent (`turnstile`, `network`, `server`); no names, phones or messages.
- **F19.7 Footer prefix (`components/footer/site-footer.tsx`).** The footer takes an optional `prefix` so links work on other pages. The home page output is unchanged.
- **F19.8 Checks.** Unit: 11 new tests (`tests/unit/seo-analytics.test.ts`). Browser: 9 new tests (`tests/e2e/seo.spec.ts`), plus two older 404 tests scoped to the main area because the new header made their link names match twice. Full browser suite: 356 passed, 4 skipped. Footer look check: 0.19%, under the 0.3% limit.
- **Not done here, by decision.** No Google Analytics ID is written anywhere; Teja sets it in Netlify. `NEXT_PUBLIC_SITE_URL` is not changed by this part; it is confirmed in Netlify (see the report). No Search Console submission before launch.

### F19 follow-up (11 December 2026, same branch and pull request)

Teja's review of the first F19 pull request:
- **About pictures restored.** `ABOUT_PHOTOS_SHOWN` is true: the four About pictures show again. Only the work section and the reviews stay hidden. (The F18 decision to hide the About pictures was wrong; Teja had only asked to hide work and reviews.)
- **Privacy text.** Approved by the client: `PRIVACY.approved` is true, so the draft note is gone. The text is now the full policy (19 sections, with the items for the data collected, the providers and the rights), not the short draft. Changes from the draft: the date is shown (11 December 2026); the contact person and reply time are removed; the 24-month figure stays as proposed, for Teja to confirm; the postal address is not in the text (only "Hyderabad, Telangana, India").
- **Header and footer.** `/privacy` and the 404 page now use the home page's own header (the navbar markup and menu script) and footer. A new `.page-top` wrapper makes the header styles apply outside the hero. The floating chat and WhatsApp buttons appear on both pages. A browser test compares the header and footer sizes and colours with the home page at 390 and 1440 px.
- **404 wording.** "Oops, this page is not here", the reasons it may happen (moved page, broken link, typing mistake), and three buttons: go to the home page, see our services, contact us. The "404 error" label is removed. The page still returns HTTP 404.
- **Analytics ID and site URL.** `NEXT_PUBLIC_GA_ID` is set for all deploy contexts; the code still loads it only on the production build (see the report for the site URL note).
- **Checks.** Full browser suite 361 passed. Look checks 61 passed (footer 0.19%). Unit tests run again.
- **404 number (11 December 2026, Teja's last change).** A large "404" sits above the heading. The 404 wording, buttons, header and footer are unchanged. F19 is frozen after this change.

## Part log: F20 Quality (11 December 2026, branch task/F20-quality)

- **Plan.** F20 from PLAN: full browser suite, every look check, mutation checks again, a keyboard pass, sideways scrolling at 320 to 1920 px, the workflow proposal, an accessibility scanner proposal (no package without approval), the device list, and a freeze of the parts that still pass.
- **Baseline on `0cc2b3c`.** Lint 0 errors, 6 known warnings. Type check clean. Unit 412 passed. Browser suite 361 passed. Look checks 61 passed (highest 0.19%).
- **New tests.** `tests/e2e/keyboard-pass.spec.ts` (skip link on each page, one h1, language, visible focus ring, header links by keyboard, the menu by keyboard with Escape returning focus, footer links reachable and named, every visible contact field labelled): 10 tests. `tests/e2e/no-sideways-scroll.spec.ts` (home, privacy and 404 at 320, 360, 390, 768, 901, 1024, 1366, 1440, 1920 px and phone landscape): 30 tests. `tests/unit/about-files.test.ts` (closes R4): 5 tests. All pass.
- **Mutation checks, run again.** 12 of 12 caught: M1 to M8, M10, M11, M12 by unit tests, M9 by the browser test. Each file was restored after its check; `git status` shows no change to source.
- **Performance.** Home 203 KB gzip, privacy 143 KB, 404 203 KB (aim 170 KB). Images: the four About pictures are 100 KB each, the social images 64 KB each. R16 is open for Teja's decision.
- **Freeze.** Frozen in F20 (the AI's review passed; open items are listed in the Findings table): F8, F9, F13, F15, F18 (with work and reviews hidden), F19 (Teja's instruction). Not frozen: F7 (tariff source record, Teja, section 27), F20 itself (R6, R7, R8, R16, R17 and the device list).
- **Decisions by Teja (11 December 2026).** Accessibility scanner: proceed (done, R8 closed). Page weight: accepted for now (R16). Fixed waits: accepted, left to F21 (R7). Workflow line: Teja added `contact.spec.ts` in PR #76 (R6).
- **Merge order.** PR #76 first (one line in `.github/workflows/check.yml`). Then PR #75. The two touch different files, so #75 needs no change after #76 merges. A local test merge of `Final-production` + #76 + #75 applied cleanly.
- **Contrast fix.** The big "404" on the 404 page was too light (1.7:1 on the page). Changed to `#2A6B4C` (5.4:1), a darker green of the same colour family. Found by the new scanner.

## F21 test review (task/F21-test-review)

Five read-only reviews covered all 98 `.ts` files under `tests/` (41 unit, 46 e2e, 4 helpers, 1 shots, 6 visual). Each finding has an ID here. Status words: **fixed** (changed in this branch, tests pass), **assigned** (open, owner F21 part 2), **removal** (waits for Teja's yes in the chat, F2.6), **note** (no change needed), **protected** (file from CHECKS; only a new, stronger test or Teja's OK).

Part 1 checks: unit 418 passed; `tsc` clean; `eslint` clean on `tests/unit` and `tests/e2e`; the 10 changed browser specs 113 passed, none skipped. Full browser suite: see the PR. Part 2 is recorded below (F21 part 2, PR #78).

### Fixed in part 1 (false passes or wrong names)

| ID | File | What was wrong | Fix |
|---|---|---|---|
| U-A01 | `tests/unit/popup-config.test.ts` | Returned before asserting when the variable was `true` | Asserts `POPUP.enabled` equals the variable |
| U-A04 | `tests/unit/lead-api.test.ts` | "missing settings" test never reached the script-key guard | Renamed; added a missing-script-key case after the Turnstile token passes |
| E-A04 | `tests/e2e/popup.spec.ts` | Attribute checked only after Close | Asserts `data-popup-open` while open |
| E-A17 | `tests/e2e/faq.spec.ts` | Title said "one at a time", not tested | Renamed to what it checks |
| E-A07 | `tests/e2e/lead-form.spec.ts` | Trap-field test checked before the send could happen | Waits up to 1.5 s for a request; none expected |
| E-A10 | `tests/e2e/footer-behaviour.spec.ts` | Blank canvas would pass | Fails unless drawn pixels exist on both pages |
| E-B03 | `tests/e2e/keyboard-pass.spec.ts` | Label test passes on an empty list | Requires at least one visible field |
| E-B04 | `tests/e2e/keyboard-pass.spec.ts` | "reached" used `.focus()`, not Tab | Renamed to "can take keyboard focus" |
| E-B12 | `tests/e2e/calculator-connection-load.spec.ts` | `₹30` matched `₹300` | Whole-figure match |
| E-B14 | `tests/e2e/pricing-final.spec.ts` | Empty card loop passes | Requires cards |
| E-B16 | `tests/e2e/sections.spec.ts` | Empty menu passes | Requires menu links |
| E-B22 | `tests/e2e/about-rain.spec.ts` | Did not prove the band left the screen | Asserts it is out of view before it comes back |
| E-B23 | `tests/e2e/work.spec.ts` | Placeholder 2 absent could mean never present | Asserts it exists before the filter |
| U-B15 | `tests/unit/calculator-gates.test.ts` | Title date (6 Dec) disagreed with the body (8 Dec) | Date removed from the title |
| U-B04 | `tests/unit/calculator-gates.test.ts` | Title claimed Business mode | Renamed to what it checks |
| U-B05 | `tests/unit/popup.test.ts` | Title claimed component wiring | Renamed; it tests the step function |
| U-B03 | `tests/unit/documents.test.ts` | Title claimed a PDF match | Renamed; it compares the document data |

### Assigned to F21 part 2 (open)

| ID | File | Note |
|---|---|---|
| R-01 | `tests/visual/compare.ts` (protected) | Sizes are not compared before pixel counts. Serious. Plan: new visual test file that checks size first |
| R-02, R-04, R-06, R-07 | `tests/visual/*` (protected) | Fixed waits in `openBoth`/`settle`; About pictures hidden on both sides; wholePixel returns without assert; two sections in one test. Notes or new checks |
| R-03 | `tests/visual/hero.spec.ts` (protected) | Hides the Work link if the build lacks it. Needs Teja's OK |
| R-05 | `tests/visual/footer.spec.ts` (protected) | Shift test omits 1024 px. Needs Teja's OK |
| R-08 | `tests/shots/shots.spec.ts` (protected) | 8 tests with no assertion. Capture script; move or label |
| R-09 | `tests/helpers/ring.ts` | `canvasSize` unused. Removal, needs Teja's yes |
| R-10 | `tests/helpers/ring.ts`, `tests/visual/compare.ts` | `siteFonts` duplicated. Merge |
| R-11 | `tests/helpers/contact.ts` | `ContactSnap` unused; `mockServer` export used only inside. Fix |
| E-A01, E-A02, E-A03 | `tests/e2e/seo.spec.ts` | Loose robots regex; title says calculator event but body does not click; no-op `page.route` |
| E-A05, E-A06 | `tests/e2e/popup.spec.ts` | Quote test cannot isolate; title overclaims |
| E-A09 | `tests/e2e/lead-form.spec.ts` | Reload test: decide between reload and goto after the draft-save wait |
| E-A13, E-A14, E-A20, E-A21 | footer, floating-buttons, about/work/reviews, pricing-design-parity | Duplicates. Merge into one file each. Some are removals |
| E-A15 | `tests/e2e/floating-buttons.spec.ts` | `test.skip` hides a failure when the group is hidden. Decide the state |
| E-A16 | `tests/e2e/controls.spec.ts` (protected) | Skips any 404. Needs Teja's OK or a new stronger test |
| E-A18, E-A19, E-A22 to E-A28 | various | Notes or small renames (see reviewer list); no false pass confirmed yet |
| E-B01 | `tests/e2e/quote-links.spec.ts` | Assertions wrapped in `if`. Needs each link's expected service and message listed |
| E-B08 | `tests/e2e/final-designs.spec.ts` | `#lead-service` checked non-empty only. Needs the exact value of the option |
| E-B05 | `tests/e2e/final-designs.spec.ts` | Checked: `aria-expanded` is asserted after ArrowDown. No change |
| E-B02, E-B10, E-B13, E-B19, E-B20, E-B21, E-B24 to E-B31 | various | Renames, notes, or R7 fixed waits |
| U-A02, U-A05, U-A06, U-A09, U-A10, U-B01, U-B06 | unit tests | Removals (see the list below) |
| U-A03, U-A07, U-A08, U-A11 to U-A20 | unit tests | U-A08 rename; U-A11 and U-A12 merges; others notes |
| U-B02, U-B07, U-B08 to U-B14 | unit tests | U-B07: `F > 0.5` is loose; tighten to the hill amplitude. Others notes |
| R7 | e2e (69 fixed waits) | Accepted by Teja for F21; each is still to get its own check |

### Removals waiting for Teja's yes (F2.6, nothing deleted yet)

- U-A02 `pricing-section.test.ts:98-102`: asserts strings are absent from code.
- U-A05 `lead-api.test.ts:52-57`: duplicate of the boundary test at 203-213.
- U-A06 `turnstile-wiring.test.ts:31-35`: text scan.
- U-A09 and U-A10 `estimate.test.ts`: duplicates.
- U-B01 `pricing-style.test.ts:88-100`: guard checks a class that does not exist (`.pc-scope-note`), so it is vacuous.
- U-B06 `services.test.ts:25-30`: uniqueness test already covered.
- E-B06 `final-designs.spec.ts:6-13`: duplicate sideways loop.
- E-B09 calculator negative duplicate; E-B11 screenshot-only test at `calculator-connection-load.spec.ts:239-247`.

### Notes

- Test counts after part 1: unit 418 (was 417 after F20: +1 for U-A04's new case). Browser count unchanged except renamed tests.
- The R17 items (F2-29, F2-33; F2-25 was fixed in F3.6) stay open under R-01, R-03 and E-A16. They are assigned to F21 part 2.

## F21 part 2 (task/F21-part-2)

Teja's answers (11 December 2026): removals approved, "carefully". Protected items: new stronger tests beside them, not edits to the protected files. Privacy text, `NEXT_PUBLIC_SITE_URL` (Production only, done in Netlify), and the sitemap (a fixed file in the repo before launch, for Search Console) are as recorded above.

### Removals (approved, done)

| ID | File | Why removed |
| --- | --- | --- |
| U-A05 | `tests/unit/lead-api.test.ts` | "refuses a body over 10 KB" duplicated the boundary test, which checks both sides of the limit |
| U-B01 | `tests/unit/pricing-style.test.ts` | Checked a class (`.pc-scope-note`) that no longer exists. The "no scope note" test covers the output |
| U-B06 | `tests/unit/services.test.ts` | Uniqueness of ids and keys is already implied by the exact list test below it |
| E-B06 | `tests/e2e/final-designs.spec.ts` | Sideways scroll at 1440, 1024, 390 and 320 px is checked in `no-sideways-scroll.spec.ts` |
| E-B09 | `tests/e2e/calculator-connection-load.spec.ts` | The "negative input" test is covered by the invalid-values test, which includes `-2` and checks the same things. The "value kept" check is not kept |
| E-B11 | `tests/e2e/calculator-connection-load.spec.ts` | Screenshot with no assertion |

### Kept after review (not removed, with reasons)

| ID | File | Reason |
| --- | --- | --- |
| U-A02 | `tests/unit/pricing-section.test.ts` | Renders the page and checks the scope note is absent. It is a real check of output, not dead code |
| U-A06 | `tests/unit/turnstile-wiring.test.ts` | Guards that the secret is not in the browser widget. Important for security |
| U-A09, U-A10 | `tests/unit/estimate.test.ts` | Each pins values others do not (for example `unitsFromBill(1000)` and `suggestedKw(500)`). They overlap in part, so they are not exact duplicates |

### Protected files (no edits, stronger tests added)

| ID | What was done |
| --- | --- |
| R-05 | New `tests/visual/footer-sizes.spec.ts` runs the footer's fractional-position check at 1024 px. `footer.spec.ts` is unchanged |
| R-01 (footer) | The same new file compares PNG sizes before the pixel count, at all four widths. `compare.ts` is unchanged, so other checks still rely on the pixel count only (R-01 open for them) |
| E-A16 | New `tests/e2e/styleguide-served.spec.ts` checks the test build serves `/styleguide`, so the skip in `controls.spec.ts` cannot hide a missing page. `controls.spec.ts` is unchanged |
| R-03, R-04, R-07, R-08, R-02, R-06 | Not changed. These need your OK to edit protected files, or a separate decision. They stay open (see the verdict table) |

### Other fixes in part 2

- U-B07: `contour.test.ts` now pins F(1150, 330) = 1.1938 to three decimals. The old check (> 0.5) would pass after most changes. The neighbouring hills add to the peak value, so the peak is not exactly 1.
- R-09 (`canvasSize` unused) and R-11 (`ContactSnap` unused, `mockServer` only used inside its file) removed or made private in `tests/helpers/`.
- E-A01: the staging robots check now matches the exact `Disallow: /` line.
- E-A03: a route that only continued requests was removed.
- E-A02, U-A08: titles now say what the test checks.

### Results

- Unit: 415 passed (418 minus 3 removed unit tests). `tsc` clean. `eslint` clean on tests.
- Mutation table M1–M12 re-run on this branch: **12 of 12 caught** (M9 by its browser test, M12 by `apps-script.test.ts`). The runner restored every source file.
- New visual and e2e files and the changed specs: 50 passed.
- Full browser suite and visual suite on the final state: see the PR description.

### Verdict table (F2 list, every test file)

*Status: as at part 2 (superseded where a later section says so). The static counts were re-counted on 13 December 2026 at commit `61e2650`; the verdicts are not re-checked.*

Static count: the number of `it(`, `test(` and `test.describe` lines, not the number of tests run. Loops and parameterised tests run more. Verdicts: **keep** (no change needed), **fix** (changed in F21), **new**, **keep; open** (a finding stays open, with its ID). Totals: 100 files (98 existing, 2 new). Removed in F21: 6 tests (listed above).

| File | Test declarations (static) | Verdict and finding IDs |
| --- | --- | --- |
| `tests/e2e/about-pictures.spec.ts` | 5 | keep; open: E-A23 open (stale comments) |
| `tests/e2e/about-rain.spec.ts` | 2 | fix: E-B22; R7 fixed waits open |
| `tests/e2e/about.spec.ts` | 4 | keep; open: E-A23 open (stale comments) |
| `tests/e2e/accessibility.spec.ts` | 1 | keep |
| `tests/e2e/brand-assets.spec.ts` | 5 | keep; open: E-A22 open |
| `tests/e2e/calculator-connection-load.spec.ts` | 13 | fix: E-B12, E-B09 and E-B11 removed |
| `tests/e2e/calculator.spec.ts` | 12 | keep |
| `tests/e2e/contact-design-parity.spec.ts` | 16 | keep; open: E-B24 open |
| `tests/e2e/controls.spec.ts` | 1 | keep; protected; E-A16 covered by styleguide-served.spec.ts; skip unchanged |
| `tests/e2e/documents.spec.ts` | 3 | keep |
| `tests/e2e/faq.spec.ts` | 5 | fix: E-A17 renamed |
| `tests/e2e/final-designs.spec.ts` | 10 | fix: E-B06 removed, E-B08 open |
| `tests/e2e/floating-buttons.spec.ts` | 4 | keep; open: E-A14, E-A15 open |
| `tests/e2e/floating-icons-layout.spec.ts` | 1 | keep |
| `tests/e2e/footer-behaviour.spec.ts` | 9 | fix: E-A10 (blank canvas) |
| `tests/e2e/footer-design-parity.spec.ts` | 10 | keep; open: R7 fixed waits open |
| `tests/e2e/footer-ring.spec.ts` | 4 | keep; open: R7 fixed waits open |
| `tests/e2e/footer-snap.spec.ts` | 2 | keep; open: R7 fixed waits open |
| `tests/e2e/footer.spec.ts` | 1 | keep; open: E-A13 open (merge) |
| `tests/e2e/header.spec.ts` | 8 | keep |
| `tests/e2e/hero-acceptance.spec.ts` | 4 | keep |
| `tests/e2e/hero-design-parity.spec.ts` | 12 | keep |
| `tests/e2e/hero-ring.spec.ts` | 3 | keep; open: R7 fixed waits open |
| `tests/e2e/hero.spec.ts` | 11 | keep; open: E-B20, E-B21 (R7) open |
| `tests/e2e/ids.spec.ts` | 1 | keep |
| `tests/e2e/keyboard-pass.spec.ts` | 7 | fix: E-B03, E-B04 |
| `tests/e2e/lead-form.spec.ts` | 19 | fix: E-A07; E-A09 open |
| `tests/e2e/links.spec.ts` | 1 | keep |
| `tests/e2e/mobile-menu.spec.ts` | 3 | keep |
| `tests/e2e/no-sideways-scroll.spec.ts` | 1 | keep |
| `tests/e2e/popup.spec.ts` | 14 | fix (part 1 and 2): E-A04; E-A05, E-A06 open |
| `tests/e2e/pricing-card-style.spec.ts` | 1 | keep |
| `tests/e2e/pricing-design-parity.spec.ts` | 7 | keep; open: E-A21 open (duplicates) |
| `tests/e2e/pricing-final.spec.ts` | 9 | fix: E-B14 |
| `tests/e2e/pricing.spec.ts` | 3 | keep |
| `tests/e2e/quote-links.spec.ts` | 2 | keep; open: E-B01 open (guards in the loop) |
| `tests/e2e/quote-sheet.spec.ts` | 3 | keep |
| `tests/e2e/quote.spec.ts` | 2 | keep; open: E-B02 open (name) |
| `tests/e2e/reviews.spec.ts` | 2 | keep; open: E-A19 open |
| `tests/e2e/sections.spec.ts` | 3 | fix: E-B16 |
| `tests/e2e/seo.spec.ts` | 12 | fix: E-A01, E-A02, E-A03 |
| `tests/e2e/services-design-parity.spec.ts` | 10 | keep |
| `tests/e2e/services.spec.ts` | 11 | keep; open: E-A24 note |
| `tests/e2e/smoke.spec.ts` | 1 | keep |
| `tests/e2e/sticky-header.spec.ts` | 4 | keep |
| `tests/e2e/work.spec.ts` | 3 | fix: E-B23 |
| `tests/helpers/apps-script.ts` | 0 | keep |
| `tests/helpers/contact.ts` | 0 | fix: R-11 |
| `tests/helpers/hero.ts` | 0 | keep |
| `tests/helpers/ring.ts` | 0 | fix: R-09 removed, R-10 open |
| `tests/shots/shots.spec.ts` | 1 | keep; protected; R-08 open (capture script, no assertions) |
| `tests/unit/about-files.test.ts` | 2 | keep; open: U-A16 note (JPEG bytes checked by hand) |
| `tests/unit/about.test.ts` | 3 | keep |
| `tests/unit/apps-script.test.ts` | 37 | fix: U-A08 (title) |
| `tests/unit/calculator-gates.test.ts` | 17 | fix: U-B15, U-B04 (titles) |
| `tests/unit/contact-style.test.ts` | 4 | keep; open: U-A12 merge open |
| `tests/unit/contour.test.ts` | 3 | fix: U-B07 (pinned value) |
| `tests/unit/design.test.ts` | 1 | keep; protected; U-A14, U-A15 notes |
| `tests/unit/documents.test.ts` | 6 | fix: U-B03 (titles) |
| `tests/unit/estimate.test.ts` | 26 | keep; open: kept: U-A09, U-A10 overlap other tests but are not exact duplicates |
| `tests/unit/faq-section.test.ts` | 9 | keep |
| `tests/unit/faq.test.ts` | 4 | keep |
| `tests/unit/final-content.test.ts` | 12 | keep |
| `tests/unit/footer-style.test.ts` | 9 | keep; open: U-B12 note |
| `tests/unit/footer-year.test.ts` | 1 | keep |
| `tests/unit/hero-style.test.ts` | 4 | keep; open: U-B11 note |
| `tests/unit/iso.test.ts` | 10 | keep |
| `tests/unit/layer.test.ts` | 2 | keep |
| `tests/unit/lead-api.test.ts` | 21 | fix: U-A04 added case; U-A05 removed |
| `tests/unit/lead-form.test.ts` | 10 | keep |
| `tests/unit/lead-schema.test.ts` | 23 | keep |
| `tests/unit/no-secrets.test.ts` | 2 | keep |
| `tests/unit/popup-config.test.ts` | 4 | fix: U-A01 |
| `tests/unit/popup.test.ts` | 10 | fix: U-B05 (title) |
| `tests/unit/pricing-content-parity.test.ts` | 3 | keep |
| `tests/unit/pricing-format.test.ts` | 3 | keep |
| `tests/unit/pricing-section.test.ts` | 8 | keep; open: kept: U-A02 checks rendered output, not dead |
| `tests/unit/pricing-style.test.ts` | 4 | fix: U-B01 removed |
| `tests/unit/pricing.test.ts` | 3 | keep |
| `tests/unit/quote.test.ts` | 6 | keep |
| `tests/unit/reviews-section.test.ts` | 7 | keep |
| `tests/unit/reviews.test.ts` | 4 | keep |
| `tests/unit/roof.test.ts` | 2 | keep |
| `tests/unit/seo-analytics.test.ts` | 11 | keep |
| `tests/unit/services-style.test.ts` | 4 | keep; open: U-A12 merge open |
| `tests/unit/services.test.ts` | 3 | fix: U-B06 removed |
| `tests/unit/site-url.test.ts` | 4 | keep |
| `tests/unit/tariff-oracle.test.ts` | 11 | keep; open: U-B09 note |
| `tests/unit/turnstile-wiring.test.ts` | 4 | keep; open: kept: U-A06 is a guard that the secret never reaches browser code |
| `tests/unit/work-section.test.ts` | 8 | keep |
| `tests/unit/work.test.ts` | 3 | keep |
| `tests/visual/about.spec.ts` | 1 | keep; protected; R-04 open |
| `tests/visual/compare.ts` | 0 | keep; protected; R-01 for the other checks, R-02, R-06, R-10 open |
| `tests/visual/contact.spec.ts` | 1 | keep |
| `tests/visual/footer.spec.ts` | 2 | keep; protected; R-05 covered by footer-sizes.spec.ts |
| `tests/visual/hero.spec.ts` | 1 | keep; protected; R-03 open (needs Teja OK) |
| `tests/visual/services.spec.ts` | 1 | keep; protected; R-07 open |
| `tests/visual/footer-sizes.spec.ts` | 2 | new: R-01 for footer; R-05 (1024 px shift) |
| `tests/e2e/styleguide-served.spec.ts` | 1 | new: E-A16 (guards the skip in controls.spec) |

### Open items (not fixed in F21 part 2, all assigned)

*Status: as at part 2 (superseded where a later section says so). Items closed later are recorded in 'F21 part 2, round 2' and 'F21 part 3'.*

R-01 (other visual checks), R-02, R-03, R-04, R-06, R-07, R-08, R-10, E-A05, E-A06, E-A09, E-A13, E-A14, E-A15, E-A19, E-A21, E-A22, E-A23, E-B01, E-B02, E-B08, E-B20, E-B21 (R7), E-B24, U-A11, U-A12, R7 (fixed waits, accepted for F21).

These are not yet fixed. Teja's decision is needed on whether the suite is frozen with these open, or whether they go to a further part. The F2 "done when" condition (verdict table for every file, suite frozen) is met for the table; the freeze depends on this decision.

### F21 part 2, round 2 (same PR, #78)

Teja's decisions (11 December 2026, evening): fix the four items recommended before launch. Keep R-03 and R-08 as they are. R7 (fixed waits) waits until after launch. The other cleanup items wait until after launch.

**Fixed in this round**

| ID | File | What changed |
| --- | --- | --- |
| E-B01 | `tests/e2e/quote-links.spec.ts` | Removed the `if` guards. A link with no service or message must now leave that field empty, and the test checks it. Same for the sent request |
| E-B08 | `tests/e2e/final-designs.spec.ts` | The dropdown must hold the value of the option that was picked (`data-v`), and the reopened list must mark that option |
| E-A15 | `tests/e2e/floating-buttons.spec.ts` | The two `test.skip` lines are gone. The floating group must be on screen at the page end; it is (checked by the run) |
| E-A05 | `tests/e2e/popup.spec.ts` | Added a control page in its own browser context, with no click. It must show the popup at the same time, so the empty result after the click is caused by the click |

**Kept as they are (Teja's decision)**

- R-03 (`hero.spec.ts` hides the design's Work link if the built site lacks it): protected file, no change.
- R-08 (`shots.spec.ts`, a capture script with no checks): protected file, no change.
- R7 (about 69 fixed waits, counted at F20; see R7 in the Findings table for the 13 December 2026 count): accepted for now, to be fixed after launch.

**After launch (recommended, not done here)**

R-01 (other visual checks: size before pixels), R-02, R-04, R-06, R-07, R-10, E-A06, E-A09, E-A13, E-A14, E-A19, E-A21, E-A22, E-A23, E-B02, E-B20, E-B24, U-A11, U-A12.

**Turnstile (Cloudflare) on the live site: action needed, not a test issue**

- The form shows "For testing only. If seen, report to site owner". That message appears only when a Cloudflare **test** key is in use.
- `Docs/PLAN.md` and `Docs/DEVELOPER.md` said the live site should use the test keys. This was wrong. Both docs now say production needs real keys from the Cloudflare dashboard. The test-key values were also removed from the docs (only the names and the words stay).
- Why it matters: the test secret key accepts any token. On the live site the spam check does nothing until real keys are set.
- **Teja, to do:** (1) In the Cloudflare dashboard, create a Turnstile widget for the live domain. (2) In Netlify, production context only, set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to the real site key and `TURNSTILE_SECRET_KEY` to the real secret key (names only here; values stay in Netlify). (3) Redeploy production: the site key is built into the page, so a rebuild is needed. (4) Check: the notice is gone, and one enquiry still goes through. Preview deploys keep the test keys.


**Results of round 2.** Full browser suite: 399 passed. Visual suite: 66 passed. `eslint` and `tsc` clean on the changed files. No unit test changed in this round (415 passed before).

## F21 part 3 (task/F21-part-3)

Teja's request (12 December 2026): finish everything before F22, record every open item, and recommend what he should decide. F22 needs zero open findings in F21 (PLAN 24.4).

### About picture: edges fade (Teja's request)

- The hard edge of the About picture (`public/images/about-hero.jpg`) is now faded in CSS (`components/v4/te4.css`, `.te4 .photo.hero-art img`), with a mask: 9% of the width and height at each edge fades into the page colour.
- Why a fade and not a blur: a blur would smear the trees and books at the edges. The fade keeps every pixel sharp in the middle and only softens the edge.
- Checked by screenshot at 1440 px: no hard panel line shows. The image file itself is unchanged.

### Findings closed in part 3

| ID | File | Outcome |
| --- | --- | --- |
| E-A06 | `tests/e2e/popup.spec.ts` | Title now says what the test checks (the "Form is here" tip, then "Contact us") |
| E-A09 | `tests/e2e/lead-form.spec.ts` | Waits until the draft is in session storage before reloading, so the reload cannot race the save |
| E-A19 | `tests/e2e/reviews.spec.ts` | "ruled" removed from the title (it was not checked) |
| E-A22 | `tests/e2e/brand-assets.spec.ts` | Sets the 1440 x 900 viewport the comment relies on |
| E-A23 | `tests/e2e/about.spec.ts`, `about-pictures.spec.ts` | Comments and skip message now say the pictures are shown |
| E-B02 | `tests/e2e/quote.spec.ts` | Title names the "#contact?" form it checks |
| E-B20 | `tests/e2e/hero.spec.ts` | Title names all three parts: moves on, holds on hover, moves again after the mouse leaves |
| U-A11 | `tests/unit/fixed-charge-band.test.ts` merged into `tests/unit/estimate.test.ts` | Tests moved, none deleted. Unit count stays at 415 |
| R-04 | `tests/e2e/about-pictures.spec.ts` | New test: all four About pictures load, scrolling each one into view first (they are lazy-loaded). The screenshot checks hide them on both sides, so this is the check that they really load |
| R-06 | `tests/visual/footer-sizes.spec.ts` (new in part 2) | If the footer does not land on a whole pixel after 3 tries, the test now fails. It used to pass silently |
| U-B07 | `tests/unit/contour.test.ts` | Done in part 2 (pinned value) |

### Findings closed with no change (reason recorded)

| ID | File | Reason |
| --- | --- | --- |
| E-A14 | `tests/e2e/floating-buttons.spec.ts` | The 320 px copyright test is narrower than the all-links test below it. Not a copy |
| E-A21 | `tests/e2e/pricing-design-parity.spec.ts` | The two blocks overlap on href, service and source only. The earlier block checks the price, the later one checks the message |
| U-A12 | `tests/unit/contact-style.test.ts`, `services-style.test.ts` | Each file compares its own design file. The same rule in two files is intended |
| E-A18, E-A24 to E-A28, E-B13, E-B25 to E-B31, U-A03, U-A07, U-A13, U-A16 to U-A20, U-B02, U-B08 to U-B14 | various | Notes from the reviews with no false pass. No change needed |

### Decisions (Teja's answers, 12 December 2026) and what was done

| ID | Decision | What was done |
| --- | --- | --- |
| R-01 | Yes: change the helper `tests/visual/compare.ts` (protected) | The picture **size is checked first**, before any pixel is counted. Width must match exactly; height may differ by 1 px (see below). Found 7 real 1 px differences the old check missed (About at 1024 and 320 px; hero tabs at 390 and 320 px) |
| R-02 | Yes (same file) | The fixed pauses (1000 ms and 600 ms) are replaced by `whenStill`: fonts ready, eager pictures loaded (each waited for at most 5 s; lazy pictures are skipped, because they load only when scrolled to), and two drawn frames. The page is brought to the front first, because a background page does not draw frames |
| R-10 | Yes (same file) | `siteFonts` lives in one place, `tests/helpers/fonts.ts`. `compare.ts` and `tests/helpers/ring.ts` both use it |
| R-07 | Yes (`tests/visual/services.spec.ts`, protected) | Each section is its own test (`start`, `services`): 40 tests instead of 20, same widths and services. A failure names the section. The file was split in place, not in a new file, so there is no duplicate run |
| E-A13 | Yes: remove the duplicate | `tests/e2e/footer.spec.ts` test "only the letters of the word react" removed: `footer-behaviour.spec.ts` checks the same rule. The no-JavaScript test in that file stays |
| E-B24 | Accept | `contact-design-parity.spec.ts` compares with the design only. Accepted as the intended check |
| R7 | Accept, after launch | About 69 fixed waits in the e2e tests (counted at F20) stay until after launch. Recorded as an accepted decision, not an open finding |
| R-03 | Keep as is | `hero.spec.ts` unchanged |
| R-08 | Keep as is | `shots.spec.ts` unchanged |

**One-pixel height tolerance (R-01), please note.** Some pictures are 1 px taller in the built page than in the design, because of rounding in the layout. The size check accepts a 1 px difference in height and nothing more. Width is exact. A larger change, such as a moved footer, still fails. If you want zero tolerance, the site layout would need a sub-pixel fix, which is a design change, not a test change.

**Protected files changed (Teja's yes):** `tests/visual/compare.ts`, `tests/visual/services.spec.ts`, `tests/e2e/footer.spec.ts` (one test removed), and `tests/helpers/ring.ts` (imports the shared font helper). New: `tests/helpers/fonts.ts`. CHECKS records these.

**Gate status for F22 (PLAN 24.4):** no open review findings remain in F21. The items in the table above are decided. R7 and E-B24 are accepted; R-03 and R-08 are kept as Teja decided.

### Sitemap and robots.txt: how they reach the live site

- Right now, `https://thrivenienterprise.com/robots.txt` and `/sitemap.xml` come from the **old v1 site on `main`**: static files (`robots.txt`, `sitemap.xml`, `index.html`, `about.html`, and so on) and an old `_redirects` file. The sitemap there still lists `/about`, `/services` and `/contact`, which the new site does not have.
- The new site (`Final-production`) has no such files. Its code creates them when it is built, and only on the production build:
  - `app/robots.ts` writes `/robots.txt`. It allows crawling and names the sitemap.
  - `app/sitemap.ts` writes `/sitemap.xml`. It lists the home page and `/privacy`, and is empty on every other build.
- So nothing needs to be added to the repo, now or after launch. The files appear when `Final-production` is merged into `main` and deployed (F24). The old static files on `main` must be removed in that same merge, or the build will not produce the new ones.
- After F24: open both URLs in a browser. Submit `sitemap.xml` in Search Console.

### Checks run in part 3 (final state, 12 December 2026)

- Unit: 415 passed, 40 files (the fixed-charge file merged into `estimate.test.ts`). `tsc` clean. `eslint` clean except the known R13 warning in `lead-form.tsx`.
- Full browser suite (`tests/e2e`, chromium): 399 passed, none skipped. Removed one duplicate (E-A13) and added one test (R-04).
- Look checks (`tests/visual`): 86 passed (services split into one test per section, from 20 to 40 tests).
- Visual run found a first problem in the new whole-page wait: it stalled on lazy pictures and on background pages. Both fixed (see R-02 above); the suite then ran in about 4 minutes.
- Mutation checks M1–M12 were run in part 2 on the same helpers. Not run again in part 3; no code in the app changed in part 3 except the About picture CSS, which is a look change and is covered by the look checks.


## F22 repo review (task/F22-repo-review)

Status on 13 December 2026: **all 217 findings closed (0 open); the gate in PLAN 24.4 and 25 is met on commit `0ad527f`.** The register and evidence are in `Docs/F22-REVIEW.md`. Teja merges the PR. Teja has redeployed the Apps Script after the final changes (13 December 2026).

### What was done

- Every tracked file (242 ledger rows, including the ledger itself) was reviewed; 217 findings were recorded.
- 124 findings fixed in 10 fix commits (some touch protected files, listed below) and 4 docs commits. The commit list is in `Docs/F22-REVIEW.md`. Protected files changed only where Teja approved on 13 December 2026: `playwright.config.ts` (F-11), `tests/unit/popup-config.test.ts` (T1-15), `.github/workflows/check.yml` (Node 22).
- Node 22 is the one version everywhere (CI, DEVELOPER, netlify.toml).
- `npm audit fix` (cross-spawn, minimatch) and `lucide-react` removed. `npm audit` now shows 0 vulnerabilities.
- `/styleguide` returns 404 on production (A-05). Built and checked with `CONTEXT=production`.

### Checks on 9d8cbf1

- tsc: pass. eslint: 0 errors, 1 accepted warning. Unit: 418 passed.
- Full e2e (chromium): 399 passed. Visual: 86 passed.
- Mutation check: 12 of 12 caught.
- `npm audit`: 0 vulnerabilities.

### Earlier status (superseded)

Decisions and approvals are listed in `Docs/F22-REVIEW.md` under "Decisions needed from Teja". Main items: the 24-month retention promise (D-14, E-29), the two `[CONFIRM]` markers (D-05, D-06), the loan wording (D-01), net-metering source files (E-73, E-74), protected-change approvals (E-63 to E-65, F-06 to F-10, F-13), and the test-change approvals (T1 and T2 items). Apps Script changes were redeployed by Teja on 13 December 2026 after the final changes.

### Corrections recorded, not rewritten

- `dec52e0` message says "123 of 241"; the true count then was 78 of 241.
- `d15bdb9` message says the unit count was unchanged; it went from 415 to 418.
- `3aea71a` message says the YAML "parses"; only the text was checked.
- Local `Final-production` ref is stale (f65a778). `origin/Final-production` is 7babe39 and is the correct base.

## F23 launch readiness (task/F23-launch-readiness)

Date: 13 December 2026. Record: `Docs/F23-READINESS.md` (each item of PLAN 25 "Before launch", with its evidence). Based on `Final-production` at `0af4112` (PR #81 merged by Teja).

- **Checks run:** lint 0 errors (1 accepted warning R13); typecheck pass; unit 419 passed; production build pass; full browser suite 390 passed; look checks 86 passed; `npm audit` 0 vulnerabilities; production routes (`/styleguide` 404 in production), sitemap and canonical on the live domain, all seven redirects 308, 404 with noindex.
- **Accepted by Teja for launch (14 December 2026):** Lighthouse mobile performance 80 and 83 (target 95 or more). Re-measure on the live site after launch. LCP 4.3 to 4.4 s; first-load JavaScript 203 KB (R16, accepted by Teja on 11 December 2026). Accessibility, best practices and SEO 100. No change made; a speed sub-task needs Teja's request.
- **Decision for Teja:** the F22 change to the WhatsApp accessible name ("opens in a new tab") is a change to the frozen floating buttons (16.0). The F15 "Form is here" hint is specified in 16.1. Teja decides whether the accessible-name change stays.
- **Closed by Teja on 13 December 2026:** the retention figure and postal address (PLAN 27, "ignore and mark done"); the two comment-only markers (`content/work.ts`, `content/site.ts`).
- **Waiting for Teja:** Netlify production variables (names only in docs); client check of claims, prices, hours and WhatsApp number; real phone checks; rollback read-through (PLAN 26).
- **Corrected:** PLAN F2 row said "Not started"; F2 was reviewed and merged in PR #45.

## F24 launch (14 December 2026)

- Merged PR #84 (Lighthouse decision, docs) into `Final-production`, then PR #83 (`Release: new website`) into `main` with a merge commit (`bf581eb`).
- Checks reported by Teja: a real test enquiry from the form reached the client and customer (sheet and inbox); the site looks right on mobile and desktop; `sitemap.xml` and `robots.txt` load; `/styleguide` returns 404 on the live site.
- Lighthouse on the live site (mobile): performance 80 to 83 (accepted for launch), accessibility, best practices and SEO 100 (from the sandbox run; live numbers from PageSpeed Insights are with Teja).
- Still for Teja: check the Realtime analytics report; submit `sitemap.xml` in Search Console; archive the old Apps Script deployment after 48 good hours; decide on making the repository private after that (DEVELOPER section 16).

