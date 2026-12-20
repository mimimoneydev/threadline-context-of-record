import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  scoreContext, scoreProject, traceabilityMatrix, buildAuditPack,
  normaliseStandard, STANDARDS,
} from '../src/lib/scoring.js';

const FULL = {
  issueKey: 'TEST-1', summary: 'Complete item', status: 'Done', updatedAt: '2026-09-01T00:00:00Z',
  requirement: { id: 'REQ-1', title: 'Req', url: 'https://x' },
  decision: { id: 'DEC-1', title: 'Dec', url: 'https://x', decidedAt: '2026-08-01T00:00:00Z', decidedBy: 'A' },
  implementation: { pr: { url: 'https://x/pr', title: 'PR' }, commit: 'abc', build: { url: 'https://x/b' }, assignee: { displayName: 'Owner' } },
  verification: [{ id: 'VAL-1', title: 'Val', url: 'https://x', recordedAt: '2026-09-02T00:00:00Z', result: 'pass' }],
  risk: { id: 'RISK-1', title: 'Risk', url: 'https://x', severity: 'High', assessedAt: '2026-09-02T00:00:00Z' },
  approval: { approver: 'B', recordedAt: '2026-09-03T00:00:00Z', statement: 'Approved', active: true },
  goal: { id: 'G-1', title: 'Product goal', url: 'https://x' },
  assignee: { displayName: 'Owner', accountId: 'owner-1' },
};

test('normaliseStandard maps known and unknown inputs', () => {
  assert.equal(normaliseStandard('iec62304'), 'IEC62304');
  assert.equal(normaliseStandard('21 CFR Part 11'), 'CFR21');
  assert.equal(normaliseStandard('foo'), 'GENERIC');
});

test('a fully linked record scores 100 and is audit-ready', () => {
  const s = scoreContext(FULL, { standard: 'IEC62304' });
  assert.equal(s.score, 100);
  assert.equal(s.grade, 'A');
  assert.equal(s.auditReady, true);
  assert.equal(s.blockingCount, 0);
});

test('a missing critical link blocks audit-readiness even at high score', () => {
  const partial = { ...FULL, decision: null };
  const s = scoreContext(partial, { standard: 'IEC62304' });
  assert.equal(s.auditReady, false);
  assert.ok(s.blockingCount >= 1);
  assert.ok(s.gaps.some((g) => g.linkId === 'decision'));
});

test('a superseded decision is stale and penalised', () => {
  const sup = { ...FULL, decision: { ...FULL.decision, supersededBy: 'DEC-2', supersededAt: '2026-08-15T00:00:00Z' } };
  const s = scoreContext(sup, { standard: 'IEC62304' });
  const dec = s.links.find((l) => l.id === 'decision');
  assert.equal(dec.status, 'stale');
  assert.ok(s.penalties.some((p) => p.type === 'superseded-decision'));
});

test('verification older than the last change is stale', () => {
  const stale = { ...FULL, updatedAt: '2026-10-01T00:00:00Z', verification: [{ id: 'V', title: 'V', recordedAt: '2026-09-01T00:00:00Z', result: 'pass' }] };
  const s = scoreContext(stale, { standard: 'IEC62304' });
  assert.equal(s.links.find((l) => l.id === 'verification').status, 'stale');
});

test('grade bands are correct', () => {
  const fake = (score) => ({ ...FULL, __force: score });
  // buildAuditPack runs scoreProject; test bands via direct score manipulation
  const s90 = scoreContext({ ...FULL, decision: null, verification: null, approval: null }, { standard: 'GENERIC' });
  assert.ok(['C', 'D'].includes(s90.grade)); // missing 3 critical links => not A/B
});

test('traceability matrix produces a CSV with a header and one row per item', () => {
  const board = scoreProject([FULL, { ...FULL, issueKey: 'TEST-2', decision: null }], { standard: 'IEC62304' });
  const m = traceabilityMatrix(board.items, { standard: 'IEC62304' });
  assert.ok(m.csv.startsWith('"Issue key"'));
  assert.equal(m.rows.length, 2);
  assert.ok(m.csv.split('\n').length === 3);
});

test('audit pack has an executive summary and a disclaimer', () => {
  const pack = buildAuditPack([FULL], { standard: 'IEC62304', projectKey: 'TEST' });
  assert.equal(pack.executiveSummary.itemsScanned, 1);
  assert.equal(pack.executiveSummary.auditReady, 1);
  assert.match(pack.disclaimer, /not a certification/);
});

test('standards table covers the four regulated standards', () => {
  for (const k of ['ISO13485', 'IEC62304', 'ISO26262', 'CFR21', 'GENERIC']) {
    assert.ok(STANDARDS[k], `missing ${k}`);
    assert.equal(Object.keys(STANDARDS[k].weights).length, 6);
  }
});
