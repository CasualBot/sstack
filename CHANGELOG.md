# Changelog

Newest first. Each entry names what changed and why. Changes from `improve` cite the friction they close.

## Unreleased

- `extras/` holds optional skills outside the flow (`agent-cleanup`, `delivery-report`); `check.mjs` does not count them.

## 0.3.11

- sstack no longer interferes with Claude Code: skill `resume` is now `pickup` (it shadowed the built-in `/resume`); `flow.mjs` does nothing unless the session sets `SSTACK=1`; the attribution rule defers to the user's and repo's instructions instead of overriding the tool default; the `Path:`, `Stage:`, `Hop:`, `Skip:` and closing `Flow:` announcement lines and the Stop hook that enforced them are removed (stages still run, silently).

## 0.3.10

- `retro` saves each `skill`-scope item as a one-line memory note tagged `sstack` (never in a repo) and `improve` reads those notes at Gather, so gaps seen across sessions and repos can be counted; this closes the "nothing persists friction" gap found while answering how corrections cross sessions.
- `flow.mjs` now reads rule 2 from `AGENTS.md` instead of carrying its own copy of the router text, so the two cannot drift; `adapters/claude-code/flow.test.mjs` tests injection, the `Flow:` check, the loop guard, and install/uninstall.

- `scripts/check.mjs` replaces the by-hand lean checklist in `improve` and `CONTRIBUTING.md`: skill count, line limits, description overlap, listing in `AGENTS.md`/router/`AUDIT.md`, `## Flow` sections, links, token budget, stale references. `scripts/check.test.mjs` proves each rule fails when broken.

- `adapters/claude-code/flow.mjs` (optional, `--install` / `--uninstall`): injects a short router at session start and on every message, and sends back once a reply that changed 2+ files without a `Flow:` line. Without it 16 unprompted headless sessions never opened a skill; with it, plain-English prompts produced `Path:`, real hops (verify to build, design to prototype detour and back), and real-browser proof.

- Rules 2, 6, 11 tightened after five unprompted headless runs opened no skill, ran no browser, and one committed the whole repo: name your path and open each stage's skill; UI needs a real browser or a plain admission; an explicit request to commit approves only your own files, staged by name, and ask first on a no-commit repo.
- Restored after re-auditing the four sources: tiny changes and obvious bugs skip the ceremony (gstack routes them directly), new components take path 3-7, detours are named in the router (matt's branches and prototype detour), and `design` gained a prototype detour (matt `prototype`, pstack "prototype instead of asking"; merged into `design` rather than a 20th skill, minus matt's commit-the-prototype step).
- Rule 2 is an auditable flow: `Path:` opens the first reply, `Stage:` on entering a stage after reading its skill, `Hop:` and `Skip:` when they happen, `Flow:` closes the last reply, so a transcript shows whether it was followed.
- Flow is a graph, not a pipeline: every skill ends with `## Flow` (`Before`, `Next`, `Hop`); the router classifies the ask and re-classifies on every message and result, hopping to the stage the feedback calls for; `verify` and rule 6 assume Playwright is available instead of hunting for a browser. Rule 2 states it. Rule 5 also asks before stashing or resetting work you did not create (a run stashed an unborn repo's whole untracked tree to compare builds).
- `handoff` carries stage decisions inline and accepts "uncommitted"; `frame` reads `GLOSSARY.md` and `adr/` only if present; `resume` handles repos with no commits.

## 0.3.9

- Audit pass: `AGENTS.md` tightened and the commit and attribution rules split into their own rule 11 (eleven rules); `design` description no longer claims to maintain `GLOSSARY.md`; the router reads `PRINCIPLES.md` on demand, not every session; README flow diagram, rule count, and a stale `skip:`/`rework:` line fixed.

## 0.3.8

- `review` takes either input: given a commit, range, branch, or PR it reviews that; with no commit it reviews the builder's output (working-tree changes plus the ticket or spec). The commit message is intent, not evidence. Subagent reviewers get only the diff under review and the ticket or spec.

## 0.3.7

- Fixes from running the full flow on a new project: `MAP.md` is silently added to `.git/info/exclude`; `build`, `review`, and `ship` handle a brand-new repo with no commits; `verify` has a browser fallback; `tdd` treats a hanging mutation as red.

## 0.3.6

- No AI attribution, ever: `AGENTS.md` forbids `Co-Authored-By` and "Generated with" lines in commits, PRs, comments, and code, and says it overrides tool defaults; `ship` scans the commits and PR text for them before pushing.

## 0.3.5

- `ship` commit step, verified on a throwaway repo (see below): removed the contradiction between "each commit passes alone" and "failing test lands first", and added how to split an uncommitted diff by change and check each commit alone.

## 0.3.4

- Commits need a human: agents never commit until a human has reviewed and approved the code, then write meaningful Conventional Commits. `build` and `review` leave changes uncommitted; `ship` owns commits after approval; `improve` shows its diff before committing.

## 0.3.3

- Dogfood fixes from reviewing and building in a real repo: router says `MAP.md` is the one repo file; `review` drops a nonexistent `interrogate` skill, handles a codebase or area with no diff, and takes the base from the branch it was cut from; `build` honors "do not commit"; router entry for reviewing a codebase; `improve` notes that running sessions need a restart.

## 0.3.2

- `MAP.md` is kept current as the work happens: updated in the same change that adds, moves, renames, or deletes code, checked by `review` and `ship`.
- Purpose stated: `MAP.md` replaces crawling the codebase with search tools, to save tokens. Agents read it before searching, search only on a miss, and record what they find.
- `MAP.md` is back as the one file sstack puts in a repository: created at the repo root if missing, kept current as code is located or moved, and never staged or committed unless the developer or system says so.

## 0.3.1

- Dogfood pass: removed leftovers that contradicted "no files in the repo unless asked" (`GLOSSARY.md` and verify-script writes in `design`, `frame`, `verify`; repo fixes in `retro` now proposed first), the stale "Gate edits" line in `review`, and the ticket `Status` field in `spec`. Added a stale-reference sweep to the `improve` audit.

## 0.3.0

- sstack is the bundle and nothing else. No state of its own: removed `.sstack/`, `templates/`, repo `MAP.md`, and the `~/.sstack/` notes idea. Stage outputs live in the conversation, handoffs are pasted forward, and memory is left to the host agent. Nothing is added to a repository unless the user asks.

## 0.2.0

- sstack is now a harness of skills and instruction files only. Removed the CLI, installer, hooks, tests, and CI; the flow's state, exit checks, friction triage, and improve audit are plain-file protocols in `AGENTS.md` and the skills. Added `templates/` and `adapters/`.
- Added the self-audit: any change to sstack starts with the audit in `improve` (delete, merge, edit, then add), under hard lean limits.

## 0.1.0

- Initial version: router, stage and side skills, vendored `security-audit` and `ponytail`, ethos and principles.
