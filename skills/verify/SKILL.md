---
name: verify
description: "Stage 5. Prove the change works against the real artifact (run the feature, CLI, UI, endpoint) and record evidence. Use before saying done, on 'verify', 'QA this', 'does it actually work'."
---

# Verify (stage 5)

Stance: **autonomous while clear, skeptical; ask if unsure what "working" means.** Verification checks the thing the user will touch, not a proxy. Output: a verify block with pasted evidence, in your reply.

## Rules

- Exercise the **real surface**: run the CLI, call the endpoint, open the page, read the actual DB row or file. A passing unit test shows branch behavior, not that the feature works.
- "Inconclusive" and "wrong surface" are not a pass. Report them as failures to verify.
- Never hand the human a check you can run yourself.
- Evidence is pasted output, not a description. Include the command.

## Steps

1. List the claims: each acceptance check in the ticket or spec, plus anything you said would now work or still work.
2. For each claim, pick the surface and run it:
   - **CLI/library**: invoke it for real on realistic input, including one bad input.
   - **Service/API**: start it (in a sandbox if it touches shared systems), send real requests, check status, body, and side effects.
   - **UI**: drive it in a browser with Playwright (assume it is available; the project's own tool if it has one; never skip the browser because you did not find one, and if Playwright itself fails, report that exact error): click the flow, check console and network, screenshot before and after when visual.
   - **Jobs, workers, webhooks**: trigger and inspect the effect and the failure path.
   - **No harness exists?** Build the smallest one and run it. Keep it in the repo only if the user agrees; say it is worth keeping so later sessions can reuse it.
3. Verify at the boundary where it can fail: empty input, large input, concurrent use, retry, the previous version's data.
4. Check the neighborhood (blast radius): the one fact the change is safe because of. Run something that would fail if you were wrong, instead of writing prose. Certainty ladder: said so < pointed at the line < walked the failure < ran it < reproduced in the live app. State where each claim stopped.
5. Numbers: before reporting a speedup or score, find what limits it and rule out that you measured something else (cold cache, wrong build, warmup).
6. If something fails, return to Build or Diagnose. Do not patch around a failing check.

## Verify template

```
# Verify: <ticket>
Claim | Surface | Command | Result (pasted) | Certainty
...
Not verified: <what and why>
Blast radius: <fact it is safe because of, how proven>
TODO: none  (any other TODO means the stage is not done)
```

Check the block has no open `TODO:`, then go to `review`.

## Flow

Before: build output.
Next: `review`.
Hop: fails and the cause is known -> `build`; cause unknown -> `diagnose`; the evidence shows the wrong goal -> `frame`.
