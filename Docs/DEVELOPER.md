# DEVELOPER.md: Teja's manual steps

**Version 4.0 (final), 5 December 2026.** A reference for the things only you can do: accounts, Netlify, Cloudflare, Apps Script, real devices and merges. Each part's report lists the exact steps for that part, so you rarely need this file. Keep it for the one-off setup.

Never paste a key, a password, a sheet address or a private key into a chat, a file or a commit. Names only.

---

## 1. Your computer (once)

- Use Git Bash (from Git for Windows) for the commands below.
- **One SSH key for this repo** (a deploy key). Create it with `ssh-keygen -t ed25519 -C "thriveni-deploy" -f ~/.ssh/thriveni_deploy`. Add only the **public** line (`.pub`) under repo → Settings → Deploy keys. Tick **Allow write access** only when the AI needs to push with it.
- In `~/.ssh/config`, use this host for the repo:
  ```
  Host github-thriveni
    HostName github.com
    User git
    IdentityFile ~/.ssh/thriveni_deploy
    IdentitiesOnly yes
  ```
  Check it with `ssh -T git@github-thriveni`. It should say the key has access and there is no shell.
- Keep the private key (no `.pub`) on your computer only.

## 2. Branch protection (once, part F1)

Repo → Settings → Branches → a rule for `main` and for `Final-production`:
- Require a pull request before merging.
- Require the check workflow to pass.
- Do not allow force pushes or deletions.

Test: a direct push to `main` from your computer must be refused.

## 3. Pull requests and merges (every part)

1. The AI reports the branch name, for example `task/F3-hero`.
2. Get the branch onto GitHub. The AI pushes it first. Only if its report says the push failed, run the commands in the report: fetch the bundle, then push the branch.
3. Open a pull request from that branch into `Final-production`.
4. Merge when you are ready. You may merge in the order the AI reports. Merging is the only step that changes `Final-production`.

## 4. Netlify (once, part F1)

- The test site for `Final-production` must open. Its address must not be indexed (the site sends `noindex` on staging).
- Set the variables per deploy context in Netlify → Site configuration → Environment variables. Names are in `PLAN.md` section 22. Never put values in a file.
- After a change to a variable, trigger a new deploy.

## 5. Apps Script (part F13)

1. Use the account that owns the lead sheet. Keep it private.
2. Make a test copy of the sheet. Use test data only (Test Person, 9000000000, `test@example.com`).
3. Deploy the script from `apps-script/` as a web app for the test copy. Save its address and key in Netlify's **preview** variables.
4. Send one enquiry from the preview. Check the row on the test sheet and the email at the test inbox.
5. The live copy is made on launch day only (part F21), never tested on the live sheet.

## 6. Cloudflare Turnstile (part F17)

1. Create a Turnstile widget for `thrivenienterprise.com` and for the preview domain.
2. Put the site key in `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and the secret in `TURNSTILE_SECRET_KEY`, per deploy context in Netlify. Use test keys for previews.
3. The AI never writes a key. Tests use a made-up string.

## 7. Real devices (part F20)

For each part, the AI lists the checks. Do them on the preview:
- a real Android phone and a real iPhone, if you have them;
- Safari on a Mac or iPhone for the laptop look;
- keyboard only, from the first link to the last button;
- reduced motion on (the animations stop);
- JavaScript off (the page still shows its plans and links).

Write "looks right" or the exact problem in the pull request. The AI fixes the list.

## 8. Photos and pictures (parts F9, F18)

- Four About pictures: the AI's F9 report lists the names, sizes, positions and alt texts. Put the files where it says.
- Work and team photos: only with written permission from the people in them.
- Format: WebP or JPEG. No SVG pictures.

## 9. Launch (part F21)

1. Every item in `PLAN.md` section 25 is recorded as done, or has a reason.
2. The client has approved the site in writing.
3. Production variables are set in Netlify's production context. The live script is deployed and tested on the test copy first.
4. Open the pull request from `Final-production` into `main`. Check the preview. Merge.
5. Check the live site on a phone and a laptop, the redirects, the privacy page and the sitemap.
6. **Rollback:** Netlify → Deploys → the last good deploy → Publish. The live script stays as it was.

## 10. After launch

- Watch the lead sheet and the lead emails for the first week. Each valid enquiry is saved once.
- Check the live Lighthouse scores. The staging site is not indexed, so its SEO score is expected to be low.

## 11. Problems

- **A check is red on a pull request:** copy the first red line from the check log and send it to the AI with the part name. Do not merge.
- **A preview looks different from the design:** note the part, the width and a screenshot, and send them to the AI. Never change the design file.
- **A key was pasted where it should not be:** rotate it at once in its own service (Google, Cloudflare, Netlify), update the variable, and tell the AI.
