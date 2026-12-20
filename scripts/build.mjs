/**
 * Build the Threadline Custom UI frontend with esbuild.
 *
 * Inputs  : static/threadline/src/{index.html, styles.css, app.js, modules/*.js}
 * Outputs : static/threadline/build/{index.html, styles.css, main.js}
 *
 * We bundle with esbuild (the same bundler Forge uses internally) and copy the
 * static assets. Forge requires the resource directory to contain an index.html
 * that references a bundled script.
 */
import { build } from 'esbuild';
import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const src = path.join(root, 'static', 'threadline', 'src');
const out = path.join(root, 'static', 'threadline', 'build');

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

await build({
  entryPoints: [path.join(src, 'app.js')],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2020'],
  outfile: path.join(out, 'main.js'),
  sourcemap: false,
  minify: false,
  loader: { '.js': 'js' },
  logLevel: 'info',
});

// Static assets are referenced directly by index.html.
for (const file of ['index.html', 'styles.css']) {
  const from = path.join(src, file);
  if (existsSync(from)) await cp(from, path.join(out, file));
}

// Copy any icon referenced by the HTML.
const assetsSrc = path.join(root, 'static', 'threadline', 'assets');
const assetsOut = path.join(out, 'assets');
if (existsSync(assetsSrc)) {
  await mkdir(assetsOut, { recursive: true });
  for (const f of ['threadline.svg', 'agent.svg']) {
    const a = path.join(assetsSrc, f);
    if (existsSync(a)) await cp(a, path.join(assetsOut, f));
  }
}

console.log('Threadline frontend built ->', path.relative(root, out));
