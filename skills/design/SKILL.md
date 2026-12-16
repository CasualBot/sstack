---
name: design
description: "Stage 3. Sketch data shapes, types, module seams, and test seams before code; name domain terms and ADR-worthy decisions. Use before non-trivial implementation, on 'design this', 'where should this live', 'architect this'."
---

# Design (stage 3)

Stance: **explore, then recommend.** Output: a design block in your reply. Write `GLOSSARY.md` or `adr/NNNN-title.md` only when the user asks. For a small ticket, 10 lines is enough; do not skip it, shrink it.

## Steps

1. **Trace the area.** Read the code the change touches, its callers, `GLOSSARY.md`, ADRs in that area, and the repo's `DESIGN.md` if it exists (follow it). Find the existing pattern first.
2. **Name the data shape.** The core types and structures, and who owns them. State machine, table, or typed model instead of scattered conditionals.
3. **Sketch signatures.** Types and function signatures across any function boundary, module layout, and the dependencies between modules. Write them before implementation; keep them in the design block.
4. **Pick the seams.** Where does behavior become observable? Name the public interfaces the tests will target (see `tdd`). Deep modules: a lot of behavior behind a small interface.
5. **Alternatives.** If more than one shape is valid, list 2-3 with tradeoffs and a recommendation. For a novel, no-precedent choice, or a question only running code can answer, take the prototype detour below. Ask the human only when the choice is hard to reverse or turns on taste.
6. **Concurrency and failure.** Who writes shared state? What happens on crash, retry, partial run? (Idempotence, separate-before-serializing.)
7. **Blast radius.** What else reads or depends on what you change? Name the one fact that makes the change safe and how you will prove it (`verify`).
8. **Subtract.** What can be deleted first? Which callers migrate in the same change?

## Design template

```
# Design: <ticket or feature>
Data shape: <types, owner, invariants>
Modules and seams: <what is added/changed, public interface, dependencies>
Test seams: <interface → behavior to assert>
Alternatives considered: <option, why not>
Risks and blast radius: <what could break elsewhere, how proven safe>
Delete / migrate: <what goes away>
TODO: none  (list unresolved items here instead; any other TODO means the stage is not done)
```

## Domain language: GLOSSARY.md and ADRs

- `GLOSSARY.md` at the repo root defines project terms, each with an "Avoid" list of the synonyms not to use. When a term is clarified or a new concept appears, state it in your reply and update the file only if the user asks. One word, one meaning.
- An **ADR** (`adr/NNNN-short-title.md`) records a decision only when all hold: hard to reverse, surprising without context, and the result of a real tradeoff. Template: Context, Decision, Consequences, Alternatives. Most decisions belong in your reply, not an ADR.

## Prototype detour

A prototype is throwaway code that answers one question ("does this state model hold?", "what should this look like?"). If you can settle a fork by running something, prototype it instead of asking.

- Name the question first. Logic questions get a tiny runnable script that prints the full state after every action; look questions get a few variants on one throwaway page.
- Throwaway from day one: named `prototype-*`, next to where it would live, never merged, in-memory state, no tests, no polish, one command to run.
- Done when the question has a verdict. Put the verdict in the design block, fold what you learned into the real design, delete the prototype, and return to the step you left.

## Deep-module vocabulary

- **Module**: anything with an interface and an implementation.
- **Interface**: everything a caller must know (signature, invariants, errors, ordering).
- **Depth**: behavior per unit of interface. Deep is good.
- **Seam**: a place where behavior can be altered or observed without editing in place; tests live at seams.
- **Adapter**: the thing at a seam that adapts one side to the other.
- **Locality**: a change touches one place.

## Finish

Check the design has no open question, then go to `build`. State the data shape and seam choices.

## Flow

Before: a ticket.
Next: `build`.
Hop: no test seam exists -> `spec` (split the ticket) or `frame` (goal unclear); a question only running code can answer -> the prototype detour, then back here with the verdict.
