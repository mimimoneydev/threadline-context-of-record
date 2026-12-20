/**
 * Replace the placeholder Forge app.id in manifest.yml.
 *
 * Usage: npm run set-app-id -- ari:cloud:ecosystem::app/<uuid>
 */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.resolve(__dirname, '..', 'manifest.yml');

const id = process.argv[2];
if (!id || !/^ari:cloud:ecosystem::app\//.test(id)) {
  console.error('Usage: npm run set-app-id -- ari:cloud:ecosystem::app/<uuid>');
  process.exit(1);
}

const text = await readFile(manifestPath, 'utf8');
const next = text.replace(/id:\s*"ari:cloud:ecosystem::app\/[^"]*"/, `id: "${id}"`);
if (next === text) {
  console.error('Could not find an app.id line to replace. Is manifest.yml present?');
  process.exit(1);
}
await writeFile(manifestPath, next);
console.log(`Updated manifest.yml app.id to ${id}`);
