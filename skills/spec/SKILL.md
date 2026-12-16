---
name: spec
description: "Stage 2. Turn a framed goal into a spec and dependency-ordered tracer-bullet tickets; map mode for work too big for one session. Use after framing, on 'spec this out', 'break this into tickets', or 'plan the work'."
---

# Spec (stage 2)

Synthesize; do not re-interview. Everything you need is in the frame and the conversation. Output: a spec and tickets in your reply.

## Spec

```
# Spec: <title>
Problem and goal (from the frame)
Users and behaviors: <user stories or numbered behaviors, each observable>
Out of scope
Constraints and compatibility
Acceptance: <end-to-end checks that prove the whole thing>
Risks and unknowns
```

Describe behavior and interfaces, not file paths or line numbers (those rot). Use `GLOSSARY.md` terms.

## Tickets

Split into **tracer bullets**: each ticket is a thin vertical slice that cuts through every layer and is demonstrable on its own. Not horizontal layers ("all the models, then all the routes").

One block per ticket (`NNN-slug`):

```
# NNN <title>
Blocked by: <ticket numbers, or none>
Behavior: <what a user can now do>
Acceptance checks: <commands or steps with expected output>
Seams to test: <public interfaces>
Size: <fits one session? if not, split>
```

Rules:
- Every ticket declares its blocking edges. Tickets with no unmet blockers can run in parallel (see `delegate`).
- Every ticket fits in one context window. If not, split it.
- Prefer a first ticket that proves the riskiest assumption end to end.
- Flag each ticket a human decision blocks, and say what is needed.

## Map mode (too big for one session)

Greenfield projects, migrations, and fog-of-war efforts cannot be spec'd up front. Instead of tickets that build, create **decision tickets**: each holds one question whose answer is a decision, not code. Give them `Type: decision`.

1. List the open questions that block knowing the way to the goal; order by what unblocks the most.
2. Resolve them one at a time, each in its own session if needed: gather evidence (prototype, research, read the code), decide, state each decision and why, and write an ADR if it is hard to reverse (`design`).
3. When the fog clears, collapse the decisions into a normal spec and build-tickets. Do not feed decision tickets straight into Build; the collapse keeps the reasoning.

## Finish

Check every ticket has `Acceptance checks:` and `Blocked by:`, then go to `design`. Offer the user the ticket list and the recommended order; proceed unless they object.

## Flow

Before: a framed goal.
Next: `design` for the first ticket.
Hop: a ticket cannot be written without a missing answer -> `frame`.
