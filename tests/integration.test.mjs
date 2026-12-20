import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as index from '../src/index.js';
import { DEMO_RECORDS } from '../demo/data.mjs';

const demo = (payload) => index.getContextScore({ ...payload, demo: true });
const board = (payload) => index.getTraceabilityMatrix({ ...payload, demo: true });

test('demo scoring produces a score via the real Forge entry point', async () => {
  const r = await demo({ issueKey: 'MED-142', standard: 'IEC62304' });
  assert.equal(r.success, true);
  assert.equal(r.issueKey, 'MED-142');
  assert.ok(r.score >= 0 && r.score <= 100);
  assert.equal(r.mode, 'demo');
});

test('demo board returns every item with a grade', async () => {
  const r = await board({ projectKey: 'MED', standard: 'IEC62304' });
  assert.equal(r.success, true);
  assert.equal(r.rows.length, DEMO_RECORDS.length);
});

test('recording a decision in demo mode raises the score', async () => {
  const before = await demo({ issueKey: 'MED-142', standard: 'IEC62304' });
  const rec = await index.recordDecision({ issueKey: 'MED-142', decidedBy: 'Dr. Priya', sourceUrl: 'https://x', rationale: 'New rule' });
  assert.equal(rec.success, true);
  assert.ok(rec.newScore > before.score, `expected ${rec.newScore} > ${before.score}`);
});

test('audit pack is generated end-to-end in demo mode', async () => {
  const r = await index.getAuditPack({ projectKey: 'MED', standard: 'IEC62304', demo: true });
  assert.equal(r.success, true);
  assert.equal(r.pack.executiveSummary.itemsScanned, DEMO_RECORDS.length);
  assert.ok(r.pack.driftRegister.length >= 0);
});

test('superseded-decision detection finds MED-142', async () => {
  // The earlier recordDecision test writes to the in-memory registry fallback;
  // reset it so MED-142 keeps its superseded decision for this assertion.
  const { resetMemory } = await import('../src/lib/registry.js');
  resetMemory();
  const r = await index.findSupersededDecisions({ projectKey: 'MED', standard: 'IEC62304', demo: true });
  assert.equal(r.success, true);
  assert.ok(r.items.some((i) => i.issueKey === 'MED-142'));
});
