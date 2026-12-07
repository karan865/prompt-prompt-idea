# EXECUTION PLAN — Build the "4K Photo Prompts" post (A45)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/4k-photo-prompts.md`.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md` (C1), `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 1 + **Gate 3 facts**), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`
   - `PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `CopyButton.astro`, `KeyTakeaways.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`, `make-before-after.mjs` (if it exists)
   - Reference post: `passport-size-photo-prompt/index.mdx` if it's live (same category, same before/after script)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs 4k-photo-prompts
  ```
  (The last one only once the post exists.)
- No new runtime dependencies (`sharp` is already installed).
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%", **"HD 4K"**.
- **Never write that our images, or the reader's results, are 4K, 8K or HD.**
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week (check `CHANGELOG.md` and `git log`). Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out, keep `draft: true`.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
5. **Hub:** category `editing` is thin until 3 posts are live (passport, this one, background change). **Don't link to it from the body.** Report breadcrumb issues (site fix P1-2).
6. **Uniqueness:** no existing post targets "4k", "hd photo", "enhance" or "blur to clear". If one does, STOP and ASK KISHAN.
7. **Claims lint:** check whether `scripts/check-content.mjs` has a claims lint (fix plan C3) that flags "4K". If yes, plan an allow-list entry for this post only (Phase 2.4). If no, note it in the report.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 2. **Author:** confirm `karan-kumar-yadav`.
> 3. **Review:** who will mark `prompts-4k` as `approved` in `REVIEW_LOG.md`?
> 4. **Resolution table:** do you have a paid Gemini plan with the Pro image model? If yes, please send the pixel size of one image you downloaded at the highest setting. It helps confirm the table. If not, I'll rely on Google's and OpenAI's own docs only.
> 5. **Gemini screenshots (optional):** 4 phone screenshots (upload, prompt, result, download), with no real face (or blurred).
> 6. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these if they don't exist yet:

```ts
export const LOCKE =
  'Keep the same people, faces, expressions, pose, clothes and background; do not add or remove anything.';

export const NEGE =
  'Avoid: changed faces, plastic skin, invented details, new objects or text, cartoon look, oversharpened halos.';
```

### 2.2 `scripts/shingle-scan.mjs` and `scripts/make-before-after.mjs`
- If either doesn't exist yet, create it:
  - shingle scan: from `10. aesthetic prompt/execution.md` Phase 2.2;
  - before/after: from `16. prompt for passport size photo/execution.md` Phase 2.3. **This post uses `--layout=split`.**

### 2.3 `scripts/degrade-photo.mjs` (new, a dev-only helper; never runs at build time)
Makes the honest "before" photos by damaging a clean fictional photo.

```js
// Usage: node scripts/degrade-photo.mjs <in.jpg> <out.jpg> [--blur=5] [--motion=25] [--noise=40]
//        [--dark=0.4] [--cast=yellow|orange] [--fade] [--wash] [--shrink=4] [--jpeg=6]
// Output: 1080×1350 JPG. Steps run in the order listed above.
import sharp from 'sharp';

const [input, out, ...flags] = process.argv.slice(2);
if (!input || !out) {
  console.error('usage: node scripts/degrade-photo.mjs <in> <out> [flags]');
  process.exit(2);
}
const opt = Object.fromEntries(
  flags.map((f) => {
    const [k, v = '1'] = f.replace(/^--/, '').split('=');
    return [k, v];
  }),
);
const W = 1080, H = 1350;
let buf = await sharp(input).resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer();
const step = async (fn) => { buf = await fn(sharp(buf)).toBuffer(); };

if (opt.blur) await step((s) => s.blur(Number(opt.blur)));
if (opt.motion) {
  const n = Number(opt.motion) | 1; // odd kernel width
  const kernel = Array.from({ length: n * 3 }, (_, i) => (Math.floor(i / n) === 1 ? 1 : 0));
  await step((s) => s.convolve({ width: n, height: 3, kernel, scale: n }));
}
if (opt.noise) {
  const noise = await sharp({
    create: { width: W, height: H, channels: 3, noise: { type: 'gaussian', mean: 128, sigma: Number(opt.noise) } },
  }).png().toBuffer();
  await step((s) => s.composite([{ input: noise, blend: 'overlay' }]));
}
if (opt.dark) await step((s) => s.modulate({ brightness: Number(opt.dark) }));
if (opt.cast === 'yellow') await step((s) => s.recomb([[1.1, 0, 0], [0, 1.0, 0], [0, 0, 0.7]]));
if (opt.cast === 'orange') await step((s) => s.recomb([[1.15, 0.05, 0], [0, 0.95, 0], [0, 0, 0.65]]));
if (opt.fade) {
  await step((s) => s.modulate({ saturation: 0.55 }));
  await step((s) => s.recomb([[1.05, 0.05, 0], [0, 0.95, 0], [0, 0, 0.75]]));
  await step((s) => s.linear(0.8, 40));
}
if (opt.wash) await step((s) => s.linear(0.8, 35));
if (opt.shrink) {
  await step((s) => s.resize(Math.round(W / Number(opt.shrink))));
  await step((s) => s.resize(W, H, { kernel: 'nearest' }));
}
if (opt.jpeg) await step((s) => s.jpeg({ quality: Number(opt.jpeg) }));

await sharp(buf).jpeg({ quality: 92 }).toFile(out);
console.log('wrote', out);
```

- Test it once on a stand-in with each flag and look at the results. **Each "before" must look like a real damaged photo, not an obvious filter.** Tune the numbers in the mapping (3.2) if needed, and log the final flags.
- Keep it in `scripts/` (it's useful for later posts). Don't add it to any npm build script.

### 2.4 Claims lint allow-list (only if Phase 0 step 7 found one)
Add one entry for `4k-photo-prompts` allowing "4K" with the reason `keyword name; page states the images are not 4K`. Don't allow "HD 4K". Don't change the rule for other posts.

### 2.5 No new components
Reuse `PromptCard`/`PromptGrid`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.

Build, then commit `feat(post): 4k photo prompts — snippets + degrade script`.

---

## Phase 3 — Images

### 3.1 Clean source photos (fictional; never published on their own)
All in `assets-src/stand-ins/` (reuse) or `assets-src/enhance/` (new). Every person clearly an adult, 25+, and not a celebrity look-alike.

**Reuse:** `women-w1…w3.jpg`, `men-m1…m4.jpg`, and one group photo (`sib-three-group.jpg` or `oil-family-adults.jpg`, whichever exists; otherwise create `enh-group-four.jpg`: four adult friends, front-facing, even light).

**Create (AI-generated, 1080×1350):**

| File | What |
|---|---|
| `enh-night-party.jpg` | A fictional couple ~30 at a lit-up evening party, warm string lights, clean and sharp |
| `enh-indoor-two.jpg` | Two adults (~55 and ~28) on a sofa at home, normal indoor light, sharp |
| `enh-backlit-before.jpg` | A man ~30 on a beach with the sun behind him, **face dark, sky bright** (this one *is* the before) |
| `enh-1990s-family.jpg` | A 1990s-style colour photo of a fictional family of 3 adults, sharp, undamaged |
| `old-bw-scratched.jpg` | A 1960s-style black-and-white photo of a fictional adult couple, **with scratches, cracks, a crease and a torn corner** (this *is* the before) |
| `old-bw-couple.jpg` | A clean 1960s-style black-and-white portrait of a fictional adult couple (the before for colourising) |
| `old-studio-yellowed.jpg` | A 1960s-style studio portrait of a fictional couple (woman in a saree, man in a coat), **yellowed and stained**, painted backdrop (this *is* the before) |
| `enh-phone-flat.jpg` | A woman ~28 outdoors, a flat, slightly dull phone-camera look (this *is* the before) |
| `enh-wedding-stage.jpg` | A fictional bride and groom (~29, ~31) on a wedding stage, embroidery and jewellery visible, sharp |

### 3.2 Make the "befores"
Run `scripts/degrade-photo.mjs` per the table. The output goes to `assets-src/enhance/before-{id}.jpg`.

| # | id | Clean source | Damage |
|---|---|---|---|
| 1 | blurry-selfie-to-sharp | W1 | `--blur=5` |
| 2 | out-of-focus-portrait-fix | M2 | `--blur=7` |
| 3 | motion-blur-shaky-hand-fix | M3 | `--motion=25` |
| 4 | blurry-group-photo-clear | group photo | `--blur=5` |
| 5 | grainy-night-photo-clean | enh-night-party | `--dark=0.55 --noise=55` |
| 6 | dark-indoor-photo-brighten | enh-indoor-two | `--dark=0.35 --cast=yellow` |
| 7 | backlit-face-rescue | enh-backlit-before | none (already the before) |
| 8 | faded-colour-print-restore | enh-1990s-family | `--fade --noise=20` |
| 9 | scratches-creases-repair | old-bw-scratched | none |
| 10 | old-bw-photo-colourised | old-bw-couple | none |
| 11 | old-studio-portrait-restore | old-studio-yellowed | none |
| 12 | whatsapp-compressed-photo-fix | M4 | `--shrink=2 --jpeg=6` |
| 13 | small-low-res-enlarged | W2 | `--shrink=6` |
| 14 | screenshot-photo-restored | W3 | `--shrink=2 --wash --blur=1.5` |
| 15 | natural-skin-detail-hd | M1 | `--blur=2.5` |
| 16 | phone-photo-dslr-look | enh-phone-flat | none |
| 17 | wedding-photo-detail-boost | enh-wedding-stage | `--blur=3 --cast=orange` |
| 18 | one-line-4k-gemini | M2 (a different clean photo than #2 if possible) | `--blur=4 --noise=25` |
| 19 | chatgpt-high-resolution | W3 | `--shrink=4` |
| 20 | 8k-photo-editing | M4 | `--blur=3` |

### 3.3 Generate the 20 "afters"
For each card:
1. Expand the tokens.
2. Give the image model **only the before image** and the prompt. **Never give it the clean source.**
3. Save the raw output to `assets-src/enhance/after-{id}.jpg`.

**QA each after. Regenerate (max 4 tries) if any check fails:**
- **Identity:** compare the after with the **clean source** photo (not just the before). Same faces, same skin tone, same age. For #7, #9, #10, #11 and #16, compare with the before.
- **The problem is visibly fixed** (sharper, cleaner, brighter, repaired) and the fix matches the card's `spec`.
- **Nothing added or removed:** no new objects, people, jewellery, text or background changes. Count the people in #4.
- No plastic skin, no white halos, no cartoon look.
- #5 still looks like night. #8 and #11 still look like old prints (grain kept). #10's colours are natural and skin tones are not lightened.
- **Framing matches the before closely enough for a split** (same position and size of faces). If the tool crops or zooms, see 3.4.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image. Then update the ChatGPT `#n` line in page-spec §7 (and the post) to match.

**Plan B:** this page needs image editing from an uploaded photo. If your tool can't do it, **STOP and ASK KISHAN.** Never fake an "after" by using the clean source.

### 3.4 Build the split images
```
node scripts/make-before-after.mjs assets-src/enhance/before-{id}.jpg assets-src/enhance/after-{id}.jpg \
  src/content/posts/4k-photo-prompts/4k-photo-prompt-{id}.jpg --layout=split
```
- Look at each split: the face must line up across the divider.
- **If an after's framing doesn't line up**, use `--layout=side` for that card instead (1080×1080), set that card's `aspect: "1:1"`, and change its alt to "side by side". Note it in the report. **Don't stretch or warp the after to make it fit.**
- Keep the raw befores and afters in `assets-src/enhance/` (not published) as evidence.

### 3.5 Hero
```
node scripts/make-collage.mjs --dir src/content/posts/4k-photo-prompts --out 4k-photo-prompt-hero.jpg \
  4k-photo-prompt-blurry-selfie-to-sharp.jpg \
  4k-photo-prompt-faded-colour-print-restore.jpg \
  4k-photo-prompt-whatsapp-compressed-photo-fix.jpg
```
- If `make-collage.mjs` doesn't take arguments yet, add them: see `10. aesthetic prompt/execution.md` Phase 3.3. **The couple hero must come out byte-identical.**
- Check that the divider shows in each panel's centre crop. If a card used the side layout, pick another card from the same section.

### 3.6 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 20 cards in three columns: **clean source | before | after**;
  - check every title, spec and alt against the images;
  - save it as `assets-src/qa/4k-contact-sheet.jpg`.
- **dHash** against every image on the site. Same-person images from other posts are expected; near-identical images are not.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. They say "before and after" and **never** "4K", "8K" or "HD".

### 3.7 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/4k-photo-prompts/` after all composites and the hero are final.

### 3.8 Gate 3: the resolution table
On the build day:
1. Open Google's current Gemini image-generation docs (start at https://ai.google.dev/gemini-api/docs/image-generation) and the Gemini app's help pages. Find the output sizes for the standard and Pro image models, and the plans that get them.
2. Open OpenAI's current image-generation docs (start at https://platform.openai.com/docs/guides/image-generation). Find the supported output sizes.
3. Fill the table in the post with **only what the sources say**. Link the exact pages. Write the checked-on date in the intro line.
4. If the sources disagree with the page-spec table, the sources win: update the spec, FAQ #3 and the ChatGPT section so they all match.
5. Save the URLs, the quoted lines and the date in the pending-tasks log.
6. **Repeat steps 1–4 on the publish day** (Phase 6).

### 3.9 Log
Write the tool, the month, the degrade flags, any side-layout cards and the Gate 3 evidence into `SEO-Documents/pending-tasks/4k-photo-prompts.md`.

Commit `feat(post): 4k photo prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/4k-photo-prompts/index.mdx`
- **Frontmatter:** exactly page-spec §2, `draft: true`, plus the 20 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads: 1`, `aspect` (4:5, or 1:1 for any side-layout card), `model`
  - `title`, `spec`, `prompt` (expanded), `tip`
  - `src`, `alt`
- **FAQs:** the 7 from page-spec §7 in `faqs:`, word for word (FAQ #3 and #4 as confirmed in 3.8).

### 4.2 Body
Follow page-spec §3, §4 and §7.

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import PromptGrid from '@components/content/PromptGrid.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import Checklist from '@components/content/Checklist.astro';
import KeyTakeaways from '@components/content/KeyTakeaways.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCKE, NEGE } from '@data/prompt-snippets';
```

- **"How to read the samples" line** sits right above the KeyTakeaways, in normal body text (not a heading).
- **KeyTakeaways** title = "Can AI Really Make a Photo 4K?". It renders an H2, which is counted in the 15.
- **Resolution table:** a plain markdown table + the source links + the checked-on date in visible text.
- **Copy boxes:** `LOCKE` and `NEGE` from the constants.
- **Passport link** in "When Not to Use AI Enhancement": only if `/passport-size-photo-prompt/` is live and indexable. Otherwise drop that sentence.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/4k-photo-prompts/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **External links** (Gemini, ChatGPT, docs, privacy pages): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-4k | src/content/posts/4k-photo-prompts/index.mdx | 20 prompts + intro + resolution table (Gate 3) + fixes + FAQs + alts | en | | | pending | Check every after is the real output on the before; identity vs clean source; resolution table sources and date; no "images are 4K" claim anywhere |`

Commit `feat(post): 4k photo prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs 4k-photo-prompts` OK.
- [ ] 20 cards. Each has: split image, title, "1 photo" badge, spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] The count in the title, seoTitle and subhead = 20 = gallery items with images.
- [ ] Copy works on 5 random cards and gives the full expanded prompt.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", "HD 4K", upscaler app names, or claim words.
- [ ] **Manual read of every sentence containing "4K", "8K" or "HD"**: each one is a search term, a prompt word or an honest limit. None says our images or the reader's file will be 4K. Paste the list in the report.

**SEO**
- [ ] `<title>` = seoTitle (55). Meta description = spec (152 characters). Canonical = `https://photopromptideas.com/4k-photo-prompts/`. `max-image-preview:large` is set.
- [ ] One H1. 15 H2s in page-spec §3 order.
- [ ] The main keyword is in the first sentence of the intro.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (20), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 identity drift, 0 added objects, 0 misaligned splits.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Facts:** Gate 3 evidence for the resolution table (URLs, quotes, date) is in the log.

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px, tables scroll inside their box.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. **Re-run the Gate 3 check (3.8)** for the resolution table. Update the checked-on date if anything changed.
3. `REVIEW_LOG.md` row `prompts-4k` is `approved` by the human. If not, stop.
4. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 21 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
5. Commit `feat(post): publish 4k photo prompts`.
6. Add a `CHANGELOG.md` row: date, commit, "New post: 4K Photo Prompts (20 prompts, 21 images; A45)", "1 post", "A45".
7. If `editing` now has ≥ 3 live posts, its hub becomes indexable. Note it in the CHANGELOG row.
8. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
9. Add a reminder to `SEO-Documents/pending-tasks/4k-photo-prompts.md`: **re-check the resolution table in 3 months.**
10. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results (incl. the claims-lint finding).
- Code changes: snippets, `degrade-photo.mjs`, any allow-list entry, any script you created.
- Clean sources created, the degrade flags used, the tool and month, and every prompt rewritten (with the reason).
- Cards that needed the side layout, and why.
- The Gate 3 evidence for the resolution table.
- The list of every "4K"/"8K"/"HD" sentence on the page.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval
  - screenshots
  - deploy
  - indexing
  - the 3-month table re-check
