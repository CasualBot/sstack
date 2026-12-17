---
name: retro
description: "Stage 8. After a session or feature, find the mistakes and friction and turn each into a structural fix (type, lint, test, hook, doc pointer) or a recorded learning. Use for 'retro', 'what went wrong', 'make this mistake impossible'."
---

# Retro (stage 8)

Stance: **ask before outward acts only.** Improve the environment the next session starts in, not just this code. Run it in the session being reviewed, before `/clear`; after clearing, paste in the handoff and friction lines.

## Steps

1. **Collect.** List the friction mentioned this session, plus `git log` for the work, the corrections the user made, failed attempts, and anything that took more than one try. Add any friction not yet listed.
2. **Triage every friction line** (retro is not done while any is unsorted). Ask where the cause lives:
   - **This repo** (its tooling, conventions, code, docs): mark it `repo` and fix it with the ladder below.
   - **sstack itself** (a step was missing, wrong, ambiguous, or unenforced; it would recur in an unrelated repo): mark it `skill` and say why it would recur in an unrelated repo. Do not edit the skill now; `improve` handles it next. Also save one line to your agent's memory if it has one, tagged `sstack`: the gap and why it would recur (no repo names). That is how a later session counts repeats across repos. Never write it into a repository.
   - **Neither** (noise, one-off, already covered): mark it `rejected` with the reason.
3. **Fix the repo-scope items.** Propose a fix for each and apply it when the user agrees. Pick the strongest fix that works. Walk this ladder from the top and stop at the first rung that fits:
   1. **Architecture**: make the mistake unrepresentable by changing the shape of the code (single owner, no shared writer, deep module).
   2. **Types**: a branded type, exhaustive union, or parsed boundary.
   3. **Lint or script** whose error message names the fix.
   4. **Test**: a regression test at the right seam.
   5. **Hook or guard** (see `guard`).
   6. **Navigation**: a pointer in `AGENTS.md`/`CLAUDE.md`, a `GLOSSARY.md` term, an ADR.
   7. **Prose rule**, last resort, one line, in the file the next session will read.
4. **Prove the check.** For a lint, hook, or test, show it failing on the real past mistake (or a faithful replay) and passing after. A check that never failed proves nothing.
5. **Mechanical vs judgement.** Mechanical mistakes become deterministic checks. Judgement calls become standards that `review` enforces: add them to the repo's coding-standards file.
6. **Record** each learning in one line: what happened, the fix, where encoded. Put durable repo lessons in your agent's memory or a global rule only when the user asks; the `sstack` notes in step 2 are the exception.
7. **Prune.** If an instruction in `CLAUDE.md`, `AGENTS.md`, or a skill is now enforced by code, delete the prose. If an instruction never changed behavior, delete it too. Prefer a smaller always-loaded context.

## Skill hygiene (applies to sstack itself)

A skill stays only while it beats a plain prompt (gstack's rule). When a stage adds cost without gain, flag it as a `skill` friction line and let `improve` shrink or remove it. Never edit sstack from here.

## Output

A short list: what you encoded (file, rung, proof), what you recorded, what you deleted. Then go to `improve`. With no `skill` lines, improve is a one-line pass: note it and start the next item at `frame`.

## Flow

Before: a finished session or feature.
Next: `improve` if sstack-scope friction exists; else the next item (`frame`) or `handoff`.
Hop: unfinished work -> `handoff`.
