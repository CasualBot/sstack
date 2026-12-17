#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VENDORED = new Set(['security-audit', 'ponytail']);
const STAGES = 'pickup|frame|spec|design|build|tdd|verify|review|ship|retro|improve|diagnose|handoff|delegate|write|guard';
const STOP = new Set('the and for use when with that this from any your you not are its'.split(' '));
const MAX_SKILLS = 20;
const MAX_LINES = 120;
const MAX_TOKENS = 2500;
const MAX_OVERLAP = 0.5;
const STALE = new RegExp(
  `sstack (init|status|stage|gate|log|friction|triage|gaps|improved|audit|doctor|update|journal)\\b|bin/sstack|install\\.sh|\\.tsv|sstack-(${STAGES})\\b`,
);

const read = (...p) => fs.readFileSync(path.join(...p), 'utf8');

function frontmatter(text) {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!block) return null;
  const out = {};
  const lines = block[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = /^([\w-]+):\s*(.*)$/.exec(lines[i]);
    if (!kv) continue;
    let value = kv[2].trim();
    if (/^[>|][+-]?$/.test(value)) {
      const folded = [];
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) folded.push(lines[++i].trim());
      value = folded.join(' ');
    }
    out[kv[1]] = value.replace(/^"([\s\S]*)"$/, '$1');
  }
  return out;
}

function ownMarkdown(root) {
  const skip = new Set(['.git', 'docs', 'examples', 'LICENSES', 'node_modules', ...VENDORED]);
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!skip.has(entry.name)) walk(full);
      } else if (/\.(md|mdc)$/.test(entry.name)) files.push(full);
    }
  };
  walk(root);
  return files;
}

const words = (text) => new Set((text.toLowerCase().match(/[a-z]{3,}/g) || []).filter((w) => !STOP.has(w)));

function overlap(a, b) {
  const shared = [...a].filter((w) => b.has(w)).length;
  return shared / new Set([...a, ...b]).size;
}

export function check(root) {
  const errors = [];
  const skillsDir = path.join(root, 'skills');
  const names = fs.readdirSync(skillsDir).filter((d) => fs.statSync(path.join(skillsDir, d)).isDirectory());
  const router = read(skillsDir, 'sstack', 'SKILL.md');
  const agents = read(root, 'AGENTS.md');
  const audit = read(root, 'AUDIT.md');
  const descriptions = {};
  let loadedChars = agents.length;

  for (const name of names) {
    const text = read(skillsDir, name, 'SKILL.md');
    const meta = frontmatter(text);
    if (!meta || meta.name !== name || !meta.description) {
      errors.push(`${name}: frontmatter needs name equal to the folder and a description`);
      continue;
    }
    descriptions[name] = words(meta.description);
    loadedChars += meta.name.length + meta.description.length + 20;
    if (name !== 'sstack') {
      for (const [file, label] of [[router, 'router'], [agents, 'AGENTS.md']]) {
        if (!file.includes(`\`${name}\``)) errors.push(`${label} does not list ${name}`);
      }
    }
    if (!audit.includes(`\`${name}\``)) errors.push(`AUDIT.md has no row for ${name}`);
    if (VENDORED.has(name)) continue;

    const lines = text.split('\n').length;
    if (lines > MAX_LINES) errors.push(`${name}: ${lines} lines, limit ${MAX_LINES}`);
    for (const m of text.matchAll(/\]\((?!https?:|#)([^)\s#]+)/g)) {
      if (!fs.existsSync(path.join(skillsDir, name, m[1]))) errors.push(`${name}: broken link ${m[1]}`);
    }
    for (const m of text.matchAll(new RegExp(`\`(${STAGES})\``, 'g'))) {
      if (!names.includes(m[1])) errors.push(`${name}: refers to missing skill ${m[1]}`);
    }
    if (name === 'sstack') continue;
    const flow = text.search(/^## Flow$/m);
    if (flow < 0) {
      errors.push(`${name}: no ## Flow section`);
      continue;
    }
    for (const m of text.slice(flow).matchAll(/`([a-z-]+)`/g)) {
      if (!names.includes(m[1])) errors.push(`${name}: Flow names unknown skill ${m[1]}`);
    }
  }

  if (names.length > MAX_SKILLS) errors.push(`${names.length} skills, limit ${MAX_SKILLS}`);
  const tokens = Math.round(loadedChars / 4);
  if (tokens > MAX_TOKENS) errors.push(`always-loaded text is about ${tokens} tokens, limit ${MAX_TOKENS}`);

  const described = Object.keys(descriptions);
  for (const [i, a] of described.entries()) {
    for (const b of described.slice(i + 1)) {
      const o = overlap(descriptions[a], descriptions[b]);
      if (o >= MAX_OVERLAP) errors.push(`descriptions of ${a} and ${b} overlap ${Math.round(o * 100)}%`);
    }
  }

  for (const file of ownMarkdown(root)) {
    const hit = STALE.exec(fs.readFileSync(file, 'utf8'));
    if (hit) errors.push(`${path.relative(root, file)}: stale reference "${hit[0]}"`);
  }
  return { errors, skills: names.length, tokens };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
  const { errors, skills, tokens } = check(root);
  console.log(`skills: ${skills}  always-loaded: ~${tokens} tokens (limit ${MAX_TOKENS})`);
  console.log(errors.length ? `FAIL\n${errors.map((e) => ` - ${e}`).join('\n')}` : 'check ok');
  process.exit(errors.length ? 1 : 0);
}
