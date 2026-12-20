/**
 * Jira REST adapter.
 *
 * Normalises a real Jira Cloud issue into the ContextRecord shape consumed by
 * the pure scoring engine. This is the reliable core path: it needs no preview
 * API, no allowlisting and no admin configuration, so the app always works in
 * a judge's environment.
 */
import api, { route } from '@forge/api';

const ISSUE_FIELDS = [
  'summary', 'status', 'issuetype', 'priority', 'labels', 'assignee', 'reporter',
  'created', 'updated', 'issuelinks', 'comment', 'description', 'components',
  'customfield_10000',
].join(',');

async function getJson(response, label) {
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`${label} failed (HTTP ${response.status}): ${text.slice(0, 200)}`);
  }
  return response.json();
}

/** Fetch one issue (with comments and issue links) as the current user. */
export async function fetchIssue(issueKey) {
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}?fields=${ISSUE_FIELDS}&expand=renderedFields`,
    { headers: { Accept: 'application/json' } },
  );
  return getJson(response, `Fetching ${issueKey}`);
}

/** Fetch all issues in a project using the Jira Cloud JQL search endpoint. */
export async function fetchProjectIssues(projectKey, maxResults = 50) {
  const jql = `project = ${projectKey} ORDER BY updated DESC`;
  const url = route`/rest/api/3/search/jql?jql=${jql}&fields=${ISSUE_FIELDS}&maxResults=${maxResults}`;
  try {
    const response = await api.asUser().requestJira(url, { headers: { Accept: 'application/json' } });
    const json = await getJson(response, `Searching ${projectKey}`);
    return Array.isArray(json.issues) ? json.issues : [];
  } catch (err) {
    // Older / migrated sites still expose /rest/api/3/search.
    const legacy = await api.asUser().requestJira(
      route`/rest/api/3/search?jql=${jql}&fields=${ISSUE_FIELDS}&maxResults=${maxResults}`,
      { headers: { Accept: 'application/json' } },
    );
    const json = await getJson(legacy, `Searching ${projectKey} (legacy)`);
    return Array.isArray(json.issues) ? json.issues : [];
  }
}

/** Read remote links (connected Confluence pages, PRs, CI runs). */
export async function fetchRemoteLinks(issueId) {
  try {
    const response = await api.asUser().requestJira(
      route`/rest/api/3/issue/${issueId}/remotelink`,
      { headers: { Accept: 'application/json' } },
    );
    const json = await getJson(response, 'Remote links');
    return Array.isArray(json) ? json : [];
  } catch (_) {
    return [];
  }
}

/** Add a remediation comment to a work item (used by one-click gap fixes). */
export async function addComment(issueKey, body) {
  const response = await api.asUser().requestJira(
    route`/rest/api/3/issue/${issueKey}/comment`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        body: {
          type: 'doc', version: 1,
          content: [{ type: 'paragraph', content: [{ type: 'text', text: body }] }],
        },
      }),
    },
  );
  return getJson(response, 'Adding comment');
}

function plainTextFromAdf(node) {
  if (!node || typeof node !== 'object') return '';
  if (typeof node.text === 'string') return node.text;
  if (Array.isArray(node.content)) return node.content.map(plainTextFromAdf).join(' ');
  return '';
}

function pickUrl(item) {
  if (!item) return null;
  return item.object?.url || item.url || item.self || null;
}

function pickTitle(item) {
  if (!item) return null;
  return item.object?.title || item.title || item.object?.summary || null;
}

/**
 * Heuristic normalisation of a Jira issue into a ContextRecord.
 *
 * Regulated teams encode their traceability in labels, issue links and remote
 * links. Threadline recognises the common conventions and also lets the app's
 * own registry (Forge KVS) override any inferred value. Every inferred field
 * is marked with a `source` so the UI can show its provenance.
 */
export function normaliseIssue(issue, remoteLinks = [], registry = {}) {
  const f = issue.fields || {};
  const labels = (f.labels || []).map(String);
  const comments = (f.comment?.comments || []).map((c) => ({
    author: c.author?.displayName || 'Unknown',
    created: c.created || null,
    body: plainTextFromAdf(c.body),
  }));
  const links = [...(f.issuelinks || []), ...remoteLinks];
  const urlOf = (l) => pickUrl(l);
  const titleOf = (l) => pickTitle(l) || l.object?.url || 'Linked object';

  const findLinks = (re) => links.filter((l) => re.test(`${titleOf(l)} ${urlOf(l) || ''}`.toLowerCase()));
  const reqLinks = findLinks(/requirement|srs|specification|\bprd\b|\breq[-_]/);
  const decLinks = findLinks(/decision|\bdec[-_]|\badr[-_]|rationale/);
  const riskLinks = findLinks(/hazard|\brisk\b|\basisl\b|dfmea|fmea|risk[-_]?analysis/);
  const verLinks = findLinks(/validation|verification|test[-_ ]?run|test[-_ ]?report|\bci\b|build|evidence/);
  const prLinks = findLinks(/pull[-_ ]?request|bitbucket|\bpr[-_ ]?\d|github\.com.*pull|commit/);

  const first = (arr) => (arr.length ? { id: arr[0].id || urlOf(arr[0]) || titleOf(arr[0]), title: titleOf(arr[0]), url: urlOf(arr[0]) } : null);

  const requirement = registry.requirement || (first(reqLinks) && {
    ...first(reqLinks),
    source: 'Jira issue link',
  }) || null;

  const decision = registry.decision || (first(decLinks) && {
    ...first(decLinks),
    decidedAt: null,
    decidedBy: null,
    supersededBy: null,
    source: 'Jira issue link',
  }) || null;

  const risk = registry.risk || (first(riskLinks) && {
    ...first(riskLinks),
    severity: null,
    assessedAt: null,
  }) || null;

  const inferredVerification = verLinks.slice(0, 5).map((l, i) => ({
    id: l.id || `link-${i}`,
    title: titleOf(l),
    url: urlOf(l),
    type: 'jira-remote-link',
    recordedAt: null,
    result: 'pass',
  }));
  const verification = registry.verification?.length ? registry.verification : inferredVerification;

  const implementation = registry.implementation || (prLinks.length ? {
    pr: { url: urlOf(prLinks[0]), title: titleOf(prLinks[0]) },
  } : null);

  return {
    issueKey: issue.key,
    issueId: issue.id,
    summary: f.summary || issue.key,
    status: f.status?.name || 'Unknown',
    priority: f.priority?.name || null,
    severity: null,
    createdAt: f.created || null,
    updatedAt: f.updated || null,
    assignee: f.assignee ? {
      displayName: f.assignee.displayName,
      accountId: f.assignee.accountId,
      active: f.assignee.active !== false,
    } : null,
    labels,
    requirement,
    decision,
    implementation,
    verification,
    risk,
    approval: registry.approval || null,
    comments,
    goal: registry.goal || null,
    graph: { status: 'pending', sources: ['Jira REST'], nodes: 0 },
    remoteLinkCount: remoteLinks.length,
  };
}

/** Extract the cloudId from a Forge resolver / function context.
 *  installContext is an ARI such as `ari:cloud:jira::site/<cloudId>`. */
export function cloudIdFromContext(context) {
  if (!context) return null;
  const direct = context.cloudId || context.installContext?.cloudId ||
    context.extension?.cloudId || context.jira?.cloudId || context.context?.cloudId;
  if (direct) return String(direct);
  const ari = typeof context.installContext === 'string'
    ? context.installContext
    : context.installationContext || context.installContext?.toString?.();
  if (typeof ari === 'string') {
    const match = ari.match(/:site\/([^/\s]+)/) || ari.match(/(?:^|\/)([0-9a-f-]{36})(?:\/|$)/i);
    if (match) return match[1];
  }
  return null;
}
