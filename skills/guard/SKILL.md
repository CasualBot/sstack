---
name: guard
description: "Checklist for risky operations and edit boundaries: destructive commands, shared branches, production, secrets, and 'only touch this directory'. Use before destructive or production-touching work, or when asked for safety mode or to freeze edits."
---

# Guard

Nothing enforces this for you. You are the guard.

## Stop and ask first

Pause and get the user's go-ahead before any of these, and say what exactly will change and whether it can be undone:

- `git push` (any), force-push in any form, push to the default branch; `git reset --hard`, `git clean -f`, `git checkout .`/`git restore .`, `git branch -D`, `git stash drop/clear`
- `rm -rf` of anything you did not create in this run; never of `/`, `~`, `$HOME`, or a system directory (refuse outright)
- destructive SQL (`DROP`, `TRUNCATE`, unscoped `DELETE`), `kubectl delete`, `terraform apply|destroy`, deploys, migrations against a shared database
- piping a download into a shell, writing under `~/.ssh`, `~/.aws`, `~/.gnupg`, or editing global agent config
- running untrusted code outside a sandbox, spending paid quota, sending code or package names to an external service, messaging people

Look at the target before deleting or overwriting it. Never delete, move, or reset what you did not create (the real home directory, caches, package managers, credential stores, someone else's branches). Use dummy data and secrets in tests; never probe production.

If the user declines or does not answer, do not retry the same action in another form.

## Freeze (edit boundary)

When the user says "only touch X" or you are debugging one module, state `freeze: <dir>` in your reply, and edit nothing outside `<dir>` until the user lifts it. Parallel workers each get their own freeze (`delegate`).

## Untrusted code

Run target-controlled builds, tests, and processes only in a disposable container or VM with no network, an empty environment, a read-only source mount, and resource limits. The Cloudflare container kit in `docs/vendor/cloudflare-containers/` is a starting point.

## Flow

Before: any destructive, shared, production, or secret-touching step.
Next: the stage that needed it, once the checklist passes.
Hop: any item unsure -> ask (`AGENTS.md` rule 5).
