# Juan · storefront and integration

Current — J1 PARTIAL. The shell is verified locally at c4899bb95a49253dda5f74fc12ec2569c25ec20c on build/experience. It is not published. Waiting on founder approval to push and on which remote to use. Next — publish, then J2. Blockers — push approval. Follow [the pair plan](PAIR.md).

- [ ] J1 Confirm base SHA with Sebastian, deadline and push remote. Scaffold once with scripts, lockfile, .gitignore and blank .env.example. Verify the shell and publish its SHA. *(Scaffolded and verified. Open: publish, deadline and remote confirmed by a human.)*
- [ ] J2 Build storefront, sample request, editable buyer fields, one-pickup layout and shop switch. Check phone and projector views.
- [ ] J3 Integrate the shared engine. Walk B01–B09 and B15. Show both approvals, smaller bouquet and shop-specific terms. Verify no stale pickup summary.
- [ ] J4 Wire Claude and Tavily routes. Check B10–B14, storage recovery, stale responses and source panel. Record L1 and L2 evidence.
- [ ] J5 Publish the integrated candidate. Collect L3 findings. Run the clean release checks in [DEMO.md](DEMO.md), fix owned regressions and capture screenshots.
- [ ] J6 Verify approved Vercel URL, rehearse the 90-second story, prepare implementation PR and support human submission. Record receipt.

| Time CT | Task and tested SHA | Expected case | Rerun and actual evidence | Blocker or next handoff |
|---|---|---|---|---|
| Dec 12, 1:42 pm | J1 shell · c4899bb95a49253dda5f74fc12ec2569c25ec20c | Shell installs from the lockfile, typechecks, builds and renders with no credentials. No B cases yet | Clean clone at that SHA with no env file: `npm ci` 0, `npm run typecheck` 0, `npm run build` 0, `npm test` 1 (no test files, expected). `npm run start` served `/` and `/icon.svg`. Details in checkpoint 1 | Not pushed. Needs founder approval and remote choice |

## Checkpoints

### 1 · J1 shell

```
STATUS: PARTIAL
Time: Dec 12, 2026, 1:42 pm CT (started 1:35 pm)
Agent: Claude Code session in Juan's lane, run on Sebastian's machine (git user devSebb)
Branch: build/experience, local only
Task ID: J1
Acceptance cases: none. B01–B15 and L1–L3 need the engine and routes
Tested code SHA: c4899bb95a49253dda5f74fc12ec2569c25ec20c
Accepted base SHA: 9db75965a4e4b372d8fc9a41e230eef78b31f8ed (equal to origin/main at 1:31 pm, the only remote branch)
Expected result: an in-place Next.js shell that installs from the committed lockfile, typechecks,
  builds and renders a branded page with no credentials, leaving the engine lane's paths empty
```

**Changes.** package.json, package-lock.json, tsconfig.json, next.config.ts, vitest.config.mts, .gitignore, .nvmrc, .env.example, src/app/layout.tsx, src/app/page.tsx, src/app/globals.css, src/app/icon.svg, README.md. An empty .env.local template exists on this machine only and is ignored.

**Runtime and versions.** Node 26.8.1, npm 11.19.0 on this machine, with no Node 22 or version manager installed. Node 22.24.0 was run once through npx. Lockfile resolves next 16.5.1, react and react-dom 19.3.1, zod 4.6.7, @anthropic-ai/sdk 1.20.0, @fontsource-variable/fraunces 5.3.2, @fontsource-variable/dm-sans 5.3.1, typescript 7.0.2, vitest 5.1.2, @types/node 22.20.8, @types/react 19.3.3, @types/react-dom 19.3.0. The two font packages are additions to the ARCHITECTURE list. They self-host OFL-1.1 fonts so a build never fetches fonts.

**Verification and observed result.**

1. Clean clone of c4899bb with no .env.local, Node 26.8.1. Rerun with `git clone <repo> v && cd v && git checkout c4899bb95a49253dda5f74fc12ec2569c25ec20c && npm ci && npm run typecheck && npm run build && npm test`.
   - `npm ci` exit 0, 73 packages.
   - `npm run typecheck` exit 0.
   - `npm run build` exit 0. Static routes `/`, `/_not-found`, `/icon.svg`. No provider code exists, so no provider calls.
   - `npm test` exit 1, "No test files found". Expected until the engine lane adds tests.
   - `git status` clean after the build.
   - `npm run start -- -p 3211`, then GET `/` returned the storefront text and GET `/icon.svg` returned the mark.
2. Browser, OpenCode in-app Chromium, `npm run dev`, working tree before commit. Page loaded inside same-origin frames sized 390 × 844 and 1280 × 720. Both: no horizontal overflow, content fits without vertical scroll, console empty, Fraunces and DM Sans loaded, no requests to other hosts. One column at 390, two columns at 1280. Three edits followed this check (dev badge off, skip link focus rule twice). None changes layout. The sized check was not repeated after them.
3. Browser, production build of the tree that became c4899bb: console empty, no failed or external requests, both fonts loaded, one h1, skip link target `#main` exists, no dev badge.
4. `git check-ignore -v .env.local` matches `.env.*`. `.env.example` matches the `!.env.example` exception and holds three blank values. A scan of files to commit found no key-like strings or `NEXT_PUBLIC_` provider names.
5. `git diff --quiet 9db7596 -- AGENTS.md CLAUDE.md ARCHITECTURE.md docs/PRODUCT.md docs/PAIR.md docs/CONTRACT.md docs/EVALS.md docs/DESIGN.md docs/DEMO.md docs/SEBASTIAN.md` exit 0. Nothing exists under src/lib, src/server, src/app/api or tests.
6. Read-only reviewer agent on the working tree: no blocking findings. Two notes, see below.
7. Node 22.24.0, same clean clone at c4899bb, 1:41 pm. Rerun with `npx -y -p node@22 -c 'node -v; npm run typecheck; npm run build; npm test'`. Typecheck exit 0, build exit 0, test exit 1 with "No test files found". Nothing was installed globally.

**Passing.** Planning documents preserved. Base and branch confirmed. Package config, lockfile, strict TypeScript, `@/` alias in tsconfig and Vitest. App Router starts in dev and production. Token foundation and branded page render. `npm ci`, typecheck and build pass. Starts with no credentials. Root URL responds. No console errors. Env files safe. Engine paths untouched. README matches these steps.

**Failing or unverified.**

- Not published. No push was attempted.
- `npm ci` under Node 22: not run. Item 7 reused the node_modules that Node 26 installed.
- Visible focus on a real keyboard Tab: not verified. The tool's tab reports `document.hasFocus()` false, so `:focus` styles never apply and key presses are refused. The built stylesheet contains `.skip-link:focus` and the global `:focus-visible` ring. Check by hand in a normal browser.
- Reduced motion: the media rule is present. Its effect was not observed.
- Vercel: nothing deployed or configured.
- Deadline and push remote: not confirmed by a human.

**Self-review.**

- `next dev` 16.5 appended two managed blocks to the shared AGENTS.md. Fixed in next.config.ts with `agentRules: false` and `experimental.agentUpgrade: false`. The next `next dev` run removed the blocks. AGENTS.md is byte-identical to the base. The pointer to `node_modules/next/dist/docs/` moved to README.
- Reviewer note 1, fixed: the skip link focus outline was peach on paper at about 1.4:1. It now uses the green focus color.
- Reviewer note 2, open: `engines.node` is `>=22.12`, so Vercel may pick a newer major than the Node 22 target. Decide at J6. `22.x` pins it but warns on Node 26 installs.
- A first production check ran against a stale build because the CSS edit and the build were started together. Rebuilt in order and rechecked. Item 3 is the recheck.
- One inspection command (Homebrew node listing, `git stash list`, .env.local presence) was rejected with "Blocked by configuration policy". Not retried. An earlier listing had already shown no env files.
- `npm ci` warns that fsevents has an install script not covered by allowScripts. It is an optional macOS file watcher. Dev and build worked without approving it.

**Known limitations.** The page is static. `$64`, the shop name and the item come from a presentation-only constant in src/app/page.tsx copied from the contract. J3 replaces it with `makeDemo(today)`. No images, components, state, persistence or actions yet. No linting.

**Dependencies.** Engine exports and fixture from Sebastian for J3. Routes for J4. A human for push approval, deadline and Vercel.

**Next action.** Publish c4899bb and the log commit after approval, confirm the remote SHA, then start J2. **Next owner.** Founder for approval, then Juan's lane.

**Handoff to Sebastian.** Nothing is on a remote yet, so `git fetch` from GitHub will not find this. On this machine: `git switch -c build/engine 9db7596 && git merge --no-edit c4899bb95a49253dda5f74fc12ec2569c25ec20c && npm ci`. After publication use the fetch line in [PAIR.md](PAIR.md) with the real remote. Add only your own paths. Import with `@/lib/...`. Put tests in `tests/**/*.test.ts`. `npm test` turns green with your first passing test. Do not edit package.json or the lockfile. Ask this lane for any new dependency. Create your own .env.local from .env.example.

**Do not overwrite.** .env.local on any machine. AGENTS.md and the other shared documents.

**Running processes.** None. Dev and production servers on ports 3210 and 3211 were stopped.

## Contract questions for Sebastian

CONTRACT.md is unchanged. These are requests to its owner. Each lists the smallest change this lane can build against. Reply with the SHA to consume.

| # | Gap | Smallest proposal | Cases |
|---|---|---|---|
| 1 | A parsed delivery request has no field, so confirming it could become a pickup | Add `fulfillment: 'pickup' \| 'delivery' \| null` to Brief. `plan` returns edit with a reason unless it is `pickup` | B10 |
| 2 | Blocked plans carry no items, so the UI cannot show the retained cake from engine data | Add `previewOfferIds: string[]` to Plan. Eligible items of the category that is not missing. Never totalled | B06 |
| 3 | The research allowance is arithmetic the UI must not do | Add `allowanceCents: number \| null` to Plan. Null when research is not offered | B06, B13 |
| 4 | Cake research cannot respect serving size | Optional `guests` on the /api/discover request, used only for `category: 'cake'` | B09 |
| 5 | Time matching and failed notice share the pickup gap | Confirm exact `HH:mm` string equality and that failed notice is blocked with gap `pickup`. Name notice in `reasons` so the UI can show the right sentence | B08, B09 |
| 6 | One-day and two-day notice need a clock | Keep `makeDemo('2026-12-12')` fixed and vary the `today` argument. `2026-12-17` passes, `2026-12-18` blocks. `today` is always an Austin `YYYY-MM-DD` string | B09, B11 |
| 7 | Cake only must leave the bundle flow without implying checkout | No event and no Plan status. The UI returns to the storefront card and leaves the workspace untouched. Confirm | B10 |
| 8 | Every offer carries `floorCents` in one browser | No schema change. Export a pure selector such as `offersFor(workspace, viewer)` that omits floors the viewer does not own. The buyer view and /api/discover never receive one | B05 |
