# DOCS-REVIEW-V5.md: review of the documents before version 5

**7 December 2026.** Written with version 5 of the documents. It records what was checked, what version 4 changed, what was lost, what was wrong in the current documents, and the decisions made. Teja: read section 5 first; those are the choices to confirm.

---

## 1. What was reviewed

| File | Current (`Final-production` at `c38e4e6`) | Version 4 (`v4-updated-final-docs` at `8c49a49`) | Version 5 |
| --- | --- | --- | --- |
| `AGENTS.md` | 155 lines | 175 | Rewritten for parts; every hard rule kept |
| `README.md` | 60 | 63 | Updated to the flags-on state and the F parts |
| `Docs/PLAN.md` | 1,665 | 707 | Every section kept. Sections 3, 23 and 24 rewritten; the T list moved to Appendix C; new F parts, freeze rule, test and repo reviews, floating buttons frozen |
| `Docs/CHECKS.md` | 742 | 220 | All setup code kept; GitHub checks and test audit added (sections 10, 11) |
| `Docs/DEVELOPER.md` | 755 | 95 | All of Teja's steps kept; F-part loop and per-part steps added |
| `Docs/PROGRESS.md` | 567 | 247 | F table, freeze record and findings added; every T sub-task history kept |
| `Docs/HANDOVER.md` | 665 | 68 | "Now" rewritten; every log entry kept |
| `Docs/REVIEW-2026-11-28.md` | 56 | 50 | Unchanged (history) |

**The difference between the two branches.** The version 4 branch removes about 4,100 lines and adds about 1,060 across these eight files when diffed here (the GitHub compare you saw showed 3,740 deletions against its own base). Almost all removals are history, ready-made code and rules. None of the removed text was replaced by a newer version of the same rule, except where stated in section 3.

---

## 2. What version 4 got right, and kept

- The **F numbering** with parts, sub-tasks and the old-ID table (`T` to `F`). Version 5 uses it.
- The **status table by part with a "Needs" column**. Version 5 keeps it, with live state.
- The **exact-match rules** (section 7.1 to 7.4) and the **allowed-differences table**. Version 5 keeps both, and adds the floating buttons.
- The **test audit** (mutation table M1 to M12, weak points 1 to 10). Version 5 keeps it as CHECKS section 11, marked as needing a re-run.
- The **"Teja does" column per part**. Version 5 keeps it in DEVELOPER 8b.

---

## 3. What version 4 lost, and where version 5 has it

| Lost in version 4 | Why it matters | Version 5 |
| --- | --- | --- |
| The full **T task list** with every sub-task and its "Done when" | Its history and its proof lines are the record of what was built | PLAN Appendix C (complete), PROGRESS "Sub-tasks (earlier numbering T: history)" (complete) |
| **Appendix A (privacy policy draft)** and **Appendix B (facts and sources)** | The privacy text and the fact sources are needed for F19 and for the launch | PLAN Appendix A and B, unchanged |
| The **T16 update** block: the six final designs and what each changed | It says which earlier sections are superseded. Without it, the older sections read as current | PLAN, the T16 update block (kept at the top) |
| The **ready-made setup code** in CHECKS (sections 1 to 7, the exact test files) | Parts copy this code; the v4 "patterns" are not enough to rebuild a test | CHECKS sections 1 to 9, unchanged |
| The **approved-deviations table** and the pricing and calculator test rules (CHECKS 8b, 8c) | Teja's approved differences are recorded only there | CHECKS 8b and 8c, unchanged |
| The **CHECKS 9 robot check** on GitHub (T1.2.5) | Teja's branch-protection steps depend on it | CHECKS 9, unchanged |
| Most of the **HANDOVER log** (about 600 lines) | The reasons for past decisions | HANDOVER "Log", unchanged |
| The **Apps Script detail** (PLAN 18.1 to 18.5: the flow, the API, the email, the safe switch-over) | Needed for F13 and F24 | PLAN 18, unchanged |
| The **popup, contact fields and states** detail (PLAN 15, 16) | Needed for F15 and F17 | PLAN 15 and 16, unchanged |
| **Teja's DEVELOPER steps**: Apps Script, Turnstile, photos, launch, after launch, private repo, problems | Teja's steps for each part | DEVELOPER 1 to 17, unchanged; new sections 18 and 19 |
| The **rollback** and **after-launch** steps (PLAN 26) | Needed for F23 | PLAN 26, unchanged, with a note that the steps run in F24 |
| The **v3 Known problems** table and the **Approvals** table | The record of what was reviewed | PROGRESS, unchanged, with the stale rows updated |

Also restored: every older sub-task proof line, and every dated log entry.

### 3b. Rules rewritten on purpose (not lost, but changed)

| Old rule | Where it was | Version 5 |
| --- | --- | --- |
| "Do one sub-task, commit it, stop" | AGENTS, PLAN 3 | "Do one part, end to end, in this chat" (PLAN 3 rule 1, AGENTS) |
| "Push only when Teja says so" | AGENTS, Git | The AI pushes and opens the pull request; Teja merges (PLAN 23) |
| "Proof that comes later": commit with the box unticked, record proof in a later chat | AGENTS | Removed: a part is finished in one chat. Teja's own checks are listed under "Manual for Teja" and ticked when he confirms in the chat |
| "Do only sub-tasks marked AI" | AGENTS, start of session | Removed: every sub-task is done by the AI in its part; Teja's items are in the report |
| "T4.1 needs T3.3.2; T4.2 needs T4.1.4" (approval gates) | AGENTS, start of session | Replaced by the freeze rule (PLAN 24.0) and the "Needs merged" column (PLAN 24.1) |
| Fix IDs F1 to F13 | PLAN 7 | "Fix 1" to "Fix 13" |

---

## 4. What was wrong in the current documents (and is fixed in version 5)

| Where | Problem | Fix in version 5 |
| --- | --- | --- |
| `README.md` | Said the savings, bill input and government panel are hidden | Updated: flags on since 6 December 2026 |
| `PLAN` section 27 | Defaults said "Savings hidden" and "Subsidy hidden" | Updated, with the date Teja confirmed |
| `PLAN` section 7 | Fix IDs F1 to F13 clash with the part numbers F1 to F24 | Renamed "Fix 1" to "Fix 13" |
| `PLAN` section 3 | "One sub-task, then stop" | Changed to "one part, then stop", with the full cycle |
| `PLAN` section 23 | Teja pushes and opens the pull request | The AI pushes and opens it; Teja merges |
| `PROGRESS` Approvals | Pricing "waiting" after it was approved and merged | Updated (6 and 7 December 2026) |
| `PROGRESS` Known problems | Rows marked "open" with no re-check since 28 November | Marked as not re-checked; F1 and F2 check them |
| `HANDOVER` "Now" | Pointed at T24 and "Teja checks the preview" | Rewritten for version 5 |
| `DEVELOPER` section 1 | "Open pull requests and merge" for the AI | Split: the AI opens, Teja merges |
| `CHECKS` (GitHub) | The contact and About look checks are not in `check.yml`; not stated anywhere | Stated in CHECKS 10; F20 proposes the change. Note (F22): true at c38e4e6 only. The About look check is in `check.yml` from F9 (commit `180c753`); the contact check from PR #76 (`a3b7c70`) |
| `PLAN` section 4.0 | No status existed for PR #41 (footer) and PR #42 (pricing) | Added |

---

## 5. Decisions made in version 5 (Teja: confirm, or ask for a change)

1. **Twenty-four parts, F1 to F24.** One part per chat. The count is 24, so the project finishes in about 24 chats plus this one. A part can be split into sub-tasks but does not grow.
2. **The test review is two parts:** F2 early (so later parts rely on trusted tests) and F21 at the end (after every change). Both are code by code, with an ID for every finding.
3. **The repo review is F22.** It reads every tracked file. If the repo is too large for one chat, it is split by folder into F22.1 to F22.n, each frozen on its own.
4. **Production ready** is written only in F22, and only with zero open findings. F23 is the readiness checklist; F24 is the launch.
5. **The AI opens the pull request; Teja merges.** The AI never merges, and it never touches `main`. F24 is the launch after Teja merges `Final-production` into `main`; the AI then checks the live site with its own fetches.
6. **The floating buttons (Contact and WhatsApp) are frozen** as Teja finalised them on 7 December 2026. They are the one difference from the design that Teja chose (PLAN 7.3 and 16.0).
7. **The freeze rule:** a part is frozen only when its review has zero open items. Nothing is frozen by default. This replaces "Teja approves the hero".
8. **The fix IDs in PLAN section 7** are renamed "Fix 1" to "Fix 13" so the part numbers stay unambiguous.
9. **A dead test may be removed only after Teja's yes in the chat**, because the test files are protected (AGENTS).
10. **Launch needs Teja's merge and approval.** The AI prepares everything, and checks the result after Teja merges.

---

## 6. What was not checked in this review

- The **repo code** itself was not reviewed here. That is F22. Only the documents, and the facts the documents state, were checked.
- The **test suite** was not reviewed line by line here. That is F2. The counts in PROGRESS come from the head of PR #42.
- The **Netlify preview**, the **GitHub check** on `Final-production`, and the **real devices** were not checked in this review.
- The **client's answers** and **Teja's manual items** are as recorded in PLAN 27 and PROGRESS; nothing new was confirmed here.
