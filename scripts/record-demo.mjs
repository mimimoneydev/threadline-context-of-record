/**
 * Record the Threadline public demo video from the real UI.
 *
 * Drives the offline demo server (which renders the exact Custom UI bundle
 * judges see inside Forge) with headless Chromium and Playwright. Emits a
 * caption-led walkthrough following DEMO_VIDEO.md.
 *
 * Usage:
 *   node scripts/demo-server.mjs        # in another terminal
 *   node scripts/record-demo.mjs
 *
 * Output: demo/threadline-demo.webm, and demo/threadline-demo.mp4 when
 * Playwright's bundled ffmpeg is available.
 */
import { chromium } from '/Users/mike/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import { mkdir, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'demo');
const tmpDir = path.join(root, '.recordings');
const BASE = process.env.DEMO_URL || 'http://localhost:4789';
const FFMPEG_CANDIDATES = [
  '/Users/mike/.workbuddy-ai/binaries/python/versions/3.13.12/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0',
  path.join(process.env.HOME, 'Library/Caches/ms-playwright/ffmpeg-1013/ffmpeg-mac'),
  '/usr/local/bin/ffmpeg',
  '/opt/homebrew/bin/ffmpeg',
];
const FFMPEG = FFMPEG_CANDIDATES.find((p) => existsSync(p));

await mkdir(outDir, { recursive: true });
await mkdir(tmpDir, { recursive: true });

const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

/* -------------------------------------------------------------------------- */
/* Browser                                                                    */
/* -------------------------------------------------------------------------- */
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: 1,
  recordVideo: { dir: tmpDir, size: { width: 1280, height: 720 } },
});
const page = await context.newPage();
const browserErrors = [];
page.on('pageerror', (e) => browserErrors.push(e.message));

/* -------------------------------------------------------------------------- */
/* Overlay helpers                                                            */
/* -------------------------------------------------------------------------- */
async function showTitle(title, subtitle, ms = 3000) {
  await page.evaluate(({ title, subtitle }) => {
    const el = document.createElement('div');
    el.id = '__titlecard';
    el.style.cssText = 'position:fixed;inset:0;z-index:999999;background:#0b1020;color:#f2f5ff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-family:Inter,system-ui,sans-serif;padding:50px;';
    const brand = document.createElement('div');
    brand.style.cssText = 'font-size:14px;letter-spacing:4px;color:#7c9cff;margin-bottom:24px;';
    brand.textContent = 'THREADLINE · CONTEXT OF RECORD';
    const h = document.createElement('div');
    h.style.cssText = 'font-size:40px;font-weight:700;line-height:1.2;max-width:900px;';
    h.textContent = title;
    const s = document.createElement('div');
    s.style.cssText = 'font-size:19px;color:#aab4c8;line-height:1.6;max-width:820px;margin-top:20px;white-space:pre-line;';
    s.textContent = subtitle;
    el.replaceChildren(brand, h, s);
    document.body.appendChild(el);
  }, { title, subtitle });
  await page.waitForTimeout(ms);
  await page.evaluate(() => document.getElementById('__titlecard')?.remove());
}

async function caption(title, text, ms = 2600) {
  await page.evaluate(({ title, text }) => {
    let el = document.getElementById('__caption');
    if (!el) {
      el = document.createElement('div');
      el.id = '__caption';
      el.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:16px 34px 20px;background:rgba(9,14,28,0.95);border-top:1px solid rgba(255,255,255,0.16);color:#fff;font-family:Inter,system-ui,sans-serif;pointer-events:none;';
      document.body.appendChild(el);
    }
    el.innerHTML = `<div style="font-size:20px;font-weight:700;margin-bottom:5px;">${title}</div>` +
      `<div style="font-size:15px;line-height:1.5;color:#c7d0e0;white-space:pre-line;">${text}</div>`;
  }, { title, text });
  await page.waitForTimeout(ms);
}

const clearOverlay = () => page.evaluate(() => {
  document.getElementById('__caption')?.remove();
  document.getElementById('__titlecard')?.remove();
});

/* -------------------------------------------------------------------------- */
/* Scene 1: the problem + the issue panel                                     */
/* -------------------------------------------------------------------------- */
console.log('Recording demo video...');
await page.goto(`${BASE}/?view=issue&issue=MED-142`, { waitUntil: 'load' });
await page.waitForTimeout(1400);

await showTitle(
  'Threadline — Context of Record',
  'Reconstruct the why behind regulated engineering work.\nCodegeist 2026 · Apps for Specialized Industries',
  3200,
);
await caption('The problem', 'A decision lives in Confluence. Verification ran last year.\nThe approver left the team. Nobody can reconstruct the thread.', 3200);
await caption('MED-142 · Fail-safe timeout on occlusion alarm', 'Context Confidence scores the six links of evidence behind a work item.', 2600);
await caption('30 / 100 · grade D · 4 blocking gaps', 'Decision superseded. Verification and risk predate the rework.\nThe approver is no longer active.', 3400);

await page.getByRole('button', { name: 'Explain the why' }).click();
await page.waitForTimeout(600);
await caption('Explain the why', 'DEC-087 was superseded by DEC-114 after low-temperature bench testing.\nWork may still be executing the old rule.', 3400);

/* -------------------------------------------------------------------------- */
/* Scene 2: close the loop — score rises                                      */
/* -------------------------------------------------------------------------- */
await page.getByRole('button', { name: 'Record decision of record' }).click();
await page.waitForTimeout(400);
await page.locator('[data-f="sourceUrl"]').fill('https://aurora.atlassian.net/wiki/DEC-114');
await page.locator('[data-f="decidedBy"]').fill('Dr. Priya Raghunathan');
await page.locator('[data-f="rationale"]').fill('Adaptive timeout scaled by sensor confidence after low-temperature bench testing.');
await caption('Record the decision of record', 'One authoritative decision, with an owner and a date.', 1800);
await page.locator('[data-ok]').click();
await page.waitForTimeout(600);
// Bring the score ring back into view so the change is visible in the video.
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(800);
await caption('Score rises 30 → 52', 'One recorded decision closes one blocking gap, live.', 3600);

/* -------------------------------------------------------------------------- */
/* Scene 3: the project Evidence Board                                        */
/* -------------------------------------------------------------------------- */
await page.goto(`${BASE}/?view=board`, { waitUntil: 'load' });
await page.waitForTimeout(1400);
await caption('The Evidence Board', 'Project-wide confidence, gaps and drift in one place.', 2800);

for (const [tab, text, ms] of [
  ['Traceability', 'A downloadable traceability matrix maps requirement → decision → evidence → approval.', 3000],
  ['Drift', 'The drift timeline shows what went stale overnight.', 2600],
  ['Audit', 'One-click audit packs assemble the evidence with an explicit disclaimer.', 2800],
  ['Diagnostics', 'Teamwork Graph enrichment is visible — and failure degrades gracefully to Jira REST.', 3000],
  ['Agent', 'The same ten tools power the Threadline Rovo agent and its MCP server.'.replace('Threadline Rovo', 'Threadline Rovo'), 3200],
]) {
  const tabEl = page.locator('.tab').filter({ hasText: tab }).first();
  if (await tabEl.count()) await tabEl.click();
  await page.waitForTimeout(700);
  await caption(tab, text, ms);
}

await showTitle(
  'Built on Atlassian Forge',
  'Jira Custom UI · Rovo agent + skills · MCP · Teamwork Graph\nDeterministic demo data · Original work · Codegeist 2026',
  3400,
);
await clearOverlay();

/* -------------------------------------------------------------------------- */
/* Save + convert                                                             */
/* -------------------------------------------------------------------------- */
const videoPath = await page.video().path();
await context.close();
await browser.close();

const webm = path.join(outDir, 'threadline-demo.webm');
await copyFile(videoPath, webm);
console.log('WebM saved:', webm);

if (existsSync(FFMPEG)) {
  const mp4 = path.join(outDir, 'threadline-demo.mp4');
  const result = spawnSync(FFMPEG, [
    '-y', '-i', webm, '-c:v', 'libx264', '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart', mp4,
  ], { stdio: 'inherit' });
  if (result.status === 0) console.log('MP4 saved:', mp4);
  else console.log('ffmpeg conversion failed; the WebM is still usable on YouTube.');
} else {
  console.log('ffmpeg not found; the WebM is still usable on YouTube.');
}
if (browserErrors.length) console.log('Browser errors:', browserErrors);
