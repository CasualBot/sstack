#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RULES = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'AGENTS.md');

function router() {
  const rule = /^2\. \*\*Flow\.\*\* .*$/m.exec(fs.readFileSync(RULES, 'utf8'));
  if (!rule) return null;
  return `sstack flow is active for this session. Rule 2 of AGENTS.md:\n${rule[0]}\nOpen each stage's skill with the Skill tool. Never commit without human approval. Unsure: ask.`;
}

function settingsEdit(install) {
  const file = path.join(os.homedir(), '.claude', 'settings.json');
  const cfg = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const command = `node "${path.resolve(process.argv[1])}"`;
  cfg.hooks ||= {};
  for (const event of ['SessionStart', 'UserPromptSubmit', 'Stop']) {
    const mine = install && event !== 'Stop';
    const kept = (cfg.hooks[event] || []).filter((g) => !JSON.stringify(g).includes('adapters/claude-code/flow.mjs'));
    cfg.hooks[event] = mine ? [...kept, { hooks: [{ type: 'command', command }] }] : kept;
    if (!cfg.hooks[event].length) delete cfg.hooks[event];
  }
  if (!Object.keys(cfg.hooks).length) delete cfg.hooks;
  if (fs.existsSync(file)) fs.copyFileSync(file, `${file}.bak-sstack`);
  fs.writeFileSync(file, `${JSON.stringify(cfg, null, 2)}\n`);
  console.log(`${install ? 'installed in' : 'removed from'} ${file} (backup: ${file}.bak-sstack)`);
}

if (process.argv.includes('--install') || process.argv.includes('--uninstall')) {
  settingsEdit(process.argv.includes('--install'));
} else if (process.env.SSTACK === '1') {
  const input = JSON.parse(fs.readFileSync(0, 'utf8') || '{}');
  const event = input.hook_event_name;
  const context = (name) => {
    const text = router();
    if (text) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: name, additionalContext: text } }));
  };
  if (event === 'SessionStart') context(event);
  else if (event === 'UserPromptSubmit' && !String(input.prompt || '').trim().startsWith('/')) context(event);
}
