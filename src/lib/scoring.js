/**
 * Threadline - Context Confidence engine.
 *
 * Pure, dependency-free module. It is imported by:
 *   - the Forge resolvers (src/index.js)
 *   - the offline demo (static/threadline/src/fixtures.js)
 *   - the unit tests (tests/scoring.test.mjs)
 *
 * The engine never calls an Atlassian API. Callers normalise data into the
 * `ContextRecord` shape documented below and pass it in. That makes the score
 * deterministic, explainable and testable - essential for a regulated audience
 * that must be able to justify every number.
 *
 * @typedef {Object} ContextRecord
 * @property {string} issueKey
 * @property {string} [summary]
 * @property {string} [status]
 * @property {string} [updatedAt]           ISO timestamp of last change to the issue
 * @property {{displayName?:string, accountId?:string, active?:boolean}|null} [assignee]
 * @property {string[]} [labels]
 * @property {{id:string,title:string,url?:string,source?:string}|null} [requirement]
 * @property {{id:string,title:string,url?:string,decidedAt?:string,decidedBy?:string,
 *             supersededBy?:string|null,supersededAt?:string,rationale?:string}|null} [decision]
 * @property {{pr?:{url:string,title?:string},branch?:string,commit?:string,
 *             build?:{url:string,result?:string}}|null} [implementation]
 * @property {Array<{id:string,title:string,url?:string,type?:string,
 *             recordedAt?:string,result?:string}>} [verification]
 * @property {{id:string,title:string,url?:string,severity?:string,assessedAt?:string}|null} [risk]
 * @property {{approver?:string,accountId?:string,recordedAt?:string,
 *             statement?:string,active?:boolean}|null} [approval]
 * @property {Array<{author?:string,created?:string,body?:string}>} [comments]
 * @property {{id:string,title:string,url?:string}|null} [goal]
 * @property {{status:string,sources?:string[],nodes?:number,message?:string}} [graph]
 */

export const LINK_DEFS = [
  { id: 'requirement', label: 'Requirement', hint: 'What must be true, and where it is written' },
  { id: 'decision', label: 'Decision of record', hint: 'The authoritative why, with an owner and a date' },
  { id: 'implementation', label: 'Implementation', hint: 'Code, pull request, build and accountable owner' },
  { id: 'verification', label: 'Verification', hint: 'Evidence that is newer than the change it verifies' },
  { id: 'risk', label: 'Risk & impact', hint: 'Hazard, severity and impact assessment' },
  { id: 'approval', label: 'Approval', hint: 'Named, currently-active approver and a recorded statement' },
];

export const STANDARDS = {
  GENERIC: {
    label: 'Generic quality system',
    weights: { requirement: 15, decision: 20, implementation: 15, verification: 20, risk: 15, approval: 15 },
    riskLabel: 'Impact assessment',
  },
  ISO13485: {
    label: 'ISO 13485 - Medical devices',
    weights: { requirement: 14, decision: 18, implementation: 10, verification: 22, risk: 18, approval: 18 },
    riskLabel: 'Design risk (ISO 14971)',
  },
  IEC62304: {
    label: 'IEC 62304 - Medical device software',
    weights: { requirement: 14, decision: 16, implementation: 18, verification: 24, risk: 12, approval: 16 },
    riskLabel: 'Software risk control',
  },
  ISO26262: {
    label: 'ISO 26262 - Automotive functional safety',
    weights: { requirement: 14, decision: 18, implementation: 10, verification: 20, risk: 24, approval: 14 },
    riskLabel: 'ASIL / hazard analysis',
  },
  CFR21: {
    label: '21 CFR Part 11 - Electronic records',
    weights: { requirement: 14, decision: 18, implementation: 12, verification: 18, risk: 12, approval: 26 },
    riskLabel: 'Record impact assessment',
  },
};

export const STATUS_FACTOR = { verified: 1, weak: 0.5, stale: 0.15, missing: 0 };

const SEVERITY_RANK = { critical: 0, high: 1, medium: 2, low: 3 };

export function normaliseStandard(value) {
  const key = String(value || 'GENERIC').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (STANDARDS[key]) return key;
  if (key === 'ISO134852016' || key === 'ISO13485') return 'ISO13485';
  if (key === '21CFRPART11' || key === 'PART11' || key === 'CFR21PART11') return 'CFR21';
  return 'GENERIC';
}

function isIso(v) {
  return typeof v === 'string' && !Number.isNaN(Date.parse(v));
}

function newerThan(candidate, baseline) {
  if (!isIso(candidate)) return false;
  if (!isIso(baseline)) return true;
  return Date.parse(candidate) >= Date.parse(baseline);
}

function olderThan(candidate, baseline) {
  return isIso(candidate) && isIso(baseline) && Date.parse(candidate) < Date.parse(baseline);
}

function fmtDate(v) {
  if (!isIso(v)) return 'unknown date';
  return new Date(v).toISOString().slice(0, 10);
}

/**
 * Evaluate each of the six links against a normalised context record.
 * Returns link results with status, evidence and a human-readable rationale.
 */
function evaluateLinks(ctx, standard) {
  const cfg = STANDARDS[standard];
  const updatedAt = ctx.updatedAt;
  const labels = (ctx.labels || []).map((l) => String(l).toLowerCase());
  const out = [];

  // 1. Requirement -----------------------------------------------------------
  {
    const req = ctx.requirement;
    const mentioned = labels.some((l) => /^(req|requirement|sr-|srs-|prd)/.test(l)) ||
      (ctx.comments || []).some((c) => /requirement|specification|shall /i.test(c.body || ''));
    let status = 'missing';
    let evidence = req?.url || null;
    let detail;
    let fix;
    if (req && req.id) {
      status = 'verified';
      detail = `Linked requirement ${req.title || req.id}${req.source ? ` from ${req.source}` : ''}.`;
    } else if (mentioned) {
      status = 'weak';
      detail = 'A requirement is mentioned in a label or comment but no requirement object is linked.';
      fix = 'Link the requirement record to this work item so it can be traced by an auditor.';
    } else {
      detail = 'No requirement is linked to this work item.';
      fix = 'Add the originating requirement (Confluence specification, DOORS item or equivalent) as a linked object.';
    }
    out.push({ id: 'requirement', label: LINK_DEFS[0].label, hint: LINK_DEFS[0].hint, weight: cfg.weights.requirement, status, evidence, detail, fix: fix || null });
  }

  // 2. Decision of record ---------------------------------------------------
  {
    const dec = ctx.decision;
    let status = 'missing';
    let detail;
    let fix;
    let evidence = dec?.url || null;
    if (!dec || !dec.id) {
      detail = 'There is no decision of record for this work item.';
      fix = 'Record the authoritative decision document and the person who made it.';
    } else if (dec.supersededBy) {
      status = 'stale';
      detail = `Decision ${dec.title || dec.id} was superseded by ${dec.supersededBy} on ${fmtDate(dec.supersededAt)}. Work may still be executing the old rule.`;
      fix = `Re-review this item against ${dec.supersededBy} and re-record the decision of record.`;
    } else if (!dec.decidedBy || !isIso(dec.decidedAt)) {
      status = 'weak';
      detail = `Decision ${dec.title || dec.id} exists but is missing ${!dec.decidedBy ? 'an owner' : 'a decision date'}.`;
      fix = 'Capture the decision maker and date so the record is attributable.';
    } else {
      status = 'verified';
      detail = `${dec.title || dec.id} decided by ${dec.decidedBy} on ${fmtDate(dec.decidedAt)}.`;
    }
    out.push({ id: 'decision', label: LINK_DEFS[1].label, hint: LINK_DEFS[1].hint, weight: cfg.weights.decision, status, evidence, detail, fix: fix || null });
  }

  // 3. Implementation -------------------------------------------------------
  {
    const impl = ctx.implementation || {};
    const hasCode = Boolean(impl.pr?.url || impl.commit || impl.branch || impl.build?.url);
    const hasOwner = Boolean(ctx.assignee?.displayName || ctx.assignee?.accountId);
    let status = 'missing';
    let detail;
    let fix;
    let evidence = impl.pr?.url || impl.build?.url || null;
    if (hasCode && hasOwner) {
      status = 'verified';
      detail = `${impl.pr?.title || 'Implementation'} is connected to ${ctx.assignee?.displayName || 'an accountable owner'}.`;
    } else if (hasCode || hasOwner) {
      status = 'weak';
      detail = hasCode
        ? 'Implementation artefacts are linked, but no accountable owner is assigned.'
        : 'An owner is assigned, but no implementation artefact (PR, commit or build) is linked.';
      fix = hasCode ? 'Assign an accountable owner to this work item.' : 'Link the pull request or build that implements this work.';
    } else {
      detail = 'Neither an implementation artefact nor an accountable owner is recorded.';
      fix = 'Link the pull request and assign an owner before verification.';
    }
    out.push({ id: 'implementation', label: LINK_DEFS[2].label, hint: LINK_DEFS[2].hint, weight: cfg.weights.implementation, status, evidence, detail, fix: fix || null });
  }

  // 4. Verification ---------------------------------------------------------
  {
    const evidence = Array.isArray(ctx.verification) ? ctx.verification : [];
    const latest = [...evidence].sort((a, b) => (Date.parse(b.recordedAt || 0) || 0) - (Date.parse(a.recordedAt || 0) || 0))[0];
    let status = 'missing';
    let detail;
    let fix;
    let url = latest?.url || null;
    if (!latest) {
      detail = 'No verification evidence is attached.';
      fix = 'Attach the test run, validation report or signed verification record.';
    } else if (olderThan(latest.recordedAt, updatedAt)) {
      status = 'stale';
      detail = `Verification ${latest.title || latest.id} was recorded on ${fmtDate(latest.recordedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = 'Re-run verification against the current implementation and attach the new result.';
    } else if (latest.result && !/^(pass|passed|success|approved|ok)$/i.test(latest.result)) {
      status = 'weak';
      detail = `Verification ${latest.title || latest.id} is current but reports result "${latest.result}".`;
      fix = 'Resolve the failing verification and attach a passing result.';
    } else if (!isIso(latest.recordedAt)) {
      status = 'weak';
      detail = `Verification ${latest.title || latest.id} has no reliable timestamp, so freshness cannot be proven.`;
      fix = 'Record the verification with an explicit timestamp.';
    } else {
      status = 'verified';
      detail = `${latest.title || latest.id} recorded ${fmtDate(latest.recordedAt)} (${latest.result || 'pass'}), after the last change.`;
    }
    out.push({ id: 'verification', label: LINK_DEFS[3].label, hint: LINK_DEFS[3].hint, weight: cfg.weights.verification, status, evidence: url, detail, fix: fix || null, count: evidence.length });
  }

  // 5. Risk & impact --------------------------------------------------------
  {
    const risk = ctx.risk;
    let status = 'missing';
    let detail;
    let fix;
    if (!risk || !risk.id) {
      detail = `No ${cfg.riskLabel.toLowerCase()} is linked.`;
      fix = `Link the ${cfg.riskLabel.toLowerCase()} and record its severity.`;
    } else if (olderThan(risk.assessedAt, updatedAt)) {
      status = 'stale';
      detail = `${risk.title || risk.id} was assessed on ${fmtDate(risk.assessedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = 'Re-assess the risk against the current implementation.';
    } else if (!risk.severity) {
      status = 'weak';
      detail = `${risk.title || risk.id} is linked but has no severity rating.`;
      fix = 'Record the severity / ASIL / risk class so the item can be prioritised.';
    } else {
      status = 'verified';
      detail = `${risk.title || risk.id} (${risk.severity}) assessed ${fmtDate(risk.assessedAt)}.`;
    }
    out.push({ id: 'risk', label: cfg.riskLabel, hint: LINK_DEFS[4].hint, weight: cfg.weights.risk, status, evidence: risk?.url || null, detail, fix: fix || null });
  }

  // 6. Approval -------------------------------------------------------------
  {
    const app = ctx.approval;
    let status = 'missing';
    let detail;
    let fix;
    if (!app || !app.approver) {
      detail = 'No named approval is recorded.';
      fix = 'Capture the approver and the exact statement that was approved.';
    } else if (app.active === false) {
      status = 'stale';
      detail = `Approver ${app.approver} is no longer active on the team; the approval may no longer be attributable.`;
      fix = 'Obtain a fresh approval from a currently active approver.';
    } else if (olderThan(app.recordedAt, updatedAt)) {
      status = 'stale';
      detail = `Approval by ${app.approver} was recorded on ${fmtDate(app.recordedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = 'Re-approve the current revision of the work item.';
    } else if (!app.statement) {
      status = 'weak';
      detail = `Approval by ${app.approver} has no recorded scope or statement.`;
      fix = 'Record exactly what was approved (revision, scope, date).';
    } else {
      status = 'verified';
      detail = `Approved by ${app.approver} on ${fmtDate(app.recordedAt)}: ${app.statement}.`;
    }
    out.push({ id: 'approval', label: LINK_DEFS[5].label, hint: LINK_DEFS[5].hint, weight: cfg.weights.approval, status, evidence: null, detail, fix: fix || null });
  }

  return out;
}

function buildGaps(links, ctx) {
  const severityFor = (id, status) => {
    if (status === 'stale') return id === 'decision' || id === 'approval' ? 'critical' : 'high';
    if (status === 'missing') return ['decision', 'verification', 'approval'].includes(id) ? 'high' : 'medium';
    return 'low';
  };
  const ownerFor = (id) => ({
    requirement: 'Product owner',
    decision: 'System architect / decision maker',
    implementation: 'Assigned engineer',
    verification: 'Verification & validation lead',
    risk: 'Risk / safety engineer',
    approval: 'Quality approver',
  })[id];

  return links
    .filter((l) => l.status !== 'verified')
    .map((l) => ({
      linkId: l.id,
      linkLabel: l.label,
      status: l.status,
      severity: severityFor(l.id, l.status),
      message: l.detail,
      fix: l.fix,
      owner: ownerFor(l.id),
    }))
    .sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
}

function buildDrift(ctx, links) {
  const events = [];
  const d = ctx.decision;
  if (d?.supersededBy) {
    events.push({ type: 'superseded-decision', at: d.supersededAt || null, detail: `${d.title || d.id} superseded by ${d.supersededBy}.` });
  }
  const staleVerif = links.find((l) => l.id === 'verification' && l.status === 'stale');
  if (staleVerif) {
    events.push({ type: 'stale-evidence', at: ctx.updatedAt || null, detail: staleVerif.detail });
  }
  const staleApproval = links.find((l) => l.id === 'approval' && l.status === 'stale');
  if (staleApproval) {
    events.push({ type: 'stale-approval', at: ctx.updatedAt || null, detail: staleApproval.detail });
  }
  if (!ctx.assignee && !['Done', 'Closed', 'Resolved'].includes(ctx.status)) {
    events.push({ type: 'unowned-work', at: ctx.updatedAt || null, detail: 'Active work item has no accountable owner.' });
  }
  return events;
}

/**
 * Compute the Context Confidence Score for one work item.
 *
 * @param {ContextRecord} ctx normalised context record
 * @param {{standard?:string, now?:string}} [options]
 */
export function scoreContext(ctx, options = {}) {
  if (!ctx || !ctx.issueKey) throw new Error('scoreContext: ctx.issueKey is required');
  const standard = normaliseStandard(options.standard);
  const links = evaluateLinks(ctx, standard);
  let raw = 0;
  for (const link of links) raw += link.weight * STATUS_FACTOR[link.status];

  const penalties = [];
  const applyPenalty = (condition, points, type, detail) => {
    if (condition) {
      raw -= points;
      penalties.push({ type, points, detail });
    }
  };
  applyPenalty(Boolean(ctx.decision?.supersededBy), 8, 'superseded-decision', 'Work is still justified by a superseded decision.');
  applyPenalty(Boolean(ctx.approval?.active === false), 4, 'inactive-approver', 'Approver is no longer active.');
  applyPenalty(!ctx.goal?.id, 2, 'no-goal-link', 'Work item is not connected to a team goal or objective.');

  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const grade = score >= 85 ? 'A' : score >= 70 ? 'B' : score >= 50 ? 'C' : 'D';
  const gaps = buildGaps(links, ctx);
  const drift = buildDrift(ctx, links);
  // In a regulated workflow a high score is NOT the same as audit readiness.
  // Any stale evidence, or any missing/weak decision, verification or approval
  // link blocks readiness even when the numeric score is still an A.
  const criticalLinks = ['decision', 'verification', 'approval'];
  const blocking = gaps.filter((g) =>
    g.severity === 'critical' ||
    g.status === 'stale' ||
    ((g.status === 'missing' || g.status === 'weak') && criticalLinks.includes(g.linkId)));

  return {
    issueKey: ctx.issueKey,
    summary: ctx.summary || ctx.issueKey,
    status: ctx.status || 'Unknown',
    standard,
    standardLabel: STANDARDS[standard].label,
    score,
    grade,
    auditReady: score >= 85 && blocking.length === 0,
    links,
    gaps,
    drift,
    penalties,
    blockingCount: blocking.length,
    assessedAt: options.now || new Date().toISOString(),
    goal: ctx.goal || null,
    graph: ctx.graph || { status: 'unknown', sources: [], nodes: 0 },
    evidenceCount: Array.isArray(ctx.verification) ? ctx.verification.length : 0,
  };
}

/** Score a list of context records and produce board-level aggregates. */
export function scoreProject(records, options = {}) {
  const standard = normaliseStandard(options.standard);
  const items = records.map((r) => scoreContext(r, options));
  const total = items.length;
  const ready = items.filter((i) => i.auditReady).length;
  const avg = total ? Math.round(items.reduce((s, i) => s + i.score, 0) / total) : 0;
  const gaps = items.reduce((s, i) => s + i.gaps.length, 0);
  const drift = items.reduce((s, i) => s + i.drift.length, 0);
  const distribution = { A: 0, B: 0, C: 0, D: 0 };
  items.forEach((i) => { distribution[i.grade] += 1; });
  return {
    standard,
    standardLabel: STANDARDS[standard].label,
    total,
    auditReady: ready,
    auditReadyPct: total ? Math.round((ready / total) * 100) : 0,
    averageScore: avg,
    openGaps: gaps,
    driftEvents: drift,
    distribution,
    items: items.sort((a, b) => a.score - b.score),
    generatedAt: options.now || new Date().toISOString(),
  };
}

/** Build the audit-ready traceability matrix. */
export function traceabilityMatrix(items, options = {}) {
  const standard = normaliseStandard(options.standard);
  const columns = [
    'Issue key', 'Summary', 'Status', 'Score', 'Grade', 'Audit ready',
    'Requirement', 'Decision of record', 'Implementation', 'Verification',
    STANDARDS[standard].riskLabel, 'Approval', 'Open gaps', 'Standard',
  ];
  const rows = items.map((item) => {
    const byId = Object.fromEntries(item.links.map((l) => [l.id, l]));
    const cell = (id) => {
      const l = byId[id];
      if (!l) return '';
      return `${l.status.toUpperCase()}${l.evidence ? ` | ${l.evidence}` : ''}`;
    };
    return [
      item.issueKey, item.summary, item.status, item.score, item.grade,
      item.auditReady ? 'YES' : 'NO',
      cell('requirement'), cell('decision'), cell('implementation'), cell('verification'),
      cell('risk'), cell('approval'), item.gaps.length, standard,
    ];
  });
  const csv = [columns, ...rows]
    .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  return { columns, rows, csv, standard };
}

/** Assemble a complete, timestamped audit pack.
 *  @param {ContextRecord[]} records raw normalised context records
 */
export function buildAuditPack(records, options = {}) {
  const standard = normaliseStandard(options.standard);
  const board = scoreProject(records, options);
  const matrix = traceabilityMatrix(board.items, { standard });
  const blocking = board.items
    .filter((i) => i.blockingCount > 0)
    .map((i) => ({
      issueKey: i.issueKey,
      score: i.score,
      gaps: i.gaps.filter((g) => g.severity !== 'low').map((g) => ({ link: g.linkLabel, status: g.status, severity: g.severity, fix: g.fix })),
      owner: i.gaps[0]?.owner || 'Unassigned',
    }));
  return {
    title: `Threadline audit pack - ${options.projectKey || 'project'} - ${standard}`,
    standard,
    standardLabel: STANDARDS[standard].label,
    generatedAt: board.generatedAt,
    scope: `All work items scanned in ${options.projectKey || 'the requested project'}`,
    executiveSummary: {
      itemsScanned: board.total,
      auditReady: board.auditReady,
      auditReadyPct: board.auditReadyPct,
      averageContextConfidence: board.averageScore,
      openGaps: board.openGaps,
      driftEvents: board.driftEvents,
      blockingItems: blocking.length,
    },
    coverage: board.distribution,
    matrix,
    blocking,
    driftRegister: board.items.flatMap((i) => i.drift.map((d) => ({ issueKey: i.issueKey, ...d }))),
    disclaimer: 'Evidence assembled from linked sources. This pack is not a certification, a legal sign-off, or a regulated electronic signature.',
  };
}

/**
 * Chronological "why" behind a work item, from requirement to approval.
 * Pure: operates only on a normalised ContextRecord. Shared by the Forge
 * backend (src/lib/context.js) and the offline demo bundle.
 */
export function explainDecisionHistory(record) {
  const timeline = [];
  if (record.createdAt) timeline.push({ at: record.createdAt, type: 'created', title: `${record.issueKey} created`, detail: record.summary });
  if (record.requirement?.id) {
    timeline.push({ at: record.createdAt || null, type: 'requirement', title: `Requirement ${record.requirement.id}`, detail: record.requirement.title || record.requirement.id, url: record.requirement.url || null });
  }
  if (record.decision?.id) {
    timeline.push({
      at: record.decision.decidedAt || null,
      type: 'decision',
      title: record.decision.title || record.decision.id,
      detail: record.decision.rationale || `Decided by ${record.decision.decidedBy || 'an unrecorded owner'}.`,
      by: record.decision.decidedBy || null,
      url: record.decision.url || null,
      supersededBy: record.decision.supersededBy || null,
    });
  }
  if (record.decision?.supersededBy) {
    timeline.push({
      at: record.decision.supersededAt || null,
      type: 'superseded',
      title: `${record.decision.id} superseded by ${record.decision.supersededBy}`,
      detail: 'The authoritative rationale changed. Work executed against the old decision must be re-reviewed.',
      severity: 'critical',
    });
  }
  if (record.implementation?.pr?.url) {
    timeline.push({ at: null, type: 'implementation', title: 'Implementation linked', detail: record.implementation.pr.title || record.implementation.pr.url, url: record.implementation.pr.url });
  }
  for (const ev of record.verification || []) {
    timeline.push({ at: ev.recordedAt || null, type: 'verification', title: ev.title || ev.id, detail: `Result: ${ev.result || 'unrecorded'}`, url: ev.url || null, severity: /fail|error/i.test(ev.result || '') ? 'high' : undefined });
  }
  if (record.risk?.id) {
    timeline.push({ at: record.risk.assessedAt || null, type: 'risk', title: record.risk.title || record.risk.id, detail: `Severity: ${record.risk.severity || 'unrated'}`, url: record.risk.url || null });
  }
  if (record.approval?.approver) {
    timeline.push({ at: record.approval.recordedAt || null, type: 'approval', title: `Approved by ${record.approval.approver}`, detail: record.approval.statement || 'No approval statement recorded.', active: record.approval.active !== false });
  }
  for (const c of record.comments || []) {
    timeline.push({ at: c.created || null, type: 'comment', title: c.author || 'Comment', detail: c.body || '' });
  }
  if (record.updatedAt) timeline.push({ at: record.updatedAt, type: 'change', title: 'Last issue change', detail: 'Evidence older than this timestamp is stale.' });

  timeline.sort((a, b) => (Date.parse(a.at || 0) || 0) - (Date.parse(b.at || 0) || 0));
  return {
    issueKey: record.issueKey,
    summary: record.summary,
    requirement: record.requirement || null,
    decision: record.decision || null,
    superseded: Boolean(record.decision?.supersededBy),
    goal: record.goal || null,
    timeline,
    narrative: buildNarrative(record),
  };
}

function buildNarrative(record) {
  const parts = [];
  if (record.requirement?.id) parts.push(`${record.issueKey} implements ${record.requirement.id}${record.requirement.title ? ` (${record.requirement.title})` : ''}.`);
  else parts.push(`${record.issueKey} has no linked requirement, so its purpose cannot be traced.`);
  if (record.decision?.id) {
    parts.push(`The recorded justification was ${record.decision.title || record.decision.id}${record.decision.decidedBy ? `, decided by ${record.decision.decidedBy}` : ''}${record.decision.decidedAt ? ` on ${record.decision.decidedAt.slice(0, 10)}` : ''}.`);
    if (record.decision.rationale) parts.push(record.decision.rationale);
    if (record.decision.supersededBy) parts.push(`IMPORTANT: that decision was superseded by ${record.decision.supersededBy}; work may still be executing the old rule.`);
  } else {
    parts.push('There is no decision of record, so the "why" behind this work is undocumented.');
  }
  if (record.verification?.length) parts.push(`Verification on file: ${record.verification.map((v) => v.id || v.title).join(', ')}.`);
  else parts.push('No verification evidence is attached.');
  return parts.join(' ');
}

/** Work items still executing against a superseded decision. */
export function supersededDecisions(records) {
  return records
    .filter((r) => r.decision?.supersededBy)
    .map((r) => ({
      issueKey: r.issueKey,
      summary: r.summary,
      decision: r.decision.id,
      decisionTitle: r.decision.title || r.decision.id,
      supersededBy: r.decision.supersededBy,
      supersededAt: r.decision.supersededAt || null,
      decidedBy: r.decision.decidedBy || null,
      severity: 'critical',
      recommendedAction: `Re-review ${r.issueKey} against ${r.decision.supersededBy}, re-run verification and re-record the decision of record.`,
    }));
}
