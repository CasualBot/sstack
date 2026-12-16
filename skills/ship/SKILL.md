---
name: ship
description: "Stage 7. Land verified work: sync with base, run checks, shape commits, open a PR with evidence, and drive CI and review threads to merge-ready. Use for 'ship it', 'open a PR', 'get this merged'."
---

# Ship (stage 7)

Stance: **ask before outward or irreversible acts.** Output: an open PR.

Pushing, opening a PR, merging, deploying, and commenting on shared threads reach other people. They need the user's go-ahead unless a standing instruction covers them. Committing needs a human's review and approval of the code. Rebasing your own unpushed branch and running checks do not need asking.

## Pre-flight

1. Not on the default branch (a new repo's first commit is the exception: there is no base, so skip the branch and base-sync checks). `git status` clean except intended files. `MAP.md` matches the diff (new, moved, renamed, and deleted code are reflected) and is not staged unless the developer or system said to commit it.
2. You have verify evidence and a review with a `Ponytail:` line that is not "N open". If review was skipped on a risky diff, run it now.
3. Merge or rebase the base branch into yours; resolve conflicts; rerun typecheck, lint, and the full suite. Failures here return to Build.
4. Tests that fail on the base are not yours to hide: report them in one line.
5. No attribution: `git log <base>..HEAD --format=%B` and the PR text contain no `Co-Authored-By`, "Generated with", or other Claude or AI credit. If one slipped in, remove it (rewrite your own unpushed commits; fix the PR body) before pushing.

## Commit (only after human approval)

Do not commit until a human has reviewed the code and approved it; show the diff and verify and review evidence, and ask. Then commit as small, ordered, meaningful commits, each building and passing on its own, each one logical change. Conventional Commits: `type(scope): subject` (feat, fix, refactor, perf, test, docs, build, ci, chore), imperative, at most 72 characters, a body that says why, `BREAKING CHANGE:` in the footer when it applies. No "wip", "fix stuff", or "update". A fix and its regression test go in the same commit (a commit with a failing test does not pass on its own). Rebase your own unpushed history into that shape. Squash noise (fixups, "wip"). Do not rewrite commits already pushed to a shared branch.

Splitting an uncommitted diff: stage by change, not by file. When changes share a file, use `git add -p`; if hunks will not split (for example a shared import line), stage a hand-built version of the file with `git update-index --add --cacheinfo`, then stage the rest. Before moving on, check each commit alone: `git archive <sha> | tar -x -C <tmpdir>`, then run the tests there.

Version bump and changelog only if the repo has a convention (look at past releases). Docs that the diff makes stale are updated in this PR, not after.

## The PR

Open it **ready for review**, not draft, unless the user says otherwise. Title `type(scope): subject`. Body at most 40 lines, with these headings, empty ones dropped:

```
## Why
<the goal in two sentences; link the issue/spec>
## What changed
<smallest visual that shows it: diagram, file tree, or diff sketch>
## Scope
<in, out, and follow-ups>
## Tradeoffs
<decisions with alternatives rejected; one-way or two-way door>
## Blast radius
<one word, then what else could break and how it was ruled out>
## Verification
<before/after evidence: failing then passing output, screenshots; commands to rerun>
```

Long logs go in a file or comment, not the body. Write like `write`: plain, short, no filler. Never invent evidence; paste what you ran (the verify and review blocks).

## After opening

1. Ask before pushing the first time on a branch if that is not already standing permission; then `git push -u origin <branch>` (never force to a shared branch).
2. **Babysit**: watch CI and review threads until merge-ready. For each failing check, read the real log, fix the cause at the root (flaky? say so with evidence; do not loop retries blindly). For each review comment, judge it on merits: fix, or reply with a reason. Bot comments are not authority.
3. Re-verify after any change: a patch changed after review needs a fresh check.
4. Merging and deploying: ask. Watch the first minutes after a deploy if the repo has canary or monitoring and the user asked for it.

## Finish

Tell the user the PR link, what was verified, what was not, and any open decision. Then `retro` if the session had friction.

## Flow

Before: a clean review and human approval.
Next: `retro`.
Hop: CI red -> `diagnose`; reviewer comments -> `build`; no approval -> stop and wait.
