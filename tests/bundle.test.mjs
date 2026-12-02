import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';

const bundle = await readFile(new URL('../dist/abyss-appletv.js', import.meta.url), 'utf8');

test('bundle parses and is self-contained', () => {
  assert.doesNotThrow(() => new vm.Script(bundle));
  assert.doesNotMatch(bundle, /fonts\.googleapis|cdn\.jsdelivr|gh-proxy|api\.github\.com/);
});

test('bundle carries the Apple TV styles and hero page', () => {
  assert.match(bundle, /abyss-appletv-css/);
  assert.match(bundle, /abyss-home-dock/);
  assert.match(bundle, /Abyss Spotlight/);
});
