---
name: frame
description: "Stage 1. Sharpen a vague idea or plan into a framed goal by interview before any code. Use on new ideas, 'grill me', 'stress-test this plan', or when the request has unstated assumptions."
---

# Frame (stage 1)

Stance: **interrogate.** The cheapest place to fix a wrong premise is before code exists. Output: a frame block in your reply.

## Steps

1. **Restate** the goal in your own words and the smallest change that would meet it. If the user says you got it wrong, that is the most valuable finding of the session.
2. **Look before asking.** Read `MAP.md` first (it saves searching), then the code, plus `GLOSSARY.md` and `adr/` if present. Never ask the human something the repo can answer.
3. **Interview, one question at a time.** Walk the decision tree from the root: who is this for, what problem, what does success look like, what is out of scope, what already exists, what must not break. Give your recommended answer with each question so the user can say "yes". Resolve a dependency before the questions that sit under it.
4. **Attack the premise.** Ask what would have to be true for this to be a bad idea. Check for an existing solution (search before building). Offer a simpler alternative when one exists.
5. **Sharpen terms.** When a word is overloaded or fuzzy ("account", "session"), stop and fix the definition. State the definition in your reply; write it to `GLOSSARY.md` only if the user asks (see `design`).
6. **Settle by running when a question is empirical.** If you can answer "does X work?" with a 10-minute throwaway script or prototype, do that instead of asking or debating. Keep prototypes out of the real tree and delete them.
7. **State the frame** (template below). Check it has no open question, then go to `spec` (or `build` for a tiny change; say you skipped).

## Frame template

```
# Frame: <title>
Goal: <one sentence>
Why now / for whom: <...>
Non-goals: <...>
Constraints: <must not break, deadlines, compatibility>
Success check: <the observable thing that proves it works>
Assumptions: <each marked confirmed | unconfirmed>
Open questions: <each with owner; TODO: marks anything unresolved>
Size: tiny | one session | multi-session | too big for a session
```

## Rules

- Stop interviewing when the open questions are no longer ones that change what you build. Do not interview for its own sake.
- "Size" decides the next stage: tiny skips to Build; multi-session goes to `spec`; too big goes to `spec` in map mode.
- Restate each decision the user makes, with their reason, in the frame.

## Flow

Before: a request.
Next: `spec` if large, `design` if one clear ticket, `build` if tiny.
Hop: the answers show a bug -> `diagnose`; already framed -> skip, say so.
