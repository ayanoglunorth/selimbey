import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { parseSelection, parseOptions, install, installed, outdated, doctor, nodeOk } from './install.mjs';

test('multi-selection accepts several entries and an empty optional selection', () => {
  assert.deepEqual(parseSelection('1, 3', 4), [0, 2]);
  assert.deepEqual(parseSelection('', 3), []);
  assert.throws(() => parseSelection('1; rm -rf /', 3));
});

test('all selected agents receive the main skill and selected native companions', async () => {
  const calls = [];
  const results = await install({
    agents: ['codex', 'gemini-cli'], companions: ['impeccable', 'ui-ux-pro-max'],
    exists: () => false,
    run: async (command, args) => { calls.push([command, args]); if (args.includes('--ai') && args.includes('codex')) throw new Error('failed'); },
  });
  assert.equal(results.find(x => x.name === 'ui-ux-pro-max' && x.agent === 'codex').status, 'failed');
  assert.equal(results.find(x => x.name === 'ui-ux-pro-max' && x.agent === 'gemini-cli').status, 'unverified');
  assert.equal(calls.filter(([, args]) => args.includes('ayanoglunorth/selimbey')).length, 2);
  assert.ok(calls.some(([, args]) => args.includes('--providers=codex')));
  assert.ok(calls.filter(([, args]) => args.includes('ayanoglunorth/selimbey')).every(([, args]) => args.includes('--copy')));
});

test('existing install is skipped, and no companion is installed when none selected', async () => {
  const calls = [];
  const results = await install({ agents: ['cursor'], companions: [], exists: () => true, stale: () => false, run: async (...call) => calls.push(call) });
  assert.equal(results.length, 1);
  assert.equal(results[0].status, 'already installed');
  assert.equal(calls.length, 0);
});

test('Antigravity and Gemini are separate targets; UI UX Pro Max uses current package', async () => {
  const calls = [];
  const results = await install({ agents: ['antigravity', 'antigravity-cli'], companions: ['impeccable', 'design-taste-frontend', 'ui-ux-pro-max'], exists: () => false, run: async (...call) => calls.push(call) });
  assert.equal(results.find(x => x.agent === 'antigravity-cli' && x.name === 'impeccable').status, 'manual step');
  assert.ok(calls.some(([, args]) => args.includes('ui-ux-pro-max-cli@latest') && args.includes('antigravity')));
  assert.ok(!calls.some(([, args]) => args.includes('uipro-cli@latest')));
  assert.ok(calls.some(([, args]) => args.includes('antigravity-cli') && args.includes('design-taste-frontend')));
});

test('existing check uses Antigravity and Gemini global directories', () => {
  const paths = [];
  for (const agent of ['antigravity', 'antigravity-cli', 'gemini-cli']) {
    installed('selimbey', agent, path => { paths.push(path); return false; }, '/home/test');
  }
  assert.ok(paths.includes(join('/home/test', '.gemini', 'antigravity', 'skills', 'selimbey')));
  assert.ok(paths.includes(join('/home/test', '.gemini', 'antigravity-cli', 'skills', 'selimbey')));
  assert.ok(paths.includes(join('/home/test', '.gemini', 'skills', 'selimbey')));
});

test('a clean exit is reported installed only when the skill folder appears', async () => {
  const present = new Set();
  const results = await install({
    agents: ['codex'], companions: [],
    exists: (name, agent) => present.has(`${name}:${agent}`),
    run: async () => present.add('selimbey:codex'),
  });
  assert.equal(results[0].status, 'installed');
});

test('non-interactive options split lists, expand all companions, and reject unknown ids', () => {
  const parsed = parseOptions(['--agent', 'codex,claude-code', '--companion', 'impeccable', '--dry-run']);
  assert.deepEqual(parsed.agents, ['codex', 'claude-code']);
  assert.deepEqual(parsed.companions, ['impeccable']);
  assert.equal(parsed.dryRun, true);
  assert.equal(parseOptions(['--agent', 'codex', '--all-companions']).companions.length, 3);
  assert.throws(() => parseOptions(['--agent', 'vim']));
  assert.throws(() => parseOptions(['--companion', 'nope']));
  assert.throws(() => parseOptions(['--bogus']));
});

test('Antigravity skills in ~/.gemini/config/skills are found', () => {
  const real = join('/h', '.gemini', 'config', 'skills', 'selimbey');
  for (const agent of ['antigravity', 'antigravity-cli']) assert.equal(installed('selimbey', agent, path => path === real, '/h'), true);
});

test('an installed copy that differs from this package is outdated; line endings do not count', () => {
  const folder = join('/h', '.claude', 'skills', 'selimbey');
  const exists = path => path === folder;
  const read = text => file => String(file).startsWith(folder) ? text : 'a\nb';
  assert.equal(outdated('claude-code', '/h', exists, read('a\r\nb')), false);
  assert.equal(outdated('claude-code', '/h', exists, read('old')), true);
  assert.equal(outdated('claude-code', '/h', () => false, read('old')), false);
});

test('outdated is reported by install and doctor instead of "installed"', async () => {
  const results = await install({ agents: ['codex'], companions: [], exists: () => true, stale: () => true, run: async () => {} });
  assert.equal(results[0].status, 'outdated');
  assert.equal(doctor(['codex'], [], () => true, () => true)[0].status, 'outdated');
});

test('Node older than 22.20 is rejected, as the Skills CLI requires it', () => {
  assert.equal(nodeOk('22.20.0'), true);
  assert.equal(nodeOk('24.1.0'), true);
  assert.equal(nodeOk('22.19.0'), false);
  assert.equal(nodeOk('18.20.0'), false);
});

test('Claude Code plugins count as installed companions', () => {
  const read = () => JSON.stringify({ plugins: { 'taste-skill@taste-skill': [], 'impeccable@impeccable': [] } });
  assert.equal(installed('design-taste-frontend', 'claude-code', () => false, '/h', read), true);
  assert.equal(installed('impeccable', 'claude-code', () => false, '/h', read), true);
  assert.equal(installed('ui-ux-pro-max', 'claude-code', () => false, '/h', read), false);
});

test('UI UX Pro Max for Antigravity is found in ~/.agents/skills', () => {
  const real = join('/h', '.agents', 'skills', 'ui-ux-pro-max');
  assert.equal(installed('ui-ux-pro-max', 'antigravity', path => path === real, '/h'), true);
});

test('--update refreshes only the main skill; --with and --yes work like in Aydinlat', async () => {
  const calls = [];
  await install({ agents: ['codex'], companions: ['impeccable'], update: true, exists: () => true, run: async (...call) => calls.push(call) });
  assert.equal(calls.length, 1);
  assert.deepEqual(parseOptions(['--agent', 'codex', '--with', 'impeccable', '--yes']).companions, ['impeccable']);
});
