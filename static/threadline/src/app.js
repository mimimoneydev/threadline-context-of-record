/**
 * Threadline Custom UI entry point.
 *
 * This single bundle powers BOTH Forge modules that reference `resource: main`:
 *   - jira:issuePanel  -> renders the per-work-item Context Confidence view
 *   - jira:projectPage -> renders the project-wide Evidence Board
 *
 * It runs inside the Forge Custom UI iframe (via @forge/bridge) AND as a
 * standalone page (the offline demo / demo server), where it falls back to an
 * in-browser resolver so the exact same interface can be screenshotted, tested
 * and shown in the submission video without a live Atlassian tenant.
 */
import { buildDemoApi } from './demo-api.js';

let ENV = null;
let BRIDGE = null;
let STANDARD = 'IEC62304';

const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* -------------------------------------------------------------------------- */
/* Bootstrap                                                                  */
/* -------------------------------------------------------------------------- */
/**
 * Import @forge/bridge lazily. In a real Forge Custom UI iframe the bridge
 * resolves immediately; outside Forge (offline demo / local QA) it throws at
 * module-evaluation time, which would otherwise kill the whole bundle. By
 * importing it inside an async function we can catch that and fall back to the
 * in-browser demo resolver.
 */
async function loadBridge() {
  const mod = await Promise.race([
    import('@forge/bridge'),
    new Promise((_, reject) => setTimeout(() => reject(new Error('bridge load timed out')), 1200)),
  ]);
  if (!mod?.view?.getContext || typeof mod?.invoke !== 'function') {
    throw new Error('bridge unavailable');
  }
  return mod;
}

async function getForgeContext() {
  return Promise.race([
    BRIDGE.view.getContext(),
    new Promise((_, reject) => setTimeout(() => reject(new Error('Forge context timed out')), 800)),
  ]);
}

async function init() {
  const pill = $('#mode-pill');
  let env;
  try {
    BRIDGE = await loadBridge();
    const ctx = await getForgeContext();
    const ext = ctx?.extension || {};
    const issueKey = ext.issue?.key || ext.issueKey || null;
    const projectKey = ext.project?.key || ext.projectKey || null;
    env = {
      mode: issueKey ? 'issue' : 'project',
      issueKey,
      projectKey: projectKey || (issueKey ? issueKey.split('-')[0] : 'MED'),
      isDemo: false,
      invoke: BRIDGE.invoke,
    };
    pill.textContent = issueKey ? `issue ${issueKey}` : 'live project';
    pill.className = 'pill pill-live';
  } catch (e) {
    const demo = buildDemoApi();
    env = demo;
    pill.textContent = 'demo dataset';
    pill.className = 'pill pill-demo';
  }
  ENV = env;

  // Optional URL overrides for QA and the demo video:
  //   ?view=board                 -> project Evidence Board
  //   ?view=issue&issue=MED-142   -> a specific work item
  // In Forge these are ignored (the extension context wins).
  try {
    if (env.isDemo) {
      const q = new URLSearchParams(window.location.search);
      const wanted = q.get('view');
      if (wanted === 'board') { env.issueKey = null; env.mode = 'project'; }
      if (wanted === 'issue') {
        env.issueKey = (q.get('issue') || env.issueKey || 'MED-142').toUpperCase();
        env.mode = 'issue';
      }
      if (q.get('project')) env.projectKey = q.get('project').toUpperCase();
    }
  } catch (_) { /* URL API unavailable: keep defaults */ }

  const view = $('#view');
  if (env.issueKey) renderIssuePanel(view, env.issueKey);
  else renderBoard(view, env.projectKey);
}

async function safeInvoke(fn, payload) {
  try { return await ENV.invoke(fn, payload); } catch (e) { return null; }
}

/* -------------------------------------------------------------------------- */
/* API convenience layer                                                      */
/* -------------------------------------------------------------------------- */
const api = {
  score: (k) => ENV.invoke('getIssueContext', { issueKey: k, standard: STANDARD }),
  board: (k) => ENV.invoke('getBoard', { projectKey: k, standard: STANDARD }),
  history: (k) => ENV.invoke('getDecisionHistory', { issueKey: k, standard: STANDARD }),
  trace: (k) => ENV.invoke('getTraceability', { projectKey: k, standard: STANDARD, format: 'json' }),
  audit: (k) => ENV.invoke('getAuditPack', { projectKey: k, standard: STANDARD }),
  superseded: (k) => ENV.invoke('getSuperseded', { projectKey: k, standard: STANDARD }),
  drift: () => ENV.invoke('getDriftTimeline', { limit: 50 }),
  diagnostics: (k) => ENV.invoke('getDiagnostics', { projectKey: k }),
  transcript: () => ENV.invoke('getAgentTranscript', {}),
  runScan: (k) => ENV.invoke('runScan', { projectKey: k }),
  recordDecision: (k, p) => ENV.invoke('recordDecision', { issueKey: k, ...p }),
  recordEvidence: (k, p) => ENV.invoke('recordEvidence', { issueKey: k, ...p }),
  recordApproval: (k, p) => ENV.invoke('recordApproval', { issueKey: k, ...p }),
  setStandard: (k, s) => ENV.invoke('setStandard', { projectKey: k, standard: s }),
};

/* -------------------------------------------------------------------------- */
/* Reusable visual fragments                                                  */
/* -------------------------------------------------------------------------- */
function ring(score, grade) {
  const r = 56;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const color = score >= 85 ? 'var(--green)' : score >= 70 ? 'var(--accent)' : score >= 50 ? 'var(--amber)' : 'var(--red)';
  return `<div class="ring"><svg width="132" height="132">
    <circle cx="66" cy="66" r="${r}" stroke="var(--border)" stroke-width="10" fill="none"></circle>
    <circle cx="66" cy="66" r="${r}" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - pct)).toFixed(1)}"></circle>
  </svg><div class="ring-num"><div class="ring-score">${score}</div><div class="ring-grade">${esc(grade)} / 100</div></div></div>`;
}

function statusClass(status) {
  return { verified: 's-verified', weak: 's-weak', stale: 's-stale', missing: 's-missing' }[status] || 's-missing';
}
function dotClass(status) {
  return { verified: 'dot-verified', weak: 'dot-weak', stale: 'dot-stale', missing: 'dot-missing' }[status] || 'dot-missing';
}

function chainHTML(links) {
  return `<div class="chain">${links.map((l) => `
    <div class="chain-link">
      <span class="dot ${dotClass(l.status)}"></span>
      <div>
        <div class="link-label">${esc(l.label)}</div>
        <div class="link-detail">${esc(l.detail)}</div>
        ${l.fix ? `<div class="link-fix">Fix: ${esc(l.fix)}</div>` : ''}
      </div>
      <span class="link-status ${statusClass(l.status)}">${esc(l.status)}</span>
    </div>`).join('')}</div>`;
}

/* -------------------------------------------------------------------------- */
/* Issue panel                                                                */
/* -------------------------------------------------------------------------- */
async function renderIssuePanel(view, issueKey) {
  view.innerHTML = `<div class="skeleton">Scoring ${esc(issueKey)}…</div>`;
  const res = await api.score(issueKey);
  if (!res?.success) { view.innerHTML = `<div class="card"><div class="notice notice-warn">${esc(res?.summary || 'Could not load this work item.')}</div></div>`; return; }
  const { scored, record, mode, note } = res;
  const ready = scored.auditReady;
  view.innerHTML = `
    <div class="card">
      <div class="issue-head">
        <div>
          <div class="issue-key">${esc(issueKey)}</div>
          <div class="issue-summary">${esc(scored.summary)}</div>
          <div class="issue-status">${esc(scored.status)} · ${esc(scored.standardLabel)}</div>
        </div>
        ${ready ? '<span class="badge badge-ready">✓ Audit-ready</span>' : `<span class="badge badge-block">✕ ${scored.blockingCount} blocking gap(s)</span>`}
      </div>
    </div>
    <div class="card">
      <div class="score-wrap">
        ${ring(scored.score, scored.grade)}
        <div class="score-meta">
          <div class="row"><span class="k">Context Confidence</span><span class="v">${scored.score}/100 (grade ${esc(scored.grade)})</span></div>
          <div class="row"><span class="k">Audit ready</span><span class="v">${ready ? 'Yes' : 'No'}</span></div>
          <div class="row"><span class="k">Open gaps</span><span class="v">${scored.gaps.length}</span></div>
          <div class="row"><span class="k">Evidence sources</span><span class="v">${(scored.graph?.sources || []).join(', ')}</span></div>
          ${scored.penalties?.length ? `<div class="row"><span class="k">Penalties</span><span class="v">${scored.penalties.map((p) => `${p.type} −${p.points}`).join(', ')}</span></div>` : ''}
        </div>
      </div>
    </div>
    <div class="card">
      <h3 class="card-title">The six links of context</h3>
      ${chainHTML(scored.links)}
    </div>
    ${scored.gaps.length ? `<div class="card">
      <h3 class="card-title">Priority gaps</h3>
      ${scored.gaps.map((g) => `<div class="chain-link"><span class="dot dot-missing"></span><div>
        <div class="link-label">${esc(g.linkLabel)} <span class="tag">${esc(g.severity)}</span></div>
        <div class="link-detail">${esc(g.message)}</div>
        ${g.fix ? `<div class="link-fix">Fix: ${esc(g.fix)} (owner: ${esc(g.owner)})</div>` : ''}
      </div></div>`).join('')}
    </div>` : ''}
    <div class="card">
      <div class="btn-row">
        <button class="btn btn-primary" data-act="explain" data-key="${esc(issueKey)}">Explain the why</button>
        <button class="btn" data-act="decision" data-key="${esc(issueKey)}">Record decision of record</button>
        <button class="btn" data-act="evidence" data-key="${esc(issueKey)}">Record verification</button>
        <button class="btn" data-act="approval" data-key="${esc(issueKey)}">Record approval</button>
      </div>
      <div id="issue-detail" class="mt-14"></div>
    </div>
    ${note ? `<div class="notice notice-info">${esc(note)}</div>` : ''}
  `;

  view.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => onIssueAction(b.dataset.act, b.dataset.key)));
}

async function onIssueAction(act, issueKey) {
  const detail = $('#issue-detail');
  if (act === 'explain') {
    const res = await api.history(issueKey);
    if (!res?.success) { detail.innerHTML = `<div class="notice notice-warn">${esc(res?.summary || 'No history.')}</div>`; return; }
    const h = res.history;
    detail.innerHTML = `<div class="card"><h3 class="card-title">Why ${esc(issueKey)} exists (decision history)</h3>
      <div class="tl">${h.timeline.map((t) => `<div class="tl-item ${t.severity === 'critical' ? 'crit' : ''}">
        <div class="tl-time">${t.at ? esc(t.at.slice(0, 10)) : '—'}</div>
        <div class="tl-title">${esc(t.title)}</div>
        <div class="tl-detail">${esc(t.detail)}</div>
      </div>`).join('')}</div>
      ${h.superseded ? '<div class="notice notice-warn">A decision of record was superseded. Re-review this item before the next audit.</div>' : ''}
    </div>`;
    return;
  }
  if (act === 'decision') {
    openModal('Record decision of record', [
      { name: 'sourceUrl', label: 'Decision URL', placeholder: 'https://…/DEC-114' },
      { name: 'decidedBy', label: 'Decision maker', placeholder: 'Dr. Priya Raghunathan' },
      { name: 'rationale', label: 'Rationale', type: 'textarea', placeholder: 'Why this decision was made' },
    ], async (vals) => {
      const r = await api.recordDecision(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || 'Saved.')}</div>`;
      renderIssuePanel($('#view'), issueKey);
    });
    return;
  }
  if (act === 'evidence') {
    openModal('Record verification evidence', [
      { name: 'evidenceUrl', label: 'Evidence URL', placeholder: 'https://ci…/runs/VAL-310' },
      { name: 'evidenceType', label: 'Type', placeholder: 'validation / unit-test / build' },
      { name: 'summary', label: 'Summary', placeholder: 'Occlusion bench test passed' },
    ], async (vals) => {
      const r = await api.recordEvidence(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || 'Saved.')}</div>`;
      renderIssuePanel($('#view'), issueKey);
    });
    return;
  }
  if (act === 'approval') {
    openModal('Record approval', [
      { name: 'approver', label: 'Approver', placeholder: 'Hannah Wu' },
      { name: 'statement', label: 'Statement', type: 'textarea', placeholder: 'Approved rev C verification report' },
    ], async (vals) => {
      const r = await api.recordApproval(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || 'Saved.')}</div>`;
      renderIssuePanel($('#view'), issueKey);
    });
  }
}

/* -------------------------------------------------------------------------- */
/* Project evidence board                                                     */
/* -------------------------------------------------------------------------- */
const TABS = ['board', 'traceability', 'drift', 'audit', 'diagnostics', 'agent'];
let activeTab = 'board';

async function renderBoard(view, projectKey) {
  view.innerHTML = `<div class="skeleton">Loading evidence board for ${esc(projectKey)}…</div>`;
  const res = await api.board(projectKey);
  if (!res?.success) { view.innerHTML = `<div class="card"><div class="notice notice-warn">${esc(res?.summary || 'Could not load the board.')}</div></div>`; return; }
  const b = res.board;
  ENV._graph = res.graph;
  view.innerHTML = `
    <div class="card">
      <div class="issue-head">
        <div>
          <div class="issue-key">${esc(projectKey)}</div>
          <div class="issue-summary">Evidence Board · ${esc(res.graph?.sources?.join(', ') || 'Jira REST')}</div>
        </div>
        <select id="std-select" class="btn btn-compact">
          ${['GENERIC', 'ISO13485', 'IEC62304', 'ISO26262', 'CFR21'].map((s) => `<option value="${s}" ${s === b.standard ? 'selected' : ''}>${s}</option>`).join('')}
        </select>
        <button class="btn btn-primary" id="scan-btn">Run drift scan</button>
      </div>
    </div>
    <div class="card">
      <div class="stats">
        <div class="stat"><div class="stat-num">${b.averageScore}</div><div class="stat-label">Avg confidence</div></div>
        <div class="stat"><div class="stat-num">${b.auditReady}/${b.total}</div><div class="stat-label">Audit-ready</div></div>
        <div class="stat"><div class="stat-num">${b.openGaps}</div><div class="stat-label">Open gaps</div></div>
        <div class="stat"><div class="stat-num">${b.driftEvents}</div><div class="stat-label">Drift events</div></div>
      </div>
      <div class="dist">
        ${['A', 'B', 'C', 'D'].map((g) => `<div class="dist-cell d-${g}">${g}: ${b.distribution[g]}</div>`).join('')}
      </div>
    </div>
    <div class="tabs">${TABS.map((t) => `<div class="tab ${t === activeTab ? 'active' : ''}" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)}</div>`).join('')}</div>
    <div id="tab-body"></div>
    ${res.note ? `<div class="notice notice-info">${esc(res.note)}</div>` : ''}
  `;
  $('#std-select').addEventListener('change', async (e) => {
    STANDARD = e.target.value;
    await api.setStandard(projectKey, STANDARD);
    renderBoard(view, projectKey);
  });
  $('#scan-btn').addEventListener('click', async () => {
    const r = await api.runScan(projectKey);
    const c = r.totalChanges ?? (r.scans?.[0]?.changeCount ?? 0);
    const body = $('#tab-body');
    body.innerHTML = `<div class="notice notice-info">Drift scan complete: ${c} change(s) across ${r.scans?.length || 0} project(s).</div>`;
    activeTab = 'drift'; renderTabBody(view, projectKey);
    $('.tabs').querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.tab === activeTab));
  });
  view.querySelectorAll('.tab').forEach((t) => t.addEventListener('click', () => { activeTab = t.dataset.tab; view.querySelectorAll('.tab').forEach((x) => x.classList.toggle('active', x === t)); renderTabBody(view, projectKey); }));
  renderTabBody(view, projectKey);
}

async function renderTabBody(view, projectKey) {
  const body = $('#tab-body');
  if (!body) return;
  body.innerHTML = `<div class="skeleton">Loading…</div>`;
  if (activeTab === 'board') {
    const res = await api.board(projectKey);
    const b = res.board;
    body.innerHTML = `<div class="card"><table class="table"><thead><tr>
      <th>Issue</th><th>Summary</th><th>Score</th><th>Grade</th><th>Audit-ready</th><th>Blocking</th><th>Action</th>
    </tr></thead><tbody>${b.items.map((i) => `<tr>
      <td>${esc(i.issueKey)}</td><td>${esc(i.summary)}</td><td>${i.score}</td><td>${i.grade}</td>
      <td>${i.auditReady ? '<span class="badge badge-ready">yes</span>' : '<span class="badge badge-block">no</span>'}</td>
      <td>${i.blockingCount}</td>
      <td><button class="btn btn-ghost" data-open="${esc(i.issueKey)}">Open</button></td>
    </tr>`).join('')}</tbody></table></div>`;
    body.querySelectorAll('[data-open]').forEach((b2) => b2.addEventListener('click', () => { ENV.issueKey = b2.dataset.open; ENV.mode = 'issue'; renderIssuePanel(view, b2.dataset.open); }));
  } else if (activeTab === 'traceability') {
    const res = await api.trace(projectKey);
    body.innerHTML = `<div class="card"><div class="btn-row btn-row-end"><button class="btn" id="dl-csv">Download CSV</button></div>
      <div class="table-scroll"><table class="table table-wide"><thead><tr>${res.columns.map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>${res.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
    $('#dl-csv').addEventListener('click', () => download(`threadline-traceability-${projectKey}.csv`, res.csv, 'text/csv'));
  } else if (activeTab === 'drift') {
    const res = await api.drift();
    const ev = res.events || [];
    body.innerHTML = `<div class="card"><h3 class="card-title">Context drift timeline</h3>
      <div class="tl">${ev.length ? ev.map((e) => `<div class="tl-item ${e.severity === 'critical' ? 'crit' : ''}">
        <div class="tl-time">${e.at ? esc(e.at.slice(0, 10)) : '—'}</div>
        <div class="tl-title">${esc(e.title)}</div>
        <div class="tl-detail">${esc(e.detail)}</div>
      </div>`).join('') : '<div class="muted">No drift events yet. Run a drift scan to seed the timeline.</div>'}</div></div>`;
  } else if (activeTab === 'audit') {
    const res = await api.audit(projectKey);
    const p = res.pack;
    const es = p.executiveSummary;
    body.innerHTML = `<div class="card"><div class="btn-row btn-row-end"><button class="btn" id="dl-pack">Download audit pack (JSON)</button></div>
      <h3 class="card-title">${esc(p.title)}</h3>
      <div class="stats">
        <div class="stat"><div class="stat-num">${es.itemsScanned}</div><div class="stat-label">Items scanned</div></div>
        <div class="stat"><div class="stat-num">${es.auditReadyPct}%</div><div class="stat-label">Audit-ready</div></div>
        <div class="stat"><div class="stat-num">${es.averageContextConfidence}</div><div class="stat-label">Avg confidence</div></div>
        <div class="stat"><div class="stat-num">${es.blockingItems}</div><div class="stat-label">Blocking items</div></div>
      </div>
      <div class="tl">${p.driftRegister.map((d) => `<div class="tl-item ${d.severity === 'critical' ? 'crit' : ''}"><div class="tl-title">${esc(d.issueKey)} · ${esc(d.type)}</div><div class="tl-detail">${esc(d.detail)}</div></div>`).join('') || '<div class="muted">No drift events.</div>'}</div>
      <p class="muted mt-12">${esc(p.disclaimer)}</p>
    </div>`;
    $('#dl-pack').addEventListener('click', () => download(`threadline-audit-pack-${projectKey}.json`, JSON.stringify(p, null, 2), 'application/json'));
  } else if (activeTab === 'diagnostics') {
    const res = await api.diagnostics(projectKey);
    const g = res.graph || {};
    body.innerHTML = `<div class="card"><h3 class="card-title">Runtime diagnostics</h3>
      <div class="score-meta">
        <div class="row"><span class="k">Graph status</span><span class="v">${esc(g.status)}</span></div>
        <div class="row"><span class="k">Graph message</span><span class="v">${esc(g.message || '—')}</span></div>
        <div class="row"><span class="k">Jira mode</span><span class="v">${esc(res.jira?.mode || 'asUser')}</span></div>
        <div class="row"><span class="k">Runtime</span><span class="v">${esc(res.runtime?.name)} / ${esc(res.runtime?.nodejs)}</span></div>
        <div class="row"><span class="k">Standards</span><span class="v">${res.standards?.join(', ')}</span></div>
      </div></div>`;
  } else if (activeTab === 'agent') {
    const res = await api.transcript();
    const t = res.transcript || [];
    body.innerHTML = `<div class="card"><h3 class="card-title">Threadline Auditor — example conversation</h3>
      <div class="chat">${t.map((m) => `<div class="msg ${m.role}"><div>${esc(m.text).replace(/\n/g, '<br>')}</div>
        ${m.tools ? `<div class="tools">${m.tools.map((x) => `<span class="tool">${esc(x)}</span>`).join('')}</div>` : ''}</div>`).join('')}</div>
      <p class="muted mt-12">The same tools are exposed to the Threadline Rovo agent and the Threadline MCP server, so any Rovo-aware or MCP client can ask these questions directly.</p>
    </div>`;
  }
}

/* -------------------------------------------------------------------------- */
/* Modal + download helpers                                                   */
/* -------------------------------------------------------------------------- */
function openModal(title, fields, onSubmit) {
  const root = $('#modal-root');
  root.innerHTML = `<div class="modal-back"><div class="modal"><h3>${esc(title)}</h3>
    ${fields.map((f) => `<div class="field"><label>${esc(f.label)}</label>${f.type === 'textarea'
      ? `<textarea data-f="${f.name}" placeholder="${esc(f.placeholder || '')}"></textarea>`
      : `<input data-f="${f.name}" placeholder="${esc(f.placeholder || '')}" />`}</div>`).join('')}
    <div class="modal-actions"><button class="btn btn-ghost" data-cancel>Cancel</button><button class="btn btn-primary" data-ok>Save</button></div>
  </div></div>`;
  const close = () => { root.innerHTML = ''; };
  root.querySelector('[data-cancel]').addEventListener('click', close);
  root.querySelector('[data-ok]').addEventListener('click', () => {
    const vals = {};
    fields.forEach((f) => { vals[f.name] = root.querySelector(`[data-f="${f.name}"]`).value.trim(); });
    if (fields.some((f) => !vals[f.name])) { alert('All fields are required.'); return; }
    close(); onSubmit(vals);
  });
}

function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  URL.revokeObjectURL(url);
}

init();
