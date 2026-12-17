import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), 'flow.mjs');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'sstack-flow-'));

const run = (input, home = tmp, env = {}) => execFileSync('node', [script], { input: JSON.stringify(input), env: { ...process.env, SSTACK: '1', ...env, HOME: home }, encoding: 'utf8' });

test('every message gets rule 2 of AGENTS.md injected', () => {
  const out = JSON.parse(run({ hook_event_name: 'UserPromptSubmit', prompt: 'add an email component' }));

  assert.match(out.hookSpecificOutput.additionalContext, /Rule 2|Flow\./);
});

test('without SSTACK=1 the hook stays silent', () => {
  const off = { SSTACK: '' };

  assert.equal(run({ hook_event_name: 'SessionStart' }, tmp, off), '');
  assert.equal(run({ hook_event_name: 'UserPromptSubmit', prompt: 'add x' }, tmp, off), '');
});

test('a typed slash command is left alone', () => {
  assert.equal(run({ hook_event_name: 'UserPromptSubmit', prompt: '/sstack add x' }), '');
});

test('installing twice keeps existing settings and one entry, and uninstall removes it', () => {
  const home = fs.mkdtempSync(path.join(tmp, 'home-'));
  fs.mkdirSync(path.join(home, '.claude'));
  const settings = path.join(home, '.claude', 'settings.json');
  fs.writeFileSync(settings, JSON.stringify({ model: 'x', hooks: { Stop: [{ hooks: [{ type: 'command', command: 'keepme' }] }, { hooks: [{ type: 'command', command: 'node \"/x/adapters/claude-code/flow.mjs\"' }] }] } }));
  const env = { ...process.env, HOME: home };

  execFileSync('node', [script, '--install'], { env });
  execFileSync('node', [script, '--install'], { env });
  const installed = JSON.parse(fs.readFileSync(settings, 'utf8'));
  execFileSync('node', [script, '--uninstall'], { env });
  const removed = JSON.parse(fs.readFileSync(settings, 'utf8'));

  assert.equal(installed.model, 'x');
  assert.equal(installed.hooks.Stop.length, 1);
  assert.equal(installed.hooks.UserPromptSubmit.length, 1);
  assert.deepEqual(removed.hooks, { Stop: [{ hooks: [{ type: 'command', command: 'keepme' }] }] });
});
