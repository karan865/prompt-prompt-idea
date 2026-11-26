import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function resolveDistTarget(hrefPath) {
  const clean = hrefPath.split('#')[0].split('?')[0];
  if (!clean || clean === '/') {
    return fs.existsSync(path.join(DIST_DIR, 'index.html'));
  }
  const rel = clean.replace(/^\/+/, '');
  if (fs.existsSync(path.join(DIST_DIR, rel))) return true;
  if (fs.existsSync(path.join(DIST_DIR, rel, 'index.html'))) return true;
  if (fs.existsSync(path.join(DIST_DIR, `${rel}.html`))) return true;
  return false;
}

function run() {
  if (!fs.existsSync(DIST_DIR)) {
    console.error('dist/ does not exist. Run npm run build first.');
    process.exit(1);
  }

  const htmlFiles = walkHtml(DIST_DIR);
  const broken = [];
  let checkedLinks = 0;

  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    const hrefRegex = /href="([^"]+)"/g;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const href = m[1];
      if (
        !href ||
        href.startsWith('#') ||
        href.startsWith('http://') ||
        href.startsWith('https://') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:')
      ) {
        continue;
      }
      if (!href.startsWith('/')) continue;
      checkedLinks++;
      if (!resolveDistTarget(href)) {
        broken.push({
          source: path.relative(DIST_DIR, file),
          href,
        });
      }
    }
  }

  console.log(`[check-links] Scanned ${htmlFiles.length} HTML files and verified ${checkedLinks} internal links.`);
  if (broken.length > 0) {
    console.error('[ERROR] Broken internal links found:');
    for (const b of broken) {
      console.error(`  - ${b.source} -> ${b.href}`);
    }
    process.exit(1);
  }
  console.log('[check-links] Zero broken internal links.');
}

run();
