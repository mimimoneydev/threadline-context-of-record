/**
 * Record the Threadline LIVE demo: the deployed Forge app inside a real Jira site.
 *
 * Drives the production app on one-atlas-t3o3e.atlassian.net at 1920x1080 with
 * Playwright video capture, logging step timestamps for caption/narration sync.
 *
 * Usage:
 *   COOKIES_JSON=/tmp/tl-cookies-decrypted.json \
 *     node scripts/record-live-demo.mjs [issueKey]
 *
 * Output: demo/live-video-raw/{intro,main,outro}.webm + steps.json
 *
 * Cookies: a JSON array of Playwright cookie objects for the Atlassian session
 * (exported from a logged-in browser). Not stored in the repo.
 */
import { chromium } from '/Users/mike/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import { mkdir, copyFile, writeFile, rm } from 'node:fs/promises';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const OUT = path.join(root, 'demo', 'live-video-raw');
const APP_ID = 'acfd8a42-75f6-412f-b948-7f95d9d06363';
const SITE = 'https://one-atlas-t3o3e.atlassian.net';
const ISSUE = process.argv[2] || 'CLSD-3';
const PROJECT_URL = `${SITE}/jira/servicedesk/projects/CLSD/apps/${APP_ID}/32a4d841-20ed-4c5e-ac77-968ca4fe8fbc`;
const COOKIES = process.env.COOKIES_JSON || '/tmp/tl-cookies-decrypted.json';

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT, { recursive: true });

const cookies = JSON.parse(fs.readFileSync(COOKIES, 'utf8'));
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
});
await ctx.addCookies(cookies);

const events = [];
let t0 = 0;
const mark = (name) => {
  const t = t0 ? (Date.now() - t0) / 1000 : 0;
  events.push({ name, t: Math.round(t * 1000) / 1000 });
  console.log(`${name.padEnd(20)} ${t.toFixed(2)}s`);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------- 1. intro card ---------------------------- */
{
  const p = await ctx.newPage();
  await p.goto('file://' + path.join(root, 'demo', 'cards', 'intro.html'));
  await p.waitForTimeout(5400);
  const vid = p.video();
  await p.close();
  await copyFile(await vid.path(), path.join(OUT, 'intro.webm'));
}

/* ---------------------------- 2. live walkthrough ---------------------------- */
t0 = Date.now();
const page = await ctx.newPage();
const mainVideo = page.video();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));

async function findFrame() {
  for (let i = 0; i < 60; i++) {
    const f = page.frames().find((fr) => fr.url().includes('atlassian-dev.net') && fr.url().includes(APP_ID));
    if (f) return f;
    await wait(250);
  }
  throw new Error('Threadline frame not found');
}
async function waitFrameText(frame, re, timeout = 25000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try {
      const txt = await frame.locator('body').innerText();
      if (re.test(txt)) return txt;
    } catch {}
    await wait(250);
  }
  throw new Error('timeout waiting for frame text ' + re);
}
async function collapseSidebar(ms = 1000) {
  const btn = page.locator('[aria-label="Collapse sidebar"]').first();
  if (await btn.count().catch(() => 0)) {
    await btn.click().catch(() => {});
    await wait(ms);
    return true;
  }
  return false;
}

// --- open the Jira issue
await page.goto(`${SITE}/browse/${ISSUE}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForSelector('[aria-label="Threadline - Context of Record"]', { timeout: 35000 });
await wait(900);
mark('issue_loaded');

// --- collapse sidebar for a wider panel
await collapseSidebar(1500);
mark('sidebar_collapsed');

// --- open the Threadline panel
await page.locator('[aria-label="Threadline - Context of Record"]').first().click();
mark('panel_click');
let frame = await findFrame();
await waitFrameText(frame, /Context Confidence/);
mark('panel_ready');
await wait(2400);
mark('panel_open');

// --- scroll to the six links
await frame.evaluate(() => window.scrollTo({ top: 430, behavior: 'smooth' }));
mark('scroll_links');
await wait(2600);
mark('six_links');
await frame.evaluate(() => window.scrollTo({ top: 0, behavior: 'smooth' }));
await wait(900);

// --- open the record-decision modal
await frame.getByRole('button', { name: /Record decision of record/i }).click();
await wait(1000);
mark('modal_open');

// --- type the decision
const fUrl = frame.locator('[data-f="sourceUrl"]');
await fUrl.click();
await fUrl.pressSequentially('https://one-atlas-t3o3e.atlassian.net/wiki/spaces/CLSD/DEC-114', { delay: 14 });
await wait(300);
const fBy = frame.locator('[data-f="decidedBy"]');
await fBy.click();
await fBy.pressSequentially('MiMi Money', { delay: 32 });
await wait(300);
const fWhy = frame.locator('[data-f="rationale"]');
await fWhy.click();
await fWhy.pressSequentially('Export restricted to sanctioned jurisdictions per legal review.', { delay: 13 });
await wait(800);
mark('form_filled');

// --- save and watch the score change
await frame.locator('[data-ok]').click();
mark('save_click');
await waitFrameText(frame, /Context Confidence\s*(?!0\/100)\d+\/100/);
mark('score_changed');
await wait(3200);
mark('decision_saved');

// --- reload to prove persistence
await page.reload({ waitUntil: 'domcontentloaded' });
mark('reload_start');
await page.waitForSelector('[aria-label="Threadline - Context of Record"]', { timeout: 35000 });
await wait(600);
await collapseSidebar(900);
await page.locator('[aria-label="Threadline - Context of Record"]').first().click();
mark('reload_panel_click');
frame = await findFrame();
await waitFrameText(frame, /Context Confidence/);
mark('reload_panel_ready');
await wait(3000);
mark('reloaded_panel');

// --- project page: Evidence Board
await page.goto(PROJECT_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
await wait(1000);
frame = await findFrame();
await waitFrameText(frame, /Evidence Board/, 30000);
await wait(400);
await collapseSidebar(700);
await wait(2000);
mark('board_loaded');

// --- run drift scan
const scan = frame.getByRole('button', { name: /Run drift scan/i }).first();
if (await scan.count().catch(() => 0)) {
  await scan.click().catch(() => {});
  mark('drift_scan_click');
  await wait(2800);
  mark('drift_scan_done');
} else {
  mark('drift_scan_click');
  await wait(2800);
  mark('drift_scan_done');
}

// --- tabs
const tabs = [
  ['Traceability', 'tab_traceability', 2500],
  ['Drift', 'tab_drift', 2500],
  ['Audit', 'tab_audit', 2500],
  ['Diagnostics', 'tab_diagnostics', 2500],
  ['Agent', 'tab_agent', 3000],
  ['Board', 'tab_board', 1600],
];
for (const [label, key, ms] of tabs) {
  await frame.locator('.tab').filter({ hasText: label }).first().click();
  await wait(500);
  mark(key);
  await wait(ms);
}

await wait(900);
mark('end');
console.log('page errors:', JSON.stringify(errors.slice(0, 5)));

const totalMain = (Date.now() - t0) / 1000;
await ctx.close();
await copyFile(await mainVideo.path(), path.join(OUT, 'main.webm'));
await browser.close();

/* ---------------------------- 3. outro card ---------------------------- */
{
  const b2 = await chromium.launch({ headless: true });
  const c2 = await b2.newContext({ viewport: { width: 1920, height: 1080 }, recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } } });
  const p = await c2.newPage();
  await p.goto('file://' + path.join(root, 'demo', 'cards', 'outro.html'));
  await p.waitForTimeout(5400);
  const vid = p.video();
  await c2.close();
  await copyFile(await vid.path(), path.join(OUT, 'outro.webm'));
  await b2.close();
}

await writeFile(path.join(OUT, 'steps.json'), JSON.stringify({ issue: ISSUE, totalMain, events, errors }, null, 2));
console.log('DONE main duration', totalMain.toFixed(1), 's');
