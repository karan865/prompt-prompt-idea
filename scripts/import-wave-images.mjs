import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const MANIFEST = path.join(ROOT, 'SEO-Documents/pending-tasks/generated-artifacts-manifest.json');
const POST_DIR = path.join(ROOT, 'src/content/posts/couple-photo-prompts');
const MDX_PATH = path.join(POST_DIR, 'index.mdx');

async function main() {
  const items = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  let mdx = fs.readFileSync(MDX_PATH, 'utf8');
  let imported = 0;

  for (const item of items) {
    if (!fs.existsSync(item.artifactPath)) {
      console.warn(`[SKIP] Missing artifact: ${item.artifactPath}`);
      continue;
    }

    const outName = `couple-prompt-${item.id}.jpg`;
    const outPath = path.join(POST_DIR, outName);
    const width = 1080;
    const height = item.aspect === '9:16' ? 1920 : 1350;

    await sharp(item.artifactPath)
      .resize(width, height, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 90, mozjpeg: true })
      .toFile(outPath);

    // Insert src + alt right after `title: "..."` for this id if not already present
    const blockRe = new RegExp(
      `(- id: "${item.id}"[\\s\\S]*?title: "[^"]*"\\r?\\n)(?!\\s*src:)`,
      'm',
    );
    const escAlt = item.alt.replace(/"/g, '\\"');
    if (blockRe.test(mdx)) {
      mdx = mdx.replace(blockRe, `$1    src: "./${outName}"\n    alt: "${escAlt}"\n`);
    }
    imported++;
    console.log(`[OK] #${item.num} ${item.id} -> ${outName} (${width}x${height})`);
  }

  const totalImages = (mdx.match(/src: "\.\/couple-prompt-/g) || []).length;
  const remaining = 74 - totalImages;
  mdx = mdx.replace(
    /\(Draft preview: \d+ of 74 sample photos generated so far; remaining \d+ pending\.\)/,
    remaining > 0
      ? `(Draft preview: ${totalImages} of 74 sample photos generated so far; remaining ${remaining} pending.)`
      : '',
  );
  mdx = mdx.replace(
    /\(\d+ real AI examples added so far; the remaining \d+ slots are ready to fill\)/,
    remaining > 0
      ? `(${totalImages} real AI examples added so far; the remaining ${remaining} slots are ready to fill)`
      : 'with a sample photo for every prompt',
  );

  fs.writeFileSync(MDX_PATH, mdx, 'utf8');
  console.log(`\nImported ${imported} images. Total gallery images wired in index.mdx: ${totalImages}/74.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
