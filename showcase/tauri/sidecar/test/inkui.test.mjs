// Pure helpers from showcase/roamies/ink.js (R.inkXf, R.inkClipHitY, R.inkSmartTitle). Run: npm test
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const window = { Roamie: {} };
vm.runInNewContext(fs.readFileSync(new URL('../../../roamies/ink.js', import.meta.url), 'utf8'), { window, Math });

const { inkXf, inkClipHitY, inkSmartTitle } = window.Roamie;
assert.equal(typeof inkXf, 'function');
assert.equal(typeof inkClipHitY, 'function');
assert.equal(typeof inkSmartTitle, 'function');

const xf = (m, r) => Array.from(inkXf(m, r));
const clip = (h, a, b) => {
  const out = inkClipHitY(h, a, b);
  return out ? { ...out, rect: Array.from(out.rect) } : null;
};

// 1. inkXf: translation without zoom, and scale around (ox, oy) + drag offset (dx, dy)
assert.deepEqual(xf({ dx: 25, dy: -10 }, [100, 50, 200, 80]), [125, 40, 200, 80]);
assert.deepEqual(xf({ ox: 100, oy: 50, dx: 20, dy: 10, k: 1.5 }, [140, 90, 60, 20]), [
  100 + (140 - 100) * 1.5 + 20,
  50 + (90 - 50) * 1.5 + 10,
  90,
  30,
]);
assert.deepEqual(xf({}, [10, 20, 30, 40]), [10, 20, 30, 40]);

// 2. inkClipHitY: vertical clipping inside scroll viewport
const hit = { rect: [20, 100, 200, 30], kind: 'pick', id: 'e0' };
assert.equal(inkClipHitY(hit, 100, 300), hit, 'fully inside returns identical object');
assert.deepEqual(clip(hit, 110, 300), { rect: [20, 110, 200, 20], kind: 'pick', id: 'e0' }, 'partially clipped top');
assert.deepEqual(clip(hit, 50, 115), { rect: [20, 100, 200, 15], kind: 'pick', id: 'e0' }, 'partially clipped bottom');
assert.equal(inkClipHitY(hit, 126, 300), null, 'less than 6px visible height is rejected');
assert.equal(inkClipHitY(hit, 200, 400), null, 'completely above viewport is rejected');
assert.equal(inkClipHitY(hit, 10, 90), null, 'completely below viewport is rejected');
assert.equal(inkClipHitY(null, 0, 100), null);

// 3. inkSmartTitle: prefers non-generic title, derives concise title from structured fields
assert.equal(inkSmartTitle({ title: 'Solar System Facts', items: ['Mars'] }, 'card'), 'Solar System Facts');
assert.equal(inkSmartTitle({ title: 'answer', heading: 'Quantum **Tunneling** Overview' }, 'card'), 'Quantum Tunneling Overview');
assert.equal(inkSmartTitle({ title: 'list', items: ['Buy **milk** and eggs today'] }, 'list'), 'Buy milk and eggs');
assert.equal(inkSmartTitle({ title: 'list', items: [{ text: 'Refactor router module cleanly' }] }, 'list'), 'Refactor router module cleanly');
assert.equal(inkSmartTitle({ title: 'timeline', events: [{ text: 'Launch Prototype Alpha Mission' }] }, 'timeline'), 'Launch Prototype Alpha Mission');
assert.equal(inkSmartTitle({ title: 'flow', nodes: [{ text: 'Ingest Queue' }] }, 'flow'), 'Ingest Queue');
assert.equal(inkSmartTitle({ title: 'table', columns: ['Framework', 'Speed', 'Notes'] }, 'table'), 'Framework vs Speed');
assert.equal(inkSmartTitle({ title: 'bars', bars: [{ label: 'Rust' }, { label: 'Go' }] }, 'bars'), 'Rust & Go');
assert.equal(inkSmartTitle({ title: 'graph', plots: [{ label: 'Revenue Growth Rate' }] }, 'graph'), 'Revenue Growth Rate');
assert.equal(inkSmartTitle({ title: 'note' }, 'note'), 'note');

console.log('inkui tests: passed');
