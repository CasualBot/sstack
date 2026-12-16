---
name: diagnose
description: "Debug a hard bug, flaky test, or regression: build a tight red feedback loop first, then find and fix the root cause with a regression test. Use when something is broken, throwing, failing, or slow."
---

# Diagnose

The loop is the skill. If you have a tight pass/fail signal that goes red on this bug, you will find the cause; everything else consumes the signal. If you do not, staring at code will not save you.

Note (from gstack's evals): a plain "fix this bug" prompt matched a heavy investigation skill on pass rate for ordinary bugs. This skill earns its cost on bugs that resist a first look, intermittent failures, and regressions between two known states. For an obvious bug, just fix it with a test (`build`).

## 0. Redact

Show commands and outputs, but replace every secret with `<REDACTED>`. Keep credentials in env vars. Quote only the lines that carry the signal.

## 1. Build the loop

Spend disproportionate effort here. Try, roughly in order:

1. Failing test at the seam that reaches the bug. Find the code through `MAP.md`, and fix the entry if it misled you (`AGENTS.md` rule 3).
2. Curl or HTTP script against a dev server.
3. CLI run on a fixture, diffed against known-good output.
4. Headless browser script asserting on DOM, console, or network.
5. Replay of a captured trace, payload, or event log.
6. Throwaway harness exercising one function with mocked dependencies.
7. Property or fuzz loop for "sometimes wrong output".
8. Bisection harness for "worked at state X": automate boot-check-repeat and use `git bisect run`.
9. Differential loop: same input through old and new version or two configs.
10. Human-in-the-loop script, last resort: drive the human through steps and capture output.

**Tighten it**: faster (narrow the scope, cache setup), sharper (assert the specific symptom, not "no crash"), more deterministic (pin time, seed RNG, isolate files, freeze network).

**Non-deterministic bugs**: the goal is a higher reproduction rate, not a clean repro. Loop 100x, parallelize, add stress, narrow timing windows. 50% is debuggable; 1% is not.

**Cannot build a loop?** Stop and say so. List what you tried and ask for: access to the failing environment, a redacted captured artifact (HAR, log, core dump), or permission to add temporary instrumentation. Do not hypothesize without a loop.

**Phase done when**: you can name one command you have already run, with its output, that fails because of this bug.

## 2. Find the cause

- List 3-5 ranked hypotheses before testing any. Each predicts something observable.
- Binary-search: take the test that cuts the most remaining space, get runtime evidence, eliminate. Read program state with logging or a debugger; do not guess.
- Check regression history (`git log -S`, `git blame`, bisect) when the bug is new.
- Tag temporary instrumentation (`DEBUG-sstack`) so you can remove it all.
- When two fixes sharing one premise failed, write the premise down and test it directly.

## 3. Fix and prove

0. Code you write follows `ponytail` (level full): grep every caller of the function you touch, fix the root cause once in shared code.
1. The fix goes at the **root cause**: the first place the system went wrong. A guard is a fix only when the state it handles is legitimate.
2. Add the regression test at the right seam (see `tdd`). If no good seam exists, that is the real finding: log it and name the design change that would make this bug class untestable-by-accident.
3. Rerun the original loop: it must go green. Rerun the neighbors.
4. Remove all instrumentation and throwaway files. Check `git diff` for strays.
5. Write the summary: what was broken, root cause, fix, how verified. Paste the failing then passing output.

## 4. Afterwards

Ask what would have prevented this class of bug (type, lint, test, hook, simpler design) and hand it to `retro`.

## Flow

Before: a failing symptom.
Next: `build` (the fix with its regression test), then `verify`.
Hop: cannot reproduce -> ask; the fix needs a design change -> `design`.
