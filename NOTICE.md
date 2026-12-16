# Notices

sstack is MIT (see `LICENSE`). It draws on four MIT-licensed projects. Full license texts are in `LICENSES/`.

| Source | Commit | License file | Copyright |
|--------|--------|--------------|-----------|
| https://github.com/garrytan/gstack | `00cae8bde88019e8ea4daf29db768be840e254d7` | `LICENSES/gstack.MIT` | 2026 Garry Tan |
| https://github.com/cursor/plugins (`pstack/`) | `517abfc0311ccf5c1270b638da08229cf3bf140b` | `LICENSES/pstack.MIT` | 2026 Lauren Tan |
| https://github.com/mattpocock/skills | `0cf239c83ccd814b53e8d526dd7bef0e9a49aca3` | `LICENSES/mattpocock-skills.MIT` | 2026 Matt Pocock |
| https://github.com/DietrichGebert/ponytail | `c01848810e995f356b91dfcf5d1d24fa8c5dda67` | `LICENSES/ponytail.MIT` | 2026 DietrichGebert |
| https://github.com/cloudflare/security-audit-skill | `0f8d276b99c3d6ad50bd37c919d8ee76f92c5ba9` | `LICENSES/cloudflare-security-audit-skill.MIT` | 2025-2026 Cloudflare, Inc. |

## What is copied and what is rewritten

- **Vendored unmodified:** `skills/ponytail/SKILL.md` (ponytail's skill file only; none of its hooks, commands, or other skills) and `skills/security-audit/` (Cloudflare) and `docs/vendor/cloudflare-containers/` and `examples/` (fixtures the skill tests need). Symbolic links in the source were resolved to files by the copy. Do not edit these; update by re-vendoring.
- **Rewritten in sstack's words:** every other skill and reference. They merge ideas, structures, and checklists from the sources (listed per skill in `AUDIT.md`), they do not reproduce the source text. Ideas credited:
  - gstack: stage order, evidence-backed blocker gate and severity rules in review, skill-contract "done means" (as exit checks), risky-operation and freeze guidance, "delete skills that lose", context-budget discipline.
  - pstack: principles (condensed to `PRINCIPLES.md`), subagent and fan-out rules, adversarial review where a run must prove each finding, blast-radius certainty ladder, PR body headings, prove-it-works, encode-lessons-in-structure and the `correct` ladder.
  - mattpocock/skills: grilling, tracer-bullet tickets with blocking edges, decision-ticket map mode (`wayfinder`), tdd seams and anti-patterns, diagnosis feedback-loop methods, two-axis review with the Fowler smell baseline, domain-modeling (glossary and ADR), phase-boundary tree, retro. The `pr` skill credits Dex Horthy (humanlayer `show-me`), whose idea of before/after evidence shaped `ship`.

## Third-party notices carried by sources

gstack itself carries Apache-2.0 and MIT-derived material (its `NOTICE.md`, e.g. impeccable by Paul Bakaus). sstack copies none of those files.
