import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const FONTS_DIR = path.join(ROOT, 'assets-src/fonts');

const FONT_MAP = {
  yatra: { file: 'YatraOne-Regular.ttf', family: 'Yatra One' },
  tiro: { file: 'TiroDevanagariHindi-Regular.ttf', family: 'Tiro Devanagari Hindi' },
  'kalam-reg': { file: 'Kalam-Regular.ttf', family: 'Kalam' },
  kalam: { file: 'Kalam-Bold.ttf', family: 'Kalam Bold' },
  'kalam-bold': { file: 'Kalam-Bold.ttf', family: 'Kalam Bold' },
  'noto-reg': { file: 'NotoSansDevanagari-Regular.ttf', family: 'Noto Sans Devanagari' },
  'noto-semi': { file: 'NotoSansDevanagari-SemiBold.ttf', family: 'Noto Sans Devanagari SemiBold' },
  noto: { file: 'NotoSansDevanagari-Bold.ttf', family: 'Noto Sans Devanagari Bold' },
  'noto-bold': { file: 'NotoSansDevanagari-Bold.ttf', family: 'Noto Sans Devanagari Bold' },
  poppins: { file: 'Poppins-SemiBold.ttf', family: 'Poppins SemiBold' },
  'poppins-med': { file: 'Poppins-Medium.ttf', family: 'Poppins Medium' },
  'tiro-bn': { file: 'TiroBangla-Regular.ttf', family: 'Tiro Bangla' },
  'noto-bn': { file: 'NotoSansBengali-SemiBold.ttf', family: 'Noto Sans Bengali SemiBold' },
  galada: { file: 'Galada-Regular.ttf', family: 'Galada' },
};

const CANVAS_SIZES = {
  '1:1': { width: 1080, height: 1080 },
  '9:16': { width: 1080, height: 1920 },
  '4:5': { width: 1080, height: 1350 },
};

function escapePango(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function wrapNaturalLine(text) {
  const clean = text.trim();
  if (clean.length <= 32) return clean;
  for (const sep of ['! ', '। ', ' — ', '? ', ', ']) {
    const idx = clean.indexOf(sep);
    if (idx > 8 && idx < clean.length - 8) {
      const cut = idx + sep.trimEnd().length;
      return `${clean.slice(0, cut).trim()}\n${clean.slice(cut).trim()}`;
    }
  }
  const mid = Math.floor(clean.length / 2);
  let best = -1;
  for (let offset = 0; offset < mid; offset++) {
    if (clean[mid + offset] === ' ') {
      best = mid + offset;
      break;
    }
    if (clean[mid - offset] === ' ') {
      best = mid - offset;
      break;
    }
  }
  if (best > 8 && best < clean.length - 8) {
    return `${clean.slice(0, best).trim()}\n${clean.slice(best + 1).trim()}`;
  }
  return clean;
}

function makeBandSvg(width, height, place) {
  if (place === 'center') {
    return Buffer.from(
      `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <defs><radialGradient id="g" cx="50%" cy="50%" r="55%">
          <stop offset="0%" stop-color="#120B18" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#120B18" stop-opacity="0"/>
        </radialGradient></defs>
        <rect width="${width}" height="${height}" fill="url(#g)"/>
      </svg>`,
    );
  }
  const isTop = place === 'top';
  return Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="g" x1="0" y1="${isTop ? 0 : 1}" x2="0" y2="${isTop ? 1 : 0}">
        <stop offset="0%" stop-color="#120B18" stop-opacity="0.62"/>
        <stop offset="50%" stop-color="#120B18" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#120B18" stop-opacity="0"/>
      </linearGradient></defs>
      <rect width="${width}" height="${height}" fill="url(#g)"/>
    </svg>`,
  );
}

async function renderTextOverlay(text, fontKey, color, maxTextWidth, maxTextHeight) {
  const fontCfg = FONT_MAP[fontKey] || FONT_MAP.noto;
  const fontfile = path.join(FONTS_DIR, fontCfg.file);
  if (!fs.existsSync(fontfile)) {
    throw new Error(`Missing font TTF: ${fontfile}`);
  }
  const formatted = escapePango(wrapNaturalLine(text));

  let chosenPng = null;
  for (const pt of [52, 46, 40, 34, 28]) {
    const markup = `<span foreground="${color}">${formatted}</span>`;
    const buf = await sharp({
      text: {
        text: markup,
        font: `${fontCfg.family} ${pt}`,
        fontfile,
        width: maxTextWidth,
        align: 'centre',
        rgba: true,
        dpi: 96,
      },
    })
      .png()
      .toBuffer();

    const meta = await sharp(buf).metadata();
    chosenPng = { buf, width: meta.width || maxTextWidth, height: meta.height || 100, pt };
    if ((meta.height || 0) <= maxTextHeight) break;
  }

  const shadowSrc = await sharp({
    text: {
      text: `<span foreground="#08040C">${formatted}</span>`,
      font: `${fontCfg.family} ${chosenPng.pt}`,
      fontfile,
      width: maxTextWidth,
      align: 'centre',
      rgba: true,
      dpi: 96,
    },
  })
    .ensureAlpha(0.65)
    .blur(5)
    .png()
    .toBuffer();

  return { textBuf: chosenPng.buf, shadowBuf: shadowSrc, textW: chosenPng.width, textH: chosenPng.height };
}

async function renderMark(width) {
  const fontfile = path.join(FONTS_DIR, FONT_MAP['poppins-med'].file);
  const pt = Math.max(16, Math.round(width * 0.017));
  return sharp({
    text: {
      text: `<span foreground="#FFFFFF">photopromptideas.com</span>`,
      font: `Poppins Medium ${pt}`,
      fontfile,
      rgba: true,
      dpi: 96,
    },
  })
    .ensureAlpha(0.6)
    .png()
    .toBuffer();
}

async function runShapingTest() {
  const outDir = path.join(ROOT, 'assets-src/wishes');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, '_shaping-test.jpg');

  const W = 1080;
  const H = 1080;
  const bg = await sharp({
    create: { width: W, height: H, channels: 3, background: { r: 28, g: 22, b: 42 } },
  })
    .jpeg({ quality: 92 })
    .toBuffer();

  const devText = 'क्षमा त्र्यंबकेश्वर श्री ॐ नमः शिवाय शुभ सोमवार गृहप्रवेश';
  const bnText = 'শুভ রাত্রি ক্ষমা স্বপ্ন শ্রী';

  const d1 = await renderTextOverlay(devText, 'yatra', '#FFF8E7', 940, 170);
  const d2 = await renderTextOverlay(devText, 'tiro', '#FFE7BA', 940, 170);
  const d3 = await renderTextOverlay(devText, 'kalam', '#FDE68A', 940, 170);
  const d4 = await renderTextOverlay(devText, 'noto', '#FFFFFF', 940, 170);
  const b1 = await renderTextOverlay(bnText, 'tiro-bn', '#E0F2FE', 940, 110);
  const b2 = await renderTextOverlay(bnText, 'noto-bn', '#BAE6FD', 940, 110);
  const mark = await renderMark(W);
  const markMeta = await sharp(mark).metadata();

  const layers = [
    { input: d1.shadowBuf, top: 54, left: Math.round((W - d1.textW) / 2) },
    { input: d1.textBuf, top: 50, left: Math.round((W - d1.textW) / 2) },
    { input: d2.shadowBuf, top: 244, left: Math.round((W - d2.textW) / 2) },
    { input: d2.textBuf, top: 240, left: Math.round((W - d2.textW) / 2) },
    { input: d3.shadowBuf, top: 434, left: Math.round((W - d3.textW) / 2) },
    { input: d3.textBuf, top: 430, left: Math.round((W - d3.textW) / 2) },
    { input: d4.shadowBuf, top: 624, left: Math.round((W - d4.textW) / 2) },
    { input: d4.textBuf, top: 620, left: Math.round((W - d4.textW) / 2) },
    { input: b1.shadowBuf, top: 804, left: Math.round((W - b1.textW) / 2) },
    { input: b1.textBuf, top: 800, left: Math.round((W - b1.textW) / 2) },
    { input: b2.shadowBuf, top: 914, left: Math.round((W - b2.textW) / 2) },
    { input: b2.textBuf, top: 910, left: Math.round((W - b2.textW) / 2) },
    { input: mark, top: H - (markMeta.height || 24) - 24, left: W - (markMeta.width || 220) - 28 },
  ];

  await sharp(bg).composite(layers).jpeg({ quality: 92 }).toFile(outPath);
  console.log(`[shaping-test] Wrote ${path.relative(ROOT, outPath)}`);
}

async function composeItem(item, manifestDir, outDir, prefix, includeMark) {
  const artPath = path.resolve(manifestDir, item.art);
  if (!fs.existsSync(artPath)) {
    throw new Error(`Missing source art for "${item.id}": ${artPath}`);
  }
  const size = CANVAS_SIZES[item.aspect] || CANVAS_SIZES['1:1'];
  const W = size.width;
  const H = size.height;
  const marginX = Math.round(W * 0.06);
  const marginY = Math.round(H * 0.06);
  const maxTextWidth = Math.round(W * 0.88);
  const maxTextHeight = Math.round(H * 0.28);

  const resizedArt = await sharp(artPath).resize(W, H, { fit: 'cover' }).toBuffer();
  const place = item.place || 'bottom';
  const color = item.color || '#FFF8E7';
  const { textBuf, shadowBuf, textW, textH } = await renderTextOverlay(
    item.text,
    item.font || 'noto',
    color,
    maxTextWidth,
    maxTextHeight,
  );

  const left = Math.max(marginX, Math.round((W - textW) / 2));
  const top =
    place === 'top'
      ? marginY
      : place === 'center'
        ? Math.round((H - textH) / 2)
        : Math.max(marginY, H - textH - marginY - (includeMark ? 36 : 0));

  const composites = [];
  if (item.band !== false) {
    composites.push({ input: makeBandSvg(W, H, place), top: 0, left: 0 });
  }
  composites.push({ input: shadowBuf, top: top + 3, left: left + 2 });
  composites.push({ input: textBuf, top, left });

  if (includeMark) {
    const mark = await renderMark(W);
    const markMeta = await sharp(mark).metadata();
    const pad = Math.round(W * 0.03);
    composites.push({
      input: mark,
      top: H - (markMeta.height || 24) - pad,
      left: W - (markMeta.width || 220) - pad,
    });
  }

  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${prefix}-${item.id}.jpg`);
  await sharp(resizedArt).composite(composites).jpeg({ quality: 90, mozjpeg: true }).toFile(outPath);
  return outPath;
}

function generateReviewMd(manifestPath, items, slug) {
  const lines = [
    `# Language & Text Review Sheet — \`${slug}\``,
    '',
    `Generated from \`${path.relative(ROOT, manifestPath).replaceAll('\\', '/')}\` — **${items.length} image overlay lines**`,
    '',
    '## Image overlay text',
    '| # | id | section | aspect | lang | Text on image | Status |',
    '|--:|---|---|---|---|---|---|',
  ];
  items.forEach((item, idx) => {
    lines.push(
      `| ${idx + 1} | \`${item.id}\` | ${item.section || '—'} | ${item.aspect} | ${item.lang} | ${item.text.replaceAll('|', '\\|')} | ☐ |`,
    );
  });

  const mdxPath = path.join(ROOT, 'src/content/posts', slug, 'index.mdx');
  if (fs.existsSync(mdxPath)) {
    const rawMdx = fs.readFileSync(mdxPath, 'utf8');
    const wishBlock = [...rawMdx.matchAll(/<WishList[\s\S]*?\/>/g)].map((m) => m[0]).join('\n');
    const groupMatches = [...wishBlock.matchAll(/title:\s*(['"`])(.*?)\1,\s*lang:\s*(['"`])(.*?)\3,\s*items:\s*\[([\s\S]*?)\]/g)];
    if (groupMatches.length > 0) {
      lines.push('', '## Copy-ready WishList text lines', '| # | Group | lang | Line | Status |', '|--:|---|---|---|---|');
      let wIdx = 0;
      for (const gm of groupMatches) {
        const title = gm[2] || 'Wishes';
        const lang = gm[4];
        const rawItems = gm[5];
        const itemLines = [...rawItems.matchAll(/(['"`])((?:\\.|(?!\1).)*)\1/g)].map((m) =>
          m[2].replaceAll("\\'", "'").replaceAll('\\"', '"'),
        );
        for (const textLine of itemLines) {
          wIdx++;
          lines.push(`| ${wIdx} | ${title} | ${lang} | ${textLine.replaceAll('|', '\\|')} | ☐ |`);
        }
      }
    }
  }

  const reviewPath = path.join(path.dirname(manifestPath), 'review.md');
  fs.writeFileSync(reviewPath, lines.join('\n') + '\n', 'utf8');
  console.log(`[review-md] Wrote ${path.relative(ROOT, reviewPath)}`);
}

async function generateContactSheet(manifestDir, items, outDir, prefix) {
  const existing = [];
  for (const item of items) {
    const p = path.join(outDir, `${prefix}-${item.id}.jpg`);
    if (fs.existsSync(p)) existing.push({ item, file: p });
  }
  if (existing.length === 0) {
    console.log('[contact-sheet] No composed JPGs exist yet to assemble.');
    return;
  }
  const cols = 4;
  const thumbW = 300;
  const thumbH = 340;
  const pad = 16;
  const rows = Math.ceil(existing.length / cols);
  const sheetW = cols * (thumbW + pad) + pad;
  const sheetH = rows * (thumbH + pad) + pad;

  const layers = [];
  for (let i = 0; i < existing.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = pad + col * (thumbW + pad);
    const y = pad + row * (thumbH + pad);
    const imgBuf = await sharp(existing[i].file).resize(thumbW, thumbW, { fit: 'inside', background: '#111' }).toBuffer();
    const labelBuf = await sharp({
      text: { text: `<span foreground="#F5F5F5" font="sans 11">${escapePango(existing[i].item.id)}</span>`, width: thumbW, rgba: true },
    })
      .png()
      .toBuffer();
    layers.push({ input: imgBuf, top: y, left: x });
    layers.push({ input: labelBuf, top: y + thumbW + 6, left: x });
  }

  const sheetPath = path.join(manifestDir, 'contact-sheet.jpg');
  await sharp({
    create: { width: sheetW, height: sheetH, channels: 3, background: { r: 20, g: 20, b: 26 } },
  })
    .composite(layers)
    .jpeg({ quality: 85 })
    .toFile(sheetPath);
  console.log(`[contact-sheet] Wrote ${path.relative(ROOT, sheetPath)} (${existing.length} tiles)`);
}

async function main() {
  const argv = process.argv.slice(2);
  if (argv.includes('--test')) {
    await runShapingTest();
    return;
  }

  const manifestArg = argv.find((a) => !a.startsWith('--') && a.endsWith('.json'));
  if (!manifestArg) {
    console.error('Usage: node scripts/compose-wishes.mjs <manifest.json> [--prefix name] [--only id] [--section name] [--no-mark] [--contact-sheet] [--review-md]');
    console.error('   or: node scripts/compose-wishes.mjs --test');
    process.exit(1);
  }

  const manifestPath = path.resolve(ROOT, manifestArg);
  const manifestDir = path.dirname(manifestPath);
  const slug = path.basename(manifestDir);
  const items = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  const getFlagVal = (flag) => {
    const idx = argv.indexOf(flag);
    return idx >= 0 && argv[idx + 1] ? argv[idx + 1] : null;
  };

  const prefix = getFlagVal('--prefix') || slug;
  const onlyId = getFlagVal('--only');
  const sectionFilter = getFlagVal('--section');
  const includeMark = !argv.includes('--no-mark');
  const postDir = path.join(ROOT, 'src/content/posts', slug);

  if (argv.includes('--review-md')) {
    generateReviewMd(manifestPath, items, slug);
  }

  if (argv.includes('--contact-sheet')) {
    await generateContactSheet(manifestDir, items, postDir, prefix);
  }

  if (argv.includes('--review-md') && !onlyId && !sectionFilter && !fs.existsSync(path.join(manifestDir, 'art'))) {
    return;
  }

  let targets = items;
  if (onlyId) targets = targets.filter((i) => i.id === onlyId);
  if (sectionFilter) targets = targets.filter((i) => i.section === sectionFilter);

  if (!argv.includes('--review-md') && !argv.includes('--contact-sheet')) {
    let composed = 0;
    for (const item of targets) {
      const out = await composeItem(item, manifestDir, postDir, prefix, includeMark);
      console.log(`[composed] ${path.relative(ROOT, out)}`);
      composed++;
    }
    console.log(`[compose-wishes] Finished ${composed} images.`);
  }
}

main().catch((err) => {
  console.error('[compose-wishes] Error:', err);
  process.exit(1);
});
