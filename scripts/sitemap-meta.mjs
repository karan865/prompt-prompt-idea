import fs from 'node:fs';
import path from 'node:path';

/**
 * Lightweight frontmatter reader used by astro.config.mjs (sitemap filter/serialize)
 * and scripts/check-content.mjs without pulling extra dependencies.
 */
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const yaml = match[1];
  const data = {};

  const lines = yaml.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line || /^\s/.test(line) || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let val = line.slice(colonIdx + 1).trim();

    if (val === '' && i + 1 < lines.length && /^\s+-\s/.test(lines[i + 1])) {
      const arr = [];
      let j = i + 1;
      while (j < lines.length && /^\s+-\s/.test(lines[j])) {
        const item = lines[j].replace(/^\s+-\s+/, '').trim();
        if (!item.includes(':')) {
          arr.push(stripQuotes(item));
        }
        j++;
      }
      data[key] = arr;
      continue;
    }

    if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => stripQuotes(s.trim()))
        .filter(Boolean);
      continue;
    }

    if (val === 'true') {
      data[key] = true;
    } else if (val === 'false') {
      data[key] = false;
    } else {
      data[key] = stripQuotes(val);
    }
  }
  return data;
}

function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

export function getPostSitemapMeta(postsDir = path.resolve(process.cwd(), 'src/content/posts')) {
  const includeDrafts = process.env.INCLUDE_DRAFTS === 'true';
  const posts = [];

  if (!fs.existsSync(postsDir)) {
    return {
      posts,
      excludedPaths: new Set(['/search/', '/styleguide/', '/404/']),
      lastmodMap: new Map(),
      pillarCounts: new Map(),
      categoryCounts: new Map(),
      occasionCounts: new Map(),
      authorCounts: new Map(),
    };
  }

  for (const entry of fs.readdirSync(postsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const mdxPath = path.join(postsDir, entry.name, 'index.mdx');
    const mdPath = path.join(postsDir, entry.name, 'index.md');
    const filePath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
    if (!filePath) continue;

    const raw = fs.readFileSync(filePath, 'utf8');
    const fm = parseFrontmatter(raw);
    const isDraft = fm.draft === true;
    if (isDraft && !includeDrafts) continue;

    posts.push({
      slug: String(fm.slug || entry.name),
      pillar: String(fm.pillar || ''),
      category: String(fm.category || ''),
      occasions: Array.isArray(fm.occasions) ? fm.occasions : [],
      author: String(fm.author || 'team'),
      noindex: fm.noindex === true,
      draft: isDraft,
      lastmod: String(fm.updatedDate || fm.publishDate || ''),
    });
  }

  const pillarCounts = new Map();
  const categoryCounts = new Map();
  const occasionCounts = new Map();
  const authorCounts = new Map();

  for (const p of posts) {
    // Drafts never count toward hub/author sitemap eligibility, even in INCLUDE_DRAFTS preview builds,
    // so the sitemap always matches what production pages mark as indexable.
    if (p.noindex || p.draft) continue;
    pillarCounts.set(p.pillar, (pillarCounts.get(p.pillar) || 0) + 1);
    categoryCounts.set(`${p.pillar}/${p.category}`, (categoryCounts.get(`${p.pillar}/${p.category}`) || 0) + 1);
    for (const occ of p.occasions) {
      occasionCounts.set(occ, (occasionCounts.get(occ) || 0) + 1);
    }
    authorCounts.set(p.author, (authorCounts.get(p.author) || 0) + 1);
  }

  const lastmodMap = new Map();
  const excludedPaths = new Set(['/search/', '/styleguide/', '/404/']);

  for (const p of posts) {
    const pathname = `/${p.slug}/`;
    if (p.noindex) {
      excludedPaths.add(pathname);
    } else if (p.lastmod) {
      const parsed = new Date(p.lastmod);
      if (!Number.isNaN(parsed.getTime())) {
        lastmodMap.set(pathname, parsed.toISOString());
      }
    }
  }

  return {
    posts,
    excludedPaths,
    lastmodMap,
    pillarCounts,
    categoryCounts,
    occasionCounts,
    authorCounts,
  };
}
