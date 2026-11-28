import fs from 'node:fs';
import path from 'node:path';
import { exiftool } from 'exiftool-vendored';

const ROOT = process.cwd();
const DEFAULT_TARGET = path.join(ROOT, 'src/content/posts');
const IMG_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const DIGITAL_SOURCE_TYPE = 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia';

function collectImages(targetPath, out = []) {
  if (!fs.existsSync(targetPath)) return out;
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (IMG_EXTS.has(path.extname(targetPath).toLowerCase())) out.push(targetPath);
    return out;
  }
  for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
    const full = path.join(targetPath, entry.name);
    if (entry.isDirectory()) collectImages(full, out);
    else if (entry.isFile() && IMG_EXTS.has(path.extname(entry.name).toLowerCase())) out.push(full);
  }
  return out;
}

async function main() {
  const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  const targets = args.length > 0 ? args.map((a) => path.resolve(ROOT, a)) : [DEFAULT_TARGET];
  const files = targets.flatMap((t) => collectImages(t));

  if (files.length === 0) {
    console.log('No images found to tag.');
    return;
  }

  let tagged = 0;
  try {
    for (const file of files) {
      const existing = await exiftool.read(file);
      const currentVal = String(existing.DigitalSourceType || '');
      if (currentVal.includes('trainedAlgorithmicMedia')) {
        console.log(`[skip] ${path.relative(ROOT, file)} (already tagged)`);
        continue;
      }
      await exiftool.write(
        file,
        { DigitalSourceType: DIGITAL_SOURCE_TYPE },
        { writeArgs: ['-overwrite_original'] },
      );
      const verify = await exiftool.read(file);
      console.log(`[tagged] ${path.relative(ROOT, file)} -> ${verify.DigitalSourceType}`);
      tagged++;
    }
    console.log(`[tag-ai-images] Processed ${files.length} files (${tagged} newly tagged).`);
  } finally {
    await exiftool.end();
  }
}

main().catch((err) => {
  console.error('[tag-ai-images] Error:', err);
  process.exit(1);
});
