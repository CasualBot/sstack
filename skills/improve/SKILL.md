---
name: improve
description: "Stage 9. Close the loop: audit sstack itself, then turn recurring, repo-independent gaps in its skills into minimal edits in a separate worktree. Use after retro when skill-scope friction exists, or before adding, editing, merging, or removing any skill."
---

# Improve (stage 9)

sstack improves by iterating its own steps. This stage edits **sstack**, never the project you are working in. It runs on **skill gaps**: failures of sstack's instructions or templates that would recur in a repo you have never seen. The same audit applies to any request, from a person or a friction line, to add, edit, merge, or remove a skill.

## 1. Gather

Take the `skill` items from `retro`, any memory notes tagged `sstack` (they record gaps from earlier sessions and other repos), and whatever gaps the user brings. A gap seen in 2+ repos is the strongest signal. When a gap is applied or rejected, delete its note.

## 2. Generality test (all four, or it is not a skill gap)

1. **Repo-independent.** It would happen with a different language, tooling, and conventions. "The test command here is odd" fails. "The skill never says what to do with no test command" passes.
2. **About the instruction, not the facts.** A missing, wrong, or ambiguous step or template field, not knowledge about one codebase.
3. **Not one-off.** If the text was right and was ignored, more words will not help; look for a simpler or more prominent place for the rule.
4. **Non-conflicting** with `ETHOS.md`. If it conflicts, that is the human's call.

Fails: it is `repo` or `rejected`, not an sstack change.

## 3. Audit before you change anything

1. List `skills/*/SKILL.md` and read the descriptions. Read the two or three closest skills in full.
2. Decide in this order and take the first that fits: **delete** (already covered, or not earning its tokens), **merge** into the closest skill, **edit** that skill, **add a new skill** only if none owns the topic. A request that is a repo-specific preference or a one-off: say so, change nothing.
3. Run `node scripts/check.mjs` after the change. It fails the change if any of these break: at most **20 skills** (raising it needs a reason in the commit message); each own skill at most **120 lines**; no two descriptions overlapping by half; the router and `AGENTS.md` list every skill and no dead ones, and `AUDIT.md` has a row for each; always-loaded text (`AGENTS.md` plus every description) under about **2,500 tokens**; every relative link resolves; a `## Flow` section in every skill that names only existing skills; no reference to a removed command or file.
4. By hand, because a script cannot judge them: a description is one or two sentences, no skill contradicts `AGENTS.md`, and nothing refers to a stage or field that no longer exists. A running session keeps the text it loaded at start, so tell the user to restart sessions after merging.

More skills, longer skills, and overlapping skills make the model worse. A change that shrinks sstack needs no defence; one that grows it does.

## 4. Smallest fix

Take the first rung that closes the gap: **template field** (forces the right content) → **rewrite or delete** the confusing sentence → **one new sentence** in the one skill that owns the step. Touch one step per gap. Never write repo-specific names, paths, or tools into sstack. Prefer deleting text over adding; if you add, look for text to remove. Anything you write follows `ponytail` at level full.

## 5. Prove it

Replay the friction against the changed text: write what the old text led to and what the new text leads to, concretely. A change you cannot show closing the original gap is not applied.

## 6. Apply in isolation

Work in a clone of the sstack repo (ask the user for its path if you do not know it) on a new worktree, never in the installed copy:

```
git -C <sstack clone> worktree add -b improve/<slug> <elsewhere>/<slug>
```

Edit only there and leave the change uncommitted; show the diff and, after the user reviews and approves, commit with a message naming the stage, the gap, the audit result (what you checked, why edit/merge/delete/new), and any net growth. **Do not push, merge, or edit live skills.** Tell the user: the branch, what changed, the evidence, the one risk.

## 7. Loop

Done when every `skill` item is applied or rejected. Then start the next item at `frame`. If the user must merge, say so.

## Do not

- Edit installed or symlinked skills in place.
- "Improve" because a skill was long or you disliked its style. Observed failure only.
- Generalize from one repo's quirks, or write a project's name into sstack.

## Flow

Before: `retro` with sstack-scope friction.
Next: the next item (`resume` or `frame`) or `handoff`.
Hop: a gap fails the audit -> reject it and return to `retro`.
