import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2);
let dirArg = '';
let outArg = '';
const positional = [];

for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '--dir' && args[i + 1]) {
    dirArg = args[++i];
  } else if (a.startsWith('--dir=')) {
    dirArg = a.slice('--dir='.length);
  } else if (a === '--out' && args[i + 1]) {
    outArg = args[++i];
  } else if (a.startsWith('--out=')) {
    outArg = a.slice('--out='.length);
  } else {
    positional.push(a);
  }
}

const DIR = path.resolve(process.cwd(), dirArg || 'src/content/posts/couple-photo-prompts');
const OUT = outArg
  ? (path.isAbsolute(outArg) ? outArg : path.join(DIR, outArg))
  : path.join(DIR, 'couple-photo-prompts-hero.jpg');

// Preferred panels (#7, #21, #41); fallback to currently available real panels (#7, #11, #73)
const preferred = [
  'couple-prompt-golden-hour-mustard-field.jpg',
  'couple-prompt-red-saree-cream-kurta-haveli.jpg',
  'couple-prompt-90s-bollywood-poster.jpg',
];
const fallbacks = [
  'couple-prompt-golden-hour-mustard-field.jpg',
  'couple-prompt-lakeside-boat-dusk.jpg',
  'couple-prompt-two-photos-wedding-portrait.jpg',
];

const chosen =
  positional.length >= 3
    ? positional.slice(0, 3)
    : preferred.every((f) => fs.existsSync(path.join(DIR, f)))
      ? preferred
      : fallbacks;

async function main() {
  const panelW = 396;
  const panelH = 630;
  const gap = 6;

  const buffers = await Promise.all(
    chosen.map((name) =>
      sharp(path.join(DIR, name))
        .resize(panelW, panelH, { fit: 'cover', position: 'attention' })
        .toBuffer(),
    ),
  );

  await sharp({
    create: {
      width: 1200,
      height: 630,
      channels: 3,
      background: { r: 23, g: 21, b: 31 },
    },
  })
    .composite([
      { input: buffers[0], left: 0, top: 0 },
      { input: buffers[1], left: panelW + gap, top: 0 },
      { input: buffers[2], left: (panelW + gap) * 2, top: 0 },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(OUT);

  console.log('Generated hero collage:', OUT, 'from', chosen.join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
