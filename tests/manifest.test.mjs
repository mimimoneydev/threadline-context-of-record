import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as index from '../src/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const manifestText = await readFile(path.join(root, 'manifest.yml'), 'utf8');

test('every manifest function handler is exported by src/index.js', () => {
  const refs = [...manifestText.matchAll(/handler:\s*index\.([A-Za-z0-9_]+)/g)].map((m) => m[1]);
  assert.ok(refs.length >= 10, 'expected at least 10 function handlers');
  for (const h of refs) assert.ok(typeof index[h] === 'function', `missing export: ${h}`);
});

test('resolver handler exists and wraps the Custom UI resolver', async () => {
  assert.equal(typeof index.handler, 'function');
  // Custom UI invocations carry { call: { functionKey, payload }, context }.
  const out = await index.handler({ call: { functionKey: 'getAgentTranscript', payload: {} }, context: {} });
  assert.equal(out.success, true);
  assert.ok(Array.isArray(out.transcript));
});

test('Rovo action exports exist for every action module key', () => {
  const actionKeys = [...manifestText.matchAll(/^\s*-\s*key:\s*([a-z0-9-]+)\s*\n\s*name:/gm)]
    .map((m) => m[1]);
  const expected = {
    'get-context-score': 'getContextScore',
    'explain-decision-history': 'explainDecisionHistory',
    'list-context-gaps': 'listContextGaps',
    'get-traceability-matrix': 'getTraceabilityMatrix',
    'find-superseded-decisions': 'findSupersededDecisions',
    'get-audit-pack': 'getAuditPack',
    'record-decision-of-record': 'recordDecision',
    'record-verification-evidence': 'recordEvidence',
    'record-approval': 'recordApproval',
    'run-drift-scan': 'runDriftScan',
  };
  for (const [key, fn] of Object.entries(expected)) {
    assert.ok(actionKeys.includes(key), `action module ${key} missing from manifest`);
    assert.equal(typeof index[fn], 'function', `export ${fn} missing`);
  }
});

test('webtrigger auth: open when unconfigured, 401 once a secret is set but missing', async () => {
  // No shared secret configured yet -> the webtrigger is open (advisory only).
  const open = await index.ingestEvidence({ body: JSON.stringify({ issueKey: 'MED-1', evidenceUrl: 'https://x' }) });
  assert.ok([200, 201].includes(open.statusCode), 'unconfigured webtrigger should accept evidence');

  // Once an operator configures a shared secret, the same payload without the
  // header must be rejected with 401.
  const { setConnectionConfig } = await import('../src/lib/registry.js');
  await setConnectionConfig({ sharedSecret: 'supersecret123', environment: 'ci', connectionId: 'threadline:evidence:default' });
  const noAuth = await index.ingestEvidence({ body: JSON.stringify({ issueKey: 'MED-1', evidenceUrl: 'https://x' }) });
  assert.equal(noAuth.statusCode, 401);
  const withAuth = await index.ingestEvidence({
    headers: { 'x-threadline-secret': 'supersecret123' },
    body: JSON.stringify({ issueKey: 'MED-1', evidenceUrl: 'https://ci/runs/1' }),
    queryParameters: {},
  });
  assert.ok([200, 201].includes(withAuth.statusCode), 'valid secret should be accepted');
});
