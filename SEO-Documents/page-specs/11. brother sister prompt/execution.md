# EXECUTION PLAN — Build the "Brother Sister Prompts" post (A17 + A16)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/brother-sister-prompts.md`.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 1), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.**
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`
   - `PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `CopyButton.astro`, `WishList.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`
   - Reference posts:
     - `saree-ai-photo-prompts/index.mdx` (prompt structure)
     - `couple-photo-prompts/index.mdx` (two-photo cards with `uploads: 2`)
     - `sunday-good-morning-images-with-quotes/index.mdx` (how `WishList` and `hasDevanagari` are used)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs brother-sister-prompts
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team".
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:** ≥ 3 days since the last new post, and at most the 2nd new post this week (check `CHANGELOG.md` and `git log`). Building as a draft is fine anytime.
3. **Core update:** check https://status.search.google.com. If one is rolling out, keep `draft: true`.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4/5/6): list any open ones for Kishan.
5. **Hubs:**
   - Category `family` has fewer than 3 posts, so its hub is noindex.
   - The occasion hubs `/occasions/family/` and `/occasions/indian-festivals/` may be noindex too.
   - **Don't link to any noindex hub from the body.** Report breadcrumb issues (site fix P1-2).
6. **Uniqueness:** no existing post targets "brother sister prompt" or "raksha bandhan prompt". If one does, STOP and ASK KISHAN.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after your phone preview? (Recommended: preview.) It must be ≥ 3 days after the previous post.
> 2. **Author:** confirm `karan-kumar-yadav`.
> 3. **Review:** the page has 6 Hindi captions. Who will proofread them, and who will mark `prompts-siblings` as `approved` in `REVIEW_LOG.md`?
> 4. **South Indian terms:** the page says Anna–Thangachi and Akka–Thambi (Tamil), Anna–Chelli (Telugu) and Chettan–Aniyathi (Malayalam). Can someone who speaks these languages confirm the spellings and meanings? If not, I'll keep only the Tamil terms, which match the keyword data.
> 5. **Gemini screenshots (optional):** 4 phone screenshots (upload two photos, prompt pasted, result, download), with no real faces (or blurred). Without them, the steps go live without screenshots.
> 6. (If Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these if they don't exist yet (`LOCK2P` may already exist from the aesthetic post):

```ts
export const LOCK2P =
  'Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.';

export const LOCKG =
  "Keep every person's face, age, skin tone and place exactly as in my group photo.";

export const NEGNR =
  'Avoid: romantic or couple poses, changed or swapped faces, lighter skin, extra people, extra fingers, plastic skin, text.';
```

The token guard already catches these names. Don't change it.

### 2.2 `scripts/shingle-scan.mjs`
If it doesn't exist yet, create it from `SEO-Documents/page-specs/10. aesthetic prompt/execution.md` Phase 2.2.

### 2.3 No new components
Reuse `PromptCard`/`PromptGrid` (with `uploads: 2`), `WishList`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.

Build, then commit `feat(post): sibling prompts — snippets`.

---

## Phase 3 — Images

### 3.1 Sibling stand-ins (fictional; never published)
Siblings must look related. Generate each pair together, so the two share skin tone, eye shape and other family features without looking identical.

- Every photo: plain, front-facing, chest-up, well lit, neutral background, 1080×1350, casual clothes.
- **Every person is clearly an adult (25+), including the "younger" sibling.**
- Save the files in `assets-src/stand-ins/`.

| File(s) | Who |
|---|---|
| `sib-a-brother.jpg` + `sib-a-sister.jpg` | North Indian, brother ~29 (short hair, light stubble), sister ~26 (long hair), medium skin tone |
| `sib-b-brother.jpg` + `sib-b-sister.jpg` | Tamil, brother ~31 (short wavy hair, moustache), sister ~27 (long braid), deep skin tone |
| `sib-f-brother.jpg` + `sib-f-sister.jpg` | Northeast Indian, brother ~28 (straight hair), sister ~26 (shoulder-length hair), light skin tone |
| `sib-brothers-1.jpg` + `sib-brothers-2.jpg` | Punjabi or Maharashtrian brothers, ~32 and ~27, one with a beard, one clean-shaven |
| `sib-sisters-1.jpg` + `sib-sisters-2.jpg` | Gujarati or Bengali sisters, ~31 and ~26 |
| `sib-three-group.jpg` | **One photo** of three siblings standing in a row (sister, brother, brother; ages ~33, ~29, ~26), front-facing, even light |

None may resemble a celebrity.

**Mapping** (image 1 = left, image 2 = right):

| # | Pair (left → right) |
|---|---|
| 1–7, 11, 13 | A: brother → sister |
| 8, 12, 14, 19, 39, 40 | F: brother → sister |
| 9, 10, 15, 16, 17, 18, 20, 21, 22 | A or F, alternating (A for odd numbers, F for even numbers) |
| 23, 25, 26 | B: brother → sister |
| 24 | B: **sister → brother** (Akka–Thambi: the elder sister stands on the left) |
| 27–31 | Brothers 1 → 2 |
| 32–36 | Sisters 1 → 2 |
| 37, 38 | `sib-three-group.jpg` (uploads: 1) |

### 3.2 Generate the 40 images
For each prompt in page-spec §6:
1. Expand the tokens.
2. Give the image model the two stand-ins in the mapped order (or the one group photo), plus the prompt.
3. Output 1080×1350 JPG q≈90.
4. Save it as `src/content/posts/brother-sister-prompts/brother-sister-prompt-{id}.jpg`.

**QA each image. Regenerate (max 4 tries) if any check fails:**
- Both faces match their stand-ins, in the **right positions** (not swapped). Skin tones are unchanged, not lighter.
- **It reads as siblings, not a couple.** Check it against the "Avoid" list in page-spec §7: no hand-holding walk, back hug, forehead touch or gazing.
- Everyone looks clearly adult.
- The right number of people (2, or 3 for #37–#38). Natural hands. The rakhi is tied on the wrist, not floating.
- Ritual details make sense: the thali, diya, tilak, kolam, pookalam, kites.
- No readable text, signs, brand logos or app UI (#6 must not show a real app's interface).
- Matches the prompt and the spec line (outfits, setting, light).
- No seam, border or melted details.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its first and last 8 words unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image.

**Plan B (only if multi-image reference editing is unavailable):**
- Generate from the prompt alone, describing "a fictional Indian brother and sister in their late 20s".
- Update "How We Made These Examples", and tell Kishan.
- The samples then don't prove the face-lock. Add this line above the fix table: `Our samples were made without uploaded photos, so check your own result carefully.`

### 3.3 Hero
- A 1200×630 triptych of the accepted #1, #23 and #28, in the `make-collage.mjs` layout (three 396×630 panels, 6 px gaps).
- Use the argument version of the script if an earlier post added it. Otherwise add it now: see `10. aesthetic prompt/execution.md` Phase 3.3. The couple hero must stay unchanged.
- Save it as `brother-sister-prompt-hero.jpg`.

### 3.4 Contact sheet + near-duplicates + alts
- **Contact sheet:**
  - all 40 images with number and title;
  - check every title, spec and alt against the image;
  - **mark any image that could read as a couple, and regenerate it**;
  - save it as `assets-src/qa/brother-sister-contact-sheet.jpg`.
- **dHash** against every image on the site, especially the couple post. Replace near-copies.
- **Alts:** page-spec §8 pattern, 8–25 words, unique. Write them after looking at the image.

### 3.5 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/brother-sister-prompts/` after all images are final.

### 3.6 Log
Write the tool, the month and the method into `SEO-Documents/pending-tasks/brother-sister-prompts.md`.

Commit `feat(post): sibling prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/brother-sister-prompts/index.mdx`
- **Frontmatter:** exactly page-spec §2 (including `hasDevanagari: true`), `draft: true`, plus the 40 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads` (2; 1 for #37–#38), `aspect`, `model`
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
import CopyButton from '@components/content/CopyButton.astro';
import WishList from '@components/content/WishList.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCK2P, NEGNR } from '@data/prompt-snippets';
```

- **Pose guide:** the "Use" list as a `Checklist`, the "Avoid" list as a plain list.
- **Captions:**
  ```mdx
  <WishList idPrefix="sibling-caption" groups={[
    { title: 'English', lang: 'en', items: [...6] },
    { title: 'Hindi', lang: 'hi', items: [...6] },
  ]} />
  ```
- **Before adding the captions**, search all of `src/content/posts/` for each caption line. Replace any line that already exists anywhere on the site (W3).
- **Copy boxes:**
  - `LOCK2P` and `NEGNR` come from the constants;
  - the one-photo line is a plain string.
- **Aesthetic section intro:** include the link to `/aesthetic-photo-prompts/` **only if that post is live and indexable**. Otherwise drop that sentence.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/brother-sister-prompts/index.html`.
- **ChatGPT line:** `#n` links = the cards whose `model` is `chatgpt`.
- **Internal links:** only live, indexable posts. **External links** (Gemini, ChatGPT, privacy pages): `rel="nofollow noopener"`, `target="_blank"`.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-siblings | src/content/posts/brother-sister-prompts/index.mdx | 40 prompts + 12 captions (6 hi) + intro + FAQs + alts | en/hi | | | pending | Hindi captions need a fluent proofread; check every sample reads as siblings, not a couple; confirm the South Indian terms |`

Commit `feat(post): sibling prompts — content (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 count warnings · `check-links` 0 broken · `verify-post-html` OK · `shingle-scan` OK.
- [ ] 40 cards. Each has: image, title, badges ("2 photos" or "1 photo"), spec, full prompt, a "Best for:" tip, Copy and Download.
- [ ] 12 captions render, copy correctly, and Hindi renders in the Devanagari font.
- [ ] The count in the title, seoTitle and subhead = 40 = gallery items with images.
- [ ] Copy works on 5 random cards and gives the full expanded prompt.
- [ ] Chips and `#n` links land correctly.
- [ ] A search of the built HTML finds none of: `[LOCK`, `[NEG`, "watermark", brand names, real names, or claim words.

**SEO**
- [ ] `<title>` = seoTitle. Meta description = spec (152 characters). Canonical = `https://photopromptideas.com/brother-sister-prompts/`. `max-image-preview:large` is set.
- [ ] One H1. 18 H2s in page-spec §3 order. The main phrase is in at most 5 of them.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (40), ImageObject, FAQPage (7). No HowTo, Review or AggregateRating.

**Images**
- [ ] The contact sheet was reviewed: 0 mismatches and **0 couple-looking images**.
- [ ] dHash is clean. IPTC is present (check 3 files).

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tap targets ≥ 44 px.

**Policy:** go through page-spec §9 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-check the cadence and core-update status.
2. `REVIEW_LOG.md` row `prompts-siblings` is `approved` by the human. **The Hindi captions are included in that approval.** If not, stop.
3. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml`, the 41 images are in `image-sitemap.xml`, and the post is in `rss.xml`.
4. Commit `feat(post): publish brother sister prompts`.
5. Add a `CHANGELOG.md` row: date, commit, "New post: Brother Sister Prompts (40 prompts, 41 images, 12 captions; A17 + A16 merged)", "1 post", "A17/A16".
6. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
7. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results.
- Code changes and any script you created.
- The stand-in pairs created, the tool and month, and every prompt rewritten (with the reason).
- How many images were regenerated because they looked like a couple.
- Caption uniqueness check result and any lines replaced.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval (incl. Hindi)
  - South Indian terms confirmation
  - screenshots
  - deploy
  - indexing
