/**
 * Threadline - Context of Record
 * Forge function entry point for Codegeist 2026.
 *
 * Three invocation protocols are implemented here, because three different
 * Forge module families call into this file:
 *
 *   1. Custom UI resolver (`resolver` module) -> `handler`
 *      Called by @forge/bridge invoke(). Payload is
 *      { call: { functionKey, payload, jobId }, context }. We use the official
 *      @forge/resolver Resolver to define each named function safely.
 *
 *   2. Rovo actions / MCP tools (`action` module) -> named exports below
 *      Called as (payload, context), where payload contains the action inputs
 *      plus an optional deterministic Atlassian `context` (cloudId, jira...).
 *
 *   3. Triggers (`webtrigger`, `scheduledTrigger`, connector lifecycle)
 *      Called as (payload, context) with module-specific payloads.
 *
 * Every handler is defensive: a missing scope, an unconfigured connector, an
 * empty site or an unavailable preview API returns a useful, honest result
 * rather than throwing. This is what makes the app installable and consistent
 * in a judge's clean test environment.
 */
import forgeResolver from '@forge/resolver';

// @forge/resolver ships CommonJS. Native ESM gives us module.exports (with a
// `.default` holding the class); esbuild's interop may unwrap it straight to
// the class. Support both so the same source runs in Node tests and Forge.
const Resolver = typeof forgeResolver === 'function' ? forgeResolver : forgeResolver.default;
import {
  scoreContext, traceabilityMatrix, buildAuditPack, normaliseStandard, STANDARDS,
} from './lib/scoring.js';
import {
  loadIssue, loadProject,
  explainDecisionHistory as buildDecisionHistory,
  supersededDecisions, compareAndRecordDrift,
} from './lib/context.js';
import { diagnostics as graphDiagnostics, probeGraph } from './lib/graph.js';
import {
  mergeContext, getContext, getProjectSettings, setProjectSettings,
  getDriftEvents, listTrackedProjects,
} from './lib/registry.js';
import {
  recordEvidence as storeEvidence,
  validateConnection as checkConnection,
  onConnectionChange as handleConnectionChange,
  parseWebhook, authorisedWebhook,
} from './lib/ingest.js';
import { DEMO_AGENT_TRANSCRIPT, DEMO_DRIFT_TIMELINE, PROJECT } from '../demo/data.mjs';

const DEFAULT_PROJECT = PROJECT.key;
const DISCLAIMER = 'Threadline assembles evidence; it does not certify compliance or provide a regulated electronic signature.';

/* -------------------------------------------------------------------------- */
/* Argument normalisation                                                     */
/* -------------------------------------------------------------------------- */

/** Accept Rovo action payloads, resolver-shaped payloads and event payloads. */
function unwrap(payload, context) {
  let args = payload || {};
  if (args.call && typeof args.call === 'object') args = args.call.payload || {};
  else if (args.payload && typeof args.payload === 'object' && !('issueKey' in args) && !('projectKey' in args)) args = args.payload;
  if (typeof args !== 'object' || Array.isArray(args)) args = {};
  const embedded = payload?.call?.context || payload?.context || {};
  const ctx = {
    ...embedded,
    cloudId: embedded.cloudId || embedded.jira?.cloudId || context?.cloudId || null,
    installContext: context?.installContext || embedded.installContext || null,
    jira: embedded.jira || null,
    accountId: context?.principal?.accountId || context?.accountId || null,
  };
  return { args, ctx, actor: ctx.accountId || 'rovo-agent' };
}

/** Deterministic project key from action input or the Atlassian app context. */
function projectOf(args, ctx) {
  return String(args.projectKey || args.project || ctx.jira?.projectKey || DEFAULT_PROJECT).toUpperCase();
}

function issueOf(args, ctx) {
  return String(args.issueKey || args.issue || ctx.jira?.issueKey || '').toUpperCase();
}

function ok(summary, data = {}, extra = {}) {
  return { success: true, summary, disclaimer: DISCLAIMER, ...data, ...extra };
}

function fail(summary, error) {
  return { success: false, summary, error: String(error?.message || error), disclaimer: DISCLAIMER };
}

/* -------------------------------------------------------------------------- */
/* Shared business operations                                                 */
/* -------------------------------------------------------------------------- */

async function opScore(args, ctx) {
  const issueKey = issueOf(args, ctx);
  if (!issueKey) return fail('No issue key was supplied.', new Error('issueKey is required'));
  const { record, scored, mode, sources, note } = await loadIssue({
    issueKey, standard: args.standard, demo: Boolean(args.demo), context: ctx,
  });
  return ok(
    `${issueKey} scores ${scored.score}/100 (grade ${scored.grade}) under ${scored.standardLabel}. ${scored.auditReady ? 'Audit-ready.' : `${scored.blockingCount} blocking gap(s).`}`,
    { issueKey, score: scored.score, grade: scored.grade, auditReady: scored.auditReady, standard: scored.standard, links: scored.links, gaps: scored.gaps, penalties: scored.penalties, assessedAt: scored.assessedAt },
    { record, scored, mode, sources, note },
  );
}

async function opExplain(args, ctx) {
  const issueKey = issueOf(args, ctx);
  if (!issueKey) return fail('No issue key was supplied.', new Error('issueKey is required'));
  const { record, scored, mode, note } = await loadIssue({
    issueKey, standard: args.standard, demo: Boolean(args.demo), context: ctx,
  });
  const history = buildDecisionHistory(record);
  return ok(history.narrative, {
    issueKey, history, score: scored.score, grade: scored.grade,
    auditReady: scored.auditReady, blockingGaps: scored.gaps.filter((g) => g.severity !== 'low'),
  }, { mode, note });
}

async function opBoard(args, ctx) {
  const projectKey = projectOf(args, ctx);
  return loadProject({
    projectKey, standard: args.standard, demo: Boolean(args.demo), context: ctx,
  });
}

async function opGaps(args, ctx) {
  const projectKey = projectOf(args, ctx);
  const { board, mode, note, graph } = await opBoard(args, ctx);
  const maxScore = Number.isFinite(Number(args.maxScore)) && args.maxScore !== ''
    ? Number(args.maxScore) : 100;
  const items = board.items
    .filter((i) => i.score <= maxScore && i.gaps.length)
    .map((i) => ({
      issueKey: i.issueKey, summary: i.summary, score: i.score, grade: i.grade,
      auditReady: i.auditReady, blockingCount: i.blockingCount,
      gaps: i.gaps.map((g) => ({ link: g.linkLabel, status: g.status, severity: g.severity, message: g.message, fix: g.fix, owner: g.owner })),
    }));
  return ok(
    `${projectKey}: ${items.length} work item(s) with context gaps; ${board.auditReady}/${board.total} audit-ready (average ${board.averageScore}/100).`,
    { projectKey, standard: board.standard, total: board.total, auditReady: board.auditReady, averageScore: board.averageScore, openGaps: board.openGaps, items },
    { mode, note, graph },
  );
}

async function opMatrix(args, ctx) {
  const projectKey = projectOf(args, ctx);
  const { board, mode, note } = await opBoard(args, ctx);
  const matrix = traceabilityMatrix(board.items, { standard: board.standard });
  const format = String(args.format || 'json').toLowerCase();
  return ok(
    `Traceability matrix for ${projectKey}: ${matrix.rows.length} rows, standard ${board.standard}.`,
    format === 'csv'
      ? { projectKey, standard: board.standard, format: 'csv', csv: matrix.csv }
      : { projectKey, standard: board.standard, format: 'json', columns: matrix.columns, rows: matrix.rows, csv: matrix.csv },
    { mode, note },
  );
}

async function opSuperseded(args, ctx) {
  const projectKey = projectOf(args, ctx);
  const { records, mode, note } = await opBoard(args, ctx);
  const items = supersededDecisions(records);
  return ok(
    items.length
      ? `${items.length} work item(s) still execute against a superseded decision, led by ${items.map((i) => i.issueKey).join(', ')}.`
      : `No superseded decisions found in ${projectKey}.`,
    { projectKey, count: items.length, items }, { mode, note },
  );
}

async function opAuditPack(args, ctx) {
  const projectKey = projectOf(args, ctx);
  const { records, board, mode, note, graph } = await opBoard(args, ctx);
  const pack = buildAuditPack(records, { standard: args.standard || board.standard, projectKey });
  return ok(
    `Audit pack generated for ${projectKey}: ${pack.executiveSummary.itemsScanned} items, ${pack.executiveSummary.auditReadyPct}% audit-ready, ${pack.executiveSummary.blockingItems} blocking.`,
    { pack, projectKey }, { mode, note, graph, board },
  );
}

async function opDriftScan(args, ctx) {
  const projects = args.projectKey ? [projectOf(args, ctx)] : await listTrackedProjects();
  const targets = projects.length ? projects : [DEFAULT_PROJECT];
  const results = [];
  for (const projectKey of targets) {
    const { board, mode, note } = await loadProject({
      projectKey, standard: args.standard, demo: Boolean(args.demo), context: ctx,
    });
    const scan = await compareAndRecordDrift({ projectKey, board, note: args.note });
    results.push({
      projectKey, mode, note, scanId: scan.scanId, at: scan.at,
      averageScore: scan.averageScore, auditReady: scan.auditReady,
      changeCount: scan.changeCount, changes: scan.changes,
      isFirstScan: scan.isFirstScan, previousScanAt: scan.previousScanAt,
    });
  }
  const totalChanges = results.reduce((s, r) => s + r.changeCount, 0);
  return ok(
    totalChanges
      ? `Drift scan found ${totalChanges} context change(s) across ${results.length} project(s).`
      : `Drift scan complete: no context changes since the previous scan across ${results.length} project(s).`,
    { scans: results, totalChanges, generatedAt: new Date().toISOString() },
  );
}

async function opRecordDecision(args, ctx, actor) {
  const issueKey = issueOf(args, ctx);
  if (!issueKey) return fail('No issue key was supplied.', new Error('issueKey is required'));
  if (!args.sourceUrl || !args.decidedBy) return fail('A decision URL and decision maker are required.', new Error('missing inputs'));
  const decision = {
    id: `DEC-REC-${Date.now()}`,
    title: args.rationale || `Decision of record for ${issueKey}`,
    url: args.sourceUrl,
    rationale: args.rationale || null,
    decidedAt: new Date().toISOString(),
    decidedBy: args.decidedBy,
    supersededBy: null,
    source: 'Threadline registry (recorded in-app)',
  };
  await mergeContext(issueKey, { decision }, actor);
  const after = await loadIssue({ issueKey, standard: args.standard, demo: Boolean(args.demo), context: ctx });
  return ok(`Decision of record captured for ${issueKey}. Context Confidence is now ${after.scored.score}/100.`, {
    issueKey, decision, newScore: after.scored.score, grade: after.scored.grade, auditReady: after.scored.auditReady,
  }, { mode: after.mode });
}

async function opRecordEvidence(args, ctx, actor) {
  const issueKey = issueOf(args, ctx);
  if (!issueKey) return fail('No issue key was supplied.', new Error('issueKey is required'));
  if (!args.evidenceUrl) return fail('An evidence URL is required.', new Error('evidenceUrl is required'));
  const result = await storeEvidence({
    issueKey, evidenceUrl: args.evidenceUrl, evidenceType: args.evidenceType,
    summary: args.summary, actor,
  });
  const after = await loadIssue({ issueKey, standard: args.standard, demo: Boolean(args.demo), context: ctx });
  return ok(
    `Verification evidence recorded for ${issueKey} and stored in the Forge registry. ${result.graph.detail} Context Confidence is now ${after.scored.score}/100.`,
    { issueKey, evidence: result.evidence, graph: result.graph, newScore: after.scored.score },
  );
}

async function opRecordApproval(args, ctx, actor) {
  const issueKey = issueOf(args, ctx);
  if (!issueKey || !args.approver) return fail('An issue key and approver are required.', new Error('missing inputs'));
  const approval = {
    approver: args.approver,
    statement: args.statement || null,
    recordedAt: new Date().toISOString(),
    active: true,
    source: 'Threadline registry (recorded in-app)',
  };
  await mergeContext(issueKey, { approval }, actor);
  const after = await loadIssue({ issueKey, standard: args.standard, demo: Boolean(args.demo), context: ctx });
  return ok(`Approval recorded for ${issueKey}. Context Confidence is now ${after.scored.score}/100.`, {
    issueKey, approval, newScore: after.scored.score, grade: after.scored.grade, auditReady: after.scored.auditReady,
  });
}

/* -------------------------------------------------------------------------- */
/* 1. Custom UI resolver                                                      */
/* -------------------------------------------------------------------------- */

const resolver = new Resolver();

resolver.define('getIssueContext', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opScore(args, ctx); } catch (err) { return fail('Could not score this work item.', err); }
});

resolver.define('getBoard', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try {
    const result = await opBoard(args, ctx);
    return ok(`${result.projectKey}: ${result.board.auditReady}/${result.board.total} audit-ready, average ${result.board.averageScore}/100.`, {
      board: result.board, projectKey: result.projectKey,
    }, { mode: result.mode, note: result.note, graph: result.graph });
  } catch (err) { return fail('Could not load the evidence board.', err); }
});

resolver.define('getDecisionHistory', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opExplain(args, ctx); } catch (err) { return fail('Could not reconstruct decision history.', err); }
});

resolver.define('getTraceability', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opMatrix(args, ctx); } catch (err) { return fail('Could not build the traceability matrix.', err); }
});

resolver.define('getAuditPack', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opAuditPack(args, ctx); } catch (err) { return fail('Could not assemble the audit pack.', err); }
});

resolver.define('getSuperseded', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opSuperseded(args, ctx); } catch (err) { return fail('Could not scan superseded decisions.', err); }
});

resolver.define('getDriftTimeline', async ({ payload, context }) => {
  const { args } = unwrap({ payload, context }, context);
  try {
    const limit = Math.min(Number(args.limit) || 50, 200);
    const persisted = await getDriftEvents(limit);
    const events = persisted.length ? persisted : DEMO_DRIFT_TIMELINE.map((e) => ({ ...e, projectKey: PROJECT.key, demo: true }));
    return ok(`${events.length} context drift event(s).`, { events, source: persisted.length ? 'registry' : 'demo-timeline' });
  } catch (err) { return fail('Could not read the drift timeline.', err); }
});

resolver.define('getDiagnostics', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try {
    const projectKey = projectOf(args, ctx);
    const [probe, diag, settings, tracked] = await Promise.all([
      probeGraph(), graphDiagnostics(), getProjectSettings(projectKey), listTrackedProjects(),
    ]);
    return ok('Threadline runtime diagnostics.', {
      projectKey,
      graph: { status: probe.status, message: probe.message, diagnostics: diag },
      jira: { mode: 'asUser', fields: 'summary, status, labels, issuelinks, comment, remote links' },
      registry: { settings, trackedProjects: tracked },
      standards: Object.keys(STANDARDS),
      runtime: { name: 'Atlassian Forge', nodejs: 'nodejs24.x' },
    });
  } catch (err) { return fail('Diagnostics failed.', err); }
});

resolver.define('getAgentTranscript', async () => ok('Threadline Auditor example conversation.', { transcript: DEMO_AGENT_TRANSCRIPT }));

resolver.define('runScan', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try { return await opDriftScan(args, ctx); } catch (err) { return fail('Drift scan failed.', err); }
});

resolver.define('recordDecision', async ({ payload, context }) => {
  const { args, ctx, actor } = unwrap({ payload, context }, context);
  try { return await opRecordDecision(args, ctx, actor); } catch (err) { return fail('Could not record the decision.', err); }
});

resolver.define('recordEvidence', async ({ payload, context }) => {
  const { args, ctx, actor } = unwrap({ payload, context }, context);
  try { return await opRecordEvidence(args, ctx, actor); } catch (err) { return fail('Could not record verification evidence.', err); }
});

resolver.define('recordApproval', async ({ payload, context }) => {
  const { args, ctx, actor } = unwrap({ payload, context }, context);
  try { return await opRecordApproval(args, ctx, actor); } catch (err) { return fail('Could not record the approval.', err); }
});

resolver.define('setStandard', async ({ payload, context }) => {
  const { args, ctx } = unwrap({ payload, context }, context);
  try {
    const projectKey = projectOf(args, ctx);
    const standard = normaliseStandard(args.standard);
    const settings = await setProjectSettings(projectKey, { standard, tracked: true });
    return ok(`${projectKey} now scores against ${STANDARDS[standard].label}.`, { projectKey, settings });
  } catch (err) { return fail('Could not save the standard.', err); }
});

const definitions = resolver.getDefinitions();

/** Custom UI resolver entry (`resolver` module -> index.handler). */
export function handler(payload, context) {
  return definitions(payload, context);
}

/* -------------------------------------------------------------------------- */
/* 2. Rovo actions / MCP tools                                                 */
/* -------------------------------------------------------------------------- */

export async function getContextScore(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opScore(args, ctx); } catch (err) { return fail('Could not score this work item.', err); }
}

export async function explainDecisionHistory(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opExplain(args, ctx); } catch (err) { return fail('Could not reconstruct decision history.', err); }
}

export async function listContextGaps(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opGaps(args, ctx); } catch (err) { return fail('Could not list context gaps.', err); }
}

export async function getTraceabilityMatrix(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opMatrix(args, ctx); } catch (err) { return fail('Could not build the traceability matrix.', err); }
}

export async function findSupersededDecisions(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opSuperseded(args, ctx); } catch (err) { return fail('Could not scan superseded decisions.', err); }
}

export async function getAuditPack(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opAuditPack(args, ctx); } catch (err) { return fail('Could not assemble the audit pack.', err); }
}

export async function recordDecision(payload, context) {
  const { args, ctx, actor } = unwrap(payload, context);
  try { return await opRecordDecision(args, ctx, actor); } catch (err) { return fail('Could not record the decision.', err); }
}

export async function recordEvidence(payload, context) {
  const { args, ctx, actor } = unwrap(payload, context);
  try { return await opRecordEvidence(args, ctx, actor); } catch (err) { return fail('Could not record verification evidence.', err); }
}

export async function recordApproval(payload, context) {
  const { args, ctx, actor } = unwrap(payload, context);
  try { return await opRecordApproval(args, ctx, actor); } catch (err) { return fail('Could not record the approval.', err); }
}

/** Also invoked nightly by `scheduledTrigger: threadline-nightly-drift`. */
export async function runDriftScan(payload, context) {
  const { args, ctx } = unwrap(payload, context);
  try { return await opDriftScan(args, ctx); } catch (err) { return fail('Drift scan failed.', err); }
}

/* -------------------------------------------------------------------------- */
/* 3. Teamwork Graph connector lifecycle + evidence webtrigger                */
/* -------------------------------------------------------------------------- */

export async function validateConnection(payload) {
  try {
    const { args } = unwrap(payload, {});
    return await checkConnection({ ...(payload || {}), ...args });
  } catch (err) {
    return { success: false, message: err.message };
  }
}

export async function onConnectionChange(payload) {
  try {
    return await handleConnectionChange(payload || {});
  } catch (err) {
    return { success: false, error: err.message };
  }
}

/** Dynamic webtrigger response, documented as { statusCode, headers, body }. */
function webResponse(statusCode, data) {
  return {
    statusCode,
    headers: { 'Content-Type': ['application/json'], 'Cache-Control': ['no-store'] },
    body: JSON.stringify(data),
  };
}

export async function ingestEvidence(payload) {
  const event = parseWebhook(payload || {});
  const auth = await authorisedWebhook(event);
  if (!auth.allowed) return webResponse(401, { success: false, error: auth.detail });
  if (!event.issueKey || !event.evidenceUrl) {
    return webResponse(400, {
      success: false,
      error: 'issueKey and evidenceUrl are required.',
      example: { issueKey: 'MED-142', evidenceUrl: 'https://ci.example/runs/VAL-288', evidenceType: 'validation', summary: 'Occlusion bench test passed', result: 'pass' },
    });
  }
  try {
    const result = await storeEvidence({
      issueKey: event.issueKey,
      evidenceUrl: event.evidenceUrl,
      evidenceType: event.evidenceType,
      summary: event.summary,
      result: event.result,
      id: event.id,
      actor: 'webtrigger',
    });
    return webResponse(200, {
      success: true,
      message: `Evidence accepted for ${event.issueKey}.`,
      evidence: result.evidence,
      graph: result.graph,
      auth: auth.mode,
      note: auth.mode === 'unconfigured' ? auth.detail : undefined,
    });
  } catch (err) {
    return webResponse(500, { success: false, error: err.message });
  }
}

/* -------------------------------------------------------------------------- */
/* Re-export pure helpers for tests and the offline demo server                */
/* -------------------------------------------------------------------------- */
export { scoreContext, traceabilityMatrix, buildAuditPack, normaliseStandard, STANDARDS };
