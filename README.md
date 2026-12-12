# BizBop · Austin

**One birthday request. Two neighborhood shops. One pickup.**

A buyer asks an Austin bakery for cake and flowers. BizBop brings a neighboring florist into the sale, checks the buyer's budget against both shops' terms and assembles a proposal they can approve together. A shop can reach another shop's customers without running a new ad campaign.

## Status

The screens exist as a labeled preview. The storefront, request form, one-pickup review and shop views render and navigate. They show fixed reference values from the plan because the bundle engine and the Claude and Tavily routes do not exist yet. Nothing is matched, requested or approved. Shops, prices and approvals are fictional. Nothing is ordered, reserved or charged.

| Area | State |
|---|---|
| Next.js shell, design tokens, scripts, lockfile | Working. Evidence in [Juan's log](docs/JUAN.md) |
| Storefront, request form, review layout, Demo roles switch | Preview only, with fixed display values in `src/components/preview.ts` |
| Unit tests | None yet. `npm test` exits 1 with "No test files found" until the engine lane adds `tests/` |
| Engine (`src/lib`), API routes (`src/app/api`), provider code (`src/server`) | Not started. Owned by the engine lane |
| Requests, approvals, budget changes, stock gaps, research panel, saved state | Not started. They need the engine |
| Deployment | https://bizbop.vercel.app on Vercel project `bizbop`. No provider keys are set there |

## Run it

Needs Node 22.12 or newer and npm. The target runtime is Node 22 (`.nvmrc`). The shell was verified from a clean clone on Node 26.8.1 with npm 11.19.0. Typecheck and build also pass on Node 22.24.0, run with `npx -p node@22` against the same install.

```sh
npm ci
cp .env.example .env.local   # skip if .env.local already exists
npm run dev                  # http://localhost:3000
```

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build. Makes no provider calls |
| `npm run start` | Serves the production build |
| `npm run typecheck` | `next typegen && tsc --noEmit` |
| `npm test` | `vitest run` over `tests/**/*.test.ts`. An empty suite fails on purpose |

Import from `src` with the `@/` alias, for example `@/lib/bundle`. The alias is set in `tsconfig.json` and `vitest.config.mts`.

## Environment

The page builds and renders with no credentials. Only the future API routes need them.

| Variable | Used by |
|---|---|
| `ANTHROPIC_API_KEY` | `POST /api/brief`, `POST /api/discover` |
| `ANTHROPIC_MODEL` | Both routes |
| `TAVILY_API_KEY` | `POST /api/discover` |

- Type values into `.env.local` yourself in an editor. Never paste a key into chat, a shell command, a log or a commit.
- `.env.local` is ignored by Git. Each builder keeps their own. `.env.example` stays blank.
- All three are server-side only. Never add a `NEXT_PUBLIC_` prefix.
- A set variable does not prove the provider works. Record live checks in the lane logs.
- Vercel variables are separate and need human authorization.

## Where things live

| Path | Owner | Contents |
|---|---|---|
| `package.json`, lockfile, root config, `src/app` (except `api`), `src/components`, `public` | Juan | Shell, screens, styles |
| `src/lib`, `src/server`, `src/app/api`, `tests` | Sebastian | Contracts, fixtures, engine, routes, tests |
| `src/app/globals.css` | Juan | Design tokens. Components use the semantic `--color-*`, `--space-*` and `--text-*` variables |

Fonts are self-hosted from `@fontsource-variable/fraunces` and `@fontsource-variable/dm-sans` (OFL-1.1), so a build never fetches fonts.

This is Next.js 16.5, which differs from older versions. Version-matched docs ship in `node_modules/next/dist/docs/`. Read the relevant guide there before writing Next.js code. `next.config.ts` sets `agentRules: false` so `next dev` leaves the shared `AGENTS.md` alone.

## Start here

1. Read [the product decision](docs/PRODUCT.md) and [90-second demo](docs/DEMO.md). The reference bundle is $96. At a $90 cap it becomes $88 with a smaller bouquet, pending fresh approval.
2. Open [the two-machine setup and Claude Code prompts](docs/PAIR.md). Confirm both builders are on the same commit. Juan owns the experience and integration. Sebastian owns the matching logic and APIs.
3. Use [the contract](docs/CONTRACT.md) for shared behavior, [architecture](ARCHITECTURE.md) for implementation, [design](docs/DESIGN.md) for the screens and [acceptance cases](docs/EVALS.md) for proof.
4. Update [Juan's log](docs/JUAN.md) or [Sebastian's log](docs/SEBASTIAN.md) after each task. Put integrated release evidence in [the demo record](docs/DEMO.md).

## What changed from the earlier plan

| Previous plan | Austin build |
|---|---|
| A florist researches venues | A bakery brings a florist into an existing birthday inquiry |
| One seller drafts a quote | A buyer and two shops review the same version of a bundle |
| A venue rule changes a reply | Availability, budget and minimum payouts change the offer |
| Generic lead discovery | Tavily researches a missing local item and Claude explains whether a lead fits |
| Broad automation roadmap | Save one proposal and its decisions in one browser |

The [Main Street challenge](https://github.com/lakshyaag-tavily/tavily-hackathon-starter/blob/main/IDEAS.md#build-day-challenge-and-tracks) fits finding customers through local partnerships. The [Austin host schedule](https://luma.com/claude-s10y) lists 11:20 am to 3 pm CT on December 12, 2026. Confirm any host changes.
