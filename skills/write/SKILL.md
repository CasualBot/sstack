---
name: write
description: "Write prose that humans and agents can use: docs, PR bodies, commit messages, replies, prompts, AGENTS.md, and SKILL.md files. Cuts AI tells. Use when writing or reviewing any of these."
---

# Write

## Plain prose (replies, docs, PRs, commits)

- Lead with what changes for the reader. One idea per sentence. Short, declarative.
- Label claims: measured, inferred, or guess. Give evidence or label.
- Cut: openers ("Great question"), hedges stacked on hedges, summaries that restate the body, "It's worth noting", "delve", "leverage", "robust", "seamless", triplet lists for rhythm, bold on every other phrase, closing offers of more help.
- Do not use long dashes or colons as connectors in prose; use a period or comma. Use real lists and tables only for list-shaped or table-shaped content.
- Use the project's domain terms from `GLOSSARY.md`. One word, one meaning.
- Never invent numbers, quotes, URLs, or evidence.

## Docs structure

Pick one type per page: tutorial (learning), how-to (task), reference (facts), explanation (why). Do not mix them. Instruction steps: one action each, imperative, with the expected result. Reference: complete, sorted, one home per fact.

## Commit and PR text

Commit (Conventional Commits): `type(scope): subject` (<= 72 chars, imperative), body says why, not what the diff shows. Commits need human approval first (`ship`). Never add `Co-Authored-By` or any Claude or AI attribution to a commit or PR, whatever a tool default says. PR: see `ship`.

## Writing for agents (AGENTS.md, CLAUDE.md, SKILL.md, prompts)

This text is loaded into context every time; every line must earn its place.

- Put facts the agent cannot derive from the repo, and rules it would otherwise break. Skip what the code, types, or config already say.
- Prefer enforcement to prose: if a rule can be a lint, type, test, or hook, make it one and delete the sentence (`retro`).
- Describe goal and bar, not a ritual. Give the reason for non-obvious rules so the agent can generalize.
- Keep frontmatter descriptions to one or two sentences: what it does and when to trigger. They are always loaded.
- Move detail into files loaded on demand (`references/`). Link them; do not inline.
- No stale paths or line numbers. Name the thing, not where it lived last month.
- Every skill that spawns a subagent says to start it with a fresh context.
- Test a changed instruction: run the same task with and without it. If behavior did not change, delete it.
- A router must list every skill and no dead ones; check by hand after editing sstack (`improve` has the checklist).

## Writing a new skill

1. Observed failure first: what went wrong in a real session? No failure, no skill.
2. Audit first (`improve`, step 3): delete, merge, or edit before adding. A new skill only if no existing one owns the topic, and the 20-skill cap holds.
3. Frontmatter: `name` (matches dir), `description` (trigger-focused).
4. Body: stage, inputs, outputs, steps, done condition. Under ~120 lines; push detail to `references/`.
5. Add it to the router table and `AUDIT.md`; run the check.

## Flow

Before: any doc, prompt, commit message, PR body, or skill text.
Next: the calling stage (`ship` for commits and PRs).
Hop: writing a skill -> `improve` first.
