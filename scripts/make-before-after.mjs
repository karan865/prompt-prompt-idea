// Usage: node scripts/make-before-after.mjs <before.jpg> <after.jpg> <out.jpg> [--layout=side|split]
// side  (default): 1080x1080 light-grey canvas, two 4:5 panels (520x650), 16 px gap, centred.
// split: 1080x1350; left half from <before>, right half from <after>, 4 px white divider.
//        Use split only when both images have the same framing (e.g. enhance/restore).
// No text or labels are drawn. Explain left/right in the page copy and the alt text.
import sharp from 'sharp';

const [before, after, out, ...flags] = process.argv.slice(2);
if (!before || !after || !out) {
  console.error('usage: node scripts/make-before-after.mjs <before> <after> <out> [--layout=side|split]');
  process.exit(2);
}
const layout = (flags.find((f) => f.startsWith('--layout=')) ?? '--layout=side').split('=')[1];
const bg = { r: 237, g: 237, b: 237 };

if (layout === 'side') {
  const W = 1080, H = 1080, pw = 520, ph = 650, gap = 16;
  const left = Math.round((W - (pw * 2 + gap)) / 2);
  const top = Math.round((H - ph) / 2);
  const [a, b] = await Promise.all(
    [before, after].map((f) => sharp(f).resize(pw, ph, { fit: 'cover', position: 'centre' }).toBuffer()),
  );
  await sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([{ input: a, left, top }, { input: b, left: left + pw + gap, top }])
    .jpeg({ quality: 90 })
    .toFile(out);
} else if (layout === 'split') {
  const W = 1080, H = 1350, half = W / 2;
  const a = await sharp(before).resize(W, H, { fit: 'cover', position: 'centre' })
    .extract({ left: 0, top: 0, width: half, height: H }).toBuffer();
  const b = await sharp(after).resize(W, H, { fit: 'cover', position: 'centre' })
    .extract({ left: half, top: 0, width: half, height: H }).toBuffer();
  const line = await sharp({ create: { width: 4, height: H, channels: 3, background: { r: 255, g: 255, b: 255 } } })
    .png().toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: half, top: 0 }, { input: line, left: half - 2, top: 0 }])
    .jpeg({ quality: 90 })
    .toFile(out);
} else {
  console.error(`unknown layout: ${layout}`);
  process.exit(2);
}
console.log('wrote', out);
