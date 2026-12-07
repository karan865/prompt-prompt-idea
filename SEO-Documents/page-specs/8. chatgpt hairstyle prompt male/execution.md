# EXECUTION PLAN — Build the "Hairstyle Prompts for Men" post (A34)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/hairstyle-prompts-for-men.md`.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 1), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`
   - `PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `CopyButton.astro`, `KeyTakeaways.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`, `make-before-after.mjs` (if it exists)
   - Reference post: `ai-photo-prompts-for-men/index.mdx`, the same category and the same men stand-ins

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs hairstyle-prompts-for-men
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%".
- **No hair-loss product, treatment or clinic names** anywhere. No promises about hair growth.
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week (check `CHANGELOG.md` and `git log`). Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out, keep `draft: true`.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
5. **Hub:** category `men` has 1 live post (`ai-photo-prompts-for-men`), so its hub is noindex. With this post it has 2, still under 3. **Don't link to the hub from the body.** Report breadcrumb issues (site fix P1-2).
6. **Uniqueness / cannibalisation:**
   - No existing post may target "hairstyle prompt" or "haircut prompt". Search all `.mdx` frontmatter (`mainKeyword`, `supportingKeywords`, `title`).
   - `ai-photo-prompts-for-men` has **no hairstyle cards** today (its lock keeps the hairstyle the same). Confirm it still doesn't. If someone added hairstyle cards to it, STOP and ASK KISHAN: the two posts would compete.
   - Also confirm no card title on the site repeats one of our 40 titles.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 2. **Author:** confirm `karan-kumar-yadav`.
> 3. **Review:** who will mark `prompts-hairstyle-men` as `approved` in `REVIEW_LOG.md`?
> 4. **Barber table:** can a barber you know read the "What to tell your barber" lines and the guard sizes (2 minutes)? If not, I'll check the guard sizes against one clipper manufacturer's chart and link it.
> 5. **Turban card #28:** the page includes one card for a Sikh man that keeps his turban and changes only the beard. OK to keep? (Recommended: yes. It's respectful and useful.) If not, I'll replace it with a fifth general beard combo.
> 6. **Men's post link-back:** may I add one sentence with a link to this post in `ai-photo-prompts-for-men` ("Want to try a new haircut first? See our hairstyle prompts.")? It's a content edit to a live post, so it needs a CHANGELOG row.
> 7. **Gemini screenshots (optional):** 4 phone screenshots, with no real face (or blurred).
> 8. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these if they don't exist yet:

```ts
export const LOCKH =
  'Change only my hair. Keep my face, beard, skin tone, age and clothes exactly as in my photo.';

export const LOCKHB =
  'Change only my hair and beard. Keep my face, skin tone, age and clothes exactly as in my photo.';

export const NEGH =
  'Avoid: changed face, wig-like or pasted-on hair, unnatural hairline, extra people, text, fake letters.';
```

**Don't change `LOCKM` or the men's post.** Its lock is meant to keep the hair.

### 2.2 `scripts/shingle-scan.mjs`
If it doesn't exist yet, create it from `SEO-Documents/page-specs/10. aesthetic prompt/execution.md` Phase 2.2.

### 2.3 `scripts/make-before-after.mjs`
If it doesn't exist yet (the passport post creates it), create it exactly as in `16. prompt for passport size photo/execution.md` Phase 2.3.

### 2.4 `scripts/make-collage.mjs` arguments
If an earlier post hasn't added `--dir --out <files…>`, add them now: see `10. aesthetic prompt/execution.md` Phase 3.3. **The couple hero must come out byte-identical.**

### 2.5 No new components
- Reuse `PromptCard`/`PromptGrid`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.
- **Check that `PromptGrid` lays out mixed aspects** (4:5 cards and 1:1 grids in the same section, #35 sits with #32–#34). If 1:1 cards break the grid rows, ASK KISHAN before changing the component: a CSS fix would touch every post.
- The before/after figure: use the same figure markup an existing post uses. If there is none, a plain `<figure>` with Astro `<Image>` and `<figcaption>` (explicit width/height, `loading="eager"` is **not** needed: it's below the fold on mobile).

Build, then commit `feat(post): hairstyle prompts — snippets`.

---

## Phase 3 — Images

### 3.1 Stand-ins (fictional; never published, except M1 in the before/after figure)
All in `assets-src/stand-ins/`. Every photo: plain, front-facing, chest-up, even daylight, neutral background, 1080×1350, plain tee or shirt. **Hair clearly visible: no cap, forehead and ears showing.** Every man clearly an adult, 25+. None may resemble a celebrity.

**Reuse:** `men-m1.jpg` … `men-m4.jpg`.
- Open each one first. **Their current hair must be short to medium and visible.** A long-haired or capped stand-in makes short cuts look fake.
- If one fails, create a replacement `men-m{n}-h.jpg` with the same person brief but short hair, and use it for this post only.
- Check that M1 is suitable for the public before/after figure: plain, natural, no logo on the clothes.

**Reuse or create:** `men-m5.jpg` (Sikh man, early 30s, neatly tied navy turban, full beard, plain grey tee). The passport post creates it; use the same brief if it doesn't exist yet.

**Create:**

| File | Who |
|---|---|
| `men-m6-curly.jpg` | Indian man ~27, **natural medium curls** about 6 cm long, light stubble, medium-deep skin tone |
| `men-m7-receding.jpg` | Indian man ~38, **receding hairline at the temples** and slightly thinner hair on top, short neat cut, trimmed beard, medium skin tone. Natural and dignified, not a "before" advert. |

**Mapping:**

| # | Stand-in |
|---|---|
| 1, 10, 14, 19, 36, 37, 38, 39 | M1 (#1, #10 and #19 make the hero: **same face, three cuts**) |
| 2, 6, 11, 18, 20, 24, 32, 40 | M2 |
| 3, 7, 12, 21, 25, 33 | M3 |
| 5, 8, 9, 13, 22, 26, 34, 35 | M4 |
| 4, 15, 16, 17, 23 | M6 (curly) |
| 28 | M5 (turban) |
| 27, 29, 30, 31 | M7 (receding) |

- Beard combos #24–#27 need a stand-in who can grow a beard. If M2, M3 or M4 is clean-shaven, that's fine: the prompt adds the beard.
- **#29–#31 must use M7.** A cut for a receding hairline only means something on a receding hairline.

### 3.2 Generate the 40 images
For each prompt in page-spec §6:
1. Expand the tokens.
2. Give the image model the mapped stand-in, plus the prompt.
3. Output: 1080×1350 for 4:5, 1080×1080 for 1:1 (#35–#38). JPG q≈90.
4. Save it as `src/content/posts/hairstyle-prompts-for-men/hairstyle-prompt-{id}.jpg`.

**QA each image. Regenerate (max 4 tries) if any check fails:**
- **The face is the stand-in's face.** Same eyes, nose, jaw, skin tone and age. No slimming or lightening.
- **Only the hair changed** (and the beard on #24–#28). The clothes are the stand-in's clothes. The background may change as the prompt says.
- **The cut matches the prompt in barber terms:**
  - fade height (low/mid/high), length on top, part side, finish (matte/shiny);
  - #5's undercut line is visible; #22's back length is visible;
  - #19 really reads as a wolf cut, not just messy hair.
- **The hair looks real:** it grows from the scalp, with a natural hairline, no helmet or wig edge, and no blur at the hair edge.
- **#29–#31: the hairline is not lowered and no hair is added.** Compare with M7 side by side. This is the most important check on the page.
- #28: the turban is identical to M5's, and only the beard changed.
- Grids (#35–#38): **the same face in every panel**, clean dividers, **no labels or text**. #36 has 9 distinct cuts; #37's top-left panel is the current hair; #38 shows front, left, right and back.
- No extra people, no logos, no text.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

**#37 (face-shape picks):** the prompt asks the AI to name the 3 cuts in its reply. Save the reply text in the pending-tasks log. **Don't publish it as advice.** It only proves what the prompt does.

Set each card's `model` to the tool that made the accepted image. Then update the ChatGPT `#n` line in page-spec §7 (and the post) to match.

**Plan B (only if reference-photo editing is unavailable):** this page can't work without it, because a hairstyle preview must keep the face. **STOP and ASK KISHAN.** Don't generate from text alone.

### 3.3 Hero + before/after figure
- **Hero:**
  ```
  node scripts/make-collage.mjs --dir src/content/posts/hairstyle-prompts-for-men --out hairstyle-prompt-hero.jpg \
    hairstyle-prompt-low-taper-fade-textured-crop.jpg \
    hairstyle-prompt-textured-quiff.jpg \
    hairstyle-prompt-wolf-cut.jpg
  ```
  - 1200×630, three 396×630 panels, 6 px gaps.
  - Check that the hair isn't cropped off at the top of any panel. If it is, regenerate that card with a little more headroom ("leave space above the head"), keeping the prompt text in the spec and post identical by adding the words to both.
- **Before/after figure:**
  ```
  node scripts/make-before-after.mjs assets-src/stand-ins/men-m1.jpg \
    src/content/posts/hairstyle-prompts-for-men/hairstyle-prompt-low-taper-fade-textured-crop.jpg \
    src/content/posts/hairstyle-prompts-for-men/hairstyle-prompt-before-after.jpg --layout=side
  ```
  1080×1080. If M1 was replaced by `men-m1-h.jpg`, use that and say so in the report.

### 3.4 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 40 images with number, title and spec;
  - **put each image next to its stand-in** so the face match is easy to judge;
  - check every title, spec and alt against the image;
  - save it as `assets-src/qa/hairstyle-contact-sheet.jpg`.
- **dHash** against every image on the site, **especially `ai-photo-prompts-for-men`** (same stand-ins). Same-face images are expected; near-identical images are not. Replace any pair under the threshold.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. Write them after looking at the image. Name the cut first.

### 3.5 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/hairstyle-prompts-for-men/` after all images are final (incl. the hero and the figure).

### 3.6 Barber facts
- Check the clipper guard table (page-spec §7) against one manufacturer's published guard chart. Record the URL and the date checked in the pending-tasks log.
- If Kishan's barber reviewed it (Phase 1 Q4), note that too. **Don't write "barber-approved" on the page.**

### 3.7 Log
Write the tool, the month, the method, the #37 reply and the guard-chart source into `SEO-Documents/pending-tasks/hairstyle-prompts-for-men.md`.

Commit `feat(post): hairstyle prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/hairstyle-prompts-for-men/index.mdx`
- **Frontmatter:** exactly page-spec §2, `draft: true`, plus the 40 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads: 1`, `aspect`, `model`
  - `title`, `spec`, `prompt` (expanded; #28 written out), `tip`
  - `src`, `alt`
- **FAQs:** the 7 from page-spec §7 in `faqs:`, word for word.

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
import { Image } from 'astro:assets';
import beforeAfter from './hairstyle-prompt-before-after.jpg';
import { LOCKH, LOCKHB, NEGH } from '@data/prompt-snippets';
```

- **KeyTakeaways** title = "What Makes a Hairstyle Prompt Keep Your Face?". It renders an H2, which is counted in the 19.
- **Copy boxes** below the KeyTakeaways line: `LOCKH` ("Hair-only lock line"), `LOCKHB` ("Hair + beard lock line"), `NEGH` ("Avoid line").
- **Tables:** face shape, barber lines, guard sizes and fixes as plain markdown tables. They must scroll inside their box at 390 px.
- **Sections:** one `<PromptGrid section="…">` per section, in §3 order. Ads exactly where §3 shows them.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/hairstyle-prompts-for-men/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **Internal links:** `/ai-photo-prompts-for-men/` in the related block (live), and once in the intro or the "Simple" intro if it reads naturally. Only live, indexable posts.
- **External links** (Gemini, ChatGPT, privacy pages, the guard chart): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Link-back from the men's post (only if Kishan said yes to Q6)
- Add one sentence near the top of `ai-photo-prompts-for-men/index.mdx`: `Want to try a new haircut first? See our hairstyle prompts for men.` with a link to `/hairstyle-prompts-for-men/`.
- **Do this in the publish commit (Phase 6), not before.** A link to a draft would break.
- Don't change anything else in that post. Don't change its `updatedDate` for a one-line link.

### 4.4 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-hairstyle-men | src/content/posts/hairstyle-prompts-for-men/index.mdx | 40 prompts + intro + face-shape, barber and fix tables + FAQs + alts + before/after figure | en | | | pending | Check face match on all 40; #29–#31 add no hair; #28 turban respectful; guard sizes sourced |`

Commit `feat(post): hairstyle prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs hairstyle-prompts-for-men` OK.
- [ ] 40 cards. Each has: image, title, "1 photo" badge, spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] The count in the title, seoTitle and subhead = 40 = gallery items with images.
- [ ] Copy works on 5 random cards (incl. #28 and one grid) and gives the full expanded prompt.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", "female", brand/product names for hair loss, or claim words.

**SEO**
- [ ] `<title>` = seoTitle (57). Meta description = spec (141 characters). Canonical = `https://photopromptideas.com/hairstyle-prompts-for-men/`. `max-image-preview:large` is set.
- [ ] One H1. 19 H2s in page-spec §3 order. "hairstyle prompt" is in exactly 5 of them.
- [ ] The main keyword phrase ("ChatGPT hairstyle prompts for men") is in the first sentence of the intro.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (40), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 face mismatches, 0 wig-like hair, **0 hairline changes on #29–#31**, 0 labels in grids.
- [ ] dHash is clean against the men's post. IPTC is present (check 3 files incl. the figure).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px, 1:1 grid cards don't break the layout.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. `REVIEW_LOG.md` row `prompts-hairstyle-men` is `approved` by the human. If not, stop.
3. Set `draft: false` and `publishDate` = today. If Kishan approved Q6, add the link-back sentence to the men's post now. Build. Confirm the URL is in `sitemap-0.xml`, the 42 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
4. Commit `feat(post): publish hairstyle prompts for men`.
5. Add `CHANGELOG.md` rows:
   - "New post: Hairstyle Prompts for Men (40 prompts, 42 images; A34)", "1 post", "A34";
   - if the link-back was added: "Link to hairstyle post added in ai-photo-prompts-for-men", "1 post edited".
6. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console (also re-request the men's post if it was edited).
7. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results (incl. the men's-post overlap check).
- Code changes and any script you created.
- Stand-ins reused, replaced and created, the tool and month, and every prompt rewritten (with the reason).
- How many images were regenerated for face drift, wig-like hair or hairline changes.
- The guard-chart source and date.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval
  - barber review (optional)
  - screenshots
  - deploy
  - indexing
