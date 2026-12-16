---
name: review
description: "Stage 6. Review a diff, branch, or PR for correctness bugs, standards and spec drift, with evidence-backed findings and optional adversarial or security passes. Use for 'review my changes', 'look over this diff', before shipping."
---

# Review (stage 6)

Stance: **autonomous fix when clear, ask on taste or doubt.** Output: a review block in your reply.

**Input is either, whichever you are given.**

- **A commit, range, branch, or PR:** review that. Diff it against a fixed point (the commit's parent, or the merge-base with the branch it was cut from; ask if unclear). The commit message states intent only; judge the code, not the message.
- **No commit, just the builder's output:** review the working-tree changes (modified, staged, and untracked files) with the ticket, spec, or design they answer to. This is the normal case in the flow, since review runs before anything is committed.
- **Both exist** (committed work plus uncommitted changes) and it is unclear which was meant: ask.

```
git diff HEAD; git ls-files --others --exclude-standard     # builder's output, uncommitted
git diff <parent-or-merge-base>..<commit-or-branch>          # committed work
```

With no commits yet, `git diff HEAD` has nothing to compare: review all untracked files. If the diff is empty, say so; if the user asked to review a codebase or area, review those files directly with the same axes, evidence rule, and block instead of stopping. Pin the input (the diff or file list) before spawning anything, so a bad ref fails once.

## Default pass (inline, no subagents)

Read the whole diff plus the callers and guards of what changed, then work three axes:

1. **Correctness** (the main event). Look for what passes CI and breaks production: wrong branches, off-by-one, null and sentinel handling (`0`, `""`, `None` vs falsy), call order before throws or returns, widened guards, side effects on shared state, race windows, resource leaks, broken CLI or API contracts, silent skips of validation or safety gates, lost data or secrets.
2. **Spec and standards.** Does the diff do what the ticket, spec, or the design asked, no more and no less? Does it follow the standards in `AGENTS.md` rule 3 and the repo's lint config and ADRs? A diff that adds, moves, renames, or deletes code without updating `MAP.md` is a finding. Skip anything tooling already enforces.
3. **Ponytail conformance.** The code must meet `ponytail` at level full. Violations to fix here (counted; they block shipping until fixed, whatever their severity): unrequested features, options, abstractions, wrappers, or "for later" code; a new dependency for a few lines; reimplementing what the codebase, stdlib, or platform provides; a missing caller, test, or fixture; new non-trivial logic with no test; a known-limit shortcut without a `shortcut:` comment; moved code that dropped error handling; comments that restate the code, narrate steps, or replace a clearer name; commented-out code. Cutting validation at trust boundaries, data-loss handling, security, or accessibility also fails.

Smell baseline, judgement calls only, and a documented repo standard always overrides: mysterious names, duplicated logic, feature envy, data clumps, primitive obsession, repeated switches, shotgun surgery, divergent change, speculative generality, message chains, middle men. Prefer deleting over adding when you suggest a fix.

## Evidence rule (a finding without this is not a finding)

Every finding carries: `path:line`, the quoted code, the trigger (input or state that causes it), and the trace from trigger to wrong outcome. Then:

- **CRITICAL**: a verified concrete defect: would fail a test, break production, or lose data or secrets; a silent skip of a safety, upgrade, or validation gate; a broken contract. Never downgrade a verified bug to informational.
- **INFORMATIONAL**: minor issues, docs, simplification advice. Never blocks.
- One root cause is one finding, at its maximum severity.
- Confidence 1-10. Report >= 7. Report 5-6 only if traced, with the caveat. Drop guesses.
- Before reporting `clean`, check the usual misses: sentinels, side effects on `process.env` or defaults, order of calls, widened guards.

## Escalate when the change is risky

Use these only when the diff is large (>400 changed lines), touches auth, money, data deletion, migrations, concurrency, or the user asks. Say how many agents, which models, and the rough cost before launching, and start each with a fresh context (`delegate`) that holds only the diff under review and the ticket or spec: no builder reasoning.

- **Adversarial pass**: 2-3 independent reviewers, ideally on different models, each told to *break* the change and to prove every finding by running real code (failing test, repro script, command output). Re-run each finding yourself; keep only those whose output shows the failure and breaks the intent. Merge shared root causes. Findings that only argue are dropped.
- **Blast-radius pass**: find the one fact the change is safe because of, and prove it with a script or test that runs the real code. Look where grep stops: JSON an API returns, a DB column, a wire format, another language reading the same bytes, feature flags, code three hops downstream.
- **Second opinion**: another vendor's model on the same prompt catches different bugs. Use it for the contested ones.

## Security

- A change touching authn/z, input parsing, crypto, secrets, deserialization, shell, SQL, templates, file paths, or network calls: run the **diff review** mode of `security-audit` (one read-only agent, `DIFF-REVIEW.md`), which uses the repo's `THREAT-MODEL.md` and a baseline if present.
- A question about the whole codebase, or a requested audit: use `security-audit` full audit mode. It asks before starting agents, fetching dependencies, or sending package names out; honor that.

## After finding

1. Auto-fix the unambiguous CRITICALs (smallest change, with a test), uncommitted.
2. Ask only about tradeoffs and taste.
3. Re-run verification on anything you fixed.
4. Write the review block:

```
# Review: <branch> (base <sha>)
Pre-landing review: N issues (X critical, Y informational) | No issues found.
[CRITICAL|INFO] (conf/10) path:line - bug | trigger | trace | fix status
Spec drift: <none | list>   Standards: <none | list>
Ponytail: ok | fixed <N> | <N> open   (required line; shipping needs it not to say "N open")
Passes run: inline | adversarial | blast-radius | security-diff
Edits made during review: <what you changed, or none>
```

Check the block has the `Ponytail:` line and no open findings, then go to `ship`.

Do not commit, push, or open a PR from this stage; that is `ship`, after a human approves.

## Flow

Before: verified changes, or a given commit, range, branch, or PR.
Next: `ship` after human approval.
Hop: a finding -> `build`, then `verify` what changed, then `review` again; security-sensitive -> `security-audit`.
