import fs from 'node:fs';
import path from 'node:path';

const slug = process.argv[2];
if (!slug) {
  console.error('Usage: node scripts/verify-post-html.mjs <slug>');
  process.exit(1);
}

const htmlPath = path.join(process.cwd(), 'dist', slug, 'index.html');
if (!fs.existsSync(htmlPath)) {
  console.error(`Missing built HTML: ${htmlPath}`);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

const h2Ids = [...html.matchAll(/<h2\b[^>]*\bid=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
const h3Ids = [...html.matchAll(/<h3\b[^>]*\bid=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
const allIds = new Set([...html.matchAll(/\bid=["']([^"']+)["']/gi)].map((m) => m[1]));

const chipNavs = [...html.matchAll(/aria-label=["']Jump to section["'][\s\S]*?<\/nav>/gi)];
const chipHrefs = chipNavs.flatMap((m) => [...m[0].matchAll(/href=["']#([^"']+)["']/gi)].map((h) => h[1]));
const brokenChips = chipHrefs.filter((id) => !allIds.has(id));
const nonH2Chips = chipHrefs.filter((id) => !h2Ids.includes(id));

const jsonLds = [...html.matchAll(/<script type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].map((m) =>
  JSON.parse(m[1]),
);
const flatSchemas = jsonLds.flat();
const schemaTypes = flatSchemas.map((s) => s['@type']);
const itemList = flatSchemas.find((s) => s['@type'] === 'ItemList');
const faqSchema = flatSchemas.find((s) => s['@type'] === 'FAQPage');
const blogPosting = flatSchemas.find((s) => s['@type'] === 'BlogPosting');

const promptBlocks = [...html.matchAll(/<p class="[^"]*font-mono[^"]*select-all[^"]*">([\s\S]*?)<\/p>/gi)].length;
const wishCards = [...html.matchAll(/data-wish-quote\b/gi)].length;
const faqDetails = [...html.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi)].filter((m) => !m[0].includes('font-mono')).length;
const h1Count = [...html.matchAll(/<h1\b[^>]*>/gi)].length;
const canonicalM = html.match(/<link rel=["']canonical["'] href=["']([^"']+)["']/i);
const titleM = html.match(/<title>([^<]+)<\/title>/i);

console.log(`=== HTML QA: /${slug}/ ===`);
console.log('H1 count:', h1Count, '| Title:', titleM?.[1], '| Canonical:', canonicalM?.[1]);
console.log('H2 ids:', h2Ids.length, '| H3 ids:', h3Ids.length);
console.log('ChipNav hrefs:', chipHrefs.length, '| Broken:', brokenChips, '| Non-H2:', nonH2Chips);
console.log('JSON-LD types:', schemaTypes.join(', '));
console.log('BlogPosting headline:', blogPosting?.headline);
if (itemList) console.log('ItemList numberOfItems:', itemList.numberOfItems);
if (faqSchema) console.log('FAQPage schema items:', faqSchema.mainEntity?.length);
console.log('Raw HTML prompt blocks:', promptBlocks, '| Wish quote cards:', wishCards, '| FAQ details/items:', faqDetails);
if (brokenChips.length > 0) {
  console.error('ERROR: Broken ChipNav anchors:', brokenChips);
  process.exit(1);
}
