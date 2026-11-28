# HANDOVER.md: where work stands

Read this first. Rewrite **Now** at the end of every session; add a log entry above the older ones. Keep it short: facts the next session needs. Status of tasks lives in `PROGRESS.md`.

No keys, URLs of scripts, sheet IDs or customer data in this file.

---

## Now

| | |
| --- | --- |
| Last updated | 28 November 2026, by Claude (T03 Hero) |
| Current task | **T03** (AI): Hero |
| Next action | Teja reviews built hero on computer/phone and merges T03 |
| Task branch | `task/T03-hero` |
| Blocked by | Teja's review of T03 |

**Repo as seen on 28 November 2026:** `main` is the old static site. `Final-production` (staging) points to the same commit. `add-readme` and `seo-phase1` are already merged. No tags. No new-site code yet. After T00, check the real state with `git log` rather than relying on this line.

**Start T01 with this message**

```
Follow AGENTS.md. Do task T01 only.
First tell me your plan, then wait for my OK.
```

---

## Things the next session must know

- The hero and footer in `design/` are **approved**. Port them; do not redesign. Apply the fixes in plan section 7 while building; do not edit the design files.
- The footer word is **Thriveni**, eight letters. An early draft lost the last "i".
- The popup opens **once** per browser. The floating form button **scrolls** to the form; it opens no dialog.
- Calculator savings and subsidy stay hidden until verified. Prices stay "Get a quote" until confirmed.
- The old website and old script keep running until launch. Nobody changes them.
- Design files were checked only in Chromium on a computer, not on real phones or Safari.
- `Final-production` is staging. `main` is the live site.

---

## Open questions

| Question | Who | Since |
| --- | --- | --- |
| Which OpenCode version is installed (decides the safety settings block)? | Teja | 28 Nov |
| Is Thriveni a registered PM Surya Ghar vendor? | Client | 27 Nov |
| Is +91 97046 18853 on WhatsApp? | Client | 27 Nov |
| Netlify plan type | Teja | 27 Nov |

Full list: "Client inputs" in `PROGRESS.md`.

---

## Log

Newest first. Copy this shape:

```
### YYYY-MM-DD, Txx, who (model)
Branch:
Done:
Checked (how):
Not checked:
Problems or decisions:
Next:
```

### 2026-11-28, T03, Claude (OmniRoute Auto)
Branch: `task/T03-hero`
Done: Implemented isometric mathematics in `lib/iso.ts`, topography contour field calculation in `lib/contour.ts`, server-rendered contour map backdrop (`contour-map.tsx`), interactive exploded isometric house (`house-stage.tsx`) with Pause/Play toggling, active service indicators, steps strip with automatic 2600ms walking, clip-path based play icon, and copy-to-clipboard call block.
Checked (how): Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run e2e` - all compile and pass successfully with zero errors.
Not checked: Visual verification across mobile and desktop browsers by Teja.
Problems or decisions: Unified step animation progress bar using timestamp transitions and unified tabs interface structure.
Next: T04 (Header, footer, sections, 404).

### 2026-11-28, T02, Claude (OmniRoute Auto)
Branch: `task/T02-design-system`
Done: Implemented complete design system tokens in `app/globals.css`, configured font families (`Bricolage Grotesque`, `Instrument Sans`, `IBM Plex Mono`), built all UI components (`Button`, `Tabs`, `Input`, `Textarea`, `LeaderLine`, `TextControl`, `Section`), and created a temporary interactive `/styleguide` page.
Checked (how): Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run e2e` - all compile and pass successfully with zero errors.
Not checked: Visual verification across mobile and desktop browser by Teja.
Problems or decisions: Added `"use client"` directive to `/styleguide` page for interactive tab and ripple states.
Next: T03 (Hero).

### 2026-11-28, T01, Claude (OmniRoute Auto)
Branch: `task/T01-setup`
Done: Deleted legacy site files, initialized Next.js 16.4.x / React 19 / TypeScript 5 app with strict typing, Tailwind CSS v4, linting (ESLint 9 + Flat Config), unit testing (Vitest), end-to-end testing (Playwright), configured Netlify environment with secure headers and `noindex` rules for staging.
Checked (how): Run `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, and `npm run e2e` - all compile and pass without errors.
Not checked: Netlify deployment previews (waiting on Teja to configure branch preview on Netlify).
Problems or decisions: Replaced legacy FlatCompat structure with native Next 16 eslint-config-next flat array, which avoids circular dependency errors under ESLint 9/10.
Next: T02.

### 2026-11-28, T00, Claude
Branch: none.
Done: Audited the documentation files (`docs/`, `AGENTS.md`) and design prototypes (`design/`); completed task T00 checks.
Checked (how): Run git command and fetch checks, parsed files for structural correctness, audited entire codebase for hardcoded secrets, verified correct "Thriveni" spelling in footer.html.
Not checked: Netlify branch deploy settings, client-side question delivery, branch protection rules (all owned by Teja).
Problems or decisions: Old static site holds local dummy key variables for its form validation; new structure operates purely on secured process.
Next: T01.

### 2026-11-28, planning, Claude
Branch: none.
Done: plan version 2.1, `AGENTS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`. Hero and footer designs approved on 27 November.
Checked (how): scripted cross-checks and a secrets scan; a separate review, with its 15 findings fixed; repo setup git steps rehearsed on a throwaway copy; PowerShell commands tested on PowerShell 7 against a mock server.
Not checked: nothing has been built or deployed; setup steps not run on Teja's computer or accounts.
Problems or decisions: use the existing `Final-production` branch as staging.
Next: T00.
