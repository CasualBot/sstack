# sstack ethos

sstack merges four bodies of practice (see `AUDIT.md`). They agree on most things and contradict each other on three. This file records the agreements and the rulings.

## Shared beliefs

1. **Written outputs carry state.** A session ends; a stage's output, pasted forward, does not.
2. **Evidence over assertion.** "Done" means the real artifact ran and the output is pasted. Compiling, a self-report, or a green proxy is not evidence.
3. **Feedback loop first.** For bugs and features alike, build the fastest honest pass/fail signal before writing the fix.
4. **Root causes.** Trace to the first place the system went wrong. A guard is a fix only for a legitimate state.
5. **Small verified units.** Each unit ends in a checked state. A human reviews before anything is committed; then each commit is one logical, meaningful change.
6. **Mistakes become structure.** When a correction repeats, encode it as a type, lint, test, or hook. Prose is the last resort.
7. **Subtract first.** Delete dead code before adding. The best diff is the smallest one that meets the requirement.
8. **Measure the skill too.** A skill that does not beat a plain prompt gets deleted. gstack deleted `/cso` and `/investigate` on this evidence; sstack follows the same rule (see `retro`).

## Rulings on contradictions

### 1. Completeness vs smallest change
gstack: "boil the ocean", cover everything because AI makes completeness cheap. pstack: laziness protocol, bias to deletion.

**Ruling: cover the whole requirement with the fewest, simplest moving parts.** Completeness is measured in behaviors and tests that cover the requirement, never in lines. If option A covers the full requirement and B covers 90%, take A. If both cover it, take the smaller diff. Never add speculative abstractions, defensive checks for impossible states, or refactors the task does not need. Genuinely unrelated work is out of scope: log it, do not do it.

### 2. Ask vs proceed
pstack: never block on the human for reversible work. Matt: grill the human relentlessly. Cloudflare: ask before starting agents, spending money, or sending data out.

**Ruling: stance depends on the stage and on reversibility.**

| Stage | Stance | Why |
|-------|--------|-----|
| 1 Frame, 2 Spec | **Interrogate.** One question at a time, each with your recommended answer. Skip anything the code can answer. | A wrong premise here costs the most downstream. |
| 3 Design | **Explore, then recommend.** Offer 2-3 shapes with a pick. Ask only on contested or hard-to-reverse choices. | Cheap to explore, expensive to unwind. |
| 4 Build, 5 Verify | **Autonomous while clear.** Proceed on clear, reversible work and note it; stop and ask the moment you are unsure. | A guess here ships as fact. |
| 6 Review | **Autonomous fix when clear, ask on taste or doubt.** Auto-fix clear defects; ask on tradeoffs. | |
| 7 Ship, 8 Retro | **Ask before outward or irreversible acts.** | See below. |

**Always ask first**, in any stage, before: force-push or push to a shared branch, deploy, deleting data or branches you did not create, messaging people, spending paid quota, launching a large fan-out of agents (state count, model, rough cost), sending code or package names to an external service, running untrusted target code outside a sandbox.

**Unsure beats every stance** (`AGENTS.md` rule 5): ask when unsure, proceed and log when confident on evidence. The always-ask list applies even when confident. A session override like "don't stop" covers clear work only; when unsure, ask or leave the question in the handoff and continue only on what is clear.

### 3. Many skills vs a small context
gstack measured passive skill frontmatter cost and cut its default install by 75%. Matt marks most skills user-invoked only.

**Ruling: one router, terse descriptions, detail loaded on demand.** Stage skills stay model-invocable (the pipeline needs the agent to open them) but each description is one or two sentences. Principles live in one reference file, not 24 skills. Optional packs stay out of the default install. The always-loaded budget and the skill cap are in `improve`.

### 4. Self-improvement vs stability
sstack must improve from use, but an agent that rewrites its own instructions mid-task, or generalizes from one repo's quirks, makes the pipeline worse.

**Ruling: capture fast, triage late, change in isolation.** Friction is a line mentioned at the end of the task, never a mid-task skill edit. Retro triages it (`retro`); only `improve` edits sstack, in a separate worktree, with evidence. The human merges. A gap from two or more repos outranks one report.

### 5. Ponytail vs the rest of the pipeline
`ponytail` (level full) is the code standard for every line in every stage. Where it differs from the rest:

- **How much code and how many tests:** ponytail wins. "Deep module" and "model the domain" never justify code nobody asked for. A test is required for non-trivial logic; `tdd` governs the order once a test is warranted.
- **Completeness:** ponytail's "never cut" list is the floor ruling 1 also requires.
- **Reply style:** its closing "skipped / risk" line is required on build and ship summaries.
- **Level:** always full; only the user changes it.

### 6. Lean over complete
More skills, longer skills, and overlapping skills confuse the model. Any change to a skill starts with the audit in `improve`: delete, merge, edit, and only last add. The limits are there. Growth needs a stated reason; shrinkage does not.

## Voice

Short declarative sentences. Lead with what changes for the reader. Label claims as measured, inferred, or guess. No filler, no AI tells (see `write`).
