/**
 * Choose which manifest variant is the active manifest.yml.
 *
 *   full  -> the full manifest (default): Jira UI + Rovo agent/skills/MCP +
 *            Teamwork Graph consumption (read scopes) + graph:connector ingestion
 *            (webtrigger, scheduledTrigger, connector lifecycle functions).
 *
 *   core  -> a derived manifest for tenants where graph:connector cannot be
 *            deployed: it keeps the same Jira UI, Rovo and MCP surface and still
 *            CONSUMES Teamwork Graph, but drops the connector ingestion modules
 *            and the three connector functions. Everything else is identical, so
 *            the app still "runs consistently" and "functions as depicted".
 *
 * The active manifest.yml is regenerated from the full manifest each time, which
 * keeps a single source of truth and avoids the two files drifting apart.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const fullPath = path.join(root, 'manifests', 'manifest.full.yml');
const corePath = path.join(root, 'manifests', 'manifest.core.yml');
const active = path.join(root, 'manifest.yml');

const choice = process.argv[2] || 'full';
if (!['full', 'core'].includes(choice)) {
  console.error('Usage: npm run manifest:<full|core>');
  process.exit(1);
}

// First ensure the full variant exists as the source of truth.
let fullText;
try {
  fullText = await readFile(fullPath, 'utf8');
} catch {
  // Generate the full variant from the current active manifest the first time.
  fullText = await readFile(active, 'utf8');
  await writeFile(fullPath, fullText);
  console.log('Created manifests/manifest.full.yml from current manifest.yml.');
}

if (choice === 'full') {
  await writeFile(active, fullText);
  console.log('Active manifest: FULL (all modules, including Teamwork Graph connector).');
  process.exit(0);
}

/* ---- Derive the core variant by removing connector-only pieces ---- */
const removeBlock = (text, startMarker, endMarker) => {
  // Remove a top-level module block delimited by `marker:` and the next
  // sibling `marker:` or `resources:`/`function:`. We key on indentation.
  const lines = text.split('\n');
  const out = [];
  let skipping = false;
  let skipIndent = -1;
  for (const line of lines) {
    const indent = line.length - line.trimStart().length;
    if (line.trimStart().startsWith(startMarker)) {
      skipping = true;
      skipIndent = indent;
      continue;
    }
    if (skipping) {
      const isSibling = indent <= skipIndent && line.trim().length > 0 && !line.startsWith(' '.repeat(skipIndent + 1));
      const isEof = line.trim() === '';
      if (isSibling && !isEof) { skipping = false; }
      else { continue; }
    }
    out.push(line);
  }
  return out.join('\n');
};

let core = fullText;
core = removeBlock(core, 'graph:connector:');
core = removeBlock(core, 'webtrigger:');

// Drop the three connector-only function entries from the function block.
core = core
  .replace(/^\s*- key: validateConnectionFn[\s\S]*?handler: index\.onConnectionChange\n/m, '')
  .replace(/^\s*- key: ingestionFn\n\s*handler: index\.ingestEvidence\n/m, '');

await writeFile(corePath, core);
await writeFile(active, core);
console.log('Active manifest: CORE (no graph:connector; still consumes Teamwork Graph).');
