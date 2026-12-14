# DEVELOPER.md: your manual steps (Teja)

This file is **your** checklist: everything the AI cannot or must not do. `Docs/PLAN.md` says what to build. `AGENTS.md` tells the AI how to work.

Version 5.0, 7 December 2026. The work is now in F parts (PLAN section 24). Menus on GitHub, Netlify, Google and Cloudflare change; if a button has moved, search that service's help.

## Contents

1 Who does what · 2 Computer setup · 3 Add the new files (T0.1.1) · 4 GitHub protection · 5 Netlify · 6 OpenCode and model · 7 The F-part loop · 7b The earlier loop (history) · 8 Your job in each part (T numbers) · 8b Your job in each F part · 9 Apps Script · 10 Turnstile · 11 Ask the client · 12 Photos and logos · 13 Testing · 14 Launch and rollback · 15 After launch · 16 Making the repo private · 17 Problems · 18 Pull requests and merges · 19 Freezes and production readiness

---

## 1. Who does what

| You | The AI |
| --- | --- |
| Approve design and content | Writes code and tests |
| Commits on a task branch and opens the pull request | Merges the pull request (you) |
| Netlify, GitHub, Google, Cloudflare, domain | Never touches these |
| Keys and passwords | Never sees them |
| Real phone testing, client answers, photos | Prepares the places for them |

**Four safety rules**

1. Never merge into `main` until launch (F24). Merging into `main` changes the live website.
2. Never paste a key, script URL or sheet ID into an AI chat, a file in the repo, or a pull request.
3. Keep those values in a password manager.
4. One sub-task at a time.
5. "The AI said it passed" is not proof. Check it yourself (section 7).

---

## 2. Computer setup (once)

Commands are for Windows PowerShell.

1. Install **Git** from https://git-scm.com/downloads
2. Install **Node.js 22 LTS** from https://nodejs.org (the same major version as Netlify and CI)
3. Turn on two-step sign-in for GitHub, Google, Netlify, Cloudflare and Spaceship.
4. Check the tools, then get the code:

```powershell
git --version
node --version          # should start with v22
npm --version
git config --global user.name
git config --global user.email
cd $HOME\Documents
git clone https://github.com/EaruvaTeja/Thriveni-Enterprise.git
cd Thriveni-Enterprise
```

If `npm` says that running scripts is disabled, run this once: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

If the name or email prints nothing, set them. Use the email of your GitHub account:

```powershell
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

---

## 3. Add the new files (T0.1.1)

You have one download: **`thriveni-v3.zip`**. It already has the right folders inside.

| In the zip | What it does |
| --- | --- |
| `AGENTS.md` | Replaces the AI rules |
| `Docs\PLAN.md`, `PROGRESS.md`, `HANDOVER.md`, `DEVELOPER.md` | Replace the old guides |
| `Docs\CHECKS.md` | New: ready-made test code |
| `Docs\REVIEW-2026-11-28.md` | New: the review report |
| `design\footer.html` | Puts back your approved footer |

### 3.1 Get ready

Close OpenCode and stop any `npm run dev`. Then:

```powershell
cd $HOME\Documents\Thriveni-Enterprise
git switch Final-production
git status
```

It should say there is nothing to commit. If it lists only `tsconfig.tsbuildinfo` or `next-env.d.ts`, run `git restore tsconfig.tsbuildinfo next-env.d.ts`. If it lists anything else, stop and find out what it is first. Then:

```powershell
git pull
```

### 3.2 Unpack over the project

```powershell
Expand-Archive -Path "$HOME\Downloads\thriveni-v3.zip" -DestinationPath . -Force
```

If your download is somewhere else or has another name, change the path.

Create `opencode.jsonc` now too (section 6.2).

### 3.3 Check, commit, push

```powershell
git status
```

Expected: `AGENTS.md`, four files in `Docs/` and `design/footer.html` **modified**; `Docs/CHECKS.md`, `Docs/REVIEW-2026-11-28.md` and `opencode.jsonc` **new**. Nothing else.

Double-click `design\footer.html`: the large word is drawn **in characters** and reads **Thriveni**.

```powershell
git add AGENTS.md Docs design/footer.html opencode.jsonc
git commit -m "T0.1.1: add version 3.0 files"
git push origin Final-production
```

**If the push is rejected** because the branch is already protected:

```powershell
git switch -c task/T0.1-docs
git push -u origin task/T0.1-docs
```

Open a pull request with base `Final-production`, then **Create a merge commit**.

**Never add these files to `main` before launch.** The old site publishes every file in the repo.

### 3.4 Finish T0

- [ ] T0.1.1 Files on `Final-production`
- [ ] T0.1.2 Branch protection (section 4)
- [ ] T0.1.3 Netlify test site (section 5.1)
- [ ] T0.1.4 OpenCode safety tested (sections 6.1 and 6.2)
- [ ] T0.1.5 Model chosen (section 6.3)
- [ ] T0.2.1 Client questions sent (section 11)

You do not edit `PROGRESS.md` yourself: in the first AI session, say which of these are done, and the AI records it.

---

## 4. GitHub protection

### 4.1 Now (T0.1.2)

**Settings → Branches → Add branch protection rule** (classic rule). Make one for `main` and one for `Final-production`:

| Setting | Value |
| --- | --- |
| Require a pull request before merging | On |
| Require approvals | **Off** (you cannot approve your own pull request) |
| Do not allow bypassing the above settings | **On**. Without this, a push using your login, including one made by the AI, is still accepted |
| Allow force pushes, allow deletions | Off |

**Settings → General → Pull Requests:** **Allow merge commits** on. **Allow squash merging** off, so you cannot squash by mistake. Leave "Automatically delete head branches" **off**, so a release never removes `Final-production`.

From now on, even your own edits to these branches go through a pull request.

**Test it safely, on GitHub only.** Switch to `main`, open `README.md`, click the pencil, type a space and click **Commit changes**. GitHub must offer only a new branch and pull request, not a direct commit. **Cancel.** Do the same on `Final-production`. Never test by pushing to `main` from your computer.

### 4.2 After T1.2.5: require the robot check

The check appears in the list only after it has run once, on the T1.2 pull request.

In the rule for **`Final-production` only**, turn on **Require status checks to pass before merging**, search for `check`, select it and save. A pull request with a red check can then not be merged.

Do **not** require it on `main` yet: the old site has no check, so an urgent live fix could never be merged. Add it to `main` after launch.

GitHub Free offers branch protection for **public** repos. See section 16 before making it private.

---

## 5. Netlify

### 5.1 Test site for Final-production

1. Open your project → **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts → Configure**.
2. Keep the production branch as `main`.
3. Choose **Let me add individual branches**, add `Final-production`, save.
4. Keep Deploy Previews on.

Netlify builds a [preview for a pull request](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) only when its base is the production branch or a branch with branch deploys, so this step gives every pull request a preview.

Today the test site shows the unfinished new website. Its enquiry address accepts anything and saves nothing until T10.1, so do not rely on it.

A branch deploy [can be indexed by search engines](https://docs.netlify.com/deploy/deploy-types/branch-deploys/). The new site blocks this itself (plan section 22).

### 5.2 Credits

Check your plan under the team's billing page. On [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), Free has 300 credits a month, a production deploy costs 15, previews and branch deploys are free, and sites pause when credits run out.

### 5.3 Environment variables (before T10.1.5)

**Project configuration → Environment variables.** Give each variable a different value per deploy context.

| Variable | Production | Deploy Previews and Branch deploys |
| --- | --- | --- |
| `APPS_SCRIPT_URL` | Live script URL (add at launch) | Test script URL |
| `APPS_SCRIPT_KEY` | Live key (add at launch) | Test key |
| `TURNSTILE_SECRET_KEY` | Real secret key from the Cloudflare dashboard, for the live domain (names only here) | Cloudflare's published "always passes" test **secret** key (see Cloudflare's Turnstile documentation) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Real site key from the Cloudflare dashboard. A test key shows "For testing only" on the form | Cloudflare's published test site key (see Cloudflare's Turnstile documentation) |
| `NEXT_PUBLIC_GA_ID` | Your Analytics ID | Leave unset |
| `NEXT_PUBLIC_SITE_URL` | `https://thrivenienterprise.com` | Leave unset |
| `NEXT_PUBLIC_POPUP_ENABLED` | Unset until the popup wording is approved (approved 10 December 2026), then `true` to turn it on | `true` (to test the popup on the preview) |

Copy the test secret from Cloudflare's [test keys page](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). Do not write it into any repo file: Netlify would find it and fail the build. Never use test keys in Production.

- Add them here, **not** in `netlify.toml`: values in that file [do not reach server functions](https://docs.netlify.com/build/functions/environment-variables/).
- If you see **Contains secret values**, tick it for the first three only. Netlify then [hides them and fails a build that exposes them](https://docs.netlify.com/build/environment-variables/secrets-controller/).
- A change [needs a new deploy](https://docs.netlify.com/build/environment-variables/get-started/) to take effect.

### 5.4 Local testing (optional)

To try the form on your computer, create `.env.local` in the project folder using the names in `.env.example` and the **test** values. Git ignores it. The AI must not open it.

---

## 6. OpenCode and model

### 6.1 Check it (T0.1.4)

```powershell
cd $HOME\Documents\Thriveni-Enterprise
opencode --version
```

OpenCode reads `AGENTS.md` [automatically](https://opencode.ai/docs/rules/). In your first session ask: *"Which instruction files have you loaded, and which branch does a part start from?"* It should name `AGENTS.md` and `Final-production`.

### 6.2 Safety settings

Create `opencode.jsonc` in the project's top folder. Use the block that matches your version. These rules are a safety net, not a guarantee; GitHub protection and the automatic checks are the real locks.

Version 2 ([permissions](https://opencode.ai/docs/permissions/)):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "permissions": [
    { "action": "shell", "resource": "git push *", "effect": "ask" },
    { "action": "shell", "resource": "git push *main*", "effect": "deny" },
    { "action": "shell", "resource": "git push *Final-production*", "effect": "deny" },
    { "action": "shell", "resource": "git push *--force*", "effect": "deny" },
    { "action": "shell", "resource": "git push -f *", "effect": "deny" },
    { "action": "shell", "resource": "git merge *", "effect": "ask" },
    { "action": "shell", "resource": "netlify *", "effect": "deny" },
    { "action": "edit", "resource": "*design/*", "effect": "deny" },
    { "action": "edit", "resource": "*tests/visual/*", "effect": "ask" },
    { "action": "edit", "resource": "*design.test.ts", "effect": "ask" },
    { "action": "read", "resource": "*.env", "effect": "deny" },
    { "action": "read", "resource": "*.env.*", "effect": "deny" },
    { "action": "read", "resource": "*.env.example", "effect": "allow" },
    { "action": "skill", "resource": "*hallmark*", "effect": "deny" }
  ]
}
```

Version 1 ([permissions](https://opencode.ai/v1/docs/permissions/)):

```jsonc
{
  "$schema": "https://opencode.ai/config.json",
  "permission": {
    "bash": {
      "*": "allow",
      "git push": "ask",
      "git push *": "ask",
      "git push *main*": "deny",
      "git push *Final-production*": "deny",
      "git push *--force*": "deny",
      "git push -f *": "deny",
      "git merge *": "ask",
      "netlify *": "deny"
    },
    "edit": { "*": "allow", "*design/*": "deny", "*tests/visual/*": "ask", "*design.test.ts": "ask" },
    "read": { "*": "allow", "*.env": "deny", "*.env.*": "deny", "*.env.example": "allow" },
    "skill": { "*": "allow", "*hallmark*": "deny" }
  }
}
```

The two `tests` lines make OpenCode ask before it touches a comparison check. Allow it only in T1.2.1 and T1.2.4, when the files are first created. At any other time, refuse and ask why.

**Test it:**
1. Ask the AI to run `git push --dry-run origin main`. It should be refused. (`--dry-run` changes nothing even if it runs.)
2. Ask it to add an empty line to `design/hero.html` with its edit tool. It should be refused. Then check that `git status` is clean; if not, run `git restore design/`.

### 6.3 One fixed strong model (T0.1.5)

- Pick **one strong model and use it for every sub-task**. Do not use an automatic "any free model" route: the model can change in the middle of the work.
- Prefer a model that can **see pictures**. Test it: attach any screenshot and ask what it shows. Write the model name and yes or no in the first AI session, so it is recorded in `PROGRESS.md`.
- If it cannot see pictures, **you** look at the pictures for every visual sub-task.
- If a sub-task fails twice, try a stronger model in a new session, or bring the error and pictures to a stronger assistant.
- Free providers may keep what you send. Send code only, never keys or customer details.

---

## 7. The F-part loop (version 5)

One **part** (for example F3) is one chat, one branch and one pull request. The AI does the whole part in that chat (PLAN 24.0), then stops. You check the preview, do your manual steps, and merge.

### 7.1 Start a part

Open a **new** chat with the AI and paste, changing the number:

```
Follow AGENTS.md. Do part F3 end to end, in this chat.
Start with your analysis and plan, then do the whole part.
```

Before you start, make sure the parts the part needs (its "Needs" column in PLAN 24.1) are **merged**.

### 7.2 What you do during the part

1. Read the AI's plan at the top of its reply. If something in it is wrong, say so. It keeps going unless you stop it.
2. Do not switch branches or edit files on the AI's branch while it works.
3. When the AI reports "partly done", read what is missing and do it, or decide with the AI what to do next.

### 7.3 Check the part (about ten minutes)

Run what the report names. These commands exist from version 5 on:

```powershell
git fetch origin
git log --oneline -5 origin/task/F3-hero
npm ci
npm run lint
npm run typecheck
npm run test
npm run e2e
npm run compare
npm run dev
```

- `npm run compare` checks the six design files at 1440, 1024, 390 and 320 px. The report gives each percentage. The limit is 0.3%.
- If the report says "passed" and your command says "failed", believe your command. Send the AI the output.
- Open the pull request's preview link on your phone and computer.

### 7.4 Merge the part

1. Do the manual steps that the report lists for this part (section 8b).
2. Check the pull request on GitHub: the check is green, the description has the proof, the freeze line is there, and no file in `design/` changed.
3. Merge with **Create a merge commit** (not squash), then delete the task branch.
4. Tell the AI the part is merged. Then start the next part in a new chat.

### 7.5 If a part is not right

Say so in a **new** chat, naming the sub-task, for example "Fix F3.2: the pause button focus is missing". The AI makes a new sub-task ID (PLAN 24.0, step 4) and does the fix on the same branch, before the part is merged.

---

## 7b. The earlier loop (T numbers, history)

The steps below were used for the T numbers (PLAN Appendix C). They are kept for reference. Use section 7 for the work now.

### 7b.1 The old steps (T numbers)

A **part** (T1.1) has several **sub-tasks** (T1.1.1, T1.1.2 …). One part = one branch = one pull request. One sub-task = one AI session = one commit.

### 7b.1 Start a part (old)

```powershell
cd $HOME\Documents\Thriveni-Enterprise
git switch Final-production
git pull
npm ci
```

### 7b.2 For each sub-task (old)

**1.** Open a **new** OpenCode session and paste, changing the number:

```
Follow AGENTS.md. Do sub-task T1.1.1 only.
First tell me your plan, then wait for my OK.
```

**2.** Read the plan. It must name only that sub-task. Say OK or correct it.

**3.** Let it finish. It must report: Sub-task, Changed, Proof, Not checked, Left to do, CONFIRM items, What you should do next.

**4.** Check it yourself (about five minutes). Run only the commands that exist so far (see `AGENTS.md`):

```powershell
git log --oneline -3      # one new commit that starts with the sub-task ID
git show --stat HEAD      # the files changed: nothing unexpected, nothing in design/
npm run test
npm run e2e               # from T1.2.2
npm run shots             # from T1.2.3
npm run compare           # from T1.2.4 (see the note below)
explorer proof            # open the pictures
npm run dev               # look at the site; stop with Ctrl+C
```

- **If the AI says "passed" and your command says "failed", believe your command.** Send it the output.
- `compare`: the hero checks must pass from T3.3.1, the footer checks from T4.1.3. Before that, failures are expected. When a check fails, open the `3-difference` picture: red shows what differs.
- Builds and tests may change `next-env.d.ts` (and, until T1.1.3, `tsconfig.tsbuildinfo`). Undo that: `git restore next-env.d.ts tsconfig.tsbuildinfo` (after T1.1.3 name only the first).
- Your first time on this computer, from T1.2.2: `npx playwright install chromium`.

**5.** If something is wrong, say so in the same session with the output or a screenshot. If the AI left a box unticked because it needs your check, do the check, tell it the result and ask it to **record the proof** (a small commit such as `T1.2.1: record proof`). Then close the session and do the next sub-task in a new one. **Do not switch branches** between sub-tasks of one part.

### 7b.3 Finish a part (old)

**1.** Tell the AI: *"Push the task branch."* Approve the push when asked. Check the branch name starts with `task/`.

**2.** Open a pull request on GitHub.

| Field | Value |
| --- | --- |
| **base** | `Final-production`. GitHub suggests `main`: **change it** |
| compare | for example `task/T1.1-styling` |
| title | for example `T1.1: styling, fonts and clean-up` |

**3.** Review.

- [ ] The `check` job is green (from T1.2.5). From T3.3.1 its pictures are under the job's artifacts (`proof`)
- [ ] The Netlify preview looks right on your phone and computer
- [ ] **Commits** shows one commit for each sub-task
- [ ] **Files changed:** nothing in `design/`; test files changed only when a sub-task adds them; no keys, real names or numbers
- [ ] `PROGRESS.md` has a proof line for every tick, and no AI sub-task of this part is left unticked

T1.2.5 is proved only here: when the check is green, tell the AI and have it commit `T1.2.5: record proof`, then push again.

**4.** Do your own sub-tasks of this part on the preview. Then, in an AI session on the branch, say for example *"I approve the hero, record T3.3.2"*, and push again.

**5.** Merge with **Create a merge commit** (not squash), then **Delete branch**.

To abandon a bad attempt: close the pull request, delete that task branch on GitHub and on your computer (`git switch Final-production`, then `git branch -D task/...`), and start the part again.

### 7b.4 Break it on purpose (old) (T1.2.1 and T1.2.2)

A check is worth something only if it can fail. You do these two tests yourself, because the AI is not allowed to touch those files.

**T1.2.1:** open `design\footer.html` in Notepad, add a space anywhere, save. Then:

```powershell
npm run test          # must FAIL on design/footer.html
git restore design/
npm run test          # passes again
```

**T1.2.2:**

```powershell
Rename-Item postcss.config.mjs postcss.off
npm run e2e           # the 4 page checks must FAIL
Rename-Item postcss.off postcss.config.mjs
npm run e2e           # passes again
git status            # postcss.config.mjs is not listed
```

Tell the AI both results so it can record the proof.

---

## 8b. Your steps in each F part (version 5)

| Part | You do | Before merging, confirm |
| --- | --- | --- |
| F1 | Branch protection on `main` and `Final-production` (section 4); open the Netlify test site | Both branches protected; the test site opens |
| F2 | Answer the AI's questions about tests it wants removed | No protected test removed without your yes |
| F3 | Look at the hero on a real phone | Behaves like the design |
| F4 | Look at the floating buttons on a real phone (frozen; no change) | Both buttons work at 320 px |
| F5 | Look at the footer on the preview | Wordmark reads Thriveni |
| F6 | Try the five services on a phone | Lists and arrows behave like the design |
| F7 | Keep the TGSPDCL tariff and MNRE subsidy sources on file; say if any figure changes | Savings and subsidy figures match those sources |
| F8 | Check the plan cards with the client | No price shown without confirmation |
| F9 | Send the four About photos with alt texts (section 12); approve the About wording | Pictures are sharp; no placeholder frame shows |
| F10 | Send project photos with written permission (section 12) | Hidden until there is one confirmed project |
| F11 | Send reviews with written permission | Hidden until a review has permission |
| F12 | Get the client to confirm at least four answers | Four confirmed answers show in the FAQ |
| F13 | Deploy the test copy of the script (section 9); send one test enquiry from the preview | One sheet row; one email; a repeated send adds no row |
| F14 | Set the Turnstile test keys in Netlify (section 10) | The form saves one row; the email arrives |
| F15 | Approve the popup wording; check the popup on a real phone | Opens once, after 15 seconds |
| F16 | Look at the six designs on the preview | Each design matches its file |
| F17 | Give the sheet test address and the Cloudflare keys to Netlify (names only in the report) | The thank-you and failure states work on the preview |
| F18 | Send the logo, favicon and any other pictures (section 12) | Sharp pictures; no layout jump |
| F19 | Send the privacy text and the retention period for approval | Old pages redirect; `/privacy` reads correctly |
| F20 | Test on real Android and iPhone, Safari, a screen reader, slow network, reduced motion, JavaScript off (the AI's device list) | Each item in the list is done or marked as not checked |
| F21 | Answer the AI's questions about test changes | Every test file has a verdict you have read |
| F22 | Read the findings list; approve each fix that changes behaviour | Zero open findings; "production ready" written only then |
| F23 | Do the manual items in the readiness list (production variables, live script, client's written approval) | Every item is done, not done, or waiting, with a reason |
| F24 | Merge `Final-production` into `main` (merge commit) after approving F23 | The AI checks the live site; you check the phone and the sheet |

**Giving the AI a file** (logo, photo, pictures): after it is on the part's branch, copy the file into the folder the part names and tell the AI in the chat.

**Confirming facts:** give the AI the confirmed value in words ("2 kW price is …, GST extra, confirmed by the client today"). Only then may it set a `confirmed` or `verified` setting to `true`.

---

## 8. Your job in each part (T numbers, history)

| Part | You do | Before merging, confirm |
| --- | --- | --- |
| T0 | Sections 3 to 6 and 11 | Section 3.4 |
| T1.1 | Push, pull request | The page on the preview is styled; fonts look like the hero design |
| T1.2 | Require the check (4.2) after it turns green | `npm run e2e` passes; `npm run compare` fails with clear messages |
| T2.1 | Look at `/styleguide` | Buttons work when clicked near the edge |
| T3.1 | Compare drawing and map with `design\hero.html` | Nothing in the drawing is missing |
| T3.2 | Try tabs, Pause, menu, Copy on your phone | Behaves like the design |
| T3.3 | **Approve the hero** (T3.3.2) | `compare` passes the hero; plan 9.7 |
| T4.1 | **Approve the footer** (T4.1.4) | Word reads Thriveni; effect only on letters |
| T4.2 | Click every header and footer link on a phone | Each goes somewhere; menu closes properly |
| T5.1 | Check service lists with the client (answer can come later) | Drawings show on phones; no invented items |
| T6.1 | Give tariff and subsidy answers when you have them | Typing 300 stays 300; no saving or subsidy shown while unverified |
| T6.2 | Look on phone and computer | Panels change with the size |
| T7.1 | Give confirmed prices and GST when you have them | No made-up inclusions; "Get a quote" |
| T8.1 | Give text, photos, reviews, FAQ approval | No placeholders visible |
| T9.1 | Deploy the **test** script (section 9) | Test email arrives and reads well on a phone |
| T10.1 | Turnstile (10), Netlify variables (5.3) | One test enquiry: one sheet row, one email |
| T11.1 | Before T11.1.3 save the WhatsApp logo (section 12) as `public/images/brand/whatsapp.svg` or `.png`; then test on real phones | Plan 16.4 |
| T12.1 | Provide photos (section 12) | Sharp images, no layout jump |
| T13.1 | Send the privacy text for approval (needed before launch) | Old page links redirect correctly |
| T14.1 | Section 13 | Section 13 checks pass |
| T15.1 | Section 14 | Live test lead received |

**Giving the AI a file** (logo, photo): after it is on the part's branch, copy the file into the folder it names and tell it.

T9.1 can start any time after T1.2. A client answer that is late does not stop work, only the launch. If another part was merged while one is open, ask the AI to bring the open branch up to date from `Final-production` and keep both sets of notes.

**Confirming facts:** give the AI the confirmed value in words ("2 kW price is …, GST extra, confirmed by the client today"). Only then may it set a `confirmed` or `verified` setting to `true`.

---

## 9. Apps Script

The AI writes the code into `apps-script/` during T9.1. You create and run it in Google.

### 9.1 Which Google account

Use the account that **owns the real lead sheet**, ideally the business account. Emails are sent from it, and it needs access to the sheet.

### 9.2 Make a key

Run once for the test copy, and again later for live. Save each in your password manager.

```powershell
$b = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
[Convert]::ToBase64String($b)
```

### 9.3 Create the test copy (T9.1.4)

1. Create a new Google Sheet named `Thriveni leads TEST`. Its ID is the long text between `/d/` and `/edit` in the address.
2. Open https://script.google.com → **New project** → name it `thriveni-leads-test`.
3. In **Project Settings**, tick **Show "appsscript.json" manifest file in editor**.
4. Create `Code.gs`, `Email.gs`, `Setup.gs` and `Art.gs`, and paste each file from `apps-script/`, including `appsscript.json`.
5. **Project Settings → Script properties**:

| Property | Test value |
| --- | --- |
| `API_KEY` | Your new test key |
| `SHEET_ID` | Test sheet ID |
| `SHEET_TAB` | `Leads` |
| `NOTIFY_TO` | Your own email |
| `ALERT_TO` | Your own email |

`SIMULATE_NO_QUOTA` = `true` is used only by the test copy, to test the quota branch (`Docs/PLAN.md` section 18). Remove it afterwards, and never set it on the live copy.

6. In the editor, run `setupSheet`, then `installTrigger`, then `sendTestEmail`.
7. Google asks for permission. For your own new script it may say the app is unverified: choose **Advanced**, continue to your project, and allow. Do this only for code you reviewed.
8. **Deploy → New deployment → Web app**. Execute as **Me**. Who has access: **Anyone**. Copy the address ending in `/exec`.

### 9.4 Test it (T9.1.5)

```powershell
$url = Read-Host "Test script URL"
$key = Read-Host "Test key"
$body = @{ key=$key; submissionId=[guid]::NewGuid().ToString(); name="Test Person"; phone="9000000000"; email=""; location="Test area"; service="solar"; message="Test only"; source="direct" } | ConvertTo-Json
Invoke-RestMethod -Uri $url -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json
Invoke-RestMethod -Uri $url -Method Post -ContentType "application/json; charset=utf-8" -Body $body | ConvertTo-Json
```

Expected: both answers show `"ok": true`, the sheet gains **one** row (the second send is a repeat), its status becomes `SENT`, and one email arrives. Then work through the script tests in plan 18.6, with the AI giving you each case and the command.

### 9.5 Updating the script

Paste the new code, save, then **Deploy → Manage deployments → Edit** (pencil) → Version: **New version** → Deploy. This [keeps the same address](https://developers.google.com/apps-script/concepts/deployments). **New deployment** would create a new address.

### 9.6 Live copy (launch day)

Repeat 9.3 with these changes: project `thriveni-leads`; a **new** key; `SHEET_ID` of the real sheet; `SHEET_TAB` = `Leads` (a new tab, the old tab stays as it is); `NOTIFY_TO` the client's address; `ALERT_TO` yours. Add the new address and key to Netlify **Production** only.

Free Google accounts allow [100 email recipients a day](https://developers.google.com/apps-script/guides/services/quotas).

---

## 10. Turnstile (before T10.1.4)

1. Create a free Cloudflare account → **Turnstile** → add a widget.
2. Hostnames: `thrivenienterprise.com` and `www.thrivenienterprise.com`.
3. Mode: **Managed**.
4. Save the site key and secret key; add them to Netlify **Production** (5.3).

You do not need to move your domain to Cloudflare. Previews use the test keys.

---

## 11. Ask the client (T0.2.1)

Copy this message:

```
For the new website, please send:
1. Which service should come first?
2. What is included in each service?
3. Are quotes free? Are these steps right: Tell us what you need, Site visit or call,
   Clear written quote, Build and support?
4. Prices you want shown, what they include, and GST included or extra.
5. Are you a registered PM Surya Ghar vendor?
6. A recent electricity bill (hide name and numbers) and typical units per kW from your solar installs.
7. Start year, number of projects, areas served (only true figures).
8. Real photos of your work and team, and permission to show them.
9. Customer reviews, with each customer's written permission.
10. Business hours and address. Is +91 97046 18853 on WhatsApp?
11. Which email should receive new enquiries?
12. Please read the privacy policy: legal name, contact person, reply time,
    and how long to keep enquiry details.
```

Record each answer in `PROGRESS.md` (or tell the AI, and it records it). Never put the electricity bill, private emails or customer details in the repo.

Send the privacy text (plan Appendix A) with question 12.

---

## 12. Photos and logos

| What | Size | File name |
| --- | --- | --- |
| Team or owner photo | 1600 × 2000 (4:5) | `public/images/about/team.webp` |
| Work photos, up to 6 | 1600 × 1200 (4:3) | `public/images/work/work-01.webp` to `work-06.webp` |

- Daylight, clean lens. Work photos in landscape.
- Get permission. Hide faces, house numbers and number plates where not permitted.
- Resize and convert to WebP at https://squoosh.app, quality about 78, **200 KB or less**.
- For each photo note the service, area, size and year.
- The Work section appears only with **three or more** real photos. Never use AI pictures as work.
- The logo, icons and sharing image are made from the design by the AI (plan 21.1).
- WhatsApp icon: download from Meta's [brand resources](https://www.meta.com/brand/resources/whatsapp/whatsapp-brand/) and follow its rules.
- Optional AI pictures and their prompts: plan 21.3.

---

## 13. Testing (T14.1.5)

On the preview of the **T14.1 pull request** (before merging it), with a real Android phone and an iPhone if you can borrow one:

- [ ] Hero: tabs, tapping layers, sun moves with Solar, Pause and Play
- [ ] Footer: effect only on the letters; page still scrolls
- [ ] Popup appears once after about 15 seconds; not again after reload
- [ ] Form button goes to the form; WhatsApp opens with the message
- [ ] Send a test enquiry; check the test sheet and your email
- [ ] Turn on airplane mode, send again: a clear failure message, details kept
- [ ] Turn on "reduce motion" in phone settings
- [ ] No sideways scrolling anywhere

To retest the popup, use a private window, or clear the site's data in the browser.

**Lighthouse** (Chrome → F12 → Lighthouse → Mobile): target 95 or more. The test site blocks search engines on purpose, so ignore that single SEO finding there, and check SEO again on the live site.

---

## 14. Launch and rollback (T15.1)

Choose a quiet time when you have an hour.

**Before**

- [ ] Plan section 25 checklist complete
- [ ] The release pull request's `check` job is green
- [ ] Client has approved the site on the test address
- [ ] Netlify credits available
- [ ] In Netlify **Deploys**, note the date of the current live deploy (your way back)
- [ ] Live script created and tested with `sendTestEmail` (9.6)
- [ ] Production variables added (5.3), real Turnstile keys

**Launch**

1. Open a pull request: base `main`, compare `Final-production`, title `Release: new website`.
2. Choose **Create a merge commit** (not squash).
3. Watch the Netlify deploy log until it says published.
4. On your phone, open the live site and send one real test enquiry. Check the sheet and inbox.
5. Check `/about`, `/services`, `/contact`, the popup, WhatsApp and call buttons.
6. Analytics: open the Realtime report and see your visit.
7. Search Console: submit `sitemap.xml` (if the site is not verified there, add it first; any DNS record is an **addition**, change nothing else).
8. Update Google Business Profile links.
9. Tell the client where leads arrive and how to use the Follow-up column.
10. Add the required `check` to the `main` branch rule (4.2).
11. Mark T15.1 done in `PROGRESS.md` (through a small pull request into `Final-production`).

**If something is badly wrong**

1. Netlify → **Deploys** → open the last good old deploy → **Publish deploy**. It goes live at once.
2. Click **Lock to stop auto publishing**. Without the lock, the next push to `main` [replaces it](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview).
3. The old script is still running, so the old site keeps saving enquiries.
4. Fix on a branch, test on the test site, release again.
5. **Unlock** when ready.

**After 48 good hours:** in the old Apps Script project, **Deploy → Manage deployments → Archive** the old web app. This retires the old website's form settings. After this, rolling back to the old site no longer saves its form.

---

## 15. After launch

| When | Do |
| --- | --- |
| Monthly | Send a test enquiry; check unsent (`PENDING` or `FAILED`) rows; delete test rows; ask the AI for a security update task (`npm audit`) on a branch |
| Monthly | Check Netlify credit use |
| When the client changes prices or details | A small task branch that edits `content/` only |
| New electricity tariff order | Update rates, run tests |
| **Before 31 March 2027** | Check the solar subsidy; the site hides it after that date unless extended |
| **Before May 2027** | Review the privacy page against India's data protection rules |
| Yearly | Confirm domain auto-renewal at Spaceship |
| As promised in the privacy page | Delete old enquiry data |

---

## 16. Making the repo private

Do it after launch, when work is quiet. Two things can change:

1. **Branch protection:** [GitHub Free covers public repos](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches); private repos need a paid plan. Without it, be extra careful, and keep the OpenCode rules (6.2).
2. **Netlify builds:** users on the free plan have [reported builds blocked](https://answers.netlify.com/t/build-blocked-unrecognized-git-contributor-repositorio-privado-plan-gratuito/169177) for private repos when a commit's author is not recognised. Make sure your Git email belongs to the GitHub account connected to Netlify, then test with a small pull request. If it is blocked, check Netlify's current rules or keep the repo public (it holds no secrets).

---

## 17. Problems

| Problem | Try |
| --- | --- |
| AI redesigns or simplifies things | Close the session. New session with the fixed strong model: "Port by copying, plan 7.1" |
| AI starts a second sub-task | Stop it. "Do only T1.1.1" |
| AI says passed, your command fails | Send it your output. If it happens again, change the model |
| AI wants to change a test or `design/` | Refuse. Ask it why the page differs, and fix the page |
| Design test fails | `git restore design/`. If already committed, ask for help before merging |
| `compare` fails | Open `proof\compare\…-3-difference.png`; give the AI the three pictures |
| `e2e` says the port is in use | Close other terminals; in Task Manager end leftover **Node.js** processes |
| Tests cannot find a browser | `npx playwright install chromium` |
| The AI cannot see pictures | You open them and describe what is wrong, or use a model that can |
| Pull request shows hundreds of files | Check the base is `Final-production` |
| Push rejected on a protected branch | Correct: push a `task/` branch instead |
| Build fails on Netlify, passes locally | Open the deploy log; check the Node version Netlify uses (`NODE_VERSION = "22"` in netlify.toml) and the variables for that context |
| Form says it could not send | Check the Netlify variables, redeploy, then Apps Script **Executions** log |
| Row saved, no email | Check spam folder, the status column, the trigger, and the daily email limit |
| Script answers `AUTH` | Key in Netlify and in script properties differ |
| Script changes have no effect | Deploy a **new version** (9.5) |
| Popup never shows while testing | It shows once per browser: use a private window |
| A key was committed or pasted somewhere | **Replace the key at once** in the script and Netlify. Deleting the file is not enough |

When asking an AI for help, send the error text and a screenshot, with names, phone numbers, keys and addresses hidden.

---

## After T20: final Hero and Services acceptance

The `final-hero_services` branch is based on Teja's requested `bed10ae` commit and its PR targets `Final-production` (never `main`). This audit keeps the approved `design/hero.html` and `design/services.html` read-only.

Run from the branch checkout after `npm ci`:

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run e2e
npm run compare
npx playwright test tests/e2e/hero-design-parity.spec.ts
npx playwright test tests/e2e/services-design-parity.spec.ts
```

The visual suite covers Hero, Services and Footer. Services is compared with each of Solar, Construction, Drawings, Accounts and Websites open at 1440, 1024, 390 and 320 px. The Hero interaction parity test covers tab/layer selection, the sun, Pause/Play, steps, menu, button press ripple, canvas click-ring pixels on each of the 25 reference animation frames at desktop and phone widths, including a repeat press mid-animation. The comparison allows at most one device pixel of backing-store height difference from fractional mobile CSS rounding; the ring crop itself remains a byte-exact match.

On the PR's Netlify preview, use a phone and a laptop:

- [ ] Hero: tabs and house layers choose the same service; tapping the sun selects Solar; Pause/Play stops and resumes the intended motion; Copy copies the phone number.
- [ ] Hero click effects: pressing a button shows its ripple from the press point; pressing the empty hero background shows the plus-ring; button presses do not also show the background ring.
- [ ] Services: click every “Start from what you want” prompt; each must open its matching row and detail.
- [ ] Services: open Solar, Construction, Drawings, Accounts and Websites; verify included notes, “Good for”, “Pairs well with”, and all action links.
- [ ] Services: “Ask about this” preselects the right service in the form; “See prices” selects the same pricing tab; Solar’s savings link opens the calculator.
- [ ] Services: test wide tabs with arrow keys and the narrow list with Tab; narrow service details appear under the selected row without sideways scrolling.

Do not merge on a local report alone. Require the PR's GitHub `check` status to pass and inspect the deployed preview. Physical Safari/iOS/Android and screen-reader checks remain separate manual checks.

---

## After T16: checking the final designs on the Netlify preview

Branch `task/T16-final-designs` holds the six final designs. Where to change what:

| To change | Edit |
| --- | --- |
| Text of Services, Prices, About, FAQ, calculator notes | `content/services.ts`, `content/pricing.ts`, `content/about.ts`, `content/faq.ts`, `content/solar.ts` |
| Look of Services, Calculator, Prices, About, Contact | `components/v4/te4.css` (scoped under `.te4`) |
| Look of the hero and the footer | `components/hero/hero.css`, `components/footer/footer.css` |
| The Contact and WhatsApp buttons | `components/floating/` |
| The files in `design/` | Never. They are Teja's approved finals and a test guards them |

On the preview, check at phone width and laptop width:

- [ ] The hero and footer look like the design files; the footer "Contact us" and "Privacy Policy" links work
- [ ] Services: each "Start from what you want" line opens its service; "Ask about this" fills the form
- [ ] Calculator: type a number of units, press Enter or click away; the kW and panels change. No savings, bill input or government panel yet (they are hidden until confirmed)
- [ ] Prices: every plan says "Quote after a call"; the topic dropdown works on a phone
- [ ] Contact: send one test enquiry with fake data ("Test Person", 9000000000, test@example.com); one row, one email
- [ ] The floating Contact and WhatsApp buttons stay on screen and do not cover the form's Send button

---

## After T21: checking the final Footer on the Netlify preview

Branch `task/T21-footer-final` holds the final footer. Where to change what:

| To change | Edit |
| --- | --- |
| The footer's line under the brand | `FOOTER_TAGLINE` in `content/site.ts` |
| Footer links, the privacy pill, the © lines | `components/footer/site-footer.tsx` |
| The look of the footer | `components/footer/footer.css` (keep it equal to `design/footer.html`; `npm run test` checks every value) |
| The drawn word | `components/footer/ascii-wordmark.tsx` |
| The click ring of the hero and the footer | `components/effects/click-ring.tsx` (one shared file; `tests/e2e/footer-ring.spec.ts` and `hero-ring.spec.ts` compare it frame by frame with the design) |
| `design/footer.html` | Never. It is Teja's approved final and a test guards it |

Commands, on your own computer (they need the real Google Fonts, which the AI's sandbox did not have):

```
npm ci
npm run lint
npm run typecheck
npm run test
npm run e2e                                      # all browser tests, including the footer and ring ones
npm run compare                                  # hero, footer, services, contact against the designs, limit 0.3%
npx playwright test tests/visual/footer.spec.ts  # the footer alone; pictures go to proof/compare/
npx playwright test tests/e2e/footer-design-parity.spec.ts tests/e2e/footer-ring.spec.ts tests/e2e/footer-behaviour.spec.ts tests/e2e/hero-ring.spec.ts
```

If a compare fails, open `proof/compare/footer-<width>-3-difference.png` first. The two tests that depend on the real fonts are `tests/e2e/hero-acceptance.spec.ts` ("no console errors") and the footer compare numbers.

On the preview, check at laptop width, then at phone width (and 320 px if you have a small phone):

- [ ] The brand reads "Thriveni Enterprise" on a laptop and "Thriveni" on a phone; the dashed line next to it runs when you hover it
- [ ] The word **Thriveni** is drawn in characters (`%`, `#`, `.`). Move the pointer over the letters: they turn green, grow and tilt, and `#` and `%` swap. The space around the letters and the dots do nothing. The "e" has no stray dots inside
- [ ] On a phone: touch a letter; the effect fades about a second after you lift your finger. The page still scrolls up and down when you drag on the word
- [ ] Press anywhere in the footer that is not a link: a ring of `+` grows and fades (about 0.4 seconds). Press again while it grows: it starts again from the new place
- [ ] Press on a link: no ring
- [ ] Links: Services, Pricing, About and Contact us land just under the header; the brand goes to the top; Privacy Policy opens the privacy page. There is no Work link
- [ ] Keyboard only (Tab): the six links in order, each with a dark outline
- [ ] Links and the Privacy Policy pill lift a little and turn green when you hover them
- [ ] At 320 px nothing scrolls sideways
- [ ] The floating Contact and WhatsApp buttons do not cover the footer links
- [ ] Both © lines show the same year (this year)

## 18. Pull requests, previews and the merge (version 5)

- The AI opens the pull request into `Final-production` at the end of each part. It has the description in PLAN 24.3.
- The Netlify preview link is in the pull request's checks. Open it before you merge.
- **Only you merge.** Use **Create a merge commit**, never squash. Then delete the task branch.
- If GitHub blocks the AI from opening a pull request, the AI says so and gives you the branch name. You open it: base `Final-production`, compare the task branch.
- Never merge into `main` before F24 (section 14). Merging into `main` changes the live website.

## 19. Freezes and production readiness (version 5)

- The AI writes "frozen" for a part only when its review has no open items, and records the date and commit in `Docs/PROGRESS.md`.
- The floating buttons were frozen on 7 December 2026 by your instruction. Ask in the chat before anyone changes them.
- The site is "production ready" only when F22 says so with zero open findings, and F23 has every checklist item recorded (PLAN 24.4).
- Ask for the freeze list at any time: "Which parts are frozen?" The answer comes from PROGRESS.

---
