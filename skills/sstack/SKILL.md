---
name: sstack
description: "The sstack engineering-flow router. Use at the start of any engineering task or session, when resuming work, or when unsure which stage or skill fits (idea, spec, design, build, verify, review, ship, retro, improve)."
---

# sstack

sstack is one **loop**. Every stage is a skill. Each stage ends with a short output in your reply, and the next stage builds on it. The loop closes: retro and improve feed what went wrong back into sstack itself, then the next item starts at frame.

```
resume → frame → spec → design → build → verify → review → ship → retro → improve ─┐
   ↑                                                                                 │
   └───────────────────────── next item ─────────────────────────────────────────────┘
```

Read a stage's SKILL.md before doing it. The table is orientation only. No setup is needed. The only file written to a repo is `MAP.md` (`AGENTS.md` rule 3).

## Stages

| # | Stage | Skill | Output (in your reply) | Done when |
|---|-------|-------|------------------------|-----------|
| 0 | Resume | `resume` | where you are, next action | You can state goal, stage, next action |
| 1 | Frame | `frame` | frame | Goal, non-goals, success check agreed; no open question |
| 2 | Spec | `spec` | spec + tickets | Every ticket has acceptance checks and blockers |
| 3 | Design | `design` | design | Data shape and test seams named |
| 4 | Build | `build` (+ `tdd`, `ponytail`) | working-tree changes, uncommitted | Ticket checks pass |
| 5 | Verify | `verify` | evidence | Real artifact run, output pasted |
| 6 | Review | `review` (+ `security-audit`) | findings | No open finding; `Ponytail:` line not "N open" |
| 7 | Ship | `ship` | PR | PR open; CI green or failures explained |
| 8 | Retro | `retro` | friction sorted | Every friction item sorted |
| 9 | Improve | `improve` | an sstack branch | Every sstack gap is applied or rejected |

Side skills: `diagnose` (broken or slow), `handoff` (end of session), `delegate` (subagents), `write` (docs, prompts, skills), `guard` (risky operations), `security-audit` (security review), `ponytail` (code standard).

## Entry points

Classify the ask first, then take the shortest safe path. If you skip a stage, say so and why. Ship still wants verify evidence and a review; for a tiny change two lines each is enough.

- Unclear or large idea: 1 → 2 → 3 → 4...
- Clear ticket or small feature: 0 → 3 (brief) → 4 → 5 → 6 → 7
- Typo, rename, config tweak: 4 → 5 → 7
- Something broken or slow: `diagnose`, then 5 → 6 → 7
- Too big for one session: `spec` in map mode first
- Existing diff, PR, or codebase to review: 6, then 7
- Security question or audit: `security-audit`
- Session ending: `handoff`
- A skill keeps misleading you: report it as friction at the end; `improve` handles it after retro

## Flow is a graph

The loop is not a pipeline. Each skill ends with `## Flow` (`Before`, `Next`, `Hop`). After every stage, every result, and every user message, re-classify: does the evidence or feedback call for a different stage? If yes, hop there, say so in one line ("Hop: review -> build, finding 2"), and return to where you left off once that stage's "Done when" holds. You may also go straight to any stage the work needs (a test failure mid-design goes to `diagnose`; a changed goal goes to `frame`) without finishing the ones before it.

Detours leave the line and come back to the same point:

| Detour | Leave when | Return with |
|--------|-----------|-------------|
| Prototype (`design`) | a design question only running code can answer | a verdict in the design block |
| `diagnose` | a red you cannot explain, from any stage | the root cause and a regression test; resume at `build` |
| `handoff` | context is filling or work pauses | a handoff block; the next session starts at `resume` |
| `frame` | the goal changed or was wrong | the new frame; re-enter at the stage it implies |
| `spec` / `design` (back) | build or verify exposes a missing ticket or shape | the added ticket or design, then `build` |

## Rules in every stage

`AGENTS.md` holds them: code standard (`ponytail` full, repo style files), no files in the repo, ask when unsure, friction goes to retro then `improve`. Stance per stage (ask or proceed) is in [references/ETHOS.md](references/ETHOS.md).

## Always

- For a non-obvious decision, check [references/PRINCIPLES.md](references/PRINCIPLES.md) and name the principle behind it.
- Prove it with the real artifact before saying done (`verify`).
- Keep the main context small; send bulk reading and parallel work to subagents (`delegate`).
- End unfinished work with a handoff (`handoff`).
