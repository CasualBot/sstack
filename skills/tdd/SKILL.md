---
name: tdd
description: "Test-first reference: what a good test is, where tests go (seams), anti-patterns, and the red-green loop. Use when writing or changing tests, building test-first, or a regression test is wanted."
---

# TDD reference

Used inside `build`. Consult before and during each cycle.

## When to use it

Use it when behavior can be observed through a cheap local test: new features, bug fixes with a clear repro, regression guards. Skip or substitute when the test path is unclear, expensive, or integration-heavy (UI pixels, infra): then build the cheapest honest signal (script, curl, CLI diff, headless run) and say so. Always use it when the user asks for a failing or regression test.

## What a good test is

It states behavior from the user's side and goes through a public interface. Code can change entirely and the test should keep passing. Name tests as specifications ("user can check out with a valid cart").

## Lean and meaningful

- One test, one behavior, one reason to fail. If the name needs "and", split it.
- Every test must be able to catch a real bug. Delete tests that only restate the code, test the framework, or duplicate another test's coverage.
- Cover critical paths and complex logic, plus the one edge that has bitten before. No test for trivial getters or glue.
- Minimal setup: build only the data the behavior needs, with small helpers or factories instead of copied fixtures. No logic (loops, branches) in a test.
- Fast and deterministic, or it gets skipped.

## Format: Arrange, Act, Assert

Every test has three parts, in this order, separated by a blank line (add `// Arrange`, `// Act`, `// Assert` comments only if the repo's style does):

1. **Arrange**: set up the state and inputs.
2. **Act**: one call to the behavior under test. Two acts means two tests.
3. **Assert**: check the outcome, and only the outcome. Expected values come from a literal or the spec, not computed as the code computes them.

```
test("user can check out with a valid cart", () => {
  const cart = cartWith(item("pen", 2))

  const order = checkout(cart)

  expect(order.total).toBe(4)
})
```

## Seams: where tests go

A seam is a public boundary where behavior is observable. Tests live at seams, never against internals.

- Before writing any test, write down the seams under test and say what each catches and misses. Confirm with the user only if the choice is contested; otherwise state it in the design and go.
- Prefer the highest seam that is still fast and deterministic.
- Test the critical paths and the complex logic, not every edge.

## Anti-patterns

- **Implementation-coupled**: mocks internal collaborators, tests private methods, checks through a side channel (reading the database instead of calling the interface). Tell: it breaks on refactor while behavior is unchanged.
- **Tautological**: the expected value is computed the way the code computes it (`expect(add(a,b)).toBe(a+b)`), so it cannot disagree. Take expectations from a literal, a worked example, or the spec.
- **Mock drift**: a boundary mock returns what the real dependency never would. Source mock behavior from recordings, types, docs, or a contract test.
- **Horizontal slicing**: all tests first, then all code. Work in vertical slices: one test, one implementation, repeat. Each test is a tracer bullet that learns from the last.
- **Snapshot as oracle**: a snapshot nobody reviewed proves nothing.
- **Flaky by design**: real clocks, random seeds, shared state. Pin time, seed RNG, isolate the filesystem.

## Rules of the loop

- **Red before green.** Run the test and see it fail for the intended reason. A test you never saw fail is unproven.
- **One slice at a time.** One seam, one test, one minimal implementation.
- **Prove the test can fail.** After green, break the code on purpose (or revert the fix) once and confirm the test goes red. A hang or timeout counts as red; time-box the run.
- Test files follow the repo's conventions and sit next to what they test unless the repo says otherwise.

## Flow

Before: a ticket with acceptance checks (`build`) or a bug (`diagnose`).
Next: back to the calling stage with a red test, then green.
Hop: the test cannot be written -> `design` (no seam).
