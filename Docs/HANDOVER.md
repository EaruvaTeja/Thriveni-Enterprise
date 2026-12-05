# HANDOVER.md: where work stands

**Version 4.0 (final), 5 December 2026.** Read this first. The AI rewrites "Now" at the end of every part and adds a log entry at the top of the log. Status of each part lives in `PROGRESS.md`.

No keys, script or sheet addresses, or customer data in this file.

---

## Now

| | |
| --- | --- |
| Last updated | 5 December 2026, by the docs update (version 4.0 final) |
| Repo state at start | `Final-production` at `08ce526` (pull request #40 merged). Unit tests 172 passed; typecheck clean; lint 0 errors |
| Frozen | Nothing. Every part starts not frozen |
| Next part | **F1 Baseline** |
| How Teja starts a part | He sends a short message such as "F1". The AI does the whole part in one reply and reports |
| What the AI needs from Teja | Only the items listed under "Manual work for Teja" in each part's report, and the items in "Waiting for Teja" in `PROGRESS.md` |
| Waiting for Teja now | About pictures (F9); sheet test address and Cloudflare keys, set in Netlify (F17); real-phone checks (F20); client confirmations (`PLAN.md` section 27); branch protection and Netlify check (F1) |
| Task branch | None open. Each part starts from `Final-production` |

---

## Things every session must know

- **The six files in `design/` are the final designs.** The site must match them exactly, except for the list in `PLAN.md` section 7.3. Nobody edits `design/`.
- **Nothing is frozen.** The AI freezes a part after its own review passes, and records it in `PROGRESS.md`.
- **No SVG pictures.** The four About pictures come from Teja.
- **Tests are not yet fully trusted.** The unit suite is strong for the rules it covers; the gaps are listed in `CHECKS.md` section 9.4. Each part's review includes a mutation check on the rules it touches.
- **Sandbox fonts.** A sandbox cannot reach Google Fonts. Two browser tests fail there and pass with real fonts. A pixel check needs the site's real fonts on both pages.
- **Push order.** (1) The AI pushes its task branch to the remote, the first priority. (2) If that fails, it retries after fixing the error. (3) Only if it still fails, it makes a bundle and gives Teja the fetch, push, pull request and merge commands (`PLAN.md` section 23).
- **Pull requests and merges** are Teja's. The AI never merges.
- **Secrets.** Keys and sheet addresses are set only in Netlify. The repo holds names only.
- The popup opens once per browser, 15 seconds after arrival, and never again by itself.
- Prices stay "Quote after a call" until the client confirms them. No made-up inclusions, claims, numbers or photos.
- The old website and old script keep running until launch.
- `Final-production` is staging. `main` is the live site. Nothing reaches `main` before the client's written approval.

---

## Open questions

| Question | Who |
| --- | --- |
| The four About pictures (names, sizes, positions, alt texts) | Teja (F9 lists them) |
| Sheet test address and Cloudflare Turnstile keys (Netlify only) | Teja (F17) |
| Contact right column: add more when hours and address are confirmed, or leave it short? | Teja and client |
| Is Thriveni a registered PM Surya Ghar vendor? | Client |
| Is +91 97046 18853 on WhatsApp? | Client |
| Tariff, subsidy and prices confirmations (`PLAN.md` 11.3, 11.5, 12) | Client |
| The FAQ answers (at least four confirmed) | Client |
| Netlify plan type | Teja |
| Which AI model and OpenCode version | Teja |

---

## Log

### 5 December 2026: version 4.0 (final) docs

- All eight markdown files rewritten as version 4.0 (final). T numbers replaced by F numbers; the work regrouped into 21 parts (F1 to F21).
- Status at the start is taken from git at `08ce526`. Nothing is frozen.
- Process: one part per reply, end to end, with a report of what Teja must do by hand.
- Test audit (`CHECKS.md` section 9): unit 172 passed on re-run; browser 191 passed, 2 failed with stub fonts (both pass with real fonts); 9 of 12 deliberate breaks caught; three gaps assigned to parts F7, F13 and F14.

### Before 5 December 2026

The log before this entry is kept in git history (`Docs/HANDOVER.md` at `08ce526`). It uses the earlier T numbers; the mapping is in `PLAN.md` section 0.
