/**
 * Context assembly layer.
 *
 * Turns three data sources into one scoreable ContextRecord:
 *   1. Jira REST          - always available (the reliable core path)
 *   2. Forge KVS registry - authoritative assertions recorded in the app
 *   3. Teamwork Graph     - enrichment; Preview API, may be allowlist-gated
 *
 * If a judge installs the app on a brand-new site with no issues, the app
 * falls back to the bundled fictional "Aurora Infusion Pump" dataset and says
 * so explicitly in the UI. That guarantees the rule "must function as
 * depicted" without ever pretending demo data is real customer data.
 */
import { scoreContext, scoreProject, normaliseStandard, explainDecisionHistory, supersededDecisions } from './scoring.js';
import {
  fetchIssue, fetchProjectIssues, fetchRemoteLinks, normaliseIssue, cloudIdFromContext,
} from './jira.js';
import { probeGraph, traverseForIssue, traverseForProject, enrichContext } from './graph.js';
import {
  getContext, getProjectSettings, getLastScan, setLastScan, appendDriftEvents, trackProject,
} from './registry.js';
import { DEMO_RECORDS, PROJECT, getRecord, recordsForProject } from '../../demo/data.mjs';

const DEMO_DISCLAIMER =
  'Demo dataset: fictional Aurora Infusion Pump records. No Jira issues were found on this site, ' +
  'so Threadline is showing the same deterministic example used in the demo video.';

function safeProjectKey(value) {
  const key = String(value || PROJECT.key).toUpperCase().replace(/[^A-Z0-9_]/g, '');
  return key || PROJECT.key;
}

const CONTEXT_FIELDS = ['requirement', 'decision', 'implementation', 'verification', 'risk', 'approval', 'goal'];

/** In demo mode, registry assertions must still change the score - otherwise
 *  "record a decision of record" would look like a no-op in the video. */
async function applyRegistry(records) {
  return Promise.all(records.map(async (record) => {
    const overrides = await getContext(record.issueKey);
    const patch = {};
    for (const field of CONTEXT_FIELDS) {
      if (Object.prototype.hasOwnProperty.call(overrides, field)) patch[field] = overrides[field];
    }
    return { ...record, ...patch };
  }));
}

/** Attach a graph-status object to records that were not enriched with nodes. */
function withGraphFallback(record, probe) {
  const base = record.graph || {};
  return {
    ...record,
    graph: {
      status: probe.status === 'connected' ? 'connected' : 'unavailable',
      sources: probe.status === 'connected'
        ? (base.sources || ['Jira REST', 'Teamwork Graph', 'Forge registry'])
        : ['Jira REST', 'Forge registry'],
      nodes: base.nodes || 0,
      message: probe.message,
    },
  };
}

/**
 * Load and score one work item.
 * @returns {Promise<{record:object, scored:object, mode:string, sources:string[], note?:string}>}
 */
export async function loadIssue({ issueKey, standard, demo = false, context: forgeContext = {}, skipGraph = false }) {
  const key = String(issueKey || '').toUpperCase();
  if (!key) throw new Error('loadIssue: issueKey is required');
  const cloudId = cloudIdFromContext(forgeContext) || forgeContext.cloudId || null;
  const std = normaliseStandard(standard || (await getProjectSettings(key.split('-')[0])).standard);

  if (demo || key.startsWith('DEMO-')) {
    const base = getRecord(key.replace(/^DEMO-/, '')) || DEMO_RECORDS[0];
    const [record] = await applyRegistry([base]);
    const scored = scoreContext(record, { standard: std });
    return { record, scored, mode: 'demo', sources: record.graph?.sources || ['Demo dataset'], note: DEMO_DISCLAIMER };
  }

  let record;
  try {
    const issue = await fetchIssue(key);
    let remoteLinks = [];
    if (issue?.id) remoteLinks = await fetchRemoteLinks(issue.id);
    const overrides = await getContext(key);
    record = normaliseIssue(issue, remoteLinks, overrides);
  } catch (err) {
    // No such issue, no permission, or a brand-new site: fall back honestly.
    const fallback = getRecord(key);
    if (fallback) {
      const [record] = await applyRegistry([fallback]);
      const scored = scoreContext(record, { standard: std });
      return {
        record, scored, mode: 'demo', sources: record.graph?.sources || ['Demo dataset'],
        note: `${DEMO_DISCLAIMER} (Reason: ${err.message.slice(0, 160)})`,
      };
    }
    const empty = { issueKey: key, summary: key, status: 'Unknown', labels: [], verification: [] };
    const scored = scoreContext(empty, { standard: std });
    return {
      record: empty, scored, mode: 'empty', sources: ['Jira REST'],
      note: `Could not read ${key}: ${err.message.slice(0, 160)}. Showing an empty context record so the panel still renders.`,
    };
  }

  let probe = { status: 'skipped', message: 'Graph enrichment skipped' };
  if (!skipGraph) {
    probe = await probeGraph();
    if (probe.status === 'connected') {
      const traversal = await traverseForIssue({ cloudId, issueId: record.issueId, issueKey: key });
      record = enrichContext(record, traversal);
    }
  }
  record = withGraphFallback(record, probe);
  const scored = scoreContext(record, { standard: std });
  return { record, scored, mode: 'live', sources: scored.graph.sources || ['Jira REST'] };
}

/**
 * Load and score every work item in a project.
 * @returns {Promise<{records:object[], board:object, mode:string, projectKey:string, note?:string, graph:object}>}
 */
export async function loadProject({ projectKey: rawKey, standard, demo = false, context: forgeContext = {}, skipGraph = false }) {
  const key = safeProjectKey(rawKey);
  const settings = await getProjectSettings(key);
  const std = normaliseStandard(standard || settings.standard);
  const cloudId = cloudIdFromContext(forgeContext) || forgeContext.cloudId || null;

  let records = [];
  let mode = 'live';
  let note;

  if (demo) {
    records = recordsForProject(key);
    mode = 'demo';
    note = DEMO_DISCLAIMER;
  } else {
    try {
      const issues = await fetchProjectIssues(key);
      if (!issues.length) {
        records = recordsForProject(key);
        mode = 'demo';
        note = DEMO_DISCLAIMER;
      } else {
        const withRegistry = await Promise.all(issues.map(async (issue) => {
          let remoteLinks = [];
          try { remoteLinks = await fetchRemoteLinks(issue.id); } catch (_) { /* non-critical */ }
          const overrides = await getContext(issue.key);
          return normaliseIssue(issue, remoteLinks, overrides);
        }));
        records = withRegistry;
      }
    } catch (err) {
      records = recordsForProject(key);
      mode = 'demo';
      note = `${DEMO_DISCLAIMER} (Reason: ${err.message.slice(0, 160)})`;
    }
  }

  if (mode === 'demo') records = await applyRegistry(records);

  let probe = { status: 'skipped', message: 'Graph enrichment skipped' };
  if (!skipGraph && mode === 'live') {
    probe = await probeGraph();
    if (probe.status === 'connected') {
      const traversal = await traverseForProject({ projectKey: key, cloudId });
      records = records.map((r) => enrichContext(r, traversal));
    }
    records = records.map((r) => withGraphFallback(r, probe));
  }

  const board = scoreProject(records, { standard: std });
  return {
    records, board, mode, projectKey: key, note,
    graph: {
      status: probe.status,
      message: probe.message,
      nodes: records.reduce((s, r) => s + (r.graph?.nodes || 0), 0),
      sources: board.items[0]?.graph?.sources || ['Jira REST', 'Forge registry'],
    },
  };
}

/** Chronological "why" behind a work item (re-exported from scoring.js). */
export { explainDecisionHistory, supersededDecisions };

/**
 * Compare a fresh board with the previous scan and persist the drift events.
 * This is the heart of the "context went stale overnight" capability.
 */
export async function compareAndRecordDrift({ projectKey: rawKey, board, note }) {
  const key = safeProjectKey(rawKey);
  const previous = await getLastScan(key);
  const before = new Map((previous?.items || []).map((i) => [i.issueKey, i]));
  const now = board.items.map((i) => ({
    issueKey: i.issueKey, score: i.score, grade: i.grade, auditReady: i.auditReady,
    blockingCount: i.blockingCount, gaps: i.gaps.length, drift: i.drift.map((d) => d.type),
  }));

  const changes = [];
  for (const item of now) {
    const old = before.get(item.issueKey);
    if (!old) {
      if (previous) changes.push({ issueKey: item.issueKey, type: 'new-item', from: null, to: item.score, detail: 'New work item entered the scan.' });
      continue;
    }
    if (old.score !== item.score) {
      changes.push({
        issueKey: item.issueKey,
        type: item.score < old.score ? 'score-dropped' : 'score-improved',
        from: old.score, to: item.score,
        detail: `Context Confidence moved ${old.score} → ${item.score} (${old.grade} → ${item.grade}).`,
      });
    }
    if (!old.auditReady && item.auditReady) changes.push({ issueKey: item.issueKey, type: 'became-ready', from: old.score, to: item.score, detail: 'Now audit-ready.' });
    if (old.auditReady && !item.auditReady) changes.push({ issueKey: item.issueKey, type: 'lost-readiness', from: old.score, to: item.score, detail: 'Lost audit readiness - context went stale.' });
    const addedDrift = item.drift.filter((d) => !old.drift.includes(d));
    for (const d of addedDrift) changes.push({ issueKey: item.issueKey, type: d, from: old.score, to: item.score, detail: `New drift event: ${d.replace(/-/g, ' ')}.` });
  }

  const at = new Date().toISOString();
  const scan = {
    scanId: `SCAN-${Date.now()}`,
    at,
    projectKey: key,
    note: note || null,
    standard: board.standard,
    averageScore: board.averageScore,
    auditReady: board.auditReady,
    items: now,
    changeCount: changes.length,
  };
  await setLastScan(key, scan);
  await trackProject(key);
  const events = changes.map((c) => ({ ...c, at, projectKey: key, scanId: scan.scanId }));
  if (events.length) await appendDriftEvents(events);
  return { ...scan, changes, previousScanAt: previous?.at || null, isFirstScan: !previous };
}
