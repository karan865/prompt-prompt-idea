# EXECUTION PLAN — Build the "Stylish Attitude Girl Images for FB Profile Pic" post (B24)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/stylish-attitude-girl-images.md`.

**This is a WISHES page.** It's built like the Sunday and Shiv posts (`ImageGallery`, `WishList`, `HowToSteps`), with three differences:
1. **No text on the images.** Don't run `scripts/compose-wishes.mjs`. A DP must stay clean inside a circle crop; the caption sits under the image as copyable text.
2. **No `prompt` field on any card (W6).** `ImageCard` renders an "AI image prompt" box whenever `prompt` is set.
3. **People, but never a visible realistic face:** faceless photo styles or clear illustrations only.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md` (**W1–W8**), `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` §3 (wishes)
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. `SEO-Documents/page-specs/7. sunday good morning images with quotes/execution.md`: how a wishes post is built here.
6. Code:
   - `src/content.config.ts`
   - `ImageGallery.astro`, `ImageCard.astro` (confirm the `prompt` rendering), `WishList.astro`, `HowToSteps.astro`, `ChipNav.astro`, `CopyButton.astro`, `DownloadButton.astro`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`
   - Reference post: `sunday-good-morning-images-with-quotes/index.mdx`

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs stylish-attitude-girl-images
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%", **"HD"**.
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week. Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out, keep `draft: true`.
4. **W8 (until 31 January 2027):** count the indexable pages now.
   - **Wishes:** today, `shiv-good-morning-images`, `good-morning-god-images` and `sunday-good-morning-images-with-quotes`. Bengali is noindex.
   - **Prompts:** today, `couple-photo-prompts`, `ai-photo-prompts-for-men` and `saree-ai-photo-prompts`, plus any new prompt posts published since.
   - **This page may go live only if (wishes + 1) ≤ prompts.** If not, you can still build it as a draft, but STOP before Phase 6 and tell Kishan which prompt post must go live first.
5. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
6. **Hub:** check how many posts category `shayari` has. If fewer than 3, its hub is noindex. **Don't link to it from the body.**
7. **Uniqueness:** no existing post targets "attitude", "girl DP" or "profile pic". If one does, STOP and ASK KISHAN.
8. **W6 check:** open `ImageCard.astro`. Confirm it renders the prompt box only when `item.prompt` is set. If it renders anything prompt-related without the field, report it before building.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Category:** I plan to file this under the existing wishes category `shayari` (it has attitude shayari under every image). OK? The other option is a new `dp-images` category, which would start as a thin, noindex hub. (Recommended: `shayari`.)
> 2. **W8 status:** wishes pages live = X, prompt pages live = Y. This page can go live only when (X + 1) ≤ Y. [Fill in the real numbers.]
> 3. **Hindi proofreader:** 30 Hindi lines (20 image captions + 10 shayari). Same person as for the Sunday post? Their name goes in `REVIEW_LOG.md`.
> 4. **Faceless approach:** every image is faceless (back view, silhouette, face covered) or illustrated, so nobody uses a real woman's face as their DP. OK? (Recommended: yes. It's a safety choice and matches the niche.)
> 5. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.)
> 6. **Author:** confirm `karan-kumar-yadav`.

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes

**None expected.**
- `ImageGallery` sections, `WishList`, `HowToSteps`, `CopyButton` and the download button already exist.
- The 1:1 and 9:16 aspects are already supported.
- If Kishan picks a new `dp-images` category in Phase 1:
  - add it to `src/data/taxonomy.ts` (wishes-images pillar) and to `scripts/taxonomy-slugs.mjs`, with an icon that exists in Lucide (e.g. `circle-user-round`);
  - follow the same checks as `13. friends prompt for gemini/execution.md` Phase 2.1.

Build. If nothing changed, there's nothing to commit.

---

## Phase 3 — Images

### 3.1 Generate the 40 images
Use the style template from page-spec §6 "Make Your Own Attitude DP with AI", filled in with each card's title from page-spec §5. For the illustrated cards (#27–#32), describe the art style instead, as in example 3.

**Every prompt must include all of these:**
- the scene (from the card's title);
- how the face is hidden (or "illustration");
- "young Indian woman in her late twenties" for photo styles;
- "modest outfit, confident pose";
- "subject centred for a circle crop";
- "no readable text, no logos";
- the aspect ratio (1:1, or 9:16 for #37–#40).

**Don't** write "watermark" in the avoid part (`05_IMAGES_AND_AI_RULES.md`).

Output:
- 1080×1080 (1:1) or 1080×1920 (9:16), JPG q≈90.
- Save each as `src/content/posts/stylish-attitude-girl-images/attitude-girl-{id}.jpg`.
- Keep a file with the **exact prompt used for each image** in `assets-src/wishes/stylish-attitude-girl-images/prompts.md`. It's not published; it's evidence and the source for the 3 examples.

**QA each image. Regenerate (max 4 tries) if any check fails:**
- **No visible realistic face.**
  - Back view, silhouette, or face fully covered.
  - #12 may show lips and chin only, in stylised black and white.
  - #24 shows one eye only.
  - If any image could identify a real-looking person, regenerate.
- Illustrations (#27–#32) are clearly drawn, not photoreal, and don't imitate a known studio, anime series or artist.
- Clearly an adult. **No sexualised outfit, pose or framing.** Saree drapes and backs stay modest.
- The subject sits in the centre: overlay a circle mask and check that the key part (silhouette, hand, jhumka, eye) stays inside.
- No text, letters, logos, brand names or app UI (phone backs, sneakers, motorcycles, screens).
- Hands look natural (#3, #17, #26, #35, #36).
- Matches the card title. Desi details look right (saree drape, jhumka, mehndi pattern, bangles).

If a card still fails after 4 tries:
- change its scene slightly in **both** the spec (title) and the post;
- note it in the report.

### 3.2 Hero
```
node scripts/make-collage.mjs --dir src/content/posts/stylish-attitude-girl-images --out attitude-girl-images-hero.jpg \
  attitude-girl-black-saree-back-pallu.jpg attitude-girl-faceless-mirror-selfie-phone.jpg attitude-girl-art-line-headphones.jpg
```
- 1200×630, three 396×630 centre crops, 6 px gaps.
- If `make-collage.mjs` doesn't take arguments yet, add them (see `10. aesthetic prompt/execution.md` Phase 3.3). **The couple hero must come out byte-identical.**

### 3.3 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 40 images with number, title and caption, plus each 1:1 image again **inside a circle mask**;
  - check every title and alt against the image;
  - save it as `assets-src/qa/attitude-girl-contact-sheet.jpg`.
- **dHash** against every image on the site. Replace near-copies (W2).
- **Alts:** the card title tightened to 8–25 words after looking at the image. Never "HD" or "real".

### 3.4 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/stylish-attitude-girl-images/` after all images are final.

### 3.5 Log
Write the tool, the month, the prompts file path and any changed cards into `SEO-Documents/pending-tasks/stylish-attitude-girl-images.md`.

Commit `feat(post): attitude girl images — images`.

---

## Phase 4 — Write the post

### 4.1 Caption uniqueness (W3), before writing
1. Collect all 70 lines from page-spec §5 and §6 (40 captions + 10 Hindi shayari + 10 English captions + 10 bio lines).
2. Check that none repeats inside the page.
3. Search all of `src/content/posts/` for each line. Replace any line that already exists, in **both** the spec and the post.
4. Record the result in the pending-tasks log.

(When this spec was written, all 70 lines were unique on the site. Re-check, because new posts may have been added since.)

### 4.2 `src/content/posts/stylish-attitude-girl-images/index.mdx`
- **Frontmatter:** exactly page-spec §2 (with the category Kishan chose), `draft: true`, plus the 40 `gallery` items in §5 order. Fields:
  - `id`, `section`, `aspect`
  - `title`, `src`, `alt`
  - `quote`, `lang`
  - `downloadable: true`
  - **No `prompt`. No `model`, `spec`, `tip` or `uploads`** (wishes cards don't use them).
- **FAQs:** the 7 from page-spec §6 in `faqs:`, word for word.

### 4.3 Body
Follow page-spec §3, §4 and §6.

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import ImageGallery from '@components/content/ImageGallery.astro';
import WishList from '@components/content/WishList.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
```

- **Sections:** `<ImageGallery items={frontmatter.gallery} slug={frontmatter.slug} section="…" />` for the 7 sections, with `startEager={true}` on the first only. Ads exactly where §3 shows them.
- **Copy lists:** three `WishList`s (Hindi shayari `lang: 'hi'`; English captions and bio lines `lang: 'en'`), each with its `idPrefix` from the spec.
- **How-tos:**
  - **Before writing the Facebook and WhatsApp steps**, open the current apps (or their official help pages) and use the real menu names. Note the date checked in the log.
  - If you can't check, keep the steps general ("tap your profile picture and choose a new photo") rather than guessing menu names.
- **"Make Your Own" section:**
  - the template and the 3 examples as text, each with a `CopyButton`;
  - **the 3 examples must match the real prompts** for #23, #1 and #27 from your prompts file;
  - this is the only place prompts appear (W6).
- **Links in "Make Your Own"** (`/aesthetic-photo-prompts/`, `/saree-ai-photo-prompts/`): only to posts that are live and indexable.
- **"How We Made":** leave out the Hindi-check sentence until the W4 proofread is logged.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/stylish-attitude-girl-images/index.html`.

### 4.4 Review log row
Add a row to `REVIEW_LOG.md`:

`| wishes-attitude-girl | src/content/posts/stylish-attitude-girl-images/index.mdx | 40 images + 70 lines (30 hi) + how-tos + FAQs + alts | hi/en | | | pending | W4 Hindi proofread (30 lines); confirm no visible realistic face and nothing suggestive; W8 count at publish |`

Commit `feat(post): attitude girl images — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs stylish-attitude-girl-images` OK (if the script exists).
- [ ] 40 images in 7 sections. Each card has: image, caption, AI badge, Download (`attitude-girl-{id}.jpg`), Copy, Share. **No "AI image prompt" box on any card.**
- [ ] 30 list lines render and copy. Hindi has `lang="hi"` and renders in the Devanagari font.
- [ ] The count in the title, seoTitle, subhead and intro = 40 = live images (W1).
- [ ] A search of the built HTML finds none of: "HD", "watermark", "real girl", "hot", or claim words.

**SEO**
- [ ] `<title>` = seoTitle (56). Meta description = spec (157 characters). Canonical = `https://photopromptideas.com/stylish-attitude-girl-images/`. `max-image-preview:large` is set.
- [ ] One H1. 15 H2s in page-spec §3 order.
- [ ] The main keyword is in the first sentence of the intro.
- [ ] JSON-LD validates (as on the Sunday post: BlogPosting, BreadcrumbList, ImageObject/ItemList as the layout makes them, FAQPage (7)). No HowTo, Review or AggregateRating.
- [ ] The 40 images are in `image-sitemap.xml` after publishing.

**Images**
- [ ] The contact sheet was reviewed: 0 visible realistic faces, 0 suggestive images, 0 text or logos, all subjects inside the circle mask.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px. First load < 600 KB (lazy-load below the first section).

**Policy:** go through page-spec §7 (W1–W8) and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. **Re-check W8 with the real numbers on this day.** If (wishes + 1) > prompts, stop and tell Kishan.
3. `REVIEW_LOG.md` row `wishes-attitude-girl` is `approved` by the human, with the Hindi proofreader named (W4). If not, stop. Then add the Hindi-check sentence to "How We Made".
4. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 41 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
5. Commit `feat(post): publish stylish attitude girl images`.
6. Add a `CHANGELOG.md` row: date, commit, "New post: Stylish Attitude Girl Images for FB Profile Pic (40 images, 70 lines; B24)", "1 post", "B24", plus the W8 count (wishes X / prompts Y).
7. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
8. **Suggest:** a Pinterest board "Attitude Girl DP (Faceless)". Pinterest holds 3 of the top 5 results.
9. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 results, including the **W8 numbers**, and Phase 1 answers.
- Any code change (only if a new category was chosen).
- The tool and month, the prompts file path, and every card changed (with the reason).
- How many images were regenerated for faces, suggestiveness, text or circle-crop problems.
- The caption uniqueness result (W3).
- The date the Facebook and WhatsApp steps were checked.
- QA outputs: build, links, verify, Lighthouse, schema validator, page weight.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval + W4 proofreader
  - deploy
  - indexing
  - Pinterest (optional)
