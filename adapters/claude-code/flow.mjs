#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const ROUTER = `sstack flow is active for this session. Classify the user's ask before acting.
- Tiny change or obvious bug: do it and prove it with a real run (skill \`verify\`). No ceremony.
- Anything else: open your reply with \`Path: <stages>\` (new or unclear idea 1-7; clear ticket or new component 3-7; hard bug diagnose,5,6,7; review only 6,7; security security-audit; resuming 0). Stages are skills: resume frame spec design build verify review ship retro improve. Open each stage's skill with the Skill tool when you enter it and write \`Stage: <name>\`.
- Re-classify on every message and result. When feedback or a failed check calls for another stage or a detour (prototype in design, diagnose, handoff), write \`Hop: <from> -> <to>, <why>\`, then return.
- End your last reply with \`Flow: <path taken> | hops | skips\`. Never commit without human approval. Unsure: ask.`;

const FILE_TOOLS = new Set(['Edit', 'Write', 'MultiEdit', 'NotebookEdit']);
const textOf = (c) => (typeof c === 'string' ? c : (c || []).filter((p) => p.type === 'text').map((p) => p.text).join('\n'));

function lastTurn(file) {
  const rows = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch { return null; } }).filter(Boolean);
  const isPrompt = (r) => r.type === 'user' && textOf(r.message?.content).trim() !== '';
  let start = rows.length - 1;
  while (start >= 0 && !isPrompt(rows[start])) start--;
  return rows.slice(start + 1).filter((r) => r.type === 'assistant');
}

function missingFlow(turn) {
  const files = new Set();
  for (const r of turn) for (const p of r.message?.content || []) {
    if (p.type === 'tool_use' && FILE_TOOLS.has(p.name) && p.input?.file_path && path.basename(p.input.file_path) !== 'MAP.md') files.add(p.input.file_path);
  }
  if (files.size < 2) return null;
  const said = turn.map((r) => textOf(r.message?.content)).join('\n');
  return /^\s*Flow:/m.test(said) ? null : files.size;
}

function settingsEdit(install) {
  const file = path.join(os.homedir(), '.claude', 'settings.json');
  const cfg = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const command = `node "${path.resolve(process.argv[1])}"`;
  cfg.hooks ||= {};
  for (const event of ['SessionStart', 'UserPromptSubmit', 'Stop']) {
    const kept = (cfg.hooks[event] || []).filter((g) => !JSON.stringify(g).includes('adapters/claude-code/flow.mjs'));
    cfg.hooks[event] = install ? [...kept, { hooks: [{ type: 'command', command }] }] : kept;
    if (!cfg.hooks[event].length) delete cfg.hooks[event];
  }
  if (!Object.keys(cfg.hooks).length) delete cfg.hooks;
  if (fs.existsSync(file)) fs.copyFileSync(file, `${file}.bak-sstack`);
  fs.writeFileSync(file, `${JSON.stringify(cfg, null, 2)}\n`);
  console.log(`${install ? 'installed in' : 'removed from'} ${file} (backup: ${file}.bak-sstack)`);
}

if (process.argv.includes('--install') || process.argv.includes('--uninstall')) {
  settingsEdit(process.argv.includes('--install'));
} else {
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  const event = input.hook_event_name;
  const context = (name) => console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: name, additionalContext: ROUTER } }));
  if (event === 'SessionStart') context(event);
  else if (event === 'UserPromptSubmit' && !String(input.prompt || '').trim().startsWith('/')) context(event);
  else if (event === 'Stop' && !input.stop_hook_active && input.transcript_path) {
    const n = missingFlow(lastTurn(input.transcript_path));
    if (n) console.log(JSON.stringify({ decision: 'block', reason: `sstack: this turn changed ${n} files but your reply has no \`Flow:\` line. Add \`Path:\` (if you skipped it) and end with \`Flow: <path taken> | hops | skips\`, naming any stage you skipped and why. If this was a tiny change, say so in the line.` }));
  }
}
