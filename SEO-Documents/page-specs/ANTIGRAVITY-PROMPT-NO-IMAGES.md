# TASK FOR ANTIGRAVITY — Finish ALL posts except image generation

You are working on `d:\1_programmins\6. MrMatch-SEO` (photopromptideas.com, Astro 7) as a senior Astro developer and SEO expert.

**Why this run is different:** the image-generation quota keeps running out, so Kishan will add images slowly, over time. In this run, **complete every task for posts #2–#7 EXCEPT AI image generation.** Every image task you skip goes into that post's pending file, so it can be done later, one by one.

---

## Read first (fully)
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`: the hard rules. They override everything.
2. `SEO-Documents/page-specs/ANTIGRAVITY-MASTER-PROMPT.md`: the overall order and the rules.
3. For each post folder in `SEO-Documents/page-specs/` (`2. prompt for men` … `7. sunday good morning images with quotes`): `page-spec.md` (the source of truth) and `execution.md` (the steps).
4. `SEO-Documents/pending-tasks/ai-photo-prompts-for-men.md`: progress so far, plus the "Review notes".

---

## Step 0 — Commit the review fixes
There are uncommitted changes made by a Claude Code review:
- `astro.config.mjs`: author pages with 0 posts are excluded from the sitemap
- `src/content/posts/ai-photo-prompts-for-men/index.mdx` and `SEO-Documents/page-specs/2. prompt for men/page-spec.md`: prompt #4 "shirt" changed to "t-shirt"
- `SEO-Documents/pending-tasks/ai-photo-prompts-for-men.md`: the review notes

Check them, run `npm run check` and `npm run build`, and commit: `chore: review fixes (sitemap authors, men #4 wording)`.

---

## Rules for THIS run
1. **Do NOT generate any AI image:** no stand-ins, no prompt examples, no wishes art, no hero, no collage, no screenshots. Skip every step that needs a new AI image.
2. **Do everything else:** code, components, scripts, fonts, frontmatter, every prompt and every line of text, the manifests, review sheets, FAQs, internal links, schema checks, and the non-image QA.
3. **Publish nothing.** All 6 posts stay `draft: true`. The live `couple-photo-prompts` post stays as it is.
4. **Log every skipped image task** in the post's pending file (format below). Nothing may be silently dropped.
5. **Never fake anything.** No placeholder or stock images, and no reuse of existing images.
6. **After each post:** run `npm run check`, `npm run build` **and** `INCLUDE_DRAFTS=true npm run build` (so the draft pages are actually rendered and tested). Fix every error. Commit per post.

---

## Content guard change (do this first, before post #3)
In `scripts/check-content.mjs`:
- For **draft** posts, a missing `src` or `alt` on a gallery item is a **warning** (pending image), not an error.
- For **non-draft** posts, it stays an **error**, together with the other wishes rules (every item has an `id` and a `quote`, no duplicate quotes, count ≤ items with `src`).
- Count checks use the **first number** in the title and in the subhead (needed for the Bengali post: "60 … 100 wishes").

---

## What to complete per post (everything except images)

### #2 Men (`ai-photo-prompts-for-men`)
1. Leave the 53 missing images and the #2 regeneration in the pending file. They are already listed; keep that list correct.
2. Create `scripts/tag-ai-images.mjs` (IPTC `DigitalSourceType = trainedAlgorithmicMedia`, using `exiftool-vendored` as a dev dependency) and run it on the 7 existing images. If it complicates the build, skip it and say so.
3. With `INCLUDE_DRAFTS=true`, build and check:
   - every `ChipNav` href matches a real H2 id
   - `check-links` passes
   - the JSON-LD validates (BlogPosting, BreadcrumbList, ItemList, FAQPage)
   - all prompt text is in the raw HTML

### #3 Saree (`saree-ai-photo-prompts`)
1. Do `execution.md` Phase 2:
   - the `SKIN` snippet and the token regex
   - the optional `spec` field in the schema and on `PromptCard`
   - confirm the couple and men cards look unchanged
2. Do Phase 4: the full MDX with all **40 prompts** (tokens expanded), every `spec` line, the tips, sections, FAQs, swap table, fix table and links. **No `src`/`alt`** yet.
3. Pending file: the 4 female stand-ins (W1–W4), the 40 example images, the hero, the regional-drape review.

### #4 Shiv (`shiv-good-morning-images`): builds the shared wishes system
Do `execution.md` **Phase 2 completely:**
- `ImageGallery` sections
- the `ImageCard` id anchor, descriptive filename, size badge and Share button
- `src/scripts/share-image.ts`
- `WishList`
- the wishes guard
- the fonts in `assets-src/fonts/` (all of them, **including Bengali**), each with its OFL file
- `scripts/compose-wishes.mjs`, with `--test`, `--contact-sheet` and `--review-md`

Then:
1. **Run the shaping test now** (`--test`). It renders the text on a **plain solid-colour background**, which is allowed because it is not an AI image. Check the Devanagari and Bengali conjuncts. If they are broken, implement Plan B (Playwright) and test again.
2. Write `assets-src/wishes/shiv-good-morning-images/manifest.json` for all **100 images**: id, aspect, the future art path, the exact text, lang, place and font.
3. Generate `review.md` (all 100 image lines + the 45 WishList lines) for the Hindi proofreader.
4. Write the full MDX:
   - 100 gallery items with `id`, `section`, `aspect`, `title`, `quote`, `lang` and `downloadable` (no `src`/`alt` yet)
   - the WishList (45 lines)
   - the how-to, "Somvar ko…", "How We Made", the FAQs and the chips
5. Pending file: the 100 art images, composing, alt text, the hero, the Hindi proofreading.

### #5 Bengali (`good-night-images-in-bengali`)
1. Do `execution.md` Phase 2:
   - `@fontsource/noto-sans-bengali`, `BengaliFont.astro`, the `hasBengali` flag and its layout wiring
   - the `WishList` languages `bn` / `bn-Latn`
   - Bengali `lang` support in the FAQ, if needed
2. Write the manifest (60 rows) and `review.md` (all **160 Bengali lines**, plus the two Tagore lines marked "verify").
3. Write the full MDX:
   - 60 gallery items without `src`/`alt`
   - 6 WishLists (100 lines)
   - the Callout box, the how-to and the FAQs
   - ASCII ids on the Bengali H2s, if needed
4. Pending file: the 60 art images, composing, the hero, **the native Bengali review (required before publish)**, the Tagore verification.

### #6 God hub (`good-morning-god-images`)
1. Build the `TodaySpecial` component (works without JS, and causes no CLS).
2. Write the manifest (108 rows) and `review.md` (108 + 35 lines).
3. Write the full MDX:
   - 108 gallery items without `src`/`alt`
   - the day table, the More Gods H3s and the WishList
   - the link to `/shiv-good-morning-images/` **only if that post is published**; otherwise note it in the pending file
4. Pending file: the 108 art images, composing, the hero, Hindi proofreading, the deity check, adding the hub link to the Shiv post after publish.

### #7 Sunday (`sunday-good-morning-images-with-quotes`)
1. Write the manifest (60 rows) and `review.md` (60 + 50 lines).
2. Write the full MDX: 60 gallery items without `src`/`alt`, the WishList, the day links, the how-to, "How We Made" and the FAQs.
   - Hub links are added **only if the hub is published**; otherwise note them as pending.
3. Pending file: the 60 art images, composing, the hero, Hindi proofreading, the weekly-refresh decision, the hub ↔ Sunday links.

### Couple post (existing)
Make sure `SEO-Documents/pending-tasks/couple-photo-prompts.md` lists the **36 missing example images** (ids + stand-in mapping from the couple execution file). Add them if they are missing.

---

## Pending file format (one per post)
Path: `SEO-Documents/pending-tasks/<slug>.md`

````md
# Pending Tasks — `<slug>`

- **Post MDX:** `src/content/posts/<slug>/index.mdx` · **Status:** `draft: true`
- **Done (no-image work):** <short list + commit hashes>

## Image tasks
| # | id | Type | Aspect | Stand-in / art file | Status |
|--:|---|---|---|---|---|
| 1 | somvar-shivling-bel-diya | wishes art + compose | 1:1 | assets-src/wishes/<slug>/art/somvar-shivling-bel-diya.png | ☐ |
| … | | | | | |
| — | hero | collage (after the images) | 1200×630 | #2, #1, #3 text-free art | ☐ |

## How to add images later (step by step)
1. Generate the art or example with the prompt template in `execution.md` (§3.1) and save it to the path above.
2. Wishes: run `node scripts/compose-wishes.mjs <manifest> --prefix <prefix> --only <id>`. Prompts: save `<prefix>-<id>.jpg` in the post folder.
3. QA the image (`execution.md` checklist), then add `src` + `alt` to that gallery item in `index.mdx`.
4. Run `node scripts/tag-ai-images.mjs`, then `npm run check` (the hash check must pass), and tick the row here.

## Human tasks
- [ ] Proofreading / review: who, which file (`review.md` path)
- [ ] Other decisions for Kishan

## Before publish
- [ ] All image rows ticked (or the title/subhead/intro numbers lowered to the real count)
- [ ] `execution.md` Phase 5 QA passed
- [ ] Kishan says go, the GOOGLE-SAFE-RULES §5 pace is respected → `draft: false`
````

- **Add `--only <id>`** (one image) and `--section <name>` options to `compose-wishes.mjs`, so images can be added a few at a time.
- **Also create `SEO-Documents/pending-tasks/IMAGES-PENDING.md`:** a master table with one row per post (post, images needed, images done, pending file link) to track overall progress.

---

## Questions for Kishan
Send **one** message at the start, with all of these:
1. **Hindi proofreader:** when `review.md` is ready for Shiv, God hub and Sunday, who checks it?
2. **Native Bengali reviewer (required):** who checks the Bengali post? I need their first name for the page.
3. **Saree:** is anyone available to check the regional drapes later?
4. **Site mark:** OK to put a small `photopromptideas.com` mark on the greeting images? Yes or no.
5. **Sunday page:** weekly refresh yes or no? If no, I'll remove that sentence and FAQ #6.
6. **Gemini screenshots** (optional): 4 screenshots for the prompt posts.

Keep working while you wait. The answers don't block the no-image work.

---

## Final report (when all 6 posts are done)
- For each post: what was completed, the commit hashes, and the check/build results (normal + `INCLUDE_DRAFTS=true`).
- The shaping-test result (attach `assets-src/wishes/_shaping-test.jpg`) and which composer plan was used.
- The new components and scripts, plus any new packages with their reasons.
- **Pending image counts per post** (they should match `IMAGES-PENDING.md`) and the list of human tasks.
- Confirmation that nothing was published and no AI image was generated in this run.
