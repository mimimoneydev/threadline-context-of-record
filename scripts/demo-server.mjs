/**
 * Offline demo server for Threadline.
 *
 * Serves the built Custom UI from static/threadline/build so the exact same
 * interface judges see inside Forge can be opened in any browser for the demo
 * video, local QA, and screenshots. Outside the Forge iframe the bundle
 * automatically switches to its in-browser demo resolver (demo-api.js), so no
 * Atlassian tenant is required to see the full product experience.
 *
 *   node scripts/demo-server.mjs            -> http://localhost:4789
 *   PORT=3000 node scripts/demo-server.mjs
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const root = join(__dirname, '..', 'static', 'threadline', 'build');
const port = Number(process.env.PORT) || 4789;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
};

const server = createServer(async (req, res) => {
  try {
    let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    if (urlPath === '/') urlPath = '/index.html';
    const filePath = normalize(join(root, urlPath));
    if (!filePath.startsWith(root)) { res.writeHead(403); res.end('Forbidden'); return; }
    let target = filePath;
    try { const s = await stat(target); if (s.isDirectory()) target = join(target, 'index.html'); } catch { /* fall through */ }
    const data = await readFile(target);
    res.writeHead(200, { 'Content-Type': MIME[extname(target)] || 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not found');
  }
});

server.listen(port, () => {
  console.log(`Threadline demo running at http://localhost:${port}`);
  console.log('(Open in a browser - it runs the same UI as the Forge app, in offline demo mode.)');
});
