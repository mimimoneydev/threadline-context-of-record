/**
 * Capture submission screenshots from the real Threadline UI.
 *
 * Requires the demo server running (node scripts/demo-server.mjs).
 * Output: demo/screenshots/*.png
 */
import { chromium } from '/Users/mike/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'demo', 'screenshots');
const BASE = process.env.DEMO_URL || 'http://localhost:4789';
await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });

const shot = async (name, opts = {}) => {
  const file = path.join(outDir, name);
  await page.screenshot({ path: file, ...opts });
  console.log('saved', path.relative(root, file));
};

// 1. Issue panel (MED-142) — top + full page
await page.goto(`${BASE}/?view=issue&issue=MED-142`, { waitUntil: 'load' });
await page.waitForTimeout(1500);
await shot('01-issue-panel.png', { fullPage: true });

// 2. Decision history ("Explain the why")
await page.getByRole('button', { name: 'Explain the why' }).click();
await page.waitForTimeout(700);
await shot('02-decision-history.png', { fullPage: true });

// 3. Close the loop: record the decision of record -> score rises
await page.getByRole('button', { name: 'Record decision of record' }).click();
await page.waitForTimeout(400);
await page.locator('[data-f="sourceUrl"]').fill('https://aurora.atlassian.net/wiki/DEC-114');
await page.locator('[data-f="decidedBy"]').fill('Dr. Priya Raghunathan');
await page.locator('[data-f="rationale"]').fill('Adaptive timeout scaled by sensor confidence after low-temperature bench testing.');
await page.locator('[data-ok]').click();
await page.waitForTimeout(1000);
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(400);
await shot('03-score-after-decision.png', { fullPage: false });

// 4. Evidence Board + tabs
await page.goto(`${BASE}/?view=board`, { waitUntil: 'load' });
await page.waitForTimeout(1500);
await shot('04-evidence-board.png', { fullPage: true });

for (const [tab, file] of [
  ['Traceability', '05-traceability-matrix.png'],
  ['Drift', '06-drift-timeline.png'],
  ['Audit', '07-audit-pack.png'],
  ['Diagnostics', '08-diagnostics.png'],
  ['Agent', '09-agent-transcript.png'],
]) {
  const el = page.locator('.tab').filter({ hasText: tab }).first();
  if (await el.count()) await el.click();
  await page.waitForTimeout(800);
  await shot(file, { fullPage: true });
}

await browser.close();
console.log('Done.');
