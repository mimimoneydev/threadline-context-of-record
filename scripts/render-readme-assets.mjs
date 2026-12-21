/**
 * Render the README visual assets from the HTML sources in docs/diagrams/.
 *
 *   node scripts/render-readme-assets.mjs
 *
 * Outputs:
 *   docs/banner.png            (3200x840)
 *   docs/architecture.png      (2880x1840)  + docs/architecture.gif (animated flow)
 *   docs/data-flow.png         (2880x1840)  + docs/data-flow.gif   (animated flow)
 *   docs/readme-summary.png    (2880x1440)
 */
import { chromium } from '/Users/mike/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const DIA = path.join(root, 'docs', 'diagrams');
const DOCS = path.join(root, 'docs');
const TMP = path.join(os.tmpdir(), 'tl-readme-assets');

const FFMPEG = [
  '/Users/mike/.workbuddy-ai/binaries/python/versions/3.13.12/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0',
  '/usr/local/bin/ffmpeg',
  '/opt/homebrew/bin/ffmpeg',
].find((p) => existsSync(p));
if (!FFMPEG) throw new Error('ffmpeg not found');

rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });
mkdirSync(DOCS, { recursive: true });

const run = (args) => {
  const r = spawnSync(FFMPEG, args, { stdio: 'inherit' });
  if (r.status !== 0) throw new Error('ffmpeg failed with ' + r.status);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ headless: true });

/* ---------------------------- static PNGs ---------------------------- */
async function shot(file, out, width, height, scale = 2) {
  const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: scale });
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(DIA, file), { waitUntil: 'load' });
  await page.waitForTimeout(700);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width, height } });
  await ctx.close();
  console.log('png', path.relative(root, out));
}

await shot('banner.html', path.join(DOCS, 'banner.png'), 1600, 420, 2);
await shot('architecture.html', path.join(DOCS, 'architecture.png'), 1440, 920, 2);
await shot('data-flow.html', path.join(DOCS, 'data-flow.png'), 1440, 920, 2);
await shot('summary.html', path.join(DOCS, 'readme-summary.png'), 1440, 720, 2);
await shot('logo.html', path.join(root, 'brand', 'logo-3x2.png'), 1500, 1000, 2);
await shot('youtube-thumbnail.html', path.join(root, 'brand', 'youtube-thumbnail.png'), 1280, 720, 1);

/* ---------------------------- animated GIFs ---------------------------- */
async function animate(file, outGif, width, height, steps = 6, stepMs = 1700) {
  const dir = path.join(TMP, path.basename(file, '.html'));
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({
    viewport: { width, height },
    recordVideo: { dir, size: { width, height } },
  });
  const t0 = Date.now();
  const page = await ctx.newPage();
  await page.goto('file://' + path.join(DIA, file) + '?anim=1', { waitUntil: 'load' });
  await page.waitForTimeout(700);
  const startAt = (Date.now() - t0) / 1000;
  await page.evaluate(() => window.__start && window.__start());
  await wait(steps * stepMs + 300);
  const vid = page.video();
  await ctx.close();
  const raw = path.join(dir, 'raw.webm');
  await vid.saveAs(raw);

  const gifW = 960;
  const vf = `fps=11,scale=${gifW}:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle`;
  run(['-y', '-hide_banner', '-loglevel', 'error', '-ss', (startAt - 0.05).toFixed(2), '-t', ((steps * stepMs) / 1000).toFixed(2), '-i', raw, '-vf', vf, '-loop', '0', outGif]);
  console.log('gif', path.relative(root, outGif));
}

await animate('architecture.html', path.join(DOCS, 'architecture.gif'), 1440, 920);
await animate('data-flow.html', path.join(DOCS, 'data-flow.gif'), 1440, 920);

await browser.close();
console.log('done');
