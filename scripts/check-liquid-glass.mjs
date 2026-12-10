import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const root = new URL('../assets/js/components/liquid-glass/', import.meta.url);
const manifest = JSON.parse(await readFile(new URL('upstream.json', root), 'utf8'));
for (const [file, expected] of Object.entries(manifest.files)) {
  const content = await readFile(new URL(file, root));
  assert.equal(createHash('sha256').update(content).digest('hex'), expected, `${file} differs from the installed Liquid Glass source`);
}
console.log(`Liquid Glass: ${Object.keys(manifest.files).length} upstream files unchanged.`);
