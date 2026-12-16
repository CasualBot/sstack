# Adapters

Most agent ecosystems read `AGENTS.md` directly (Codex, Cursor, Copilot, OpenCode, Amp, and others). The files here cover the ones that do not. Each is a few lines that point to `AGENTS.md`. Prefer the agent's global config directory, so nothing is added to a repository. Put it next to a copy of `AGENTS.md`.

| File | Goes to | Ecosystem |
|------|---------|-----------|
| `CLAUDE.md` | repo root, or `~/.claude/CLAUDE.md` | Claude Code |
| `GEMINI.md` | repo root, or `~/.gemini/GEMINI.md` | Gemini CLI |
| `cursor-sstack.mdc` | `.cursor/rules/sstack.mdc` | Cursor |
| `copilot-instructions.md` | `.github/copilot-instructions.md` | GitHub Copilot |

Skills go in the agent's skills directory: `~/.claude/skills/`, `~/.codex/skills/`, `~/.config/opencode/skills/`, `~/.copilot/skills/`, or the repo's own. Copy the folders you want from `skills/`.
