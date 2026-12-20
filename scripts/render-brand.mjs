/**
 * Render the Threadline logo SVGs to high-resolution PNGs.
 *
 *   node scripts/render-brand.mjs
 *
 * Outputs to brand/: logo-mark.png, logo-primary.png, logo-primary-dark.png,
 * logo-stacked.png, logo-stacked-dark.png (transparent backgrounds, 2x).
 */
import { chromium } from '/Users/mike/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const brandDir = path.join(root, 'brand');

const files = [
  ['logo-mark.svg', 'logo-mark.png'],
  ['logo-primary.svg', 'logo-primary.png'],
  ['logo-primary-dark.svg', 'logo-primary-dark.png'],
  ['logo-stacked.svg', 'logo-stacked.png'],
  ['logo-stacked-dark.svg', 'logo-stacked-dark.png'],
];

const browser = await chromium.launch({ headless: true });
for (const [src, out] of files) {
  const svg = await readFile(path.join(brandDir, src), 'utf8');
  const w = Number((svg.match(/\bwidth="(\d+)"/) || [])[1] || 1200);
  const h = Number((svg.match(/\bheight="(\d+)"/) || [])[1] || 400);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(brandDir, out), omitBackground: true });
  await page.close();
  console.log(`rendered ${out} (${w * 2}x${h * 2})`);
}
await browser.close();
