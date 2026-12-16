# Audit of the four source repos

Audited at these commits (all MIT, see `NOTICE.md`):

| Repo | Commit | Size | What it is |
|------|--------|------|-----------|
| DietrichGebert/ponytail | `c018488` | one core skill plus 6 side skills, hooks for ~20 agents, benchmarks | "Lazy senior dev" code standard: smallest complete change, levels lite/full/ultra. Added after the first audit. |
| garrytan/gstack | `00cae8b` | ~66 top-level skills, Bun tooling, browser daemon, hooks, evals | Role-based sprint: office-hours, plan reviews, review, qa, ship. Measures itself and deletes losers. |
| cursor/plugins `pstack` | `517abfc` | ~60 skills incl. 24 `principle-*`, 22 playbooks, subagent worker rules | Rigor mode: one router (`poteto-mode`) picks a playbook; principles; swarm/arena/interrogate. |
| mattpocock/skills | `0cf239c` | ~35 skills in buckets | Small composable flow: grill, to-spec, to-tickets, implement, tdd, code-review, retro; domain language; `ask-matt` router. |
| cloudflare/security-audit-skill | `0f8d276` | one skill, ~20 reference docs, `.cjs` scripts, bench, containers | Source-first security audit: diff review, unit review, six-phase audit, threat model, baseline. |

## What they agree on (kept, once)

Interview before building; spec into thin vertical tickets; test at public seams, red before green; build a feedback loop before debugging; fix root causes; prove with the real artifact; independent adversarial review where a finding must be proven by a run; small verified commits; PR body with evidence; retro that turns mistakes into structure; handoff between sessions; subagents start with fresh context; write for agents sparingly. A router that lists every skill.

## Duplicates removed

| Concept | Sources | sstack |
|---------|---------|--------|
| Router | gstack root `SKILL.md`, `ask-matt`, `poteto-help`, `poteto-mode` | `sstack` |
| Interview | gstack `office-hours`, matt `grill-me`/`grilling`/`grill-with-docs`, pstack `sharpen`/`in-your-own-words`/`interrogate`(partly) | `frame` |
| Spec and tickets | gstack `spec`, matt `to-spec`/`to-tickets`/`wayfinder` | `spec` (+ map mode) |
| Design | gstack `plan-eng-review`/`autoplan`, pstack `architect`/`how`, matt `codebase-design`/`domain-modeling` | `design` |
| Build | matt `implement`/`implement-spec`, gstack `build-check`, pstack feature/refactoring playbooks | `build` |
| TDD | matt `tdd`, pstack `tdd`, `principle-test-behavior-not-implementation` | `tdd` |
| Debug | matt `diagnosing-bugs`, pstack bug-fix playbook, `principle-fix-root-causes`, gstack `/investigate` (cut) | `diagnose` |
| Verify / QA | gstack `qa`/`qa-only`, pstack `principle-prove-it-works`, `create-verification-skill`, `blast-radius`, `benchmark-checklist` | `verify` |
| Review | gstack `review`, matt `code-review`, pstack `interrogate`/`blast-radius`, cloudflare diff review | `review` (+ `security-audit`) |
| Ship / PR | gstack `ship`/`land-and-deploy`, matt `pr`, pstack opening-a-pr/babysit/shipping | `ship` |
| Retro | gstack `retro`/`learn`, matt `retro`, pstack `reflect`/`correct`/`principle-encode-lessons-in-structure` | `retro` |
| Handoff / resume | gstack `context-save`/`context-restore`, matt `handoff`/PHASE-BOUNDARIES, pstack `recall`/`ketchup`/session-pickup/pause-safely | `handoff`, `resume` |
| Delegation | pstack `swarm`/`arena`/worker rules/`principle-guard-the-context-window`, matt subagent rules | `delegate` |
| Writing | pstack `unslop`/`technical-writing`/`no-prose`, matt `writing-for-agents`, gstack `write-skill` | `write` |
| Safety | gstack `careful`/`guard`/`freeze`/`unfreeze`, matt `git-guardrails-claude-code` | `guard` (a checklist; the hooks were dropped) |
| Principles | pstack 24 `principle-*` skills | one file, `PRINCIPLES.md` |
| Security | cloudflare `security-audit` | vendored as `security-audit` |
| Code standard | ponytail `ponytail` (level full) | vendored as `ponytail`; mandatory in build, diagnose, review, improve (ETHOS ruling 5) |

## Skill map

| sstack skill | Stage | Mostly from |
|--------------|-------|-------------|
| `sstack` | router | gstack root, ask-matt, poteto-mode |
| `resume` | 0 | gstack context-restore, pstack recall, matt handoff |
| `frame` | 1 | matt grilling, gstack office-hours |
| `spec` | 2 | matt to-spec/to-tickets/wayfinder |
| `design` | 3 | pstack architect, matt domain-modeling/codebase-design |
| `build` | 4 | matt implement, pstack sequence-verifiable-units |
| `tdd` | 4 | matt tdd |
| `diagnose` | side | matt diagnosing-bugs |
| `verify` | 5 | pstack prove-it-works/blast-radius, gstack qa |
| `review` | 6 | gstack review, matt code-review, pstack interrogate |
| `ship` | 7 | gstack ship, pstack opening-a-pr/babysit, matt pr |
| `retro` | 8 | matt retro, pstack correct/reflect; adds friction triage (repo vs skill) |
| `improve` | 9 | new in sstack. Inspired by gstack's evals-and-delete rule, pstack `correct`/`reflect`, matt retro. No source has a closed loop that edits its own skills; this is the one original piece. |
| `handoff` | side | matt handoff + PHASE-BOUNDARIES |
| `delegate` | side | pstack swarm/arena/worker |
| `write` | side | pstack unslop/technical-writing, matt writing-for-agents |
| `guard` | side | gstack careful/freeze, matt git-guardrails |
| `security-audit` | 6 / on demand | cloudflare, vendored intact |
| `ponytail` | all code-writing stages | DietrichGebert/ponytail, vendored intact; the review gate enforces it |

## Dropped, with reasons

| Dropped | Source | Why |
|---------|--------|-----|
| `ios-*`, `design-*` (consultation, html, motion, shotgun, taste, review), `make-pdf`, `diagram`, `make-bot-ui` | gstack, pstack | Domain-specific or artistic; not the core pipeline. Add as an optional pack later. |
| gbrain (`setup-gbrain`, `sync-gbrain`), `capy`, `captain`, `crew`, `merge-queue`, `runaway-stopper`, `ubicloud`, `landing-report`, `openclaw`, `vorflux` | gstack | Vendor or infrastructure coupling (Capy, Supabase, Ubicloud). `.sstack/` replaces memory and state. |
| browser stack (`browse`, `open-gstack-browser`, `setup-browser-cookies`, `pair-agent`, `scrape`, `skillify`) | gstack | Compiled Bun daemon, Aside-specific. `verify` says to use the project's own driver (Playwright etc.). |
| ponytail's other skills (`audit`, `debt`, `gain`, `help`, `review`, `task-to-pr`), hooks, statusline, commands, i18n, benchmarks | ponytail | Only the core skill is the standard. Its `review`/`task-to-pr` duplicate `review`/`ship`; its mode hooks duplicate the always-on rule. |
| `/cso`, `/investigate` | gstack | gstack deleted them after evals showed plain prompts did as well. sstack's `diagnose` is narrowed to hard bugs for the same reason. |
| `gstack-upgrade`, `plan-tune`, skill routing/contract hooks, telemetry preambles | gstack | Heavy machinery. Exit checks in each skill are the light version of a contract; `git pull` upgrades. |
| `benchmark`, `canary`, `ci-audit`, `health`, `devex-review`, `plan-devex-review`, `test-audit`, `deslop-shared-libs`, `digital-twin`, `modernize` | gstack | Useful but situational; candidates for a later opt-in pack. |
| `setup-pstack` and model slugs, Cursor-only items (bugbot, automations, `cursor-team-kit`, `/loop`, `control-ui`) | pstack | Cursor-specific; sstack reads models from user config. |
| formal verification skills, `statechart`, `hillclimb`, `ketchup-video`, `bro`, `reframe`, `automate-me`, `typescript-best-practices`, Benny automation | pstack | Niche or personal-preference. |
| `misc/*` and `in-progress/*` (writing-*, ea, loop-me, perfect-docs, wizard, teach, scaffold-exercises, shoehorn) | matt | Marked frozen or beta by the author. |
| `setup-matt-pocock-skills` | matt | Per-repo tracker config. sstack keeps tickets in the conversation; a tracker adapter is future work. |
| six-phase audit sandbox harness (bench/, CI examples) | cloudflare | `bench/` is research tooling for the skill authors, not vendored. The skill's own scripts and docs are. |

## Contradictions and rulings

See `skills/sstack/references/ETHOS.md`: completeness vs smallest change; ask vs proceed; many skills vs small context.

## What sstack adds that none of the four have

| Addition | Why |
|----------|-----|
| A loop, not a line: retro and improve feed back into frame | The sources are one-shot sprints or flat skill bags. |
| Exit checks per stage, and output that is pasted forward | Makes the flow resumable across sessions and agents with no stored state, so it drops into any harness. |
| Friction capture, triage (repo / skill / rejected), a cross-repo gap file | Separates a repo's problems from real gaps in the skills, so improvement generalizes. |
| `improve`: audit (delete, merge, edit, then add) under hard lean limits, a four-part generality test, edits only in a separate worktree, never pushed | Self-improvement without bloat or runaway self-modification. |
| One `AGENTS.md` plus tiny `adapters/` | Portable across agent ecosystems; nothing to install. |

## Enforcement (honest limits)

Mostly instruction: `AGENTS.md`, each skill's exit checks, and the friction and improve loop. Unprompted runs showed that is not enough on its own: across 16 headless sessions no agent opened a skill until the router was injected. The sources agree: ponytail and gstack ship session scripts, and matt and pstack require a typed command. So `adapters/claude-code/flow.mjs` (optional, installed with `--install`) injects a short router on session start and on every message, and sends back a reply that changed 2+ files without a `Flow:` line. An earlier CLI, pre-push gate, and per-repo state were removed; this one script is the only code.

## Gaps and future work

- No issue-tracker adapter (GitHub/Linear). Tickets are local files.
- Skills directories for Codex, OpenCode, Copilot come from Cloudflare's README table; Gemini's is best-effort.
- Cross-session memory is left to the host agent; sstack stores nothing.
- `improve` has never run on real friction. Its generality test is untested judgment.
- Nothing here is measured. gstack's rule applies: run `retro` and delete stages that do not earn their tokens.
- `security-audit` is vendored unmodified with its own tests (`skills/security-audit/*.test.cjs`); they were not re-run after this restructure.
