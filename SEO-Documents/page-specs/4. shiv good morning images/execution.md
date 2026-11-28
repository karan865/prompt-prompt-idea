# EXECUTION PLAN — Build the "Shiv Good Morning Images" post (post #4)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** Gemini Hydrogen makes the **art only** (no text). Text is added by our composer script (§3).

> **This is the first WISHES post.** Phase 2 builds shared components that the Bengali (B18), God hub (B06) and Sunday (B08) posts will reuse. Build them carefully and generically, not Shiv-specific.

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`, especially §3, the wishes rules.
2. `page-spec.md` (this folder): **the source of truth.**
3. `SEO-Documents/architecture/build-prompt-astro.md`.
4. In the project:
   - `src/components/content/ImageGallery.astro`, `ImageCard.astro`, `CopyButton.astro`, `DownloadButton.astro`, `Lightbox.astro`
   - `src/scripts/copy.ts`, `share.ts`
   - `src/lib/images.ts`
   - `src/content.config.ts`
   - `scripts/check-content.mjs`
   - `src/content/posts/demo-good-morning-images-hindi/index.mdx`: the old demo wishes post, for reference only; Phase 0 of the men post unpublished it

**Working rules:** run `npm run check` and `npm run build` after each phase. Commit after each phase. ASK KISHAN when told to. Never fake anything.
**Timing:** publish no earlier than the week after the saree post (GOOGLE-SAFE-RULES §5).

---

## Phase 0 — Prerequisites

1. The men and saree posts are done. Their content guard (token regex, count check, duplicate-image hash check) exists in `scripts/check-content.mjs`.
2. Run `git status` (clean), then `npm run check` and `npm run build`.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Hindi proofreader:** who can read the 145 Hindi/English lines (100 on images + 45 wishes) and check the spelling and meaning before we publish? I will prepare a review sheet with a contact sheet of the images. If nobody is available, I'll remove the "checked by a Hindi speaker" sentence, but a human check is strongly recommended.
> 2. **Site mark:** OK to put a small `photopromptideas.com` mark on the greeting images (bottom right, small, faint)? Recommended yes. It helps when images are forwarded on WhatsApp.
> 3. **Go-live date:** at least a week after the saree post. Preview first?

---

## Phase 2 — Shared wishes components (build once, reuse later)

### 2.1 `ImageGallery.astro`
- Add props:
  - `section?: string`: render only items whose `section` matches, like `PromptGrid`.
  - `startEager?: boolean = false`.
- Extend `RawGalleryItem` with `id?`, `section?` and `aspect?` (these fields already exist in the content schema).
- Pass the item's **global index** (its position in the full gallery) to `ImageCard`, so anchors and filenames stay stable across sections.
- Keep the masonry layout. Tall 9:16 cards must not break the columns. Test it with mixed ratios.

### 2.2 `ImageCard.astro`
1. `<figure id={item.id}>` when `id` is present, so sections and cards can be linked as anchors.
2. **Descriptive download filename:** `${slug}-${item.id}.jpg` when `id` exists. Keep the old pattern as a fallback, so the demo and older posts still work.
3. **Size badge** (bottom-left of the image, next to the existing "AI-generated" badge):
   - `1:1` → `1:1 · DP`
   - `9:16` → `9:16 · Status`
   - `4:5` → `4:5`
4. **Share button (new):** `<button type="button" data-image-share data-share-file={optimized.downloadJpg} data-share-filename={filename} data-share-text={quote or title} data-share-url={pageUrl + '#' + id}>`.
   - Label "Share". `aria-label="Share {title} on WhatsApp"`. Min 44 px tap target.
   - Use the existing share icon in `AppIcon`, or add a lucide icon.
5. **Button layout:**
   - Row 1: **Download HD** (primary, full width).
   - Row 2: **Copy text** and **Share**, side by side.
   - It must fit the 2-column mobile grid at 360 px with no overflow.
6. Keep: the `lang` attribute on the quote, the "AI-generated" badge and the lightbox.

### 2.3 `src/scripts/share-image.ts` (new; load it the same way `share.ts` is loaded)
On a `[data-image-share]` click:
1. If `navigator.canShare` and `navigator.canShare({ files: [file] })` work:
   - `fetch(data-share-file)` → `Blob` → `new File([blob], filename, { type: 'image/jpeg' })`
   - `navigator.share({ files: [file], text })`
2. Otherwise, open `https://wa.me/?text=` + `encodeURIComponent(text + ' ' + url)` in a new tab (`noopener`).
3. Silent if the user cancels. No tracking, no third-party script. Keep it under 2 KB minified.

### 2.4 New component `src/components/content/WishList.astro`
- **Props:** `groups: { title: string; lang: 'hi' | 'en' | 'bn'; items: string[] }[]`, `idPrefix: string`.
- **Render:** each group is an `<h3>` + `<ul>`. Each `<li>` has:
  - the text in `<p lang={lang}>`. ` / ` in the source becomes a line break (`<br>`) on screen, and a newline in the copied text.
  - a `CopyButton` ("Copy").
  - a **WhatsApp** link: `https://wa.me/?text={encoded text}`, with `rel="nofollow noopener"` and `target="_blank"`, `aria-label="Send on WhatsApp"`.
- It is plain HTML at build time, so all text is crawlable.
- Style it like the existing cards (`--surface`, `--border`, rounded 16–20 px). Compact on mobile.
- Do **not** add any schema for these lists.

### 2.5 `scripts/check-content.mjs`: wishes rules (fail = error)
- For `type: wishes`, non-draft:
  - The number in the title or subhead ≤ gallery items with `src`.
  - Every gallery item has a `quote`, an `alt` and an `id`.
  - **No duplicate `quote`** inside a post.
  - No duplicate `id`.
- The duplicate-image hash check (from the men post) covers all posts.

### 2.6 Fonts for composing (not shipped to the site)
Download these **OFL-licensed TTFs** from Google Fonts into `assets-src/fonts/`, with each `OFL.txt`:
- Noto Sans Devanagari (Regular, SemiBold, Bold)
- Tiro Devanagari Hindi (Regular)
- Yatra One (Regular)
- Kalam (Regular, Bold)
- Poppins (Medium, SemiBold) for English lines
- **Noto Sans Bengali and Tiro Bangla**, for the Bengali post later

These are used only by the composer script, never loaded on the website. (The site already ships Noto Sans Devanagari via @fontsource for on-page text.)

### 2.7 Composer script `scripts/compose-wishes.mjs`
**Purpose:** put the exact text from the page-spec onto the AI art, with correct Indic shaping.

**Input:** `assets-src/wishes/<slug>/manifest.json`, an array of:
```json
{ "id": "somvar-shivling-bel-diya", "aspect": "1:1", "art": "art/somvar-shivling-bel-diya.png",
  "text": "शुभ सोमवार! भोलेनाथ की कृपा से आपका पूरा सप्ताह मंगलमय हो।", "lang": "hi",
  "place": "bottom", "font": "yatra", "color": "#FFF8E7", "band": true }
```

**Steps per item:**
1. **Resize the art** to an exact canvas (1:1 → 1080×1080; 9:16 → 1080×1920) with sharp `fit: 'cover'`.
2. **Text block**: sharp `text` input (Pango) with `fontfile` set to the chosen TTF.
   - `width` = 88% of the canvas, centred, `rgba: true`.
   - Font size auto-fits so the block is at most 2–3 lines and at most 30% of the canvas height.
   - Long lines break at a natural place (after "!" or "।", or near the middle).
3. **Legibility:**
   - Render the same text again, blurred and dark at 50% opacity, as a soft shadow.
   - If `band: true`, add a soft vertical gradient band (transparent → 45% black or warm brown) behind the text area.
   - Contrast must look clearly readable on a phone.
4. **Placement:** the `place` value (top/bottom/center) with a 6% margin.
5. **Site mark:** `photopromptideas.com` in Poppins Medium, about 22 px on a 1080 canvas, 60% opacity, bottom-right, 3% margin. Turn it off with `--no-mark` (if Kishan says no in Phase 1).
6. **Output:** JPG q 90 to `src/content/posts/<slug>/<file-prefix>-<id>.jpg`.

**Required shaping test:** `node scripts/compose-wishes.mjs --test` renders these lines to `assets-src/wishes/_shaping-test.jpg`:
- `क्षमा त्र्यंबकेश्वर श्री ॐ नमः शिवाय शुभ सोमवार गृहप्रवेश`
- `শুভ রাত্রি ক্ষমা স্বপ্ন শ্রী`

**Open the image and check the conjuncts** (क्ष, त्र्य, श्र, ॐ; Bengali ত্র, ক্ষ, স্ব) and the matras. They must be joined correctly, with no dotted circles and no detached matras.
- **Plan B** if shaping is broken: render each card as HTML with `@font-face` pointing to the TTF, and screenshot it with Playwright Chromium at the exact size (`npm i -D playwright`, then `npx playwright install chromium`). Use the same layout rules. Report which plan was used.

**Also add:**
- `--contact-sheet`: makes `assets-src/wishes/<slug>/contact-sheet.jpg` (a grid of all outputs with their ids) for human review.
- `--review-md`: writes `assets-src/wishes/<slug>/review.md` (a table of id, section and text) for the proofreader.

### 2.8 IPTC AI tagging
Reuse `scripts/tag-ai-images.mjs` from the men post, if it exists, on the composed JPGs. If not, create it as described there.

Run `npm run check` and `npm run build`. Check that the couple and men pages look the same as before (their cards are `PromptCard`, so they should be unaffected), and that the demo wishes post (draft) still builds.

Commit `feat(wishes): section gallery, image share, WishList, composer, wishes guard`.

---

## Phase 3 — Images

### 3.1 Generate the 100 art pieces with Gemini Hydrogen
For each row of page-spec §6, use this art prompt:

> {Scene from the table}. Soft painterly devotional digital art, warm sunrise light, clean composition, respectful traditional iconography. When Lord Shiva appears: two arms, a calm and kind face, the crescent moon in his hair, the Ganga flowing from his matted hair, a third eye, a blue throat, a snake around his neck, rudraksha beads, ash tripundra on the forehead, and a trishul with a small damru. Leave the {top or bottom} third of the image calm and empty for text. No text, no letters, no symbols except Om where the scene asks for it, no watermark, no logo. {1:1 square / 9:16 vertical}.

- Save each one as `assets-src/wishes/shiv-good-morning-images/art/{id}.png` (≥ 1080 px on the short side).
- **Art QA (regenerate up to 4 times):**
  - Iconography is correct.
  - Natural hands, no extra limbs.
  - No mixed-up deity.
  - No AI-made letters or fake text anywhere. If gibberish text appears, regenerate.
  - Not comic, not angry.
  - No real temple or landmark.
  - The text area is really calm.
  - For #53–#60 (Shiv Parivar): Parvati in a red or green saree with traditional jewellery, Ganesha with his mouse, Kartikeya with his peacock, and Nandi present where the row asks for him.
  - For #49 and #86: hands only, never a full human face.

### 3.2 Compose the 100 final images
1. Write `manifest.json` from page-spec §6 (`id`, `aspect`, art path, **exact** text, `lang`, `place`).
   - Choose `place` per image, based on where the calm area is.
   - Choose fonts by section, so the page doesn't look templated:

     | Font | Sections |
     |---|---|
     | Yatra One | Somvar, Har Har Mahadev, Mahakal |
     | Tiro Devanagari Hindi | Om Namah Shivay, Shiv Parivar, Shivling |
     | Kalam Bold | Bholenath, Hindi quotes |
     | Poppins SemiBold | English lines |
     | Noto Sans Devanagari Bold | wallpaper and DP short lines |
2. Run `node scripts/compose-wishes.mjs assets-src/wishes/shiv-good-morning-images/manifest.json --prefix shiv-good-morning`.
3. **Composite QA (every image):**
   - The text on the image **equals** the page-spec line, letter by letter.
   - It is readable on a phone (view at 360 px width).
   - It does not cover Shiva's face or the Shivling.
   - There is no clipping at the edges, and the site mark is small.
4. Run `--contact-sheet` and `--review-md`. Send both to the proofreader (Phase 1). Apply their fixes to **both** the manifest and the page-spec text, then recompose.

### 3.3 Hero
1200×630 collage of the **text-free art** of #2, #1 and #3 (`scripts/make-collage.mjs`). No text. Save as `src/content/posts/shiv-good-morning-images/shiv-good-morning-hero.jpg`.

### 3.4 Alt text
Write it after viewing each final image, using the pattern in page-spec §5. It must name the real scene.

### 3.5 Tag and dedupe
- Run the IPTC script.
- Run `node scripts/check-content.mjs`. The hash check must show no image reused anywhere.

Commit `feat(post): shiv good morning — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/shiv-good-morning-images/index.mdx`
- **Frontmatter:** page-spec §2, with `draft: true`.
  - 100 `gallery` items in page-spec order. Fields: `id`, `section`, `aspect`, `title` (a short scene name, e.g. "Shivling with Bel Leaves at Sunrise"), `quote` (exact), `lang`, `alt`, `src`, `downloadable: true`.
- **FAQs:** the 7 from page-spec §7, word for word, in `faqs:`.

### 4.2 Body

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import ImageGallery from '@components/content/ImageGallery.astro';
import WishList from '@components/content/WishList.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import AdSlot from '@components/ads/AdSlot.astro';

{intro — page-spec §4}

<ChipNav items={[...]} />

## Shubh Somvar Good Morning Images
{section intro}
<ImageGallery items={frontmatter.gallery} slug={frontmatter.slug} section="somvar" />
… every section in page-spec §3 order, with the 3 AdSlots at the marked places …

## Shiv Good Morning Wishes & Quotes in Hindi
{intro}
<WishList idPrefix="shiv-wish" groups={[ {title:'Shubh Somvar Wishes', lang:'hi', items:[...8]}, … ]} />

## WhatsApp par Shiv Good Morning Image kaise bheje
<HowToSteps steps={[...3...]} />
<p>On a computer…</p>

## Somvar ko Shiv ji ki puja kyun hoti hai?
{paragraph}

## How We Made These Images
{paragraph, with the real month}
```

- **Chips:** the hrefs equal the real H2 ids (read them from the built HTML).
- **Internal links:**
  - `/wishes-images/good-morning/`
  - `/couple-photo-prompts/`, only in the "How We Made" line if relevant ("Want to make your own? See our AI prompts"); optional
  - published posts only; run `check-links`
- **External links:** none needed. If any, `nofollow noopener`.

Commit `feat(post): shiv good morning — content`.

---

## Phase 5 — QA (paste the results in the report)

**Content & build**
- [ ] `npm run check` and `npm run build`: 0 errors, 0 warnings. The wishes guard passes (no duplicate quotes, every item has a quote, alt and id).
- [ ] 100 images render in 10 sections, with the counts as in page-spec §3. Every card has the image, the AI badge, a size badge, a title, the quote, Download, Copy and Share.
- [ ] The title, seoTitle, subhead and intro say 100 = gallery length.
- [ ] Download saves `shiv-good-morning-{id}.jpg`.
- [ ] **Share on Android Chrome** opens the share sheet with the image file. **On iOS Safari**, the same. **On desktop**, it opens WhatsApp Web with the text + URL. Test all three and note the results.
- [ ] Copy copies the exact quote. The WishList Copy and WhatsApp work, and the ` / ` shayari lines copy with a newline.
- [ ] The Hindi text in the HTML has `lang="hi"`. Devanagari renders with the site font on Android and iOS.
- [ ] Every chip jumps correctly.

**SEO**
- [ ] `<title>` = seoTitle. Meta description = spec. Canonical = `https://photopromptideas.com/shiv-good-morning-images/`. `max-image-preview:large`.
- [ ] One H1. H2 order = page-spec §3.
- [ ] JSON-LD valid: BlogPosting, BreadcrumbList, ImageObject (the existing first-12 rule), FAQPage (text = visible). No HowTo.
- [ ] `/image-sitemap.xml` lists the hero and all 100 images, each with its caption or alt.
- [ ] All quotes and wishes are in the raw HTML.

**Performance** (this page is image-heavy, so test it carefully)
- [ ] Lighthouse mobile: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] LCP < 2.5 s, CLS < 0.1. Only the hero is eager; every gallery image has `loading="lazy"` with width and height.
- [ ] First load (before scrolling) < 600 KB. Total page weight after scrolling to the end, noted in the report.
- [ ] No horizontal scroll at 360 px. The button rows fit the 2-column grid. Dark mode is OK.

**Policy:** go through page-spec §9 and GOOGLE-SAFE-RULES §3 and §6 line by line.

---

## Phase 6 — Publish

1. After QA and Kishan's go:
   - Set `draft: false` and `publishDate` = today.
   - Run `npm run build` and commit `feat(post): publish shiv good morning images`.
2. ASK KISHAN to deploy and request indexing for the URL.
3. **Suggest to Kishan:** create a Pinterest board "Shiv Good Morning Images" and pin 20–30 of the images (Somvar and Om Namah Shivay first) with links to the page. Pinterest holds slots #1, #3 and #5 for this keyword.

---

## Final report to Kishan

- The shared components built (`ImageGallery` sections, `ImageCard` share, `share-image.ts`, `WishList`, composer, wishes guard), with file paths.
- The composer plan used (sharp/Pango or Playwright) and the shaping-test result (attach `_shaping-test.jpg`).
- Proofreader changes applied.
- Share-button test results on Android, iOS and desktop.
- Lighthouse, validator and page-weight numbers.
- Screenshots: the top, a section with mixed 1:1 and 9:16 cards, the WishList, mobile and desktop.
