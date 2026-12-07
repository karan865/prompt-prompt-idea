# EXECUTION PLAN — Build the "Oil Painting Prompts" post (A43)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/oil-painting-prompts.md`.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 1), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`
   - `PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `CopyButton.astro`, `KeyTakeaways.astro`, `ComparisonTable.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`
   - Reference posts: `saree-ai-photo-prompts/index.mdx` (one-photo cards) and `couple-photo-prompts/index.mdx` (couple cards, hero triptych)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs oil-painting-prompts
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%".
- **Never write "ghibli", a studio name or a living artist's name** anywhere: page, alts, file names, commit messages.
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week (check `CHANGELOG.md` and `git log`). Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out (Google has pre-announced a December 2026 core update), keep `draft: true`.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
5. **Hub:** category `styles` has fewer than 3 posts until the aesthetic post (`10.`) and this one are both live, so it may be noindex. **Don't link to it from the body.** Report breadcrumb issues (site fix P1-2).
6. **Uniqueness:** no existing post targets "oil painting prompt", "painting prompt" or "sketch prompt". Also search all posts for the 30 card titles. If any duplicate concept exists, STOP and ASK KISHAN.
7. **Couple overlap:** open `couple-photo-prompts/index.mdx` and list its painting-style cards (watercolour, sketch, oil, if any). None of #20–#23 may copy one of their concepts. If one does, rewrite ours (keeping the first and last 8 words unique) and note it.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 2. **Author:** confirm `karan-kumar-yadav`.
> 3. **Review:** who will mark `prompts-oil` as `approved` in `REVIEW_LOG.md`?
> 4. **Ravi Varma section:** the page names Raja Ravi Varma (1848–1906) as an *inspiration* for the 19th-century royal Indian style. OK to keep the name in the H2? (Recommended: yes. His work is public domain and it's a real, searchable style.) If not, the H2 becomes "Royal Indian Oil Portraits (19th-Century Style)".
> 5. **Canvas print section:** can you share the pixel size of one painting you downloaded from Gemini and one from ChatGPT? If not, I'll use the sizes from my own downloads and write only those.
> 6. **Gemini screenshots (optional):** 4 phone screenshots (upload, prompt pasted, result, download), with no real face (or blurred). Without them, the steps go live without screenshots.
> 7. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these if they don't exist yet (`LOCKG` may already exist from the sibling post):

```ts
export const LOCKO =
  'Keep my face, features, skin tone and age clearly recognisable from my uploaded photo.';

export const LOCKO2 =
  'Keep both faces, skin tones and ages clearly recognisable from my uploaded photo of the two of us.';

export const LOCKG =
  "Keep every person's face, age, skin tone and place exactly as in my group photo.";

export const NEGO =
  'Avoid: changed faces, plastic digital look, photo-real skin, extra fingers, distorted hands, signature, text, fake letters.';
```

- **Why LOCKO is softer than LOCKS:** a painting changes the texture of the skin on purpose, so "exactly as in my photo" fights the style. "Clearly recognisable" keeps the likeness and lets the brushwork happen.
- The token guard already catches `[LOCK…]`/`[NEG…]`. Don't change it.

### 2.2 `scripts/shingle-scan.mjs`
If it doesn't exist yet, create it from `SEO-Documents/page-specs/10. aesthetic prompt/execution.md` Phase 2.2.

### 2.3 `scripts/make-collage.mjs` arguments
If an earlier post hasn't already added `--dir --out <files…>`, add them now: see `10. aesthetic prompt/execution.md` Phase 3.3. **The couple hero must come out byte-identical** (run it with no arguments and compare the hash).

### 2.4 No new components
Reuse `PromptCard`/`PromptGrid`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `ComparisonTable` (or a plain markdown table), and `FAQ`.

Build, then commit `feat(post): oil painting prompts — snippets`.

---

## Phase 3 — Images

### 3.1 Stand-ins (fictional; never published)
All in `assets-src/stand-ins/`. Every photo: plain, front-facing, chest-up or half body, soft window light, neutral background, 1080×1350, casual clothes. Every person clearly an adult, 25+. None may resemble a celebrity.

**Reuse:**
- `men-m1.jpg` … `men-m4.jpg` (from the men's post).
- `women-w1.jpg` … `women-w3.jpg` (from the aesthetic post). If they don't exist yet, create them with the briefs in `10. aesthetic prompt/execution.md` Phase 3.1.
- **Couples:** check whether `couple-a.jpg` … `couple-d.jpg` are each **one photo with both people in it**. If yes, reuse two of them. If not, create the two below.

**Create (only if missing):**

| File | Who |
|---|---|
| `oil-couple-1.jpg` | One photo of a North Indian couple, ~30 and ~28, standing side by side, both faces clear and the same size, medium skin tones |
| `oil-couple-2.jpg` | One photo of a South Indian couple, ~34 and ~31, same framing, deep skin tones |
| `oil-family-adults.jpg` | One photo of 4 adults: parents ~60 and ~57 seated, a son ~32 and a daughter ~29 standing behind them, all faces clear |

**Mapping:**

| # | Stand-in |
|---|---|
| 1, 5, 10, 12 | M1 |
| 3, 6, 13 | M2 |
| 4, 14 | M3 |
| 15, 27 | M4 |
| 2, 8, 16, 26 | W1 |
| 9, 11, 17, 19 | W2 |
| 7, 18, 28, 30 | W3 |
| 29 | M1 (a second one, to show the "keep my pose and background" result) |
| 20, 22 | Couple 1 |
| 21, 23 | Couple 2 |
| 24, 25 | `oil-family-adults.jpg` |

Check the mapping against each prompt's subject (e.g. #8 and #16 are sarees on women, #10 and #12 are men).

### 3.2 Generate the 30 images
For each prompt in page-spec §6:
1. Expand the tokens.
2. Give the image model the mapped stand-in (one photo), plus the prompt.
3. Output 1080×1350 JPG q≈90.
4. Save it as `src/content/posts/oil-painting-prompts/oil-painting-prompt-{id}.jpg`.

**QA each image. Regenerate (max 4 tries) if any check fails:**
- **It looks like paint, not a photo filter:** visible strokes or knife marks, a canvas or paper texture, consistent with the card's `spec` technique. #26–#28 must look like pencil, charcoal or watercolour.
- The face is **recognisable** against its stand-in. Skin tone is not lightened. Age is unchanged.
- **No signature, initials, letters, numbers or gallery labels** anywhere. Zoom into all four corners.
- Natural hands (count the fingers on #6, #11, #15, #19 and #24 especially).
- The right number of people (1; 2 for #20–#23; 4 for #24–#25).
- **No deity figures, idols or religious symbols as subjects** in #8–#11, #19 or #25. Small diyas and rangoli are fine.
- Clothing is modest and matches the prompt. Classical styles can drift towards bare shoulders or draped nudes; regenerate if they do.
- No copy of a famous painting's composition (e.g. #3 must not reproduce a well-known swirling-sky painting's village and cypress tree). If it looks like a copy, add "original composition" to the prompt in both the spec and the post.
- The palette and light named in the `spec` line are visibly there.
- No seam, border or melted details. #30's frame is straight and the wall is clean.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image. Then update the ChatGPT `#n` line in page-spec §7 (and the post) to match.

**Plan B (only if reference-photo editing is unavailable):**
- Generate from the prompt alone, describing "a fictional Indian man/woman in their late 20s".
- Update "How We Made These Examples", and tell Kishan.
- Add this line above the fix table: `Our samples were made without uploaded photos, so check your own result carefully.`

### 3.3 Hero
```
node scripts/make-collage.mjs --dir src/content/posts/oil-painting-prompts --out oil-painting-prompt-hero.jpg \
  oil-painting-prompt-palette-knife-orange-teal.jpg \
  oil-painting-prompt-ravi-varma-inspired-silk-saree.jpg \
  oil-painting-prompt-wedding-couple-oil-portrait.jpg
```
- 1200×630, three 396×630 panels, 6 px gaps. Check that each face is not cut off by the centre crop. If one is, pick the next best card from the same section and update the hero alt.
- "ravi-varma" in a file name is fine: he is a public-domain 19th-century painter. Only living artists and studios are banned from file names.

### 3.4 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 30 images with number, title and spec;
  - check every title, spec and alt against the image;
  - **mark any image that looks like a photo filter rather than paint, and regenerate it**;
  - save it as `assets-src/qa/oil-painting-contact-sheet.jpg`.
- **dHash** against every image on the site (especially the saree, couple and aesthetic posts). Replace near-copies.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. Write them after looking at the image. Name the technique first ("Palette-knife oil painting of…", "Charcoal sketch of…").

### 3.5 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/oil-painting-prompts/` after all images are final.

### 3.6 Canvas-print maths
- Download one painting from Gemini and one from ChatGPT yourself (or use Kishan's answer to Phase 1 Q5). Write down the pixel sizes.
- Fill in page-spec §7 "Printing Your Painting on Canvas" with **only the sizes you saw**. Recompute: pixels ÷ 150 = inches; × 2.54 = cm.
- Make FAQ #6 match.

### 3.7 Log
Write the tool, the month, the method and the download sizes into `SEO-Documents/pending-tasks/oil-painting-prompts.md`.

Commit `feat(post): oil painting prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/oil-painting-prompts/index.mdx`
- **Frontmatter:** exactly page-spec §2, `draft: true`, plus the 30 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads: 1`, `aspect: "4:5"`, `model`
  - `title`, `spec`, `prompt` (expanded), `tip`
  - `src`, `alt`
- **FAQs:** the 7 from page-spec §7 in `faqs:`, word for word (FAQ #6 as updated in 3.6).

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
import { LOCKO, LOCKO2, NEGO } from '@data/prompt-snippets';
```

- **KeyTakeaways** title = "What Makes an AI Image Look Like a Real Oil Painting?". It renders an H2, which is counted in the 18.
- **Sections:** one `<PromptGrid section="…">` per section, in §3 order. Ads exactly where §3 shows them.
- **Palette table and the 7-part formula table:** plain markdown tables (or `ComparisonTable` with a caption).
- **Copy boxes:** `LOCKO`, `LOCKO2` and `NEGO` come from the constants.
- **Couple intro:** link `/couple-photo-prompts/`. Say "74 photo-style couple prompts" **only if** that post has exactly 74 cards today; otherwise use its real count.
- **Related posts:** only live, indexable posts. Add the aesthetic link only if `aesthetic-photo-prompts` is live and indexable.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/oil-painting-prompts/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **External links** (Gemini, ChatGPT, privacy pages): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-oil | src/content/posts/oil-painting-prompts/index.mdx | 30 prompts + intro + palette and formula tables + canvas section + FAQs + alts | en | | | pending | Check every sample looks painted (not filtered); no signatures; Ravi Varma wording; canvas maths matches real downloads |`

Commit `feat(post): oil painting prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs oil-painting-prompts` OK.
- [ ] 30 cards. Each has: image, title, "1 photo" badge, spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] The count in the title, seoTitle and subhead = 30 = gallery items with images.
- [ ] Copy works on 5 random cards and gives the full expanded prompt.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", "ghibli", "studio", living artist names, or claim words (`trending` included — the PASF wording must not leak in).

**SEO**
- [ ] `<title>` = seoTitle (60). Meta description = spec (153 characters). Canonical = `https://photopromptideas.com/oil-painting-prompts/`. `max-image-preview:large` is set.
- [ ] One H1. 18 H2s in page-spec §3 order. "oil painting prompt" is in exactly 3 of them.
- [ ] The main keyword is in the first sentence of the intro.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (30), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 mismatches, **0 filter-looking images, 0 signatures**.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px, tables scroll inside their box.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. `REVIEW_LOG.md` row `prompts-oil` is `approved` by the human. If not, stop.
3. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 31 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
4. Commit `feat(post): publish oil painting prompts`.
5. Add a `CHANGELOG.md` row: date, commit, "New post: Oil Painting Prompts (30 prompts, 31 images; A43)", "1 post", "A43".
6. If `styles` now has ≥ 3 posts, its hub becomes indexable. Note it in the CHANGELOG row; body links to it are now allowed in later posts.
7. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
8. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results (incl. the couple-overlap check).
- Code changes and any script you created.
- Stand-ins reused and created, the tool and month, and every prompt rewritten (with the reason).
- How many images were regenerated for looking filtered, for a signature, or for a copied composition.
- The real download sizes and the canvas maths you published.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval
  - screenshots
  - deploy
  - indexing
