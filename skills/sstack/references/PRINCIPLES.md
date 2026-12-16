# sstack principles

One file instead of two dozen skills. Read it once per session. Each entry says **when** it applies. Cite a principle by name when it shaped a non-obvious decision.

## Shape the work

- **Smallest change that meets the requirement.** Refactoring, sizing a diff, or tempted to add a layer, option, or abstraction: delete or skip it. Three similar lines beat a premature helper.
- **Subtract before you add.** Remove dead code, redundant validators, and stale stubs first, then build on the simpler base.
- **Foundational thinking.** Before logic, choose the core types and data structures. Get the data shape right and downstream code becomes obvious. Name the data shape in every design.
- **Redesign from first principles.** Adding a requirement to an existing design: ask how it would look if the requirement had been there from day one, then migrate toward that.
- **Outcome over smooth transitions.** In planned rewrites, converge on the target. Do not build throwaway compatibility layers to keep every intermediate state pretty.
- **Migrate callers, then delete the legacy API** in the same wave. No compatibility shims that outlive the change.
- **Exhaust the design space.** A novel interaction or architecture with no precedent in the repo: prototype 2-3 options and compare before committing.
- **Build the lever.** Non-trivial or bulk work: write the codemod, script, or generator rather than editing by hand. The tool is the artifact a reviewer can rerun.

## Model the code

- **Model the domain.** Stateful or heavily branching code gets a structure: state machine, table, typed model, reducer. Not scattered conditionals or repeated shape assumptions.
- **Type discipline.** Make illegal states unrepresentable. Brand semantic primitives (ids, units). Parse external data at the boundary. Exhaust variants. Derive types from the authoritative schema.
- **Boundary discipline.** Validate and handle errors at system boundaries (CLI, config, network, external APIs). Trust internal types. Keep business logic in pure functions.
- **Deep modules.** Prefer a lot of behavior behind a small interface at a clean seam. Count layers between a question and its answer; collapse one-caller wrappers; shrink mutable scope. (Vocabulary: module, interface, depth, seam, adapter. See `design`.)
- **Idempotent operations.** Commands, lifecycle steps, and loops that can crash or retry must converge to the same end state from any partial prior run.
- **Separate before serializing.** Concurrent actors writing the same file, branch, or key: remove the sharing first (separate worktrees, separate outputs). Serialize only when one shared writer is a real invariant.

## Prove it

- **Prove it works.** Before saying done, run the real artifact (feature, CLI, UI, endpoint), read the actual value, inspect the diff. Not a proxy, not "it compiles".
- **Fix root causes.** Trace each symptom to the first wrong state and fix there. When two fixes that share a premise fail the same gate, write the premise down and test it directly before a third fix.
- **Test behavior, not implementation.** Assert what users of the code can observe. A good test fails when behavior breaks and survives internal refactors. Beware tautologies (expected value computed the way the code computes it) and mocks that return what the real dependency never would.
- **Verifiable units.** Break multi-step work into units that each end in a checked state. Check each before the next. Land the failing test before the fix when the history should show it.
- **Explain the number.** Before trusting or reporting a measurement (speedup, latency, eval score), find what limits it and rule out that it measured something other than the work you think.

## Work with the human and the context

- **Guard the context window.** Large outputs, long files, repeated reads, fan-out: send bulk to subagents and keep summaries, not payloads, in the main thread. Do the phase-boundary check in `handoff` before the window degrades.
- **Never block on the human for reversible work** (see ETHOS rulings for the exceptions).
- **Encode lessons in structure.** About to write the same instruction a second time? Make it a lint, type, test, hook, or script instead.
- **Candor over agreement.** If asked to add scope or shown an approach that does not earn its place, say so. A recommendation is a judgment, not a validation.
- **Search before building.** Check the repo, its dependencies, and the platform for an existing solution before designing a new one.
