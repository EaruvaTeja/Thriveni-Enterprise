# DEVELOPER.md: your manual steps (Teja)

This file is **your** checklist: everything the AI cannot or must not do. `docs/PLAN.md` says what to build. `AGENTS.md` tells the AI how to work.

Written 28 November 2026. Menus on GitHub, Netlify, Google and Cloudflare change; if a button has moved, search that service's help.

## Contents

1 Who does what · 2 Computer setup · 3 Prepare the repo (T00) · 4 GitHub protection · 5 Netlify · 6 OpenCode · 7 The task loop · 8 Your job in each task · 9 Apps Script · 10 Turnstile · 11 Ask the client · 12 Photos and logos · 13 Testing · 14 Launch and rollback · 15 After launch · 16 Making the repo private · 17 Problems

---

## 1. Who does what

| You | The AI |
| --- | --- |
| Approve design and content | Writes code and tests |
| Open pull requests and merge | Commits on a task branch |
| Netlify, GitHub, Google, Cloudflare, domain | Never touches these |
| Keys and passwords | Never sees them |
| Real phone testing, client answers, photos | Prepares the places for them |

**Four safety rules**

1. Never merge into `main` until launch (T15). Merging into `main` changes the live website.
2. Never paste a key, script URL or sheet ID into an AI chat, a file in the repo, or a pull request.
3. Keep those values in a password manager.
4. One task at a time.

---

## 2. Computer setup (once)

Commands are for Windows PowerShell.

1. Install **Git** from https://git-scm.com/downloads
2. Install **Node.js 24 LTS** from https://nodejs.org
3. Turn on two-step sign-in for GitHub, Google, Netlify, Cloudflare and Spaceship.
4. Check the tools, then get the code:

```powershell
git --version
node --version          # should start with v24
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

## 3. Prepare the repo (task T00)

On 28 November 2026 the repo had `main` and `Final-production` at the same commit, plus two older branches. `Final-production` is our **staging** branch: finished tasks collect there until launch.

### 3.1 Tag the old site

This keeps a permanent copy of today's website.

```powershell
git fetch origin
git tag -a v1-legacy origin/main -m "Old static website"
git push origin v1-legacy
```

### 3.2 Add the files to Final-production only

```powershell
git switch Final-production
git pull
git merge-base --is-ancestor origin/main HEAD; echo $LASTEXITCODE
mkdir docs
mkdir design
```

The `echo` should print `0`, meaning the branch has everything `main` has. If it prints `1`, run `git merge origin/main` first.

Copy the files with File Explorer:

| Your download | Put it here |
| --- | --- |
| `AGENTS.md` | `AGENTS.md` (top folder) |
| `PLAN.md` | `docs\PLAN.md` |
| `PROGRESS.md` | `docs\PROGRESS.md` |
| `HANDOVER.md` | `docs\HANDOVER.md` |
| `DEVELOPER.md` | `docs\DEVELOPER.md` |
| `thriveni-hero-final.html` | `design\hero.html` |
| `thriveni-footer-final.html` | `design\footer.html` |

Use the **latest** versions of all of them. Open `design\footer.html` in a browser: the large word must read **Thriveni**, ending in "i".

Optional but recommended: also create `opencode.jsonc` (section 6.2).

```powershell
git add AGENTS.md docs design
git add opencode.jsonc        # only if you created it
git status                    # check the list: only these files
git commit -m "T00: add plan, guides and approved design files"
git push origin Final-production
```

**Do not add these files to `main`.** The old site publishes every file in the repo, so they would appear on your public website.

### 3.3 Old branches (optional)

`add-readme` and `seo-phase1` were fully merged into `main` when checked. You may delete them on GitHub (**Code → branches** list).

### 3.4 Finish T00

- [ ] Tag `v1-legacy` visible on GitHub
- [ ] Files on `Final-production`, not on `main`
- [ ] Branch protection set (section 4)
- [ ] Netlify branch deploy added (section 5.1)
- [ ] Client questions sent (section 11)
- [ ] OpenCode checked (section 6)

---

## 4. GitHub protection

Do this **after** the T00 push.

**Settings → Branches → Add branch protection rule** (classic rule). Make one for `main` and one for `Final-production`:

| Setting | Value |
| --- | --- |
| Require a pull request before merging | On |
| Require approvals | **Off** (you cannot approve your own pull request) |
| Do not allow bypassing the above settings | **On**. Without this, a push using your login, including one made by the AI, is still accepted |
| Allow force pushes, allow deletions | Off |

**Settings → General → Pull Requests:** allow **squash merging** and **merge commits**. Leave "Automatically delete head branches" **off**, so a release never removes `Final-production`.

From now on, even your own edits to these branches go through a pull request.

GitHub Free offers branch protection for **public** repos. See section 16 before making it private.

---

## 5. Netlify

### 5.1 Test site for Final-production

1. Open your project → **Project configuration → Developer settings → Continuous deployment → Branches and deploy contexts → Configure**.
2. Keep the production branch as `main`.
3. Choose **Let me add individual branches**, add `Final-production`, save.
4. Keep Deploy Previews on.

Netlify builds a [preview for a pull request](https://docs.netlify.com/deploy/deploy-types/deploy-previews/) only when its base is the production branch or a branch with branch deploys, so this step gives every task a preview.

Until T01 is merged, the test site shows the **old** website, and its form writes to the **live** sheet. Do not test the form there.

A branch deploy [can be indexed by search engines](https://docs.netlify.com/deploy/deploy-types/branch-deploys/). The new site blocks this itself (plan section 22).

### 5.2 Credits

Check your plan under the team's billing page. On [credit plans](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/), Free has 300 credits a month, a production deploy costs 15, previews and branch deploys are free, and sites pause when credits run out.

### 5.3 Environment variables (before T10)

**Project configuration → Environment variables.** Give each variable a different value per deploy context.

| Variable | Production | Deploy Previews and Branch deploys |
| --- | --- | --- |
| `APPS_SCRIPT_URL` | Live script URL (add at launch) | Test script URL |
| `APPS_SCRIPT_KEY` | Live key (add at launch) | Test key |
| `TURNSTILE_SECRET_KEY` | Real secret key | "Always passes" test **secret** key |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Real site key | `1x00000000000000000000AA` |
| `NEXT_PUBLIC_GA_ID` | Your Analytics ID | Leave unset |
| `NEXT_PUBLIC_SITE_URL` | `https://thrivenienterprise.com` | Leave unset |

Copy the test secret from Cloudflare's [test keys page](https://developers.cloudflare.com/turnstile/troubleshooting/testing/). Do not write it into any repo file: Netlify would find it and fail the build. Never use test keys in Production.

- Add them here, **not** in `netlify.toml`: values in that file [do not reach server functions](https://docs.netlify.com/build/functions/environment-variables/).
- If you see **Contains secret values**, tick it for the first three only. Netlify then [hides them and fails a build that exposes them](https://docs.netlify.com/build/environment-variables/secrets-controller/).
- A change [needs a new deploy](https://docs.netlify.com/build/environment-variables/get-started/) to take effect.

### 5.4 Local testing (optional)

To try the form on your computer, create `.env.local` in the project folder using the names in `.env.example` and the **test** values. Git ignores it after T01. The AI must not open it.

---

## 6. OpenCode

### 6.1 Check it

```powershell
cd $HOME\Documents\Thriveni-Enterprise
opencode --version
```

OpenCode reads `AGENTS.md` [automatically](https://opencode.ai/docs/rules/). In your first session ask: *"Which instruction files have you loaded, and which branch does a task start from?"* It should name `AGENTS.md` and `Final-production`.

### 6.2 Safety settings (recommended)

Create `opencode.jsonc` in the project's top folder. Use the block that matches your version. These rules are a safety net, not a guarantee; GitHub protection is the real lock.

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
    "read": { "*": "allow", "*.env": "deny", "*.env.*": "deny", "*.env.example": "allow" },
    "skill": { "*": "allow", "*hallmark*": "deny" }
  }
}
```

**Test it:** ask the AI to run `git push --dry-run origin main`. It should be refused. (`--dry-run` changes nothing even if it runs.)

### 6.3 Models

- Pick **one fixed strong model** for T03, T04, T09 and T10. An automatic "any free model" route can change model in the middle of a task and drift from the design.
- Simpler tasks can use free models.
- Free providers may keep what you send. Send code only, never keys or customer details.

---

## 7. The task loop (repeat for every task)

**1. Start fresh.** In PowerShell, update first:

```powershell
git switch Final-production
git pull
```

Then open a new OpenCode session in the project folder and paste, changing the number:

```
Follow AGENTS.md. Do task T01 only.
First tell me your plan, then wait for my OK.
```

**2. Read the plan it gives.** It should name only that task. Say OK or correct it. If your version has a Plan agent, use it for this step, then switch to Build.

**3. Let it finish.** It should end with: Changed, Checked and how, Not checked, Left to do, CONFIRM items, What you should do next.

**4. Look yourself.**

```powershell
npm run dev
```

Open the address it prints.

**5. Push.** Tell the AI: *"Push the task branch."* Approve the push when asked. Check the branch name starts with `task/`.

**6. Open a pull request on GitHub.**

| Field | Value |
| --- | --- |
| **base** | `Final-production`. GitHub suggests `main`: **change it** |
| compare | `task/Txx-name` |
| title | `T03: hero` (must start with the task number) |

**Giving the AI a file** (logo, photo): after it has created the task branch, copy the file into the folder it names and tell it.

**Ticking your boxes:** when you have checked something, tell the AI, for example *"I checked the hero on my phone, tick my T03 boxes."* It commits that on the task branch before you merge. Report your T00 checks in the T01 session.

**7. Review.**

- [ ] Open the preview link Netlify adds to the pull request, on your phone and computer
- [ ] Compare with the task's "Done when" in the plan
- [ ] Under **Files changed**: no keys, no real names or numbers, nothing unrelated, `design/` unchanged
- [ ] `PROGRESS.md` is honest about what was not checked

**8. Fix or merge.** Problems: describe them to the AI on the same branch, with a screenshot, then push again. Good: **Squash and merge**, then **Delete branch**.

To abandon a bad attempt, close the pull request, delete that task branch and start a new session.

---

## 8. Your job in each task

| Task | You do | Before merging, confirm |
| --- | --- | --- |
| T00 | Section 3 | Section 3.4 |
| T01 | Push, open the first pull request | Build passes; preview shows a blank page |
| T02 | Look at `/styleguide` on the preview | Colours and buttons match the hero design |
| T03 | **Approve the hero** on a real phone and a computer | Side by side with `design\hero.html`; plan 9.7 |
| T04 | **Approve the footer** | Word reads Thriveni; hover only on letters; menu works |
| T05 | Check service lists with the client (answer can come later) | No invented items |
| T06 | Give tariff and subsidy answers | Savings stay hidden until you verify them |
| T07 | Give confirmed prices and GST | Others say "Get a quote" |
| T08 | Give text, photos, reviews, FAQ approval | No placeholders visible |
| T09 | Deploy the **test** script (section 9) | Test email arrives and reads well on a phone |
| T10 | Add Netlify variables (5.3) first | One test enquiry: one sheet row, one email |
| T11 | First download the WhatsApp logo (section 12) to `public/images/brand/whatsapp.svg` or `.png`; then test popup and buttons on real phones | Plan 16.4 |
| T12 | Provide photos and logo files (section 12) | Sharp images, no layout jump |
| T13 | Send the privacy text for approval (needed before launch) | Old page links redirect correctly |
| T14 | Section 13 | Section 13 checks pass |
| T15 | Section 14 | Live test lead received |

T09 can start any time after T01. A client answer that is late does not stop the next task, only the launch. If another task was merged meanwhile, ask the AI to update the T09 branch from `Final-production` and keep both sets of notes.

**Confirming facts:** give the AI the confirmed value in words ("2 kW price is …, GST extra, confirmed by the client today"). Only then may it set a `confirmed` or `verified` setting to `true`.

---

## 9. Apps Script

The AI writes the code into `apps-script/` during T09. You create and run it in Google.

### 9.1 Which Google account

Use the account that **owns the real lead sheet**, ideally the business account. Emails are sent from it, and it needs access to the sheet.

### 9.2 Make a key

Run once for the test copy, and again later for live. Save each in your password manager.

```powershell
$b = New-Object byte[] 32
[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b)
[Convert]::ToBase64String($b)
```

### 9.3 Create the test copy (T09)

1. Create a new Google Sheet named `Thriveni leads TEST`. Its ID is the long text between `/d/` and `/edit` in the address.
2. Open https://script.google.com → **New project** → name it `thriveni-leads-test`.
3. In **Project Settings**, tick **Show "appsscript.json" manifest file in editor**.
4. Create `Code.gs`, `Email.gs`, `Setup.gs` and paste each file from `apps-script/`, including `appsscript.json`.
5. **Project Settings → Script properties**:

| Property | Test value |
| --- | --- |
| `API_KEY` | Your new test key |
| `SHEET_ID` | Test sheet ID |
| `SHEET_TAB` | `Leads` |
| `NOTIFY_TO` | Your own email |
| `ALERT_TO` | Your own email |

6. In the editor, run `setupSheet`, then `installTrigger`, then `sendTestEmail`.
7. Google asks for permission. For your own new script it may say the app is unverified: choose **Advanced**, continue to your project, and allow. Do this only for code you reviewed.
8. **Deploy → New deployment → Web app**. Execute as **Me**. Who has access: **Anyone**. Copy the address ending in `/exec`.

### 9.4 Test it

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

## 10. Turnstile (before T10)

1. Create a free Cloudflare account → **Turnstile** → add a widget.
2. Hostnames: `thrivenienterprise.com` and `www.thrivenienterprise.com`.
3. Mode: **Managed**.
4. Save the site key and secret key; add them to Netlify **Production** (5.3).

You do not need to move your domain to Cloudflare. Previews use the test keys.

---

## 11. Ask the client (send in T00)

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

## 13. Testing (T14)

On the `Final-production` test site, with a real Android phone and an iPhone if you can borrow one:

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

## 14. Launch and rollback (T15)

Choose a quiet time when you have an hour.

**Before**

- [ ] Plan section 25 checklist complete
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
10. Mark T15 done in `PROGRESS.md` (through a small pull request into `Final-production`).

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
| AI redesigns things | Close the session. Start a new one with a stronger fixed model. Remind it: port the design files |
| AI starts a second task | Stop it. "Do only Txx" |
| Pull request shows hundreds of files | Check the base is `Final-production` |
| Push rejected on a protected branch | Correct: push a `task/` branch instead |
| Build fails on Netlify, passes locally | Open the deploy log; check Node 24 and the variables for that context |
| Form says it could not send | Check the Netlify variables, redeploy, then Apps Script **Executions** log |
| Row saved, no email | Check spam folder, the status column, the trigger, and the daily email limit |
| Script answers `AUTH` | Key in Netlify and in script properties differ |
| Script changes have no effect | Deploy a **new version** (9.5) |
| Popup never shows while testing | It shows once per browser: use a private window |
| A key was committed or pasted somewhere | **Replace the key at once** in the script and Netlify. Deleting the file is not enough |

When asking an AI for help, send the error text and a screenshot, with names, phone numbers, keys and addresses hidden.
