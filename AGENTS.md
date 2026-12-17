# sstack: software-engineering flow for AI agents

For any engineering task, start with the `sstack` skill (file: `skills/sstack/SKILL.md`; read it directly if your agent has no skill tool). sstack is a loop: resume → frame → spec → design → build → verify → review → ship → retro → improve → back to frame. Each stage ends with a short output in your reply, and the next stage builds on it.

sstack is a bundle of skills and rules, not a tool. It needs no setup and adds nothing to a repository except `MAP.md` (rule 3): no folders, other files, or git changes.

## Skills

Stages: `resume` 0, `frame` 1, `spec` 2, `design` 3, `build` 4 (+ `tdd`), `verify` 5, `review` 6, `ship` 7, `retro` 8, `improve` 9.
Side: `diagnose` (broken or slow), `handoff` (end of session), `delegate` (subagents), `write` (docs, prompts, skills), `guard` (risky operations), `security-audit`, `ponytail` (code standard).

## Rules

1. **Start of session.** If there is work in flight (the user's words, a pasted handoff, your agent's memory, git state), follow `resume`. Otherwise just start.
2. **Flow.** A tiny change or an obvious bug: do it and prove it (`verify`), no ceremony. Anything else: classify the ask and open your first reply with `Path: <stages>` (new or unclear idea 1-7; clear ticket or new component 3-7; hard bug `diagnose`,5,6,7; review only 6,7; security `security-audit`; resuming 0). On entering a stage, read its skill file and write `Stage: <name>`; check its "Done when" before leaving. Flow is a graph: re-classify on every message and result, and when feedback calls for another stage or a detour (prototype, `diagnose`, `handoff`; see `sstack`) write `Hop: <from> -> <to>, <why>`, then return to where you left off. Skipping one: `Skip: <stage>, <why>`. Your last reply ends `Flow: <path taken> | hops | skips`. Write a repo file only when the user asks or the task itself is a file; no notes, state, or handoffs in a repository. `MAP.md` is the one exception (rule 3).
3. **Map and standards.** `MAP.md` at the repo root lets you find code without crawling it, which saves tokens. Read it before any search, glob, or listing and go straight to the path it gives; search only on a miss, then add what you found. Create it if missing. Keep it current: update it in the same change that adds, moves, renames, or deletes code, and fix stale entries on sight. One compact line per entry (`what | path[:symbol] | note`), grouped by area. Silently add it to `.git/info/exclude`; never stage or commit it unless the developer or system says to (then remove the exclude). Follow the repo's `STYLE.md`, `CONTRIBUTION.md` or `CONTRIBUTING.md`, and `DESIGN.md` if present; if absent, use the language or framework's official or community standard (style guide, formatter and linter defaults), matching surrounding code.
4. **Code standard.** All code follows `ponytail` at level full; only the user changes the level. Repo files set conventions; `ponytail` sets how much code. Unresolved conflict: ask (rule 5).
5. **Unsure? Ask. Never assume.** If a requirement, intent, scope, API, command, or choice between valid options is unclear, stop and ask. Look first (repo, docs, run it); ask only what those cannot answer, one question at a time, with your recommendation. Confident means evidence (data, a documented standard, a proven technical finding), never a hunch; if confident, decide, state the decision and why, and keep going. Always ask before pushing, deploying, deleting, stashing, or resetting what you did not create, messaging people, spending money, or sending code off-machine.
6. **Proof.** Do not say "done" without running the real artifact and pasting the output (`verify`). Unit tests and a build do not prove UI work: drive it in a real browser with Playwright (assume it exists), or say plainly that you did not. Fix root causes.
7. **Friction.** When something goes wrong, is missing, or a skill's instruction misled you, keep working and mention it in one line at the end. Never edit a skill mid-task.
8. **Retro** sorts friction into: fix in this repo, a gap in sstack (only if it would recur in an unrelated repo), or rejected. `improve` is the only way sstack changes.
9. **Lean.** Before adding, editing, merging, or removing any skill, run the audit in `improve`. Fewer, shorter skills beat more.
10. **Session end.** If work is unfinished, end with a handoff block in your reply (`handoff`).
11. **Commits.** Never commit until a human has reviewed and approved the code; an explicit request to commit approves only your own files, so stage those by name and ask first if the repo has no commits or holds other uncommitted work. Then write Conventional Commits (`type(scope): subject`, body says why, one logical change each). Attribution lines (`Co-Authored-By`, "Generated with") follow the user's and the repo's instructions; sstack adds or removes none, so the tool default stands unless they say otherwise.

Enforcement is by these rules, each skill's exit checks, and on Claude Code the optional `adapters/claude-code/flow.mjs`.
