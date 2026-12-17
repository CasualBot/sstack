---
name: handoff
description: "End or split a session: write a handoff block so a fresh session or another agent can continue, and choose between continue, clear, compact, subagent, or handoff at a phase boundary. Use when context is filling, work is pausing, or on 'hand off'."
---

# Handoff

Make the next session cheap to start. Output: a handoff block in your reply. The user pastes it into the next session, or your agent's memory keeps it.

## Phase-boundary decision

At a boundary between phases (not mid-phase), choose the cheapest option that loses nothing needed:

1. **Continue**: stay put. Default. Costs nothing.
2. **Clear**: nothing here matters to what is next, and the handoff or repo holds the plan.
3. **Subagent**: a tightly scoped task that returns a short report.
4. **Compact**: the context is needed but too heavy; keep a summary.
5. **Handoff block**: only for a new harness, a new directory or worktree, another person or agent, or forking a side task mid-phase. It buys portability.

Context degrades well before the window is full (the "smart zone" is roughly the first 150k tokens or ~60% of the window). Keep Frame, Spec, and Design in one unbroken context; Build tickets each start fresh from the ticket and spec.

## Write the handoff

Compact. Stage outputs (frame, spec, design) live in replies, so carry their decisions inline; point to files or commits only where they exist.

```
# Handoff <date> <branch>
Goal: <one sentence>
Stage: <stage>   Ticket: <id>   Branch/worktree: <name, path>
Done: <what is finished, with commit shas, or "uncommitted" if there are none>
In flight: <uncommitted work, running processes, open PR/CI, what each is waiting on>
Next action: <the exact first thing to do, with the command>
Open decisions for the human: <each answerable from the line alone>
Gotchas: <things that cost time this session: flaky test, env var, misleading doc>
Read first: <ordered list of files>
Verification state: <what is proven, what is not>
```

## Steps

1. Draft the handoff block (template above).
2. Make sure everything durable is on disk: leave work uncommitted unless a human approved a commit (say where it lives), list unpushed branches, stop background processes you started.
3. Put it in your reply. Redact secrets. No transcripts.
4. Tell the user in two lines what the next session should do and how to start (`pickup`).

For a **background agent** or another harness, give it the handoff block and the first command, nothing else; it should start with a fresh context.

## Flow

Before: unfinished work or a filling context.
Next: `pickup` in the new session.
Hop: work is actually finished -> `retro`.
