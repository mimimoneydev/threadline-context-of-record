/**
 * In-browser resolver used when Threadline is NOT running inside the Forge
 * Custom UI iframe (e.g. the offline demo server, or a browser opened on the
 * built bundle). It re-implements the same operations the Forge resolvers
 * expose, against the bundled fictional Aurora dataset, so the UI is identical
 * in demo and production. Pure modules only - no @forge/* imports.
 */
import {
  scoreContext, scoreProject, traceabilityMatrix, buildAuditPack,
  normaliseStandard, STANDARDS, explainDecisionHistory, supersededDecisions,
} from '../../../src/lib/scoring.js';
import {
  DEMO_RECORDS, PROJECT, DEMO_AGENT_TRANSCRIPT, DEMO_DRIFT_TIMELINE, getRecord,
} from '../../../demo/data.mjs';

// Mutable working copy so "record decision / evidence / approval" visibly
// changes the score during a demo. Deep clone so we never touch the imported
// source of truth.
const records = DEMO_RECORDS.map((r) => JSON.parse(JSON.stringify(r)));
let activeStandard = PROJECT.defaultStandard;

function find(key) {
  return records.find((r) => r.issueKey === key) || null;
}

const api = {
  getIssueContext: ({ issueKey, standard }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.`, note: 'demo' };
    const std = normaliseStandard(standard || activeStandard);
    const scored = scoreContext(rec, { standard: std });
    return {
      success: true, summary: `${issueKey} scores ${scored.score}/100 (grade ${scored.grade}) under ${scored.standardLabel}.`,
      issueKey, score: scored.score, grade: scored.grade, auditReady: scored.auditReady, standard: scored.standard,
      links: scored.links, gaps: scored.gaps, penalties: scored.penalties, assessedAt: scored.assessedAt,
      record: rec, scored, mode: 'demo', sources: rec.graph?.sources || ['Demo dataset'],
      note: 'Demo dataset: fictional Aurora Infusion Pump records.',
    };
  },

  getBoard: ({ projectKey, standard }) => {
    const std = normaliseStandard(standard || activeStandard);
    const board = scoreProject(records, { standard: std });
    return {
      success: true, summary: `${projectKey}: ${board.auditReady}/${board.total} audit-ready.`,
      projectKey, board, mode: 'demo', note: 'Demo dataset: fictional Aurora Infusion Pump records.',
      graph: { status: 'connected', message: 'Teamwork Graph enrichment (demo).', nodes: 91, sources: ['Jira REST', 'Teamwork Graph', 'Forge registry'] },
    };
  },

  getDecisionHistory: ({ issueKey, standard }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    const std = normaliseStandard(standard || activeStandard);
    const history = explainDecisionHistory(rec);
    const scored = scoreContext(rec, { standard: std });
    return {
      success: true, summary: history.narrative, issueKey, history,
      score: scored.score, grade: scored.grade, auditReady: scored.auditReady,
      blockingGaps: scored.gaps.filter((g) => g.severity !== 'low'), mode: 'demo',
    };
  },

  getTraceability: ({ projectKey, standard, format }) => {
    const std = normaliseStandard(standard || activeStandard);
    const board = scoreProject(records, { standard: std });
    const matrix = traceabilityMatrix(board.items, { standard: std });
    return {
      success: true, summary: `Traceability matrix: ${matrix.rows.length} rows.`, projectKey,
      standard: std, format: format || 'json', columns: matrix.columns, rows: matrix.rows, csv: matrix.csv,
    };
  },

  getAuditPack: ({ projectKey, standard }) => {
    const std = normaliseStandard(standard || activeStandard);
    const pack = buildAuditPack(records, { standard: std, projectKey });
    return { success: true, summary: 'Audit pack generated.', pack, projectKey, mode: 'demo' };
  },

  getSuperseded: ({ projectKey }) => {
    const items = supersededDecisions(records);
    return { success: true, summary: `${items.length} item(s) execute a superseded decision.`, projectKey, count: items.length, items };
  },

  getDriftTimeline: () => ({ success: true, events: DEMO_DRIFT_TIMELINE.map((e) => ({ ...e, projectKey: PROJECT.key })), source: 'demo-timeline' }),

  getDiagnostics: ({ projectKey }) => ({
    success: true, projectKey,
    graph: { status: 'connected', message: 'Teamwork Graph enrichment (demo).', diagnostics: { reachable: true, nodes: 91 } },
    jira: { mode: 'asUser', fields: 'summary, status, labels, issuelinks, comment, remote links' },
    registry: { settings: { standard: activeStandard, tracked: true }, trackedProjects: [PROJECT.key] },
    standards: Object.keys(STANDARDS), runtime: { name: 'Atlassian Forge', nodejs: 'nodejs24.x' },
  }),

  getAgentTranscript: () => ({ success: true, transcript: DEMO_AGENT_TRANSCRIPT }),

  runDriftScan: ({ projectKey }) => {
    const board = scoreProject(records, { standard: activeStandard });
    return {
      success: true,
      scans: [{ projectKey, mode: 'demo', scanId: 'SCAN-DEMO', at: new Date().toISOString(), averageScore: board.averageScore, auditReady: board.auditReady, changeCount: 0, changes: [], isFirstScan: true, previousScanAt: null }],
      totalChanges: 0, generatedAt: new Date().toISOString(),
    };
  },

  recordDecision: ({ issueKey, sourceUrl, decidedBy, rationale }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.decision = {
      id: `DEC-REC-${Date.now()}`, title: rationale || `Decision of record for ${issueKey}`,
      url: sourceUrl, rationale: rationale || null, decidedAt: new Date().toISOString(), decidedBy, supersededBy: null,
      source: 'Threadline registry (recorded in-app)',
    };
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Decision of record captured for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, decision: rec.decision, newScore: scored.score, grade: scored.grade, auditReady: scored.auditReady };
  },

  recordEvidence: ({ issueKey, evidenceUrl, evidenceType, summary }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.verification = rec.verification || [];
    rec.verification.push({ id: `EVD-${Date.now()}`, title: summary || 'Recorded evidence', url: evidenceUrl, type: evidenceType || 'verification', recordedAt: new Date().toISOString(), result: 'pass' });
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Verification evidence recorded for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, newScore: scored.score };
  },

  recordApproval: ({ issueKey, approver, statement }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.approval = { approver, statement: statement || null, recordedAt: new Date().toISOString(), active: true, source: 'Threadline registry (recorded in-app)' };
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Approval recorded for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, approval: rec.approval, newScore: scored.score, grade: scored.grade, auditReady: scored.auditReady };
  },

  setStandard: ({ projectKey, standard }) => {
    activeStandard = normaliseStandard(standard || activeStandard);
    return { success: true, summary: `${projectKey} now scores against ${STANDARDS[activeStandard].label}.`, projectKey, settings: { standard: activeStandard, tracked: true } };
  },
};

export function buildDemoApi() {
  return {
    mode: 'project',
    issueKey: 'MED-142',
    projectKey: PROJECT.key,
    isDemo: true,
    invoke(fn, payload = {}) {
      const handler = api[fn];
      if (!handler) return Promise.resolve({ success: false, summary: `Unknown function ${fn}.` });
      try { return Promise.resolve(handler(payload || {})); }
      catch (err) { return Promise.resolve({ success: false, summary: String(err.message || err) }); }
    },
  };
}
