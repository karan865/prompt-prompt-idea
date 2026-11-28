# EXECUTION PLAN — Build the "Good Night Images in Bengali" post (post #5)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** Gemini Hydrogen makes the **art only**. The Bengali text is added by `scripts/compose-wishes.mjs` (built in the Shiv post).

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`, especially §3
2. `page-spec.md` (this folder): **the source of truth**
3. `SEO-Documents/page-specs/4. shiv good morning images/execution.md`: Phase 2 built `ImageGallery` sections, the `ImageCard` share button, `share-image.ts`, `WishList`, the composer and the wishes guard. **Reuse them. Don't rebuild them.**
4. In the project: `src/components/layout/DevanagariFont.astro`, `src/layouts/BaseLayout.astro`, `src/layouts/PostLayout.astro`, `src/components/ui/Callout.astro`

**Working rules:** the same as the earlier posts. Run `npm run check` and `npm run build` after each phase. Commit after each phase. Never fake anything.

> ⛔ **Hard stop:** this post must **not** go live without a native Bengali reviewer (Phase 1). Machine-quality Bengali would hurt the page and the site's trust. If no reviewer is found, keep it `draft: true`, skip its publishing slot, and tell Kishan.

---

## Phase 0 — Prerequisites

1. The Shiv post's Phase 2 components exist and work: `ImageGallery section`, the `ImageCard` Share button, `WishList`, the composer with the `--test` shaping check, and the wishes guard.
2. The composer's shaping test (`_shaping-test.jpg`) shows the Bengali conjuncts correctly. If the Bengali line was never checked, run `node scripts/compose-wishes.mjs --test` now and check ত্র, ক্ষ, স্ব and জ্যো.
3. Run `git status` (clean), then `npm run check` and `npm run build`.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Native Bengali reviewer (required):** who can check all 160 Bengali lines (60 on the images + 100 in the lists) for spelling and natural wording? They also need to verify the two Tagore song lines against a printed *Gitabitan* or a trusted source. I'll prepare a review sheet and a contact sheet. **Please give me their first name** for the "checked by" line, and confirm they're OK being named.
> 2. **Publishing slot:** this post goes live 3+ days after the Shiv post, but only after the review is done. OK?

Phases 2–4 can continue while waiting. Phase 6 cannot.

---

## Phase 2 — Code changes (Bengali support)

### 2.1 `hasBengali` flag + Bengali web font
1. `npm i @fontsource/noto-sans-bengali`. This is a runtime asset. Note it in the report, with the reason: on-page Bengali text.
2. Create `src/components/layout/BengaliFont.astro`, copying the pattern of `DevanagariFont.astro`:
   - 400 and 600 weights, `font-display: swap`
   - `unicode-range: U+0980-09FF, U+200C-200D, U+25CC`
   - Register the family `'Noto Sans Bengali'`
   - Add a CSS rule `:lang(bn) { font-family: 'Noto Sans Bengali', var(--font-sans, sans-serif); }`. Check how the Devanagari font is applied and follow the same approach.
3. `src/content.config.ts`: add `hasBengali: z.boolean().default(false),`.
4. `BaseLayout.astro`: add the `hasBengali` prop and render `<BengaliFont />` when it is true. `PostLayout.astro`: pass `hasBengali={data.hasBengali}`.
5. Font files load **only** on pages with `hasBengali: true`. Check that the other pages don't download them (Network tab).

### 2.2 `WishList` languages
- Extend the `lang` prop type to include `'bn' | 'bn-Latn'`.
- The rendered `<p lang>` must use the exact value (`bn`, `bn-Latn`).

### 2.3 Guard refinement (`scripts/check-content.mjs`)
This page's title says "60" and its subhead says "60 … 100 Bengali wishes". The count check must not fail on the "100".
- Change the count check to use **only the first number** in the title and the first number in the subhead, and compare them with the gallery length.
- Check that the couple, men, saree and Shiv posts still pass.

### 2.4 Composer fonts
- Confirm that `assets-src/fonts/` has **Tiro Bangla** and **Noto Sans Bengali SemiBold** TTFs, with their OFL files.
- Optionally add **Galada** (OFL) for 2–3 romantic images.

Run `npm run check` and `npm run build`. Commit `feat(i18n): Bengali font + hasBengali, WishList bn, guard first-number`.

---

## Phase 3 — Images

### 3.1 Generate the 60 art pieces (Gemini Hydrogen)
Art prompt template:

> {Scene from page-spec §6}. Soft painterly digital art, gentle moonlight, deep blue night tones with warm lamp light, calm and cozy, Bengal-inspired details where the scene mentions them. No human faces (only small silhouettes from behind or hands, if any). Leave the {top or bottom} third calm and empty for text. No text, no letters, no watermark, no logo. {1:1 square / 9:16 vertical}.

**Extra instructions for the Thakur rows:**
- **#35 Radha-Krishna and #41 Shiva:** respectful traditional art with correct iconography:
  - Krishna: a flute and a peacock feather
  - Shiva: the crescent moon, the Ganga, the third eye, the blue throat, a snake and the trishul
- **#36, #37 and #38:** **no deity figure or face at all.** Use symbols only:
  - #36: hibiscus and a lamp
  - #37: a pandal with lights, a dhak and a dhunuchi
  - #38: an alpana with footprints, a conch and an owl motif
- **#39:** a thakur-ghar corner with flowers and a lamp. No idol face.

Save each one to `assets-src/wishes/good-night-images-in-bengali/art/{id}.png`.

**Art QA (regenerate up to 4 times):**
- no faces
- no AI-made letters or fake text
- correct iconography
- nothing scary or dark-horror; calm, cozy nights only
- the text area is really calm
- no real temple or landmark

### 3.2 Compose
1. Write `assets-src/wishes/good-night-images-in-bengali/manifest.json` from page-spec §6. Fields: `id`, `aspect`, the art path, the **exact** Bengali text, `lang: "bn"`, `place`, `font`.
   - **Tiro Bangla:** `romantic`, `mishti-swapno`, `nature`, `thakur`
   - **Noto Sans Bengali SemiBold:** `shubho-ratri`, `friends`, `family`, `seasonal`
   - **Galada (optional):** up to 3 romantic images
2. Run `node scripts/compose-wishes.mjs …/manifest.json --prefix bengali-good-night`.
3. **Composite QA (every image):**
   - The text equals the page-spec line.
   - The conjuncts are correct, with no dotted circles and no broken matras.
   - **"শুভ রাত্রি" is written as two words.**
   - It is readable at 360 px, there is no clipping, and the site mark is small.
4. Run `--contact-sheet` and `--review-md`.
   - Also export the 100 WishList lines from page-spec §7 into the same `review.md` (grouped by section, numbered).
   - Send everything to the reviewer.
5. **Apply the reviewer's fixes** to the manifest, the page-spec (§6 and §7) and the post, then recompose the images that changed.
   - **Tagore lines:**
     - If they are verified, use the reviewer's exact wording and source.
     - If not, use the reviewer's two replacement lines (or two new original lines from you, approved by the reviewer).

### 3.3 Hero
A 1200×630 collage of the **text-free art** of #1, #42 and #4. No text. Save as `src/content/posts/good-night-images-in-bengali/bengali-good-night-hero.jpg`.

### 3.4 Alt text, IPTC, dedupe
- Write bilingual alt text after viewing each image (page-spec §5 pattern).
- Run the IPTC script.
- Run the hash check against all posts.

Commit `feat(post): bengali good night — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/good-night-images-in-bengali/index.mdx`
- **Frontmatter:** page-spec §2, with `draft: true` and `hasBengali: true`.
  - 60 `gallery` items. Fields: `id`, `section`, `aspect`, `title` (English scene name), `quote` (exact Bengali), `lang: "bn"`, `alt`, `src`, `downloadable: true`.
- **FAQs:** page-spec §8, word for word (after the reviewer's fixes).
  - The FAQ component must render the Bengali answers with `lang="bn"`. If the FAQ component has no lang support, add an optional `lang` per item (`faqs: [{q, a, lang?}]`), or wrap the Bengali spans in `lang="bn"`. Prefer the smallest change that keeps the schema valid.

### 4.2 Body

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import ImageGallery from '@components/content/ImageGallery.astro';
import WishList from '@components/content/WishList.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import Callout from '@components/ui/Callout.astro';
import AdSlot from '@components/ads/AdSlot.astro';

<div lang="bn">{intro — page-spec §4}</div>

<Callout title="How to say Good Night in Bengali">…4 bullets…</Callout>

<ChipNav items={[...]} />

## শুভ রাত্রি ছবি: Beautiful Good Night Images in Bengali
<p lang="bn">{section intro}</p>
<ImageGallery items={frontmatter.gallery} slug={frontmatter.slug} section="shubho-ratri" />
… image sections and ads per page-spec §3 …

## Good Night Wishes in Bengali
<p lang="bn">{intro}</p>
<WishList idPrefix="bn-wish" groups={[{ title: '', lang: 'bn', items: [...20] }]} />
… the other 5 WishList sections …
```

**Notes:**
- `WishList` with a single group: when the `title` is empty, render no H3. The H2 above is the heading.
- **Section intros:** wrap Bengali text in `lang="bn"`. English intros stay unwrapped.
- **Chips** = the real H2 ids. Bengali H2s produce Bengali slugs. Check the built ids. If an id is empty or broken, give that heading an explicit ASCII id, e.g. `## শুভ রাত্রি ছবি … {#shubho-ratri-images}`, or whatever the MDX setup supports.
- **Internal links:**
  - `/wishes-images/good-night/` (the hub is noindexed until it has 3 posts; still a valid link)
  - `/shiv-good-morning-images/` (if published)
  - only published posts; run `check-links`

Commit `feat(post): bengali good night — content`.

---

## Phase 5 — QA (paste the results in the report)

**Content & build**
- [ ] `npm run check` and `npm run build`: 0 errors, 0 warnings. The wishes guard passes.
- [ ] 60 images in 8 sections and 100 lines in 6 WishLists, matching the numbers in the title and subhead.
- [ ] Every image card has the AI badge, the size badge, Download (`bengali-good-night-{id}.jpg`), Copy and Share.
- [ ] Every WishList line has Copy and WhatsApp. The kobita lines copy with line breaks.
- [ ] The reviewer's fixes are applied everywhere: the manifest, the images, the page and the spec. The Tagore lines are verified or replaced.
- [ ] **Bengali renders correctly** in the page text on Android Chrome, iOS Safari and desktop Chrome: conjuncts joined, no tofu boxes.
- [ ] `lang="bn"` on the Bengali blocks, `lang="bn-Latn"` on the Banglish list.
- [ ] Share works on Android, iOS and desktop (as in the Shiv QA).

**SEO**
- [ ] `<title>` = seoTitle (≤ 60 characters). Description = spec (120–160). Canonical = `https://photopromptideas.com/good-night-images-in-bengali/`.
- [ ] One H1. H2 order = page-spec §3. Chip anchors work.
- [ ] JSON-LD valid. The FAQPage text = visible text (Bengali included).
- [ ] Images are in the image sitemap. All Bengali lines are in the raw HTML.

**Performance:** the same targets as the Shiv post.
- The Bengali font must not block rendering (`font-display: swap`), and it loads only on this page.

**Policy:** go through page-spec §10 and GOOGLE-SAFE-RULES §3 and §6.

---

## Phase 6 — Publish (only with a completed review)

1. **Only if** Phase 1's reviewer has checked everything and QA passes:
   - Set `draft: false` and `publishDate` = today, with the reviewer's first name in "How We Made These Images".
   - Run `npm run build` and commit `feat(post): publish bengali good night images`.
2. ASK KISHAN to deploy and request indexing.
3. **Suggest:** a Pinterest board "শুভ রাত্রি · Bengali Good Night", with 20 pins and Bengali pin titles. Pinterest holds 5 of the top 10.

---

## Final report to Kishan

- Bengali support added (font, flag, WishList lang, guard change) and the new package.
- The reviewer's changes and the Tagore verification result.
- Shaping and render screenshots on Android, iOS and desktop.
- Lighthouse, validator and page-weight numbers.
- Screenshots: the top + Callout, one image section, one WishList, mobile and desktop.
