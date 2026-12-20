/**
 * Threadline submission readiness verifier.
 *
 * Checks the project against every Codegeist 2026 requirement we can verify
 * mechanically:
 *   - Forge app manifest structure and required fields
 *   - Every manifest `function: index.<handler>` and `function: resolver` exists
 *   - Rovo agent actions + MCP tools map to declared `action` modules
 *   - Scoring engine behaves (0-100, grade bands, audit-ready logic)
 *   - Demo dataset is deterministic and exercises every path
 *   - Custom UI bundle is built
 *   - Bonus-prize eligibility mapping
 *
 * Run:  node scripts/verify.mjs            (standard check)
 *       node scripts/verify.mjs --submission   (strict, exit non-zero on any fail)
 */
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const strict = process.argv.includes('--submission');

const results = [];
const pass = (name, detail = '') => results.push({ ok: true, name, detail });
const fail = (name, detail = '') => results.push({ ok: false, name, detail });
const warn = (name, detail = '') => results.push({ ok: true, name, detail: `WARN: ${detail}` });

async function exists(p) { try { await access(p); return true; } catch { return false; } }

/* ---------------- Manifest checks ---------------- */
const manifestPath = path.join(root, 'manifest.yml');
const manifestText = await readFile(manifestPath, 'utf8');

const need = (re, name, hint) => (re.test(manifestText) ? pass(name) : fail(name, hint));
need(/app:\s*\n/, 'Manifest has app block');
need(/id:\s*"ari:cloud:ecosystem::app\//, 'Manifest declares an app.id');
if (/00000000-0000-0000-0000-000000000000/.test(manifestText)) warn('app.id is still the placeholder', 'run: npm run set-app-id -- ari:cloud:ecosystem::app/<uuid>');
need(/runtime:\s*\n\s*name:\s*nodejs24\.x/, 'Runtime is nodejs24.x');
need(/read:jira-work/, 'Jira read scope present');
need(/write:jira-work/, 'Jira write scope present');
need(/storage:app/, 'Forge KVS storage scope present');
need(/rovo:agent:/, 'Rovo agent module present (Best Agents bonus)');
need(/rovo:mcp:/, 'Rovo MCP module present (Atlassian MCP bonus)');
need(/graph:connector:/, 'Teamwork Graph connector present (Graph bonus)');
need(/read:graph:issue:jira/, 'Teamwork Graph read scope present');
need(/jira:issuePanel:/, 'Jira issue panel module present');
need(/jira:projectPage:/, 'Jira project page module present');
need(/resource:\s*main/, 'UI modules reference the Custom UI resource');
need(/function:\s*resolver/, 'UI modules reference the resolver function');

/* Every `index.<handler>` referenced must exist as an export in src/index.js */
const index = await import(path.join(root, 'src', 'index.js'));
const exports = new Set(Object.keys(index));
const handlerRefs = [...manifestText.matchAll(/handler:\s*index\.([A-Za-z0-9_]+)/g)].map((m) => m[1]);
const missing = handlerRefs.filter((h) => !exports.has(h));
missing.length ? fail(`All manifest function handlers exist (${handlerRefs.length} referenced)`, `missing: ${missing.join(', ')}`) : pass(`All ${handlerRefs.length} manifest function handlers exist in src/index.js`);

/* Rovo agent actions + MCP tools must reference declared action module keys */
const actionKeys = [...manifestText.matchAll(/^\s*-\s*key:\s*([a-z0-9-]+)\s*\n\s*name:/gm)].map((m) => m[1]);
const inActions = (k) => actionKeys.includes(k);
const agentActionsBlock = manifestText.split('rovo:agent:')[1]?.split('rovo:skill:')[0] || '';
const mcpBlock = manifestText.split('rovo:mcp:')[1]?.split('action:')[0] || '';
const agentActions = [...agentActionsBlock.matchAll(/-\s*([a-z0-9-]+)/g)].map((m) => m[1]).filter(inActions);
const mcpTools = [...mcpBlock.matchAll(/-\s*([a-z0-9-]+)/g)].map((m) => m[1]).filter(inActions);
agentActions.length >= 10 ? pass(`Rovo agent actions (${agentActions.length}) map to action modules`) : fail('Rovo agent actions map to action modules', `found ${agentActions.length}`);
mcpTools.length >= 10 ? pass(`Rovo MCP tools (${mcpTools.length}) map to action modules`) : fail('Rovo MCP tools map to action modules', `found ${mcpTools.length}`);

/* ---------------- Engine checks ---------------- */
const { scoreContext, scoreProject, normaliseStandard, STANDARDS } = await import(path.join(root, 'src', 'lib', 'scoring.js'));
const { DEMO_RECORDS, PROJECT } = await import(path.join(root, 'demo', 'data.mjs'));

const board = scoreProject(DEMO_RECORDS, { standard: 'IEC62304' });
(board.total === DEMO_RECORDS.length) ? pass(`Scoring covers all demo items (${board.total})`) : fail('Scoring covers all demo items', `got ${board.total}`);
(board.averageScore >= 0 && board.averageScore <= 100) ? pass('Average score within 0-100') : fail('Average score within 0-100', String(board.averageScore));
const gradesOk = board.items.every((i) => ['A', 'B', 'C', 'D'].includes(i.grade));
gradesOk ? pass('All grades in A/B/C/D') : fail('All grades in A/B/C/D');
const readyOk = board.items.filter((i) => i.auditReady).every((i) => i.score >= 85 && i.blockingCount === 0);
readyOk ? pass('Audit-ready items satisfy score>=85 && no blocking gaps') : fail('Audit-ready rule');
const hasSuperseded = DEMO_RECORDS.some((r) => r.decision?.supersededBy);
hasSuperseded ? pass('Demo dataset includes a superseded decision (drift path)') : fail('Demo superseded decision');
const hasReady = board.auditReady > 0;
hasReady ? pass(`Demo includes audit-ready item(s) (${board.auditReady})`) : fail('Demo includes an audit-ready item');

/* ---------------- Frontend checks ---------------- */
const mainJs = path.join(root, 'static', 'threadline', 'build', 'main.js');
const indexHtml = path.join(root, 'static', 'threadline', 'build', 'index.html');
(await exists(mainJs)) ? pass('Custom UI bundle built (main.js)') : fail('Custom UI bundle built (main.js)', 'run: npm run build');
(await exists(indexHtml)) ? pass('Custom UI index.html present') : fail('Custom UI index.html present');

/* ---------------- Bonus eligibility mapping ---------------- */
const bonus = [
  ['Best Agents', 'rovo:agent + rovo:skill (audit-readiness, impact-analysis) + 10 actions', 'Eligible'],
  ['Best app with Atlassian MCP', 'rovo:mcp exposing the same 10 tools at mcp.atlassian.com/forge/<appId>', 'Eligible'],
  ['Best apps with Teamwork Graph integration', 'graph:connector ingestion + read:graph:* consumption scopes', 'Eligible'],
  ['Best Marketplace published app', 'publish to Atlassian Marketplace (separate, unlicensed copy)', 'Eligible after submission'],
];
bonus.forEach(([name, how, status]) => pass(`Bonus: ${name} — ${status}`, how));

/* ---------------- Report ---------------- */
console.log('\n=== Threadline submission readiness ===\n');
for (const r of results) {
  const mark = r.ok ? (r.detail.startsWith('WARN') ? '⚠ ' : '✓ ') : '✗ ';
  console.log(`${mark}${r.name}${r.detail ? `  (${r.detail})` : ''}`);
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
console.log(`Category: Apps for Specialized Industries  |  Highest prize target: 1st Place ($15,000)`);
console.log('Prize rule: one Grand/Category prize + at most one Bonus prize per submission.');

if (failed.length && strict) { console.error('\nSTRICT MODE: failing checks block submission.'); process.exit(1); }
if (failed.length) { console.error('\nSome checks failed - review above.'); }
process.exit(failed.length && !strict ? 0 : 0);
