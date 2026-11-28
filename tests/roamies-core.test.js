// Basic unit tests for showcase/roamies/core.js math helpers.
// core.js is a browser IIFE, so we load it in a stubbed global context and test window.Roamie.
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const src = readFileSync(new URL('../showcase/roamies/core.js', import.meta.url), 'utf8');
const windowObj = {};
globalThis.window = windowObj;
globalThis.matchMedia = () => ({ matches: false });
globalThis.addEventListener = () => {};
globalThis.requestAnimationFrame = () => {};
globalThis.document = { addEventListener: () => {} };
(0, eval)(src);
const R = windowObj.Roamie;

test('clamp keeps values within bounds', () => {
  assert.equal(R.clamp(5, 0, 10), 5);
  assert.equal(R.clamp(-1, 0, 10), 0);
  assert.equal(R.clamp(11, 0, 10), 10);
});

test('lerp interpolates between a and b', () => {
  assert.equal(R.lerp(0, 10, 0), 0);
  assert.equal(R.lerp(0, 10, 1), 10);
  assert.equal(R.lerp(0, 10, 0.5), 5);
});

test('damp approaches target and converges at target', () => {
  assert.ok(R.damp(0, 10, 1, 1) > 0 && R.damp(0, 10, 1, 1) < 10);
  assert.ok(Math.abs(R.damp(10, 10, 1, 1) - 10) < 1e-9);
});

test('angDamp picks the shortest angular path', () => {
  assert.ok(R.angDamp(0, Math.PI - 0.1, 1, 1) > 0);
  assert.ok(R.angDamp(0, -Math.PI + 0.1, 1, 1) < 0);
});

test('rand returns values inside [a, b]', () => {
  for (let i = 0; i < 20; i++) {
    const v = R.rand(2, 5);
    assert.ok(v >= 2 && v <= 5);
  }
});

test('unit and setSafe update env and edge helpers', () => {
  assert.equal(R.unit({ w: 100, h: 200 }), 100);
  R.setSafe({ top: 20, right: 10, bottom: 5, left: 0 });
  assert.deepEqual(R.safe, { top: 20, right: 10, bottom: 5, left: 0, notch: null });
});