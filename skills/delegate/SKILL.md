---
name: delegate
description: "Rules for spawning subagents: fresh context, file pointers, isolation, fan-out, bakeoffs, and verification of what they return. Use before launching any subagent or parallel work."
---

# Delegate

Subagents keep bulk out of the main context and let independent work run in parallel. They also cost money and can hide mistakes. Use them deliberately.

## When

- Bulk reading, broad search, or log digging whose answer is a short summary.
- Independent tickets with disjoint files (each in its own worktree).
- Independent review or adversarial passes where independence is the point.
- **Not** for tiny edits, for work that needs the main thread's state, or to avoid thinking.

## Brief

Start every subagent with a **fresh context window**; some harnesses fork the parent by default and inherit its context, which defeats the point. Give it:

1. The goal in one sentence and what "done" means (the bar is the whole bar; do not add checks above it).
2. File pointers and the ticket path, not pasted context.
3. Scope: files it may touch. Isolation: its own worktree or output directory. Never two writers on the same file or branch.
4. Constraints: read-only or write; no pushing; no guessing: if unsure it stops and returns the question in its report instead of assuming; no spawning more agents unless you say so.
5. Output format: a short report with evidence (commands and results), not a transcript.

## Fan-out

State before launching: how many agents, which model(s), rough cost and time. Get the user's approval for large fan-outs (more than ~5, or anything with network or paid quota). Cap concurrency (3-6). Drain all workers, then return one merged report.

Fan-out rules: split the target so workers do not share writes (separate worktrees or output files); serialize only where one shared writer is a real invariant. A fix round, retry, or follow-up goes to a fresh agent with the original brief plus the prior report, unless the work lives in a running process or uncommitted checkout.

## Bakeoff (when more than one shape is valid)

Spawn N candidates (2-3) at the same task, each in its own worktree. Judge them against the same checks, pick the strongest base, and graft the best parts of the losers into it. Do this for contested designs, not for routine edits.

## Own the result

Read the diff. Rerun the claim yourself (the command they say passes). A subagent's "done" is a lead, not evidence. Write the summary in your own words; do not forward theirs.

## Models

Match model to job: the strongest available for design and judgment, a cheaper tier for mechanical edits and reading, a different vendor for independent second opinions when available. Do not hard-code model names in repo files; read them from the user's configuration.

## Managed Agents

When the agents run on Claude Managed Agents (beta), the same rules apply through the agent's `multiagent` block (`multiagent_20261001`); read the docs page "Multiagent orchestration" for the current schema.

- Subagents = delegation: list the agents in `subagents.predefined_agents` (at most 20, one level deep: a listed agent cannot have `multiagent`). To allow only listed agents, set `inline_agents` to disabled in both `subagents` and `workflows`.
- Fan-out = `workflows`: the agent writes a program that runs many agents in the background. Put when to start a run, and what to do when one agent fails, in the system prompt; nothing enforces an approval step, so the budget is the only hard cap: set a session budget at session creation (it cannot be added later).
- Second opinion = `advisor` (`type` and `model` only), consulted by the primary thread. The advisor must be at least as capable as the agent's model.
- Read-only agents: disable `write` and `edit` in the toolset `configs`. Agents share one sandbox, so writers still need disjoint files.

## Flow

Before: independent work worth a fresh context.
Next: verify what comes back, then continue the calling stage.
Hop: the result is wrong or unverifiable -> redo it yourself or `diagnose`.
