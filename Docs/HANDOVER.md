# HANDOVER.md: where work stands

Read this first. Rewrite **Now** at the end of every session; add a log entry above the older ones. Keep it short: facts the next session needs. Status of tasks lives in `PROGRESS.md`.

No keys, URLs of scripts, sheet IDs or customer data in this file.

---

## Now

| | |
| --- | --- |
| Last updated | 28 November 2026, by Claude (planning) |
| Current task | **T00** (Teja): not started when this was written |
| Next action | Teja follows `DEVELOPER.md` sections 3 to 6, then starts T01 |
| Task branch | None |
| Blocked by | Nothing. Client answers can arrive later |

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

### 2026-11-28, planning, Claude
Branch: none.
Done: plan version 2.1, `AGENTS.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md`. Hero and footer designs approved on 27 November.
Checked (how): scripted cross-checks and a secrets scan; a separate review, with its 15 findings fixed; repo setup git steps rehearsed on a throwaway copy; PowerShell commands tested on PowerShell 7 against a mock server.
Not checked: nothing has been built or deployed; setup steps not run on Teja's computer or accounts.
Problems or decisions: use the existing `Final-production` branch as staging.
Next: T00.
