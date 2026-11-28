# EXECUTION PLAN — Build the "AI Photo Prompts for Men" post (post #2)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** use **Gemini Hydrogen** (your image model) for every image, exactly as on the couple post.

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`: hard rules for every post. **Phase 0 below comes from it.**
2. `page-spec.md` (this folder): all page content, the 60 prompts and the page policy. **It is the source of truth.**
3. `SEO-Documents/architecture/build-prompt-astro.md`: design system and site rules.
4. The project at `d:\1_programmins\6. MrMatch-SEO`. Look especially at:
   - `src/content.config.ts`
   - `src/components/content/PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`
   - `src/content/posts/couple-photo-prompts/index.mdx`: **the reference post. Copy its structure.**

**Working rules**
- Work in the phase order below. After each phase, run `npm run check` and `npm run build`, and fix every error before moving on.
- Prefer zero new runtime dependencies. If you install anything, list it with the reason in the final report.
- **Stop and ask Kishan** whenever a step says **ASK KISHAN**, or when only a human can do something. Never guess or fake it.
- Don't break existing pages. Keep the design consistent with the couple post.
- Commit after each phase with a clear message, e.g. `feat(post): men prompts — snippets + token guard`.

---

## Phase 0 — Site-level fixes (from GOOGLE-SAFE-RULES §1). Do these once, before this post.

1. Run `git status`. If there are uncommitted changes you did not make, ASK KISHAN before continuing.
2. `src/content/posts/demo-good-morning-images-hindi/index.mdx` → set `draft: true`.
3. `src/content/posts/demo-us-passport-photo-requirements/index.mdx` → set `draft: true`.
4. `src/content/posts/couple-photo-prompts/index.mdx` → in `aiNote`, remove the sentence "(Draft preview: 27 of 74 sample photos generated so far; remaining 47 pending.)".
   - If the 47 missing images are still missing, do **not** claim "a sample photo with every prompt" anywhere on that page.
   - ASK KISHAN whether to finish those images now or later.
5. Run `npm run build`. Then check that:
   - The two demo URLs are **not** in `dist/sitemap-*.xml`, `/image-sitemap.xml` or `rss.xml`.
   - Nothing links to them (`node scripts/check-links.mjs`).
6. Commit: `fix(site): unpublish demo drafts, clean couple aiNote`.

---

## Phase 1 — Ask Kishan (send one message with all of these)

> ASK KISHAN:
> 1. **Gemini screenshots (optional):** 4 phone screenshots of Gemini:
>    - (a) the upload button
>    - (b) photo attached with the prompt pasted
>    - (c) the result
>    - (d) download
>
>    Use a non-personal photo or blur your face. If you skip this, the steps go live without screenshots. I will not fake them.
> 2. **Publish timing:** should this go live as soon as QA passes, or after you review a preview? Recommended: review a preview first. Per GOOGLE-SAFE-RULES §5, the saree post should go live 3 days after this one, not on the same day.
> 3. **Author:** this post uses `karan-kumar-yadav`. Is that correct?

Continue with Phases 2–3 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add 4 new exports, **exactly** these strings. The saree post uses `LOCKW`, so add it now.

```ts
export const LOCKM =
  'Use the uploaded photo only as the face reference for me. Keep my face, skin tone, hairline, hairstyle, beard or moustache (or clean-shaven look), age and body shape exactly the same. Do not slim, reshape or lighten me.';

export const LOCKW =
  'Use the uploaded photo only as the face reference for me. Keep my face, skin tone, hairstyle, age and body shape exactly the same. Do not slim, reshape or lighten me.';

export const NEG1 =
  'Avoid: changed face, extra people, extra fingers, distorted hands, plastic or over-smoothed skin, lighter skin tone, text, logos, watermark.';

export const NEG1T =
  'Avoid: changed face, extra people, extra fingers, distorted hands, plastic skin, lighter skin tone, spelling mistakes, logos, watermark.';
```

### 2.2 `scripts/check-content.mjs`: extend the token guard
- The current regexes only catch `[LOCK]`, `[LOCK2]`, `[NEG]`, `[NEGT]` and `{LOCK}`. Replace them so they also catch the new tokens:
  ```js
  const UNEXPANDED_TOKEN_RE = /\[(LOCK\w*|NEG\w*)\]|\{LOCK\w*\}/;
  const UNEXPANDED_MDX_RE = /\[(LOCK\w*|NEG\w*)\]/;
  ```
- Add a check: **fail** (not warn) if a `prompts` post that is not a draft has a title or subhead number ("60") larger than the number of gallery items **with a `src`**.
- Add a check: **fail** if two gallery items in any post share the same `src` filename, or if the same image file (by SHA-1 hash) is used in two different posts. This enforces "no reused images" (GOOGLE-SAFE-RULES §3.1).

### 2.3 No new components
`PromptCard` (with `section`, `uploads`, `aspect` incl. 1:1, `model`, `tip`), `PromptGrid` (with `section` and `ads={false}`), `ChipNav`, `Checklist`, `HowToSteps`, `CopyButton` and `FAQ` already exist. Reuse them.

Run `npm run check` and `npm run build`, then commit `feat(post): men prompts — snippets + stricter content guard`.

---

## Phase 3 — Images with Gemini Hydrogen

### 3.1 Create 4 fictional male stand-ins (reference photos)
These play the user's uploaded photo, so the examples show a real face-lock edit **without using any real person**.

Generate each as a plain, front-facing, well-lit reference photo, chest-up, casual clothes, neutral background, 1080×1350:
- **M1:** North Indian, late 20s, short black hair, light trimmed beard.
- **M2:** South Indian, early 30s, wavy hair, clean-shaven, darker skin tone.
- **M3:** late 30s, short salt-and-pepper hair, glasses removed for the reference, full beard.
- **M4:** Northeast Indian, late 20s, straight hair, clean-shaven.

All of them must be clearly adult and must not resemble any celebrity or known person. Save them to `assets-src/stand-ins/men-m1.jpg` … `men-m4.jpg`. **Never publish these files.**

**Mapping (spreads skin tones and ages across the page):**
- M1: prompts 1–15
- M2: prompts 16–30
- M3: prompts 31–45
- M4: prompts 46–60

### 3.2 Generate the 60 example images
For each prompt in page-spec §6:
1. Use the **expanded** prompt (`[LOCKM]`, `[NEG1]`, `[NEG1T]` replaced with the full text).
2. Give Gemini Hydrogen the mapped stand-in photo **plus** the prompt, exactly as a user would.
3. Size by aspect:
   - 4:5 → 1080×1350
   - 1:1 → 1080×1080
   - 9:16 → 1080×1920
4. Save as JPG q≈90 to `src/content/posts/ai-photo-prompts-for-men/men-prompt-{id}.jpg`.
5. **QA each image. Regenerate (max 4 tries) if any check fails:**
   - The face clearly matches the stand-in. Beard, hairline and skin tone are the same, and the skin is not lightened.
   - Exactly one person. Natural hands with five fingers.
   - Body shape is realistic (no huge added muscles), and the person is clearly adult.
   - No shirtless body, cigarette, alcohol, weapon or uniform.
   - **No readable logo, brand, number plate, signboard or watermark.** Vehicles are unbranded.
   - Text appears only in #2 (small date stamp), and nowhere else.
   - It matches the prompt (outfit, place, light, pose). If the image and prompt disagree, fix one of them so they agree.
6. If a prompt still fails after 4 tries:
   - Rewrite it slightly in **both** the spec and the post, keeping it clean and copy-ready.
   - Note the change in the report.
   - Never publish an image that does not match its prompt.

**Plan B (only if reference-image editing is unavailable):** generate from the prompt alone, replacing the LOCKM sentence with "a fictional Indian man in his late 20s". Then change "How We Made These Examples" to say so, and tell Kishan.

### 3.3 Hero
- 1200×630 collage of the accepted #21, #6 and #31 images, using the existing `scripts/make-collage.mjs`.
- No text.
- Save as `men-prompt-hero.jpg`.

### 3.4 Alt text
Look at each accepted image and write the alt text with the pattern in page-spec §8. It must describe the real image.

### 3.5 AI metadata
If the couple post already tags its JPGs (IPTC `DigitalSourceType = trainedAlgorithmicMedia`), run the same script on this folder. If no script exists yet, create `scripts/tag-ai-images.mjs` with `exiftool-vendored` (dev dependency), or skip it and say so. The visible "AI-generated" badge is required either way.

### 3.6 Duplicate check
Run the Phase 2.2 hash check. No image may match any image in `couple-photo-prompts` or any other post.

Commit `feat(post): men prompts — images`.

---

## Phase 4 — Write the post

### 4.1 Create `src/content/posts/ai-photo-prompts-for-men/index.mdx`
- **Frontmatter:** exactly as in page-spec §2, with `draft: true`.
  - Add all 60 `gallery` items in page-spec §6 order. Fields: `id`, `section`, `uploads: 1`, `aspect`, `model`, `title`, `prompt` (expanded), `tip`, `src`, `alt`.
- **FAQs:** the 8 from page-spec §7, word for word, in `faqs:`. **Do not** also write them in the body; the layout renders them with `faqTitle`.

### 4.2 Body (MDX)
Copy the structure of `couple-photo-prompts/index.mdx`, using the layout in page-spec §3 and the copy in §4 and §7:

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import PromptGrid from '@components/content/PromptGrid.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import Checklist from '@components/content/Checklist.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCKM, NEG1 } from '@data/prompt-snippets';

{intro — page-spec §4}

<HowToSteps tool="both" steps={[...]} />
<p>Tip line…</p>

<Checklist title="Which photo should you upload?" items={[...5 items...]} />

<ChipNav items={[{label:'Trending',href:'#trending-prompts-for-men-december-2026'}, …]} />

<AdSlot placement="in-article" />

## Trending Prompts for Men (December 2026)
{section intro}
<PromptGrid section="trending" ads={false} />
…every section in page-spec §3 order…
```

- **Chip hrefs** must equal the auto-generated H2 ids. Build once and read the ids from `dist/ai-photo-prompts-for-men/index.html`.
- Put the 4 `AdSlot`s **only** where page-spec §3 marks them.
- If the publish month is not December 2026, change the month in the trending H2 to the real month.
- **Formula section:** use two `CopyButton` boxes with the `LOCKM` and `NEG1` constants, so the text is identical to the prompts.
- **Fix table:** a Markdown table with the "Reply with this" cells in inline code.
- **ChatGPT picks line:** every `#n` links to `#{id}` of that card.
- **Internal links:**
  - `/ai-photo-prompts/men/` (category hub)
  - `/couple-photo-prompts/`
  - other posts only if they are published
  - Run `node scripts/check-links.mjs`.
- **External links:** gemini.google.com, chatgpt.com, the Gemini Apps Privacy Hub and the OpenAI privacy page. All `rel="nofollow noopener"` with `target="_blank"`.
- **"How We Made These Examples":** fill in the real month and the method used (stand-ins or Plan B).

Commit `feat(post): men prompts — content`.

---

## Phase 5 — QA (all must pass; paste the results in the report)

**Build & content**
- [ ] `npm run check` and `npm run build` show 0 errors and **0 warnings** about counts.
- [ ] 60 cards render, numbered 1–60. Each has an image, title, badges (1 photo, ratio, best tool), full prompt, tip with "Best for:", Copy and Download.
- [ ] The count in the title, seoTitle, subhead and intro = 60 = gallery items with images.
- [ ] Copy works on 5 random cards and copies the **full** prompt.
- [ ] Every chip jumps to its section, and every `#n` in the ChatGPT line lands on the right card.
- [ ] A full-text search of the built HTML finds **no** `LOCKM`, `[NEG`, `--ar`, "watermark me", personal names or brand names (Royal Enfield, Thar, iPhone…).

**SEO (built HTML)**
- [ ] `<title>` = seoTitle. Meta description = spec text (120–160 characters). Canonical = `https://photopromptideas.com/ai-photo-prompts-for-men/`. `robots` includes `max-image-preview:large`.
- [ ] One H1. H2 order matches page-spec §3. Prompt titles are H3.
- [ ] JSON-LD validates at validator.schema.org: BlogPosting, BreadcrumbList, ItemList (60), ImageObject, FAQPage. FAQ text = visible text.
- [ ] `/image-sitemap.xml` lists the hero and gallery images for this URL. The page is in the sitemap and RSS.
- [ ] All prompt text is present in the raw HTML (grep 3 random prompt sentences).

**Performance & UX** (Lighthouse mobile on `astro preview`)
- [ ] Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] LCP < 2.5 s, CLS < 0.1. Only the hero is eager; all cards lazy-load with width and height set.
- [ ] First load (before scrolling) < 600 KB.
- [ ] No horizontal scroll at 360 px. Tap targets ≥ 44 px. Dark mode looks right.

**Policy:** go through page-spec §9 and GOOGLE-SAFE-RULES §6 line by line.

---

## Phase 6 — Publish

1. Only after Phase 5 passes and Kishan says go:
   - Set `draft: false` and `publishDate` = today.
   - Run `npm run build` and commit `feat(post): publish men prompts`.
2. ASK KISHAN to:
   - push and deploy (or deploy yourself if you have access)
   - in Search Console → URL Inspection, request indexing for `https://photopromptideas.com/ai-photo-prompts-for-men/`
3. Do **not** publish the saree post on the same day (GOOGLE-SAFE-RULES §5).

---

## Final report to Kishan

- Phase 0 changes made, and the answer about the couple images.
- The code changes (snippets, guard) and every new package with its reason.
- The image method (stand-ins or Plan B) and any prompts you rewrote, with the reason.
- Lighthouse scores (mobile) and the validator results.
- Open items still needing Kishan (screenshots, deploy, indexing).
- Screenshots of the page on mobile and desktop: top, a prompt card, the fix table.
