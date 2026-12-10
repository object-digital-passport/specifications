#!/usr/bin/env node
// Checks that SPEC sections and repository paths named in this skill still exist.
// Usage (from anywhere): node skills/odp-spec-navigator/scripts/check-links.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = path.resolve(skill, '../..');
const files = [path.join(skill, 'SKILL.md'),
  ...fs.readdirSync(path.join(skill, 'references')).map(f => path.join(skill, 'references', f))];
const errors = [];
let sections = 0, paths = 0;

// 1. Section rows "| §N | Heading |" must match a SPEC.md heading.
const spec = fs.readFileSync(path.join(root, 'SPEC.md'), 'utf8');
const headings = new Set([...spec.matchAll(/^#{2,4} (.+)$/gm)].map(m => m[1].trim()));
const sectionFile = path.join(skill, 'references', 'spec-sections.md');
for (const line of fs.readFileSync(sectionFile, 'utf8').split('\n')) {
  const m = line.match(/^\| §(\d+(?:\.\d+)?) \| ([^|]+?) \|/);
  if (!m) continue;
  sections++;
  if (!headings.has(`${m[1]}. ${m[2]}`) && !headings.has(`${m[1]} ${m[2]}`))
    errors.push(`spec-sections.md: no SPEC heading "${m[1]}. ${m[2]}"`);
}

// 2. Repo paths: backticked relative paths and github blob/tree/main links.
const found = new Set();
for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  for (const m of text.matchAll(/`([A-Za-z0-9_.\-]+(?:\/[A-Za-z0-9_.\-*<>]+)*\/?)`/g)) {
    const p = m[1];
    if (/^(chain|schema|docs|review|tools|skills)\//.test(p) || /^(SPEC|README|AGENTS|CHANGELOG)\.md$|^llms\.txt$/.test(p)) found.add(p);
  }
  // Relative Markdown links are resolved against the file that contains them.
  for (const m of text.matchAll(/\]\(((?!https?:|#)[^)\s#]+)/g)) {
    paths++;
    const target = path.resolve(path.dirname(f), m[1]);
    if (!fs.existsSync(target)) errors.push(`${path.relative(skill, f)}: broken relative link ${m[1]}`);
  }
  for (const m of text.matchAll(/https:\/\/github\.com\/object-digital-passport\/specifications\/(?:blob|tree)\/main\/([^)\s#>]+)/g)) found.add(m[1]);
}
for (const p of found) {
  if (/[*<>]/.test(p)) continue; // wildcard/placeholder, not a literal path
  paths++;
  if (!fs.existsSync(path.join(root, p))) errors.push(`missing path: ${p}`);
}

console.log(`checked ${sections} SPEC sections and ${paths} paths`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('ok');
