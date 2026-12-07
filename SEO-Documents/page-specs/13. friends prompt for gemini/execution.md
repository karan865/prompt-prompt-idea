# EXECUTION PLAN — Build the "Friends Prompts for Gemini" post (A18)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/friends-prompts.md`.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 1), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`, `src/data/taxonomy.ts`, `scripts/taxonomy-slugs.mjs`
   - `PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `CopyButton.astro`, `KeyTakeaways.astro`, `WishList.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`
   - Reference posts:
     - `couple-photo-prompts/index.mdx` (2-photo cards)
     - `brother-sister-prompts/index.mdx` if live (`LOCK2P` + `NEGNR` + `WishList` captions, the closest match)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs friends-prompts
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%".
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week (check `CHANGELOG.md` and `git log`). Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out, keep `draft: true`.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
5. **New category:** `friends` doesn't exist yet (Phase 2.1 adds it). With one post, its hub is thin, so `isThinHub` makes it noindex. **Don't link to it from the body.** Check what the breadcrumb shows for a noindex hub (site fix P1-2) and report it.
6. **Uniqueness:**
   - No existing post may target "friends prompt" or "best friend prompt". Search frontmatter.
   - Compare our 30 titles and concepts with the couple post and the sibling post (if live). Fix any overlap (e.g. a sibling "rooftop" or "photo booth" card).

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **New category:** this post needs a new category, `friends` ("Friends AI Photo Prompts"). OK to add it? Its hub page stays noindex until it has 3 posts. (Recommended: yes. Friends don't fit `family` or `couple`.)
> 2. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 3. **Author:** confirm `karan-kumar-yadav`.
> 4. **Review:** the page has 4 Hindi captions. Who will proofread them, and who will mark `prompts-friends` as `approved` in `REVIEW_LOG.md`?
> 5. **Gemini screenshots (optional):** 4 phone screenshots (two photos uploaded, prompt, result, download), with no real faces (or blurred).
> 6. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

**Don't start Phase 2.1 until Kishan answers Q1.** If he says no, ask him which existing category to use instead (never `trending`), and update page-spec §2.

Continue with Phases 2.2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 Add the `friends` category (only after Kishan's yes)
1. `src/data/taxonomy.ts`: add to the `ai-photo-prompts` categories, after `family`:
   ```ts
   {
     slug: 'friends',
     pillar: 'ai-photo-prompts',
     name: 'Friends AI Photo Prompts',
     shortName: 'Friends',
     description: 'Best friend and group photo prompts for two friends, three friends and big groups, from road trips to college farewells.',
     icon: 'users-round',
     accent: 'emerald',
   },
   ```
   - `icon` is a Lucide name (`AppIcon` prefixes `lucide:`). Check that `users-round` renders. If not, use `users`.
   - Re-read the description: it must describe only what exists (it does once this post is live).
2. `scripts/taxonomy-slugs.mjs`: add `'ai-photo-prompts/friends'` to `CATEGORIES`, after `'ai-photo-prompts/family'`.
3. Build. Check:
   - `/ai-photo-prompts/friends/` (or however category URLs are built) renders, is **noindex** while thin, and isn't in `sitemap-0.xml`.
   - Category nav or footer lists don't break (count the items).
   - `check-content.mjs` accepts the new slug.

### 2.2 `src/data/prompt-snippets.ts`
Add these if they don't exist yet (the sibling and aesthetic posts may have added some):

```ts
export const LOCK2P =
  'Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.';

export const NEGNR =
  'Avoid: romantic or couple poses, changed or swapped faces, lighter skin, extra people, extra fingers, plastic skin, text.';

export const LOCKG =
  "Keep every person's face, age, skin tone and place exactly as in my group photo.";

export const NEGG =
  'Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.';
```

### 2.3 Scripts
- `scripts/shingle-scan.mjs`: if missing, create it from `10. aesthetic prompt/execution.md` Phase 2.2.
- `scripts/make-collage.mjs`: if it doesn't take `--dir --out <files…>` yet, add them (see `10. aesthetic prompt/execution.md` Phase 3.3). **The couple hero must come out byte-identical.**

### 2.4 No new components
- Reuse `PromptCard`/`PromptGrid` (with `uploads: 2` and `uploads: 1`), `WishList`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.
- Check that the mixed aspects (#4 9:16, #19 1:1) sit well in their grids.

Build, then commit `feat(post): friends prompts — category + snippets`.

---

## Phase 3 — Images

### 3.1 Stand-ins (fictional; never published)
All in `assets-src/stand-ins/`. Every photo: plain, front-facing, chest-up, even daylight, neutral background, 1080×1350, casual clothes. **Every person clearly an adult, 25+.** None may resemble a celebrity. **Friends must NOT look related**: different face shapes and features, so they don't read as siblings.

**Reuse for duos:**

| Pair | Files |
|---|---|
| Girls A | `women-w1.jpg` + `women-w2.jpg` |
| Girls B | `women-w3.jpg` + a new `women-w4.jpg` (Maharashtrian or Bengali woman ~28, wavy shoulder-length hair, medium-deep skin tone) |
| Boys A | `men-m1.jpg` + `men-m2.jpg` |
| Boys B | `men-m3.jpg` + `men-m4.jpg` |
| Mixed | `men-m4.jpg` + `women-w3.jpg` (use M2 + W4 for #15 to vary) |

Create `women-w4.jpg` if missing. If W1–W3 don't exist yet, create them with the briefs in `10. aesthetic prompt/execution.md` Phase 3.1.

**Create group photos** (one photo each, everyone front-facing, faces the same size, standing in a row, even light):

| File | Who |
|---|---|
| `friends-girls-three.jpg` | 3 women ~26–30, different looks (North, South, Northeast Indian) |
| `friends-boys-three.jpg` | 3 men ~27–31, different looks |
| `friends-mixed-three.jpg` | 2 women + 1 man, ~27–30 |
| `friends-mixed-five.jpg` | 3 men + 2 women, ~25–32 |

**Mapping:**

| # | Upload |
|---|---|
| 1, 3, 5 | Girls A (W1 left, W2 right) |
| 2, 4, 6 | Girls B (W3 left, W4 right) |
| 7, 9, 11 | Boys A (M1 left, M2 right) |
| 8, 10, 12 | Boys B (M3 left, M4 right) |
| 13, 14 | Mixed (M4 left, W3 right) |
| 15 | M2 left, W4 right |
| 26 | W1 left, M3 right |
| 17 | `friends-girls-three.jpg` |
| 18 | `friends-boys-three.jpg` |
| 16, 19, 20 | `friends-mixed-three.jpg` |
| 21–25, 27–30 | `friends-mixed-five.jpg` |

#27 asks for "girls in sarees and boys in suits or kurtas", so the five-person group photo must be mixed (it is).

### 3.2 Generate the 30 images
For each prompt in page-spec §6:
1. Expand the tokens.
2. Give the image model the mapped photos **in order** (image 1 = left), or the one group photo, plus the prompt.
3. Output: 1080×1350 (4:5), 1080×1920 (#4) or 1080×1080 (#19). JPG q≈90.
4. Save it as `src/content/posts/friends-prompts/friends-prompt-{id}.jpg`.

**QA each image. Regenerate (max 4 tries) if any check fails:**
- **Every face matches its stand-in, in the right position.** Nobody swapped, merged or missing. Count the people: 2, 3 or 5.
- Skin tones unchanged, not lightened. Everyone looks clearly adult.
- **Duos read as friends, not a couple.** No hand-holding walks, gazing, forehead touches or back hugs. Check #13–#15 and #26 hardest.
- **Friends don't look like siblings.** If two faces drift towards each other, regenerate.
- Natural hands (cricket bat, controllers, chai glasses, sparklers, friendship bands).
- **No readable text:** signs, posters, cake writing, screens, the instant-film border.
- Matches the prompt and the spec line (setting, light, outfits).
- No seam, border or melted details. #4 has exactly four frames.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image. Then update the ChatGPT `#n` line in page-spec §7 (and the post) to match.

**Plan B (only if multi-image reference editing is unavailable):**
- Generate from the prompt alone, describing "two fictional Indian friends in their late 20s".
- Update "How We Made These Examples", and tell Kishan.
- Add this line above the fix table: `Our samples were made without uploaded photos, so check your own result carefully.`

### 3.3 Hero
```
node scripts/make-collage.mjs --dir src/content/posts/friends-prompts --out friends-prompt-hero.jpg \
  friends-prompt-girls-matching-rooftop.jpg friends-prompt-boys-gully-cricket.jpg friends-prompt-group-beach-jump.jpg
```
1200×630, three 396×630 panels, 6 px gaps. Check that no face is cut off by the centre crop (#25 is a wide group, so pick a crop that keeps faces; if impossible, swap in #24 and update the hero alt).

### 3.4 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 30 images with number, title, uploads badge and spec;
  - check every title, spec and alt against the image;
  - **mark any duo image that reads as a couple, and regenerate it**;
  - save it as `assets-src/qa/friends-contact-sheet.jpg`.
- **dHash** against every image on the site, especially the couple and sibling posts. Replace near-copies.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. Write them after looking at the image.

### 3.5 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/friends-prompts/` after all images are final.

### 3.6 Log
Write the tool, the month, the method and the mapping into `SEO-Documents/pending-tasks/friends-prompts.md`.

Commit `feat(post): friends prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/friends-prompts/index.mdx`
- **Frontmatter:** exactly page-spec §2 (including `category: "friends"` and `hasDevanagari: true`), `draft: true`, plus the 30 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads`, `aspect`, `model`
  - `title`, `spec`, `prompt` (expanded), `tip`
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
import WishList from '@components/content/WishList.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCK2P, NEGNR, LOCKG, NEGG } from '@data/prompt-snippets';
```

- **KeyTakeaways** title = "Two Photos or One Group Photo? Read This First". It renders an H2, which is counted in the 16.
- **Pose ideas:** the "add" list as a plain list; the "avoid writing" line as normal text.
- **Captions:**
  - `WishList` with `idPrefix="friends-caption"`, two groups (en and hi), 4 items each.
  - **Before adding them**, search all of `src/content/posts/` for each line. Replace any line that already exists (W3).
- **Copy boxes:** `LOCK2P`, `LOCKG`, `NEGNR` and `NEGG` from the constants.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/friends-prompts/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **Internal links:** only live, indexable posts. No link to the `friends` hub.
- **External links** (Gemini, ChatGPT, privacy pages): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-friends | src/content/posts/friends-prompts/index.mdx | 30 prompts + 8 captions (4 hi) + intro + FAQs + alts | en/hi | | | pending | Hindi captions need a fluent proofread; duos must read as friends (not couples) and not as siblings; new category description |`

Commit `feat(post): friends prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs friends-prompts` OK.
- [ ] 30 cards. Each has: image, title, badge ("2 photos" on #1–#15 and #26; "1 photo" on the rest), spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] 8 captions render and copy; Hindi renders in the Devanagari font.
- [ ] The count in the title, seoTitle and subhead = 30 = gallery items with images.
- [ ] Copy works on 5 random cards (at least one of each upload type) and gives the full expanded prompt.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", real names, or claim words.

**Category**
- [ ] The `friends` hub renders, is noindex, and isn't in the sitemap. The post's breadcrumb behaves as the site rule says (report what it shows).

**SEO**
- [ ] `<title>` = seoTitle (55). Meta description = spec (157 characters). Canonical = `https://photopromptideas.com/friends-prompts/`. `max-image-preview:large` is set.
- [ ] One H1. 16 H2s in page-spec §3 order.
- [ ] The main keyword is in the first sentence of the intro.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (30), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 face swaps, 0 couple-looking duos, 0 sibling-looking friends, 0 readable text.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. `REVIEW_LOG.md` row `prompts-friends` is `approved` by the human, **including the Hindi captions**. If not, stop.
3. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 31 images are in `image-sitemap.xml`, and the post is in `rss.xml`. Confirm the `friends` hub is **still** noindex and out of the sitemap.
4. Commit `feat(post): publish friends prompts`.
5. Add `CHANGELOG.md` rows:
   - "New category: friends (noindex until 3 posts)", "taxonomy";
   - "New post: Friends Prompts for Gemini (30 prompts, 31 images, 8 captions; A18)", "1 post", "A18".
6. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
7. Add a reminder to `SEO-Documents/pending-tasks/friends-prompts.md`: **mid-July, check Friendship Day queries** (page-spec §10).
8. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results (incl. the overlap check and his category answer).
- Code changes: taxonomy, slugs, snippets, any script you created.
- Stand-ins and group photos created, the tool and month, and every prompt rewritten (with the reason).
- How many images were regenerated for looking like a couple, like siblings, or for face swaps.
- Caption uniqueness check result and any lines replaced.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval (incl. Hindi)
  - screenshots
  - deploy
  - indexing
  - the July reminder
