# Two Claude Code sessions

Use the same accepted plan on both machines. Confirm git rev-parse HEAD matches. For an unmerged review use the exact review commit on both. If one contributor lacks upstream write access, publish their branch on their fork and share the branch URL and SHA. Keep one writer per path. Humans choose the integration revision.

| Lane | Owned paths |
|---|---|
| [Juan](JUAN.md) · branch build/experience | Package files, root config, scaffold, src/app except api, src/components, styles, public, README, docs/DESIGN.md, docs/DEMO.md and docs/JUAN.md |
| [Sebastian](SEBASTIAN.md) · branch build/engine | src/lib, src/server, src/app/api, tests, ARCHITECTURE.md, docs/CONTRACT.md, docs/EVALS.md and docs/SEBASTIAN.md |

Keep PRODUCT, PAIR, AGENTS and CLAUDE stable after alignment. Sebastian publishes typed interfaces first. Juan shares the runnable shell SHA. Each incorporates the other's reviewed checkpoint into their own branch. Juan integrates the tested engine revision into the release candidate. Do not force push or scaffold twice.

## Time plan

The [published Chicago window](https://luma.com/claude-zrbb) is 190 minutes. D means actual submission deadline. Use remaining time, never assume a fresh four hours.

| Checkpoint | Juan | Sebastian |
|---|---|---|
| First 15 minutes | Scaffold, npm scripts, blank app, share SHA | Freeze types, local example, first E02 test. Check provider access early |
| D−130 | Editable seller, venue and inquiry from sample | Pure decision and critical rules E01–E08 |
| D−95 | One working sample loop with change and reload | Search → Extract → Claude evidence check on a Chicago page |
| D−65 | Integrate replies, local persistence and source view | Claude intake and bounded reply, invalid input and failure cases |
| D−45 | Freeze features, prepare release candidate | Review provider behavior, run offline suite |
| D−30 | Verify approved deployment and rehearse | Independent counterexample and access check |
| D−15 | Submit with human owner, record receipt | Verify final URL matches tested revision |

If behind, start from a named venue, one product and manual seller fields. Keep live evidence, Claude interpreting the inquiry, the changed decision and one saved reply. Cut extra venue browsing, flour, uploads, animation and background jobs first. Record unfinished cases explicitly and preserve the review window. If a provider is down, disclose the outage.

## Paste into Juan's session

> Read AGENTS.md and docs/PAIR.md, then the files they reference including docs/DESIGN.md and docs/DEMO.md. Take Juan's lane. Check status and the shared SHA. Start J1, share the shell commit, then show one florist decision with local inputs. Integrate the agreed engine, verify the live source changes the action and prove a stale reply cannot be copied. Update docs/JUAN.md with evidence after every task and docs/DEMO.md on the integrated revision. Leave blocked checks open and continue independent work.

## Paste into Sebastian's session

> Read AGENTS.md and docs/PAIR.md and their referenced files. Take Sebastian's lane. Start S1 while Juan scaffolds. Share exact types and fixtures first, then build the pure decision and live venue evidence path. Implement the bounded Claude routes. Use docs/EVALS.md to test missing and conflicting facts, late replies and failure modes. Update docs/SEBASTIAN.md after every task. Share tested commits. Independently try to break the integrated flow and report what actually happened.

## Handoff

Each checkpoint leaves a tested commit and a short entry in the owner's log. Record branch and SHA, changed interface or “unchanged”, exact rerun steps, passing and failing case IDs, known limits and the next action. On resume, inspect those entries and git history, then reproduce the prior working example before extending it. This follows [Anthropic's guidance on agent handoffs](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents).
