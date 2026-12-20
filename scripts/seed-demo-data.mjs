/**
 * Generate a Jira CSV import template from the bundled Aurora demo dataset.
 *
 * Judges and reviewers can import this CSV (Jira > Settings > System > External
 * System Import > CSV) into a project to reproduce the live Threadline scenario
 * without manually creating nine issues. The app works without it (it falls back
 * to the same dataset for display), but seeding makes every live integration
 * path - Jira REST, Teamwork Graph enrichment, scheduled drift - exercised for
 * real.
 *
 *   node scripts/seed-demo-data.mjs            -> prints CSV to stdout
 *   node scripts/seed-demo-data.mjs > seed.csv -> write to file
 */
import { DEMO_RECORDS, PROJECT } from '../demo/data.mjs';

const esc = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;

const header = ['Issue Key', 'Summary', 'Issue Type', 'Priority', 'Labels', 'Description'];
const rows = DEMO_RECORDS.map((r) => [
  r.issueKey,
  r.summary,
  r.issueKey.endsWith('089') || r.issueKey.endsWith('118') || r.issueKey.endsWith('244') ? 'Story' : 'Task',
  r.priority || 'Medium',
  (r.labels || []).join(' '),
  [
    r.requirement ? `Requirement: ${r.requirement.id} - ${r.requirement.title}` : null,
    r.decision ? `Decision of record: ${r.decision.id} (${r.decision.decidedBy}, ${r.decision.decidedAt?.slice(0, 10)})` : null,
    r.risk ? `Risk: ${r.risk.id} (${r.risk.severity})` : null,
    r.approval ? `Approval: ${r.approval.approver}` : null,
  ].filter(Boolean).join(' / '),
].map(esc).join(','));

const csv = [header.map(esc).join(','), ...rows].join('\n');
console.log(`# Threadline demo seed for project ${PROJECT.key} - ${PROJECT.name}`);
console.log(csv);
