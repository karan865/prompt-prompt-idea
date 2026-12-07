import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { PILLARS, CATEGORIES, OCCASIONS } from './taxonomy-slugs.mjs';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'src/content/posts');
const DIST_DIR = path.join(ROOT, 'dist');
const POST_BUILD = process.argv.includes('--post-build');
const INCLUDE_DRAFTS = process.env.INCLUDE_DRAFTS === 'true';

const RESERVED = new Set([
  'about',
  'contact',
  'privacy-policy',
  'terms',
  'ai-disclosure',
  'image-license',
  'editorial-policy',
  'disclaimer',
  'search',
  'styleguide',
  'occasions',
  'authors',
  'tools',
  '404',
  ...PILLARS,
]);

const PILLAR_SET = new Set(PILLARS);
const CATEGORY_SET = new Set(CATEGORIES);
const OCCASION_SET = new Set(OCCASIONS);
const UNEXPANDED_TOKEN_RE = /\[(LOCK\w*|NEG\w*|SKIN)\]|\{LOCK\w*\}/;
const UNEXPANDED_MDX_RE = /\[(LOCK\w*|NEG\w*|SKIN)\]/;

function parseYamlFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const lines = match[1].split(/\r?\n/);

  const fm = {
    title: '',
    subhead: '',
    description: '',
    slug: '',
    type: '',
    pillar: '',
    category: '',
    occasions: [],
    draft: false,
    noindex: false,
    heroSrc: '',
    heroAlt: '',
    cardSrc: '',
    cardAlt: '',
    gallery: [],
  };

  let section = '';
  let currentGallery = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) continue;

    if (/^[a-zA-Z0-9_]+:/.test(line)) {
      if (currentGallery) {
        fm.gallery.push(currentGallery);
        currentGallery = null;
      }
      const idx = line.indexOf(':');
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      section = key;

      if (key === 'title' || key === 'subhead' || key === 'description' || key === 'slug' || key === 'type' || key === 'pillar' || key === 'category') {
        fm[key] = unquote(val);
      } else if (key === 'draft' || key === 'noindex') {
        fm[key] = val === 'true';
      } else if (key === 'occasions' && val.startsWith('[')) {
        fm.occasions = val
          .slice(1, -1)
          .split(',')
          .map((s) => unquote(s.trim()))
          .filter(Boolean);
      }
      continue;
    }

    if (section === 'hero') {
      const srcM = line.match(/^\s+src:\s*(.+)$/);
      if (srcM) fm.heroSrc = unquote(srcM[1].trim());
      const altM = line.match(/^\s+alt:\s*(.+)$/);
      if (altM) fm.heroAlt = unquote(altM[1].trim());
    } else if (section === 'card') {
      const srcM = line.match(/^\s+src:\s*(.+)$/);
      if (srcM) fm.cardSrc = unquote(srcM[1].trim());
      const altM = line.match(/^\s+alt:\s*(.+)$/);
      if (altM) fm.cardAlt = unquote(altM[1].trim());
    } else if (section === 'occasions' && /^\s+-\s/.test(line)) {
      fm.occasions.push(unquote(line.replace(/^\s+-\s+/, '').trim()));
    } else if (section === 'gallery') {
      if (/^\s+-\s/.test(line)) {
        if (currentGallery) fm.gallery.push(currentGallery);
        currentGallery = { id: '', src: '', alt: '', title: '', quote: '', lang: '' };
        const inline = line.replace(/^\s+-\s+/, '').trim();
        const kv = inline.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
        if (kv && kv[1] in currentGallery) {
          currentGallery[kv[1]] = unquote(kv[2].trim());
        }
      } else if (currentGallery) {
        const kv = line.match(/^\s+([a-zA-Z0-9_]+):\s*(.*)$/);
        if (kv && kv[1] in currentGallery) {
          currentGallery[kv[1]] = unquote(kv[2].trim());
        }
      }
    }
  }

  if (currentGallery) fm.gallery.push(currentGallery);
  return fm;
}

function unquote(s) {
  if (s.startsWith('"') && s.endsWith('"')) {
    return s.slice(1, -1).replaceAll('\\"', '"').replaceAll('\\\\', '\\');
  }
  if (s.startsWith("'") && s.endsWith("'")) {
    return s.slice(1, -1).replaceAll("''", "'");
  }
  return s;
}

function firstNumber(str) {
  const m = (str || '').match(/\b(\d+)\b/);
  return m ? Number(m[1]) : 0;
}

function walkHtml(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, out);
    else if (entry.isFile() && entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function sha1File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha1').update(buf).digest('hex');
}

function run() {
  const errors = [];
  const warnings = [];
  const seenSlugs = new Set();
  const seenImageHashes = new Map();

  let totalPosts = 0;
  let publishedPosts = 0;
  let totalImages = 0;

  if (!fs.existsSync(POSTS_DIR)) {
    console.log('No posts directory yet. Skipping post checks.');
    return;
  }

  const dirs = fs.readdirSync(POSTS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());

  for (const dir of dirs) {
    const mdxPath = path.join(POSTS_DIR, dir.name, 'index.mdx');
    const mdPath = path.join(POSTS_DIR, dir.name, 'index.md');
    const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
    if (!filePath) continue;

    totalPosts++;
    const raw = fs.readFileSync(filePath, 'utf8');

    // Token guard in post source files (frontmatter checks {LOCK} too; MDX body allows JSX {LOCK} expression)
    const fmMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (UNEXPANDED_MDX_RE.test(raw) || (fmMatch && UNEXPANDED_TOKEN_RE.test(fmMatch[1]))) {
      errors.push(`${dir.name}: Unexpanded token ([LOCK]/[NEG]/{LOCK}) found in ${path.basename(filePath)}`);
    }

    const fm = parseYamlFrontmatter(raw);
    if (!fm) {
      errors.push(`${dir.name}: Missing or invalid YAML frontmatter`);
      continue;
    }

    const slug = fm.slug || dir.name;
    if (seenSlugs.has(slug)) {
      errors.push(`${dir.name}: Duplicate slug "${slug}"`);
    }
    seenSlugs.add(slug);

    if (RESERVED.has(slug)) {
      errors.push(`${dir.name}: Slug "${slug}" collides with a reserved route`);
    }

    if (!PILLAR_SET.has(fm.pillar)) {
      errors.push(`${dir.name}: Invalid pillar "${fm.pillar}"`);
    }

    if (!CATEGORY_SET.has(`${fm.pillar}/${fm.category}`)) {
      errors.push(`${dir.name}: Invalid category "${fm.category}" for pillar "${fm.pillar}"`);
    }

    for (const occ of fm.occasions) {
      if (!OCCASION_SET.has(occ)) {
        errors.push(`${dir.name}: Unknown occasion "${occ}"`);
      }
    }

    if (fm.title.length < 20 || fm.title.length > 70) {
      errors.push(`${dir.name}: Title length (${fm.title.length}) must be 20–70 chars`);
    }

    if (fm.description.length < 120 || fm.description.length > 160) {
      errors.push(`${dir.name}: Description length (${fm.description.length}) must be 120–160 chars`);
    }

    if (!fm.draft) {
      if (!fm.heroSrc) errors.push(`${dir.name}: Hero image src is required for published posts`);
      if (!fm.heroAlt || fm.heroAlt.length < 15) {
        errors.push(`${dir.name}: Hero alt text missing or < 15 chars`);
      }
    } else {
      if (!fm.heroSrc) {
        warnings.push(`${dir.name} (draft): Hero image still pending generation`);
      } else if (!fm.heroAlt || fm.heroAlt.length < 15) {
        errors.push(`${dir.name}: Hero alt text missing or < 15 chars`);
      }
    }

    if (fm.gallery.length > 120) {
      errors.push(`${dir.name}: Too many gallery images (${fm.gallery.length} > 120 max)`);
    }

    const alts = new Set();
    const ids = new Set();
    const srcs = new Set();
    const quotes = new Set();
    let pendingImages = 0;
    let itemsWithSrc = 0;

    const recordImageHash = (relSrc, label) => {
      if (!relSrc) return;
      const absPath = path.resolve(POSTS_DIR, dir.name, relSrc);
      if (!fs.existsSync(absPath) || !fs.statSync(absPath).isFile()) return;
      const hash = sha1File(absPath);
      const prev = seenImageHashes.get(hash);
      if (prev && prev.postDir !== dir.name) {
        errors.push(`${dir.name}: Image "${relSrc}" (${label}) duplicates image in "${prev.postDir}" (${prev.relSrc}) [SHA-1 ${hash.slice(0, 10)}]`);
      } else if (!prev) {
        seenImageHashes.set(hash, { postDir: dir.name, relSrc });
      }
    };

    recordImageHash(fm.heroSrc, 'hero');
    if (fm.cardSrc) {
      recordImageHash(fm.cardSrc, 'card');
      if (!fm.cardAlt || fm.cardAlt.length < 15) errors.push(`${dir.name}: Card alt text missing or < 15 chars`);
      if (fm.cardAlt && fm.cardAlt === fm.heroAlt) errors.push(`${dir.name}: Card alt must differ from hero alt`);
    }

    fm.gallery.forEach((item, idx) => {
      if (!item.src) {
        pendingImages++;
      } else {
        itemsWithSrc++;
        const srcKey = path.basename(item.src).toLowerCase();
        if (srcs.has(srcKey)) {
          errors.push(`${dir.name}: Duplicate gallery src filename "${item.src}" at item #${idx + 1}`);
        }
        srcs.add(srcKey);
        recordImageHash(item.src, `gallery #${idx + 1}`);
      }

      if (!item.alt || item.alt.length < 15) {
        if (item.src) {
          errors.push(`${dir.name}: Gallery item #${idx + 1} missing alt or < 15 chars`);
        }
      } else if (alts.has(item.alt)) {
        errors.push(`${dir.name}: Duplicate alt text in gallery item #${idx + 1}`);
      }
      if (item.alt) alts.add(item.alt);

      if (item.id) {
        if (ids.has(item.id)) {
          errors.push(`${dir.name}: Duplicate gallery id "${item.id}"`);
        }
        ids.add(item.id);
      } else if (!fm.draft && fm.type === 'wishes') {
        errors.push(`${dir.name}: Wishes gallery item #${idx + 1} missing id`);
      }

      if (fm.type === 'wishes') {
        const qNorm = (item.quote || '').trim();
        if (!qNorm) {
          if (!fm.draft) {
            errors.push(`${dir.name}: Wishes gallery item #${idx + 1} missing quote`);
          }
        } else if (quotes.has(qNorm)) {
          errors.push(`${dir.name}: Duplicate quote in wishes gallery item #${idx + 1}: "${qNorm.slice(0, 40)}..."`);
        } else {
          quotes.add(qNorm);
        }
      }
    });

    if (pendingImages > 0) {
      warnings.push(`${dir.name}${fm.draft ? ' (draft)' : ''}: ${pendingImages} of ${fm.gallery.length} gallery images still pending generation`);
    }

    if (fm.type === 'prompts' || fm.type === 'wishes') {
      const titleNum = firstNumber(fm.title);
      const subheadNum = firstNumber(fm.subhead);
      const claimedCount = Math.max(titleNum, subheadNum);
      if (claimedCount > 0) {
        if (claimedCount > fm.gallery.length) {
          const msg = `${dir.name}: Title/subhead claims "${claimedCount}" items, but gallery has only ${fm.gallery.length} items`;
          if (!fm.draft) errors.push(msg);
          else warnings.push(msg);
        }
        if (!fm.draft && claimedCount > itemsWithSrc) {
          const msg = `${dir.name}: Title/subhead claims "${claimedCount}" items, but only ${itemsWithSrc} gallery items have a src image`;
          // On a wishes page the image IS the item ("100 HD images"). An indexable wishes page
          // that promises images it doesn't show is misleading to searchers (GOOGLE-SAFE-RULES §2.2),
          // so it must stay `noindex: true` until the images exist or the count is corrected.
          // Prompt pages keep a warning: the prompt text is the deliverable there.
          if (fm.type === 'wishes' && !fm.noindex) {
            errors.push(`${msg}. Indexable wishes pages must show every promised image: set "noindex: true" until they are added.`);
          } else {
            warnings.push(msg);
          }
        }
      }
    }

    // Post-build guard: every gallery item that has a src must render as a real image.
    // (Caught a bug where MDX passed raw "./file.jpg" strings and all wishes cards showed placeholders.)
    const builtHtml = path.join(DIST_DIR, slug, 'index.html');
    // Only after `astro build` (--post-build): before it, dist/ may be stale from an older build.
    if (POST_BUILD && !fm.draft && fs.existsSync(builtHtml)) {
      const html = fs.readFileSync(builtHtml, 'utf8');
      const placeholders = (html.match(/(Artwork|Sample photo) coming soon/g) || []).length;
      const expectedPlaceholders = fm.gallery.length - itemsWithSrc;
      if (placeholders > expectedPlaceholders) {
        errors.push(
          `${dir.name}: built page shows ${placeholders} "coming soon" placeholders but only ${expectedPlaceholders} gallery items lack a src. Images are not resolving in dist/${slug}/index.html`,
        );
      }
    }

    if (!fm.draft || INCLUDE_DRAFTS) {
      publishedPosts++;
      totalImages += 1 + fm.gallery.length;
    }
  }

  // Token guard on built dist/*.html if dist/ already exists (or post-build check)
  const htmlFiles = walkHtml(DIST_DIR);
  for (const htmlFile of htmlFiles) {
    const html = fs.readFileSync(htmlFile, 'utf8');
    if (UNEXPANDED_TOKEN_RE.test(html)) {
      errors.push(`${path.relative(ROOT, htmlFile)}: Unexpanded token ([LOCK]/[NEG]/{LOCK}) found in built HTML`);
    }
  }

  const projectedFiles = 120 + publishedPosts * 3 + totalImages * 3;
  if (projectedFiles > 15000) {
    warnings.push(`Projected dist/ file count (${projectedFiles}) exceeds 15,000 warning threshold (Cloudflare limit: 20,000). Plan R2 migration.`);
  }

  console.log(
    `[check-content] Checked ${totalPosts} post folders (${publishedPosts} included in build). Projected dist/ files: ~${projectedFiles}`,
  );

  for (const w of warnings) console.warn(`[WARN] ${w}`);
  if (errors.length > 0) {
    console.error('[ERROR] Content validation failed:');
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
}

run();
