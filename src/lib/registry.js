/**
 * Threadline context registry (Forge hosted storage).
 *
 * Regulated teams need to be able to ASSERT context that Jira cannot express:
 * which Confluence page is the current decision of record, who approved a
 * revision, what goal the work serves, and which validation run verifies it.
 * Those assertions live in Forge KVS under `tl:ctx:<issueKey>`.
 *
 * KVS is a hard dependency of the write path, but NOT of the read path: if the
 * store is unavailable (local unit tests, cold install, transient failure) the
 * app still scores from Jira + Teamwork Graph. This is deliberate reliability
 * engineering for the hackathon rule "must run consistently".
 */
import { kvs } from '@forge/kvs';

const PREFIX = 'tl:';
const MEMORY = new Map();
let warned = false;

function warnOnce(err) {
  if (warned) return;
  warned = true;
  console.warn(`Threadline: Forge KVS unavailable, using in-memory fallback (${err?.message || err}).`);
}

async function read(key) {
  try {
    const value = await kvs.get(key);
    return value === undefined || value === null ? MEMORY.get(key) ?? null : value;
  } catch (err) {
    warnOnce(err);
    return MEMORY.get(key) ?? null;
  }
}

async function write(key, value) {
  MEMORY.set(key, value);
  try {
    await kvs.set(key, value);
  } catch (err) {
    warnOnce(err);
  }
  return value;
}

export const ctxKey = (issueKey) => `${PREFIX}ctx:${String(issueKey).toUpperCase()}`;
export const projectKey = (key) => `${PREFIX}project:${String(key).toUpperCase()}`;
export const scanKey = (key) => `${PREFIX}scan:${String(key).toUpperCase()}`;
export const connectionKey = () => `${PREFIX}connection:evidence`;
export const driftKey = () => `${PREFIX}drift:events`;

/** Per-issue context overrides. */
export async function getContext(issueKey) {
  return (await read(ctxKey(issueKey))) || {};
}

/** Merge a partial context assertion into an issue's registry entry. */
export async function mergeContext(issueKey, patch, actor = 'unknown') {
  const current = await getContext(issueKey);
  const next = {
    ...current,
    ...patch,
    issueKey: String(issueKey).toUpperCase(),
    updatedAt: new Date().toISOString(),
    updatedBy: actor,
    history: [
      ...(Array.isArray(current.history) ? current.history : []),
      { at: new Date().toISOString(), by: actor, fields: Object.keys(patch) },
    ].slice(-25),
  };
  await write(ctxKey(issueKey), next);
  return next;
}

/** Project-level settings (which standard to score against, tracked flag). */
export async function getProjectSettings(key) {
  return (await read(projectKey(key))) || { standard: 'GENERIC', tracked: false };
}

export async function setProjectSettings(key, patch) {
  const current = await getProjectSettings(key);
  return write(projectKey(key), { ...current, ...patch, projectKey: String(key).toUpperCase() });
}

/** Last drift scan result for a project (used to compute what changed). */
export async function getLastScan(key) {
  return read(scanKey(key));
}

export async function setLastScan(key, snapshot) {
  return write(scanKey(key), snapshot);
}

/** Connector configuration from the Teamwork Graph datasource form. */
export async function getConnectionConfig() {
  return (await read(connectionKey())) || { environment: null, sharedSecret: null, status: 'disconnected' };
}

export async function setConnectionConfig(patch) {
  const current = await getConnectionConfig();
  return write(connectionKey(), { ...current, ...patch, updatedAt: new Date().toISOString() });
}

/** Append-only drift event log, bounded to avoid unbounded KVS growth. */
export async function appendDriftEvents(events) {
  const existing = (await read(driftKey())) || [];
  const next = [...existing, ...events].slice(-200);
  await write(driftKey(), next);
  return next;
}

export async function getDriftEvents(limit = 50) {
  const existing = (await read(driftKey())) || [];
  return existing.slice(-limit).reverse();
}

/** List tracked project keys (all projects that have been scanned or seeded). */
export async function listTrackedProjects() {
  const explicit = (await read(`${PREFIX}tracked:projects`)) || [];
  return [...new Set(explicit)].filter(Boolean);
}

export async function trackProject(key) {
  const list = await listTrackedProjects();
  const upper = String(key).toUpperCase();
  if (!list.includes(upper)) {
    await write(`${PREFIX}tracked:projects`, [...list, upper]);
  }
  return listTrackedProjects();
}

/** Test helper: clear the in-memory fallback only. */
export function resetMemory() {
  MEMORY.clear();
  warned = false;
}
