// Usage: node scripts/shingle-scan.mjs <slug> [n=25] [max=3]
// Fails if any n-word block in <main> of dist/<slug>/index.html repeats more than `max` times.
import fs from 'node:fs';

const [slug, nArg, maxArg] = process.argv.slice(2);
if (!slug) { console.error('usage: node scripts/shingle-scan.mjs <slug> [n] [max]'); process.exit(2); }
const n = Number(nArg ?? 25);
const max = Number(maxArg ?? 3);

const html = fs.readFileSync(`dist/${slug}/index.html`, 'utf8');
const main = (html.match(/<main[\s\S]*?<\/main>/i) ?? [html])[0]
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z#0-9]+;/gi, ' ');

const words = main.toLowerCase().split(/\s+/).filter(Boolean);
const counts = new Map();
for (let i = 0; i + n <= words.length; i++) {
  const key = words.slice(i, i + n).join(' ');
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

const bad = [...counts].filter(([, c]) => c > max);
if (bad.length) {
  console.error(`FAIL: ${bad.length} blocks of ${n} words repeat more than ${max}x`);
  for (const [k, c] of bad.slice(0, 10)) console.error(`${c}x  ${k}`);
  process.exit(1);
}
console.log(`OK: no ${n}-word block repeats more than ${max}x in dist/${slug}/index.html`);
