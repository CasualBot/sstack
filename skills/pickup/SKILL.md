---
name: pickup
description: "Stage 0. Pick up in-flight work from a pasted handoff, your agent's memory, or git: where am I, what is next. Use at session start on existing work, or on 'resume', 'where did I leave off', 'catch me up'."
---

# Pickup (stage 0)

Rebuild working context from the files, not from memory. Spend minutes, not a long exploration.

## Steps

1. Take what the user said, any handoff they pasted, and your agent's memory of this project. If none exists, rely on git (below).
2. Read `MAP.md` and any ticket or repo file the work mentions.
3. Check live state against the files: `git status`, `git log --oneline -10`, `git branch --show-current`, and any worktrees (`git worktree list`). Files can be stale; the repo is the truth. With no commits, `git log` fails and everything is untracked: take the handoff's file list as the baseline.
4. If the handoff names a running process, branch, or PR, check that it still exists and what it did since.

## Report (five lines max)

- **Goal** in one sentence.
- **Stage** and what is already done (cite artifacts and commits).
- **Drift**: anything that changed since the artifacts were written (new commits, dirty tree, failing CI, someone else's edits).
- **Open decisions** waiting on the human, each with what they need to decide from the line alone.
- **Next action**, concretely.

## Rules

- Do not redo finished stages. If an artifact exists and still matches the code, trust it.
- If the record is missing or contradicts the repo, say so, rebuild the thinnest honest picture from git, and ask about the gaps; do not invent history.
- If another agent's uncommitted work is present, take over only after reading its diff. Do not discard it.
- Then continue with the stage's skill. Do not wait for permission to start clear, reversible work; if the state leaves the goal or next step unclear, ask.

## Flow

Before: a pasted handoff, agent memory, or git state.
Next: the stage the handoff names; if none is clear, classify the ask (`sstack`).
Hop: handoff contradicts the repo, or the goal changed -> `frame`; unsure which -> ask.
