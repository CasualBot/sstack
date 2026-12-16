# Contributing and iterating

sstack is one standard shared across environments. It changes the way it improves itself.

## Where changes come from

1. **From use.** An agent records friction, `retro` triages it as a skill gap, and `improve` commits a fix on an `improve/<slug>` branch in a separate worktree. Review that branch, merge it, push.
2. **By hand.** Same rules: observed failure first; run the audit in `improve` (step 3) so you delete, merge, or edit before you add; one step per change; no repo-specific names or paths.

## Before you merge

Check by hand (the limits are in `improve`):

- at most 20 skills; each own skill at most 120 lines; no two descriptions that overlap by half
- `AGENTS.md`, the router (`skills/sstack/SKILL.md`), and `AUDIT.md` list every skill and no dead ones
- relative links in skills resolve; always-loaded text under about 2,500 tokens
- no absolute home paths in committed files
- vendored skills (`security-audit`, `ponytail`) stay unmodified; update by re-vendoring and updating `NOTICE.md`
- add a line to `CHANGELOG.md`

## On another environment

Pull, then copy `AGENTS.md`, `skills/`, and any `adapters/` file again (see `README.md`). sstack stores no state, so there is nothing machine-local to carry over.
