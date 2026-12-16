---
name: build
description: "Stage 4. Implement a ticket or small change in verified units, test-first at agreed seams, leaving changes uncommitted for human review. Use for 'implement', 'build this ticket', 'make it green'."
---

# Build (stage 4)

Stance: **autonomous while clear.** Proceed on clear, reversible work and log it; if you are unsure, stop and ask. Never assume. Output: uncommitted changes on a working branch. Do not commit; a human reviews first (see `ship`).

## Before the first edit

0. Read `ponytail` (level full). It governs every line you write here; where it and a step below differ on how much code to write, ponytail wins.
1. Read the repo's `STYLE.md`, `CONTRIBUTION.md`/`CONTRIBUTING.md`, and `DESIGN.md` if they exist and follow them; if absent, follow the language or framework's official or community standard (`AGENTS.md` rule 3). Go to the code through `MAP.md` before searching, and update it in every unit that adds, moves, renames, or deletes code (`AGENTS.md` rule 3). Read the ticket, `spec.md`, `design.md`, `GLOSSARY.md`, ADRs for the area.
2. State the goal and the smallest change that meets it. If the diff will cross a function boundary and there is no design, do `design` first.
3. Work on a branch or worktree you own, never on the default branch (a brand-new repo with no commits has only the default branch: work there). Check `git status`: stash nothing that is not yours.
4. Find the checks: typecheck, lint, the single-file test command, the full suite. Note them for the unit loop.

## The loop (one unit at a time)

A **unit** is the smallest change that ends in a checked state. Per unit:

1. **Red.** Write one failing test at an agreed seam (`tdd`). Run it; see it fail for the right reason. If a cheap test path does not exist, build the fastest other pass/fail signal and say which.
2. **Green.** Write only enough code to pass. No speculative features.
3. **Check.** Run typecheck and the touched test files. Run the full suite at the end of the ticket, not every cycle.
4. **Checkpoint.** Do not commit. Keep each unit's change distinct (its own files or hunks) so it can later become one logical commit, with the failing test alongside the fix.
5. Next unit. Do not batch tests first and code later: that tests imagined behavior.

Refactoring is a separate unit, done on green, and belongs to Review's cleanup, not to the red-green cycle.

## Rules

- **Ponytail full, no exceptions.** Before each unit, list every place the change must reach (callers, tests, fixtures, config, exports), then take the smallest option that fully works. A shortcut with a known limit gets `shortcut: <limit>, <when to upgrade>`. Migrate callers and delete the old API in the same change.
- **Self-documenting code, few comments.** Names, types, and small functions carry the meaning; rename or extract before you comment. Comment only a niche case, a pitfall if changed (what breaks and why), or a non-obvious why, in one line. Never narrate what the code does, mark sections, or leave commented-out code.
- **Evidence before assumption.** Do not guess an API or a command: read the source or run it.
- **Decisions.** State anything a later session would have to guess in your reply. A choice that is hard to reverse stops being yours: ask.
- **Stuck twice on the same gate with the same fix idea?** Stop. Write the shared premise down and test it directly (`diagnose`).
- **Parallel work.** Independent tickets with disjoint files can run in parallel subagents, each in its own worktree (`delegate`). Shared writes serialize.
- **Context.** Past ~60% of the window, or at a clear phase boundary, run `handoff` and continue fresh rather than limp on degraded.
- **Do not widen scope.** Mention unrelated problems you notice in one line at the end; do not fix them.

## Done

End your reply with one or two lines: what you skipped or did not check, and any risk. All acceptance checks in the ticket pass, the full suite and typecheck are green, the diff has no stray debug code, and the ticket is done. Then go to `verify`. Do not claim done without `verify`.

## Flow

Before: a ticket or small change, designed if non-trivial.
Next: `verify`.
Hop: spec or design gap -> `design` or `spec`; a red test you cannot explain -> `diagnose`; the user changes the goal -> `frame`.
