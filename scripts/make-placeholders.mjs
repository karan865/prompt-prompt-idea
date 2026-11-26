import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'src/content/posts');
const PUBLIC_DIR = path.join(ROOT, 'public');
const BRAND_DIR = path.join(ROOT, 'src/assets/brand');

const PALETTES = [
  ['#4B31C4', '#8F7CFF', '#FFB547'],
  ['#6E56F8', '#C845E8', '#FF8A3D'],
  ['#9D174D', '#EC4899', '#FDBA74'],
  ['#D97706', '#F59E0B', '#FDE68A'],
  ['#1E3A8A', '#6366F1', '#A78BFA'],
  ['#0F766E', '#14B8A6', '#5EEAD4'],
  ['#7C2D12', '#EA580C', '#FDBA74'],
  ['#312E81', '#7C3AED', '#F472B6'],
];

function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

async function generateCard({ outPath, width, height, label, sublabel, paletteIndex = 0 }) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const [c1, c2, c3] = PALETTES[paletteIndex % PALETTES.length];
  const titleSize = Math.round(Math.min(width, height) * 0.056);
  const subSize = Math.round(titleSize * 0.56);

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="55%" stop-color="${c2}"/>
        <stop offset="100%" stop-color="${c3}"/>
      </linearGradient>
      <radialGradient id="glow" cx="72%" cy="25%" r="55%">
        <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.32"/>
        <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
      </radialGradient>
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="linear" slope="0.06"/></feComponentTransfer>
      </filter>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect width="${width}" height="${height}" fill="url(#glow)"/>
    <circle cx="${Math.round(width * 0.2)}" cy="${Math.round(height * 0.78)}" r="${Math.round(Math.min(width, height) * 0.28)}" fill="#FFFFFF" fill-opacity="0.1"/>
    <rect width="${width}" height="${height}" filter="url(#noise)"/>
    <rect x="${Math.round(width * 0.08)}" y="${Math.round(height * 0.36)}" width="${Math.round(width * 0.84)}" height="${Math.round(height * 0.28)}" rx="28" fill="#17151F" fill-opacity="0.34" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="2"/>
    <text x="50%" y="48%" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="${titleSize}" font-weight="700" letter-spacing="-0.5">
      ${escapeXml(label)}
    </text>
    <text x="50%" y="56%" text-anchor="middle" fill="#F3F1FF" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="${subSize}" font-weight="500" opacity="0.9">
      ${escapeXml(sublabel)}
    </text>
  </svg>`;

  await sharp(Buffer.from(svg))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(outPath);
}

async function generateBrandIcons() {
  const markSvg = fs.readFileSync(path.join(ROOT, 'public/favicon.svg'));

  await sharp(markSvg)
    .resize(180, 180)
    .png()
    .toFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'));

  // Create a 32x32 PNG wrapped as valid ICO container
  const png32 = await sharp(markSvg).resize(32, 32).png().toBuffer();
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);

  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png32.length, 8);
  entry.writeUInt32LE(22, 12);

  fs.writeFileSync(path.join(PUBLIC_DIR, 'favicon.ico'), Buffer.concat([header, entry, png32]));

  await generateCard({
    outPath: path.join(PUBLIC_DIR, 'og-default.jpg'),
    width: 1200,
    height: 630,
    label: 'Photo Prompt Ideas',
    sublabel: 'AI Photo Prompts · Wishes Images · Photo Ideas',
    paletteIndex: 1,
  });

  await generateCard({
    outPath: path.join(BRAND_DIR, 'styleguide-sample.jpg'),
    width: 1080,
    height: 1350,
    label: 'Styleguide Sample · 4:5',
    sublabel: 'Demo Preview Asset',
    paletteIndex: 0,
  });
}

async function generateDemoPostsMedia() {
  // 1. demo-couple-photo-prompts (1 hero + 8 portraits)
  const coupleDir = path.join(POSTS_DIR, 'demo-couple-photo-prompts');
  await generateCard({
    outPath: path.join(coupleDir, 'couple-photo-prompts-hero.jpg'),
    width: 1200,
    height: 630,
    label: 'Couple AI Photo Prompts',
    sublabel: 'Demo Preview · Gemini & ChatGPT',
    paletteIndex: 2,
  });

  const coupleLabels = [
    'Couple · Rain · 01',
    'Couple · Golden Hour · 02',
    'Couple · Retro Cafe · 03',
    'Couple · Rooftop Sunset · 04',
    'Couple · Polaroid Vintage · 05',
    'Couple · Festive Lights · 06',
    'Couple · Beach Walk · 07',
    'Couple · Winter Cozy · 08',
  ];
  for (let i = 0; i < coupleLabels.length; i++) {
    await generateCard({
      outPath: path.join(coupleDir, `couple-photo-prompt-0${i + 1}.jpg`),
      width: 1080,
      height: 1350,
      label: coupleLabels[i],
      sublabel: '4:5 Portrait · AI Demo',
      paletteIndex: i,
    });
  }

  // 2. demo-good-morning-images-hindi (1 hero + 12 wishes cards)
  const morningDir = path.join(POSTS_DIR, 'demo-good-morning-images-hindi');
  await generateCard({
    outPath: path.join(morningDir, 'good-morning-hindi-hero.jpg'),
    width: 1200,
    height: 630,
    label: 'Good Morning Hindi Images',
    sublabel: 'Demo Preview · Suprabhat Cards',
    paletteIndex: 3,
  });

  for (let i = 1; i <= 12; i++) {
    const isSquare = i % 3 === 0;
    const num = String(i).padStart(2, '0');
    await generateCard({
      outPath: path.join(morningDir, `good-morning-hindi-${num}.jpg`),
      width: 1080,
      height: isSquare ? 1080 : 1350,
      label: `Suprabhat · Card ${num}`,
      sublabel: isSquare ? '1:1 Square · Wishes Demo' : '4:5 Portrait · Wishes Demo',
      paletteIndex: i + 2,
    });
  }

  // 3. demo-us-passport-photo-requirements (1 hero + 1 guide diagram)
  const passportDir = path.join(POSTS_DIR, 'demo-us-passport-photo-requirements');
  await generateCard({
    outPath: path.join(passportDir, 'us-passport-photo-hero.jpg'),
    width: 1200,
    height: 630,
    label: 'US Passport Photo Guide',
    sublabel: '2x2 Inch · White Background Specs',
    paletteIndex: 4,
  });
  await generateCard({
    outPath: path.join(passportDir, 'us-passport-sample-01.jpg'),
    width: 1080,
    height: 1080,
    label: '2×2 Inch Framing Guide',
    sublabel: '600×600 px · Head 50–69%',
    paletteIndex: 5,
  });
}

async function main() {
  console.log('Generating brand icons and demo placeholder images...');
  await generateBrandIcons();
  await generateDemoPostsMedia();
  console.log('Done! Generated ~27 placeholder JPGs and brand icons.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
