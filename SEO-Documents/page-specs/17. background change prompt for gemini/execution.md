# EXECUTION PLAN — Build the "Background Change Prompts" post (A46)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/background-change-prompts.md`.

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
   - Reference posts: `passport-size-photo-prompt/index.mdx` and `4k-photo-prompts/index.mdx` if live (same category, same before/after script)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs background-change-prompts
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
5. **Hub:** count the live `editing` posts. If this post makes it 3, the hub becomes indexable **after** publishing, not before. **Don't link to it from the body** in this post.
6. **Cannibalisation:**
   - No existing post may target "background change" or "background prompt". Search frontmatter.
   - `ai-photo-prompts-for-men` has a card "Simple Background Change". That's one card in a men's post, so it doesn't compete. Don't change it.
   - The passport post has white/blue background prompts for ID-style photos. Ours must not repeat its titles or concepts. Our #1 is a resume backdrop, and its tip says "not for passports". Compare titles and fix any overlap.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 2. **Author:** confirm `karan-kumar-yadav`.
> 3. **Review:** who will mark `prompts-background` as `approved` in `REVIEW_LOG.md`?
> 4. **Indian places:** the page names Jaipur, Udaipur, Kerala, Marine Drive, Munnar and Darjeeling as backgrounds. OK? (Recommended: yes. They're generic city scenes, not specific buildings.)
> 5. **Gemini screenshots (optional):** 4 phone screenshots (upload, prompt, result, download), with no real face (or blurred).
> 6. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these if they don't exist yet:

```ts
export const LOCKB =
  'Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same.';

export const NEGB =
  'Avoid: changed face or body, cut-out look, mismatched light, halo edges, extra people, text, fake letters.';

export const BG_TEMPLATE =
  'Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same. Replace the background with [scene]. [light]. Avoid: changed face or body, cut-out look, mismatched light, halo edges, extra people, text, fake letters.';
```

`BG_TEMPLATE` contains `[scene]` and `[light]` on purpose. The token guard only matches `[LOCK…]`/`[NEG…]`. Confirm that with a build. If it flags anything, report it rather than weakening the guard.

### 2.2 Scripts
- `scripts/shingle-scan.mjs`: if missing, create it from `10. aesthetic prompt/execution.md` Phase 2.2.
- `scripts/make-before-after.mjs`: if missing, create it from `16. prompt for passport size photo/execution.md` Phase 2.3. **This post uses `--layout=side`.**
- `scripts/make-collage.mjs`: if it doesn't take `--dir --out <files…>` yet, add them (see `10. aesthetic prompt/execution.md` Phase 3.3). **The couple hero must come out byte-identical.**

### 2.3 No new components
- Reuse `PromptCard`/`PromptGrid`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.
- All cards are 1:1, so the grid layout is uniform.

Build, then commit `feat(post): background change prompts — snippets`.

---

## Phase 3 — Images

### 3.1 "Before" photos (fictional; published only as the left half of each sample)
Create 8 photos in `assets-src/background/`. Each one: an ordinary phone-style photo of **one fictional adult (25+)**, in focus, face clearly visible, in a **messy, real-life setting**. 1080×1350. Not a celebrity look-alike. No readable text, logos or brand names anywhere in the frame.

| File | Who and where |
|---|---|
| `bg-before-1.jpg` | Woman ~27, casual top, standing in a cluttered bedroom (clothes on a chair, a cupboard), soft daylight |
| `bg-before-2.jpg` | Man ~30, formal shirt, in a messy office cubicle (cables, files), tube light |
| `bg-before-3.jpg` | Woman ~32, cotton kurti, in a home kitchen (steel utensils, shelves), window light |
| `bg-before-4.jpg` | Man ~28, tee and denim jacket, on a busy street with traffic and wires, evening light |
| `bg-before-5.jpg` | Woman ~26, casual dress, in a home hallway with a switchboard and shoe rack, soft light |
| `bg-before-6.jpg` | Man ~35, polo shirt, in a parking lot with cars behind, overcast daylight |
| `bg-before-7.jpg` | Woman ~29, **silk saree**, in a living room with a TV unit and sofa, warm indoor light |
| `bg-before-8.jpg` | Man ~31, **festive kurta**, in a plain building corridor with doors, soft light |

- The people and skin tones should vary across the 8 (North, South, East and Northeast Indian looks).
- **Every before should be half-body** (head to waist), so the backgrounds have room.

**Mapping:**

| Before | Cards |
|---|---|
| bg-before-1 | 4, 10, 11, 29 |
| bg-before-2 | 2, 6, 8, 9 |
| bg-before-3 | 7, 16, 24 |
| bg-before-4 | 12, 15, 21, 22 |
| bg-before-5 | 13, 19, 23, 30 |
| bg-before-6 | 3, 5, 14, 25 |
| bg-before-7 | **1, 17, 27** (the hero set) and 26 |
| bg-before-8 | 18, 20, 28 |

### 3.2 Generate the 30 afters
For each card:
1. Expand the tokens.
2. Give the image model the mapped before photo, plus the prompt.
3. Save the raw output to `assets-src/background/after-{id}.jpg`.

**QA each after. Regenerate (max 4 tries) if any check fails:**
- **The person is identical** to the before: face, expression, pose, clothes, hair and skin tone. Overlay or flip between the two to check. No slimming, no lightening.
- **Only the background changed**, and it matches the prompt (place, time of day, blur).
- **The light on the person fits the new scene** (direction and warmth). Shadows make sense; nothing looks pasted on.
- **Clean edges:** no halo, no chopped hair, no leftover bits of the old background (check between the arms and body).
- **No readable text:** signs, screens, book spines, banners (#6, #7, #18, #28 especially).
- No extra people (busy scenes like #18 and #21 must stay empty or have only distant blurred figures).
- Framing: the person is the same size and position as in the before.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image. Then update the ChatGPT `#n` line in page-spec §7 (and the post) to match.

**Plan B:** this page needs editing from an uploaded photo. If your tool can't do it, **STOP and ASK KISHAN.** Never generate the after from text alone.

### 3.3 Build the side-by-side images
```
node scripts/make-before-after.mjs assets-src/background/bg-before-{n}.jpg assets-src/background/after-{id}.jpg \
  src/content/posts/background-change-prompts/background-change-prompt-{id}.jpg --layout=side
```
1080×1080, two 520×650 panels. Check that the person's head isn't cropped at the top of either panel (`fit: cover` crops a 4:5 source very little, but check).

### 3.4 Hero
```
node scripts/make-collage.mjs --dir assets-src/background --out ../../src/content/posts/background-change-prompts/background-change-prompt-hero.jpg \
  after-plain-white-studio.jpg after-rainy-monsoon-greenery.jpg after-wedding-mandap-marigolds.jpg
```
- Adjust the `--dir`/`--out` paths to however your version of the script resolves them. The output must land in the post folder.
- 1200×630, three 396×630 panels, 6 px gaps. **The same woman (bg-before-7) in all three.** Check that her face is inside each centre crop.

### 3.5 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 30 side-by-sides with number, title and spec;
  - check every title, spec and alt against the image;
  - save it as `assets-src/qa/background-contact-sheet.jpg`.
- **dHash:**
  - the left halves repeat across cards by design (8 befores, 30 cards);
  - compare the **whole composites** against each other and against every image on the site;
  - replace any after that's a near-copy of another after.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. Write them after looking at the image. Name both the old and the new background.

### 3.6 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/background-change-prompts/` after all composites and the hero are final.

### 3.7 Log
Write the tool, the month, the method and the befores-to-cards mapping into `SEO-Documents/pending-tasks/background-change-prompts.md`.

Commit `feat(post): background change prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/background-change-prompts/index.mdx`
- **Frontmatter:** exactly page-spec §2, `draft: true`, plus the 30 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads: 1`, `aspect: "1:1"`, `model`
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
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCKB, NEGB, BG_TEMPLATE } from '@data/prompt-snippets';
```

- **"How to read the samples" line** sits right above the KeyTakeaways, as body text.
- **KeyTakeaways** title = "3 Rules for a Background Change That Looks Real". It renders an H2, which is counted in the 17.
- **Paste-in scene table:** a plain markdown table (20 rows), with the `BG_TEMPLATE` copy box above it.
- **Copy boxes:** `LOCKB`, `NEGB` and `BG_TEMPLATE` from the constants.
- **Passport link** in "When Not to Change a Background": only if `/passport-size-photo-prompt/` is live and indexable.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/background-change-prompts/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **External links** (Gemini, ChatGPT, privacy pages): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-background | src/content/posts/background-change-prompts/index.mdx | 30 prompts + intro + scene table + fixes + FAQs + alts | en | | | pending | Person identical in every before/after; no readable signs; light matches; no deceptive-use wording |`

Commit `feat(post): background change prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `node scripts/shingle-scan.mjs background-change-prompts` OK.
- [ ] 30 cards. Each has: side-by-side image, title, "1 photo" badge, spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] The count in the title, seoTitle and subhead = 30 = gallery items with images.
- [ ] Copy works on 5 random cards and on `BG_TEMPLATE`, and gives the full text.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", "trending", or other claim words.

**SEO**
- [ ] `<title>` = seoTitle (56). Meta description = spec (159 characters). Canonical = `https://photopromptideas.com/background-change-prompts/`. `max-image-preview:large` is set.
- [ ] One H1. 17 H2s in page-spec §3 order.
- [ ] The main keyword is in the first sentence of the intro.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (30), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 person changes, 0 halos, 0 readable signs, 0 extra people.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px, the scene table scrolls inside its box.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. `REVIEW_LOG.md` row `prompts-background` is `approved` by the human. If not, stop.
3. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 31 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
4. Commit `feat(post): publish background change prompts`.
5. Add a `CHANGELOG.md` row: date, commit, "New post: Background Change Prompts (30 prompts, 31 images; A46)", "1 post", "A46".
6. If `editing` now has ≥ 3 live posts, confirm its hub page is indexable and has enough content (site rule for hubs). Note it in the CHANGELOG row.
7. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
8. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results (incl. the passport/men's-post overlap check).
- Code changes and any script you created.
- The 8 befores created, the tool and month, and every prompt rewritten (with the reason).
- How many afters were regenerated for person changes, halos or readable signs.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval
  - screenshots
  - deploy
  - indexing
