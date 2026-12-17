import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from './check.mjs';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function errorsAfter(mutate) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sstack-check-'));
  fs.cpSync(repo, dir, { recursive: true, filter: (src) => !/[\\/](\.git|node_modules)$/.test(src) });
  mutate((...p) => path.join(dir, ...p));
  const { errors } = check(dir);
  fs.rmSync(dir, { recursive: true, force: true });
  return errors.join('\n');
}

const edit = (file, fn) => fs.writeFileSync(file, fn(fs.readFileSync(file, 'utf8')));

test('the repository passes every check', () => {
  assert.deepEqual(check(repo).errors, []);
});

test('a skill over the line limit fails', () => {
  const errors = errorsAfter((at) => edit(at('skills/build/SKILL.md'), (t) => `${t}${'x\n'.repeat(130)}`));

  assert.match(errors, /build: \d+ lines, limit 120/);
});

test('a skill without a Flow section fails', () => {
  const errors = errorsAfter((at) => edit(at('skills/ship/SKILL.md'), (t) => t.replace(/^## Flow$/m, '## Elsewhere')));

  assert.match(errors, /ship: no ## Flow section/);
});

test('a Flow line naming a skill that does not exist fails', () => {
  const errors = errorsAfter((at) => edit(at('skills/build/SKILL.md'), (t) => `${t}\nHop: \`ghostwrite\`\n`));

  assert.match(errors, /build: Flow names unknown skill ghostwrite/);
});

test('a skill AGENTS.md does not list fails', () => {
  const errors = errorsAfter((at) => edit(at('AGENTS.md'), (t) => t.replaceAll('`handoff`', 'handoff')));

  assert.match(errors, /AGENTS\.md does not list handoff/);
});

test('always-loaded text over the token budget fails, including folded descriptions', () => {
  const errors = errorsAfter((at) => edit(at('skills/ponytail/SKILL.md'), (t) => t.replace(/(description: >\n)/, `$1  ${'word '.repeat(2500)}\n`)));

  assert.match(errors, /always-loaded text is about \d+ tokens/);
});

test('two skills with near-identical descriptions fail', () => {
  const errors = errorsAfter((at) => {
    const copy = fs.readFileSync(at('skills/review/SKILL.md'), 'utf8').match(/^description: (.*)$/m)[1];
    edit(at('skills/verify/SKILL.md'), (t) => t.replace(/^description: .*$/m, `description: ${copy}`));
  });

  assert.match(errors, /descriptions of review and verify overlap/);
});

test('a stale reference to a removed command fails', () => {
  const errors = errorsAfter((at) => edit(at('CONTRIBUTING.md'), (t) => `${t}\nRun bin/sstack first.\n`));

  assert.match(errors, /CONTRIBUTING\.md: stale reference "bin\/sstack"/);
});
