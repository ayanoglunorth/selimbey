import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = path => readFileSync(new URL(path, import.meta.url), 'utf8');
const skill = read('./SKILL.md');
const companions = read('./references/companions.md');

test('description is a trigger list and the gate and receipt are present', () => {
  assert.match(skill, /^description: Use when /m);
  assert.match(skill, /## Specialist gate/);
  assert.match(skill, /\*\*Receipt\.\*\*/);
  for (const name of ['design-taste-frontend', 'impeccable', 'ui-ux-pro-max']) assert.ok(skill.includes(name), name);
});

test('every reference linked from SKILL.md exists', () => {
  for (const [, path] of skill.matchAll(/\]\((references\/[\w-]+\.md)/g)) assert.ok(existsSync(new URL(`./${path}`, import.meta.url)), path);
});

test('companions.md names no script that the specialists dropped', () => {
  assert.doesNotMatch(companions, /draw\.mjs|inspect\.mjs|app-screens\.md/);
});
