import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(DIST_DIR);
console.log(`Total dist/ files: ${files.length} (Cloudflare limit: 20,000)`);

const cssFiles = files.filter((f) => f.endsWith('.css'));
let totalCssGz = 0;
for (const f of cssFiles) {
  const gz = zlib.gzipSync(fs.readFileSync(f)).length;
  totalCssGz += gz;
  console.log(`  CSS: ${path.basename(f)} -> ${(gz / 1024).toFixed(2)} KB gz`);
}
console.log(`Total CSS gz: ${(totalCssGz / 1024).toFixed(2)} KB (target < 25 KB)`);

const jsFiles = files.filter((f) => f.endsWith('.js') && f.includes(`${path.sep}_astro${path.sep}`));
let totalJsGz = 0;
for (const f of jsFiles) {
  const gz = zlib.gzipSync(fs.readFileSync(f)).length;
  totalJsGz += gz;
  console.log(`  JS: ${path.basename(f)} -> ${(gz / 1024).toFixed(2)} KB gz`);
}
console.log(`Total first-party _astro JS gz (all scripts combined): ${(totalJsGz / 1024).toFixed(2)} KB (budget <= 15 KB per post)`);

const htmlFiles = files.filter((f) => f.endsWith('.html'));
let jsonLdCount = 0;
for (const h of htmlFiles) {
  const txt = fs.readFileSync(h, 'utf8');
  const re = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let m;
  while ((m = re.exec(txt)) !== null) {
    JSON.parse(m[1]);
    jsonLdCount++;
  }
}
console.log(`Validated JSON-LD blocks across ${htmlFiles.length} HTML files: ${jsonLdCount} (all valid JSON)`);

const samplePost = path.join(DIST_DIR, 'demo-couple-photo-prompts/index.html');
if (fs.existsSync(samplePost)) {
  const postGz = zlib.gzipSync(fs.readFileSync(samplePost)).length;
  console.log(`Sample prompt post HTML size: ${(postGz / 1024).toFixed(2)} KB gz (target < 60 KB)`);
}

for (const xmlName of ['sitemap-index.xml', 'sitemap-0.xml', 'image-sitemap.xml', 'robots.txt']) {
  const p = path.join(DIST_DIR, xmlName);
  if (fs.existsSync(p)) {
    console.log(`\n--- ${xmlName} ---`);
    console.log(fs.readFileSync(p, 'utf8').slice(0, 900));
  }
}
