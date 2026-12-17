# sstack

**A portable software-engineering workflow for AI coding agents.** Nineteen skills and one `AGENTS.md` that take an agent from a vague idea to a reviewed, shipped change and back around: frame, spec, design, build, verify, review, ship, retro, improve. Works with Claude Code, Codex, Cursor, Gemini CLI, GitHub Copilot, OpenCode, and any agent that reads `AGENTS.md` or skills.

**Who it is for:** developers who work with AI coding agents and want the same discipline in every project and every agent: interview before building, test-first, proof against the real artifact, human-approved Conventional Commits, and attribution left to you. Take it once instead of assembling a skill collection for each new agent setup.

## Why one bundle

sstack is one bundle of the best from four repositories (plus one code standard): the skills, the workflow, and the standards, audited once, deduplicated, and refined. Take sstack instead of taking the four, and you don't have to audit, merge, or wire them up again in each new agent setup. It is markdown the agent reads: no app, no CLI, no installer, and nothing it adds to a project beyond the `MAP.md` code map.

It combines four projects, with duplicates removed and conflicts ruled on: [gstack](https://github.com/garrytan/gstack), [pstack](https://github.com/cursor/plugins/tree/main/pstack), [mattpocock/skills](https://github.com/mattpocock/skills), and [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill), plus the [ponytail](https://github.com/DietrichGebert/ponytail) code standard. `AUDIT.md` shows what was kept, merged, and dropped; `NOTICE.md` has the credits and licenses.

## What is in it

| Path | What it is |
|------|-----------|
| `AGENTS.md` | The index and the eleven rules every agent follows. The one file to place in a repo or global config. |
| `skills/` | `sstack` (router and stage table), 16 stage and side skills, and two vendored skills: `security-audit`, `ponytail`. |
| `skills/sstack/references/` | `ETHOS.md` (rulings where the sources disagree) and `PRINCIPLES.md` (one file instead of 24). |
| `scripts/` | `check.mjs` enforces the lean limits and skill consistency; `check.test.mjs` tests it. Run `node scripts/check.mjs` before merging a skill change. |
| `adapters/` | Tiny pointer files for ecosystems that do not read `AGENTS.md` (Claude Code, Gemini CLI, Cursor, Copilot). |
| `AUDIT.md`, `NOTICE.md`, `LICENSES/` | Provenance of every borrowed idea. |

## The flow

```
pickup → frame → spec → design → build → verify → review → ship → retro → improve ─┐
   ↑                                                                                 │
   └─────────────────────────── next item ──────────────────────────────────────────┘
```

Each stage ends with a short output in the reply, and the next stage builds on it. The loop is a graph, not a pipeline: after any stage or result the agent re-classifies and hops to the stage the feedback calls for (a failed check goes to `diagnose`, a review finding back to `build`, a design question to a prototype detour), then returns. Tiny changes and obvious bugs skip the ceremony. All code written follows `ponytail` at level full. Stance changes by stage: interrogate early, run autonomously in the middle, ask before anything irreversible or outward (`ETHOS.md`).

## Use it in your agent setup

sstack is a bundle: install it into your agent setup once and it works in every repository. Nothing runs unless you turn on the optional automatic start below, and the only file it adds to a project is a `MAP.md` code map (never committed unless you say so).

**Claude Code**

```
git clone https://github.com/CasualBot/sstack ~/sstack
mkdir -p ~/.claude/skills
for d in ~/sstack/skills/*/; do ln -s "$d" ~/.claude/skills/$(basename "$d"); done
printf '@%s/sstack/AGENTS.md\n' "$HOME" >> ~/.claude/CLAUDE.md
```

Automatic start (optional, recommended): without it, agents often never open a skill on their own. One command makes every Claude Code session start with the router and check its own reply:

```
node ~/sstack/adapters/claude-code/flow.mjs --install     # --uninstall removes it
```

Recommended: add `"env": {"SSTACK": "1"}` to `~/.claude/settings.json` to turn the hook on. Without it the hook stays silent; the skills and `AGENTS.md` work either way.

It edits `~/.claude/settings.json` once (a backup is kept next to it) and touches no repository. Each message then carries a short router (classify the ask, name the path, open each stage's skill, hop when feedback calls for it). Typing `/sstack` still works and is never required.

Optional personal extras live in `extras/` (not part of the flow, not checked against the skill limits). Link them the same way: `for d in ~/sstack/extras/*/; do ln -s "$d" ~/.claude/skills/$(basename "$d"); done`.

The links make `git pull` in `~/sstack` update every session. If a skill name already exists in `~/.claude/skills/`, `ln` will say so; rename or skip that one.

**Codex, OpenCode, Copilot, Cursor, Gemini, others**

1. Put the contents of `AGENTS.md` (or an import of it) into the agent's global instructions: `~/.codex/AGENTS.md`, `~/.gemini/GEMINI.md`, the user-level rules setting, and so on. `adapters/` has the few-line pointer files for ecosystems that need a different filename.
2. Copy or link the folders in `skills/` into the agent's skills directory (`~/.codex/skills/`, `~/.config/opencode/skills/`, `~/.copilot/skills/`). Take all of them: the router lists every skill and they refer to each other.
3. Agents with no skills directory: paste `skills/sstack/SKILL.md` and `skills/sstack/references/` where the agent can read them, and point `AGENTS.md` at it.

Copy files instead of linking on Windows or in containers. To update, pull and copy again.

## Self-improvement

1. **Capture.** Any agent, any stage, mentions in one line at the end when something went wrong, was missing, or a skill misled it. It keeps working and never edits a skill mid-task. At retro, each sstack-scope item is also saved as a one-line note in the agent's own memory (tagged `sstack`, never in a repo), so a gap seen across sessions or repos can be counted.
2. **Triage at retro.** Each line becomes `repo` (fixed in that project), `skill` (a gap in sstack that would recur in an unrelated project, with the reason), or `rejected`.
3. **Improve.** `improve` audits first (delete, merge, edit, and only last add a skill; hard limits on skill count, length, and always-loaded size, enforced by `node scripts/check.mjs`), applies a four-part generality test, makes the smallest edit in a separate git worktree, shows before/after evidence, and never pushes or edits live skills. You review and merge.

## Enforcement, honestly

Everything is instruction: `AGENTS.md`, each skill's exit checks, and the friction and improve loop. Everything runs in the agent's own context, so an agent can ignore it. On Claude Code the optional `flow.mjs` makes the router arrive with every message, the one piece of code in the bundle. It stays silent unless the session sets `SSTACK=1`, so it never touches sessions that did not opt in. The skill `pickup` replaces the old `resume` skill, which shadowed Claude Code's built-in `/resume`. If you want machine enforcement of more (for example a `commit-msg` hook), add hooks or CI on top.

## Lean on purpose

More skills, longer skills, and overlapping skills make the model worse. The limits (20 skills, 120 lines each, about 2,500 tokens always loaded) are in `improve`, and any change to sstack starts with that audit.
