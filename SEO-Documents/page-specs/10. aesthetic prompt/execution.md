# EXECUTION PLAN — Build the "Aesthetic Photo Prompts" post (A50)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Write the tool name and the month into `SEO-Documents/pending-tasks/aesthetic-photo-prompts.md`, so that "How We Made These Examples" stays true.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md` and `02_MUST_DO.md`: the hard rules.
2. `SEO-Documents/seo-safety-photopromptideas/04_PUBLISH_GATE.md`, **Gate 1**. Phase 5 below is built from it.
3. `SEO-Documents/seo-safety-photopromptideas/05_IMAGES_AND_AI_RULES.md`: generation, people, text, IPTC, QA.
4. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`.
5. `page-spec.md` (this folder): every heading, line, prompt and FAQ. **It is the source of truth.**
6. `competitor-analysis.md` (this folder): why the page looks like this.
7. In the project, look especially at:
   - `src/content.config.ts`
   - `src/components/content/PromptCard.astro`, `PromptGrid.astro`, `ChipNav.astro`, `Checklist.astro`, `HowToSteps.astro`, `KeyTakeaways.astro`, `CopyButton.astro`, `PromptGenerator.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `scripts/verify-post-html.mjs`, `scripts/tag-ai-images.mjs`, `scripts/make-collage.mjs`, `scripts/check-links.mjs`
   - `src/content/posts/saree-ai-photo-prompts/index.mdx`: **the reference post** (newest prompt post). Copy its structure.

**Working rules**
- Work in the phase order below.
- After each phase run the three commands below and fix every error before moving on:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs aesthetic-photo-prompts
  ```
  (The last one only once the post exists.)
- No new runtime dependencies. If you add a dev dependency, list it with the reason in the final report.
- **Stop and ask Kishan** whenever a step says **ASK KISHAN**, or when only a human can do it. Never guess or fake it.
- **Never write `approved` in `REVIEW_LOG.md`.** Only the human reviewer does that.
- Never write "tested", "trending", "viral", "most copied", "verified", "official", "every week" or "editorial team" on the page.
- Commit after each phase with a clear message, e.g. `feat(post): aesthetic prompts — snippets`.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. **Clean tree.** Run `git status`. If there are uncommitted changes you did not make, ASK KISHAN before continuing.
2. **Cadence (Gate 1):**
   - Find the date of the last new post (`SEO-Documents/seo-safety-photopromptideas/CHANGELOG.md` and `git log`).
   - This post may go live only if that date is **≥ 3 days ago**, and this is **at most the 2nd new post this week**.
   - You can still build it as a draft before then.
3. **Core update:**
   - Open https://status.search.google.com. The **December 2026 core update** was preannounced and may be rolling out.
   - If any core update is rolling out, finish the build with `draft: true` and **do not publish** until it has completed.
4. **Site P0 fixes** (`SEO-Documents/seo-safety-photopromptideas/08_FIX_PLAN.md`). Check the state of:
   - P0-4: honest About, Editorial policy, AI disclosure and author;
   - P0-5: no per-card prompt dump on wishes pages;
   - P0-6: thin and duplicate hubs.

   If any of them is not done, tell Kishan in the Phase 1 message. Building is fine; **publishing waits for Kishan's go**.
5. **Hub links:**
   - This post uses category `styles`. Its hub `/ai-photo-prompts/styles/` has fewer than 3 posts, so it is `noindex` (`isThinHub`).
   - The post body must not link to it.
   - If the layout's breadcrumb links to a noindex hub, report it. It is fixed site-wide by P1-2, not in this post.
6. **Uniqueness:** search `src/content/posts/` for an existing post that already targets "aesthetic prompt". There is none on 6 Dec 2026. If one exists now, stop and ASK KISHAN.

---

## Phase 1 — Ask Kishan (one message with all of these)

> ASK KISHAN:
> 1. **Publish timing:** should this go live as soon as QA passes, or after you review a preview on your phone? Recommended: a preview first. The next post must go live ≥ 3 days after this one.
> 2. **Author:** this post uses `karan-kumar-yadav`. Is that the real person who stands behind this page? (The `author-karan` row in `REVIEW_LOG.md` is still `pending`.)
> 3. **Review:** who will read the intro, prompts, FAQs and alt texts and mark the `prompts-aesthetic` row in `REVIEW_LOG.md` as `approved`? I can't do that step.
> 4. **Gemini screenshots (optional):** 4 phone screenshots:
>    - (a) the + / upload button;
>    - (b) photo attached with the prompt pasted;
>    - (c) the result;
>    - (d) download.
>
>    Use a non-personal photo or blur the face. Without them, the steps go live without screenshots. I won't fake them.
> 5. **Prompt Builder:** the spec suggests a small dropdown "Aesthetic Prompt Builder", reusing the couple post's `PromptGenerator` (Phase 2.3). OK to build it, or skip it and keep only the tables?
> 6. (Only if Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish this post anyway, or wait?

Continue with Phases 2–4 while waiting. Publishing (Phase 6) needs the answers.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these 4 exports **exactly**, unless they already exist. Other new posts use the same names, so check first.

```ts
// Compact tokens (≤ 18 words) for posts built after 6 Dec 2026. Keep each one short so no
// 25-word block repeats more than 3× on a page (MUST G5 / planned check C2).
export const LOCKS =
  'Keep my face, age, skin tone, hair and body shape exactly as in my photo.';

export const NEGS =
  'Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.';

export const LOCK2P =
  'Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.';

export const NEGG =
  'Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.';
```

The token guard in `scripts/check-content.mjs` (`/\[(LOCK\w*|NEG\w*|SKIN)\]|\{LOCK\w*\}/`) already catches these names. **Don't change it.**

### 2.2 `scripts/shingle-scan.mjs` (create it if it doesn't exist)
This is a stop-gap for the planned check C2 (`08_FIX_PLAN.md` P2-3), until that check exists.

```js
// Usage: node scripts/shingle-scan.mjs <slug> [n=25] [max=3]
// Fails if any n-word block in <main> of dist/<slug>/index.html repeats more than `max` times.
import fs from 'node:fs';

const [slug, nArg, maxArg] = process.argv.slice(2);
if (!slug) { console.error('usage: node scripts/shingle-scan.mjs <slug> [n] [max]'); process.exit(2); }
const n = Number(nArg ?? 25);
const max = Number(maxArg ?? 3);

const html = fs.readFileSync(`dist/${slug}/index.html`, 'utf8');
const main = (html.match(/<main[\s\S]*?<\/main>/i) ?? [html])[0]
  .replace(/<script[\s\S]*?<\/script>/gi, ' ')
  .replace(/<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&[a-z#0-9]+;/gi, ' ');

const words = main.toLowerCase().split(/\s+/).filter(Boolean);
const counts = new Map();
for (let i = 0; i + n <= words.length; i++) {
  const key = words.slice(i, i + n).join(' ');
  counts.set(key, (counts.get(key) ?? 0) + 1);
}

const bad = [...counts].filter(([, c]) => c > max);
if (bad.length) {
  console.error(`FAIL: ${bad.length} blocks of ${n} words repeat more than ${max}x`);
  for (const [k, c] of bad.slice(0, 10)) console.error(`${c}x  ${k}`);
  process.exit(1);
}
console.log(`OK: no ${n}-word block repeats more than ${max}x in dist/${slug}/index.html`);
```

If it flags repeated **UI text** (button labels, badges), look at the block:
- If it is page chrome, not content, note it in the report.
- If it is prompt or copy text, fix the content.

### 2.3 Aesthetic Prompt Builder (only if Kishan says yes)
`src/components/content/PromptGenerator.astro` is couple-only today (hard-coded options, `LOCK`/`LOCK2`/`NEG`). Generalise it, **without changing the couple post's output**:
1. Add optional props:
   - `title`
   - `headingId`
   - `fields`: an array of `{ id, label, options: {value,label}[] }`
   - `template`: a string with `{fieldId}` placeholders
   - `lock`
   - `neg`
2. When the props are missing, keep today's couple behaviour exactly.
3. For this post, pass:
   - the 4 fields from page-spec §7: Mood (sets palette + light + camera), Place, Outfit, Size;
   - the template `[LOCKS] Show me {place}, wearing {outfit}. {palette} palette, {light}, {camera}. Aspect ratio {size}. [NEGS]`, with the `LOCKS`/`NEGS` constants inserted, not the bracket text.
4. Render the heading as **H3** "Aesthetic Prompt Builder (no sign-up)", inside the "How to Write Your Own Aesthetic Prompt" H2.
5. Check the couple post:
   - before your change, build and save `dist/couple-photo-prompts/index.html`;
   - after it, build again;
   - the generator's HTML must be identical (diff it). Attach the diff result to the report.
6. If any of this takes more than a small, safe change, skip the builder. The page works without it. Say so in the report.

### 2.4 No other new components
Reuse: `PromptCard` (with `section`, `uploads`, `aspect`, `model`, `spec`, `tip`), `PromptGrid` (with `section`, `ads={false}`), `ChipNav`, `Checklist`, `HowToSteps`, `KeyTakeaways`, `CopyButton`, `FAQ`.

Run the build, then commit `feat(post): aesthetic prompts — compact snippets + shingle scan`.

---

## Phase 3 — Images

### 3.1 Stand-ins (fictional "uploaded photos"; never published)
These play the user's upload, so every sample shows a real face-lock edit **without any real person**.

1. **Reuse** what already exists in `assets-src/stand-ins/`:
   - `men-m1.jpg` … `men-m4.jpg`
   - `couple-a-left.jpg` + `couple-a-right.jpg`
2. **Create** these if they don't exist yet. Each is a plain, front-facing, well-lit chest-up photo, casual clothes, neutral background, 1080×1350:
   - **W1** `women-w1.jpg`: North Indian woman, late 20s, long dark hair, medium skin tone.
   - **W2** `women-w2.jpg`: South Indian woman, early 30s, curly shoulder-length hair, deep skin tone.
   - **W3** `women-w3.jpg`: Northeast Indian woman, late 20s, straight black bob, light skin tone.
3. All stand-ins must be clearly adult (25+) and must not resemble any celebrity or known person.
4. **Never** copy stand-ins into `src/` or `public/`.

**Mapping** (spreads gender, skin tone and age across the page):

| Prompts | Stand-in |
|---|---|
| 1, 4, 9, 16, 24, 29, 33, 39, 46 | W1 |
| 2, 6, 10, 17, 21, 26, 31, 36, 45 | W2 |
| 3, 7, 8, 18, 23, 30, 34, 37, 48 | W3 |
| 5, 11, 13, 20, 27, 32 | M1 |
| 12, 15, 19, 25, 38, 47 | M2 |
| 14, 22, 28, 35, 40 | M3 or M4 |
| 41–44 (couple) | couple-a-left + couple-a-right |

The girls section (#6–#10) uses W stand-ins and the boys section (#11–#15) uses M stand-ins. If you change the mapping, keep that rule.

### 3.2 Generate the 48 images
For each prompt in page-spec §6:
1. Expand the tokens (`[LOCKS]`, `[NEGS]`, `[LOCK2P]`, `[NEGG]`) to the full text.
2. Give the image model the mapped stand-in photo(s) **plus** the expanded prompt, exactly as a user would. Couple prompts get 2 photos: left first.
3. Size by aspect:
   - 4:5 → 1080×1350
   - 1:1 → 1080×1080
4. Save as JPG q≈90 to `src/content/posts/aesthetic-photo-prompts/aesthetic-prompt-{id}.jpg`.
5. **QA each image. Regenerate (max 4 tries) if any check fails:**
   - The face clearly matches the stand-in. The skin is not lighter or smoothed.
   - **The hair is unchanged** (same length, colour and style as the stand-in).
   - The right number of people (1, or 2 for the couple section). Natural hands with five fingers.
   - Clearly adult. No suggestive pose or clothing. No alcohol, smoking or weapons.
   - **No readable text, letters, logos or brand marks** (phones, cups, record sleeves, books, shop windows).
   - It matches the prompt **and the recipe line** (palette, light, camera feel). If the image and the recipe disagree, fix one so they agree.
   - No seam, white or black border, or melted detail.
   - Allowed: the thin white gaps in the #35 grid.
6. If a prompt still fails after 4 tries:
   - rewrite it slightly in **both** `page-spec.md` and the post, keeping its opening and ending unique (spec §5 rule);
   - note the change in the report.
   - **Never** publish an image that doesn't match its prompt.
7. Set each card's `model` to the tool that made the accepted image.

**Plan B (only if reference-image editing is not available):**
- Generate from the prompt alone, replacing the lock sentence with "a fictional Indian woman/man in her/his late 20s".
- Then change "How We Made These Examples" to say so, and tell Kishan.
- Plan B samples no longer prove the face-lock, so add this sentence to the intro of the fix table: `Our samples were made without an uploaded photo, so check your own result carefully.`

### 3.3 Hero
- Make a 1200×630 triptych of the accepted #1, #16 and #11.
- `scripts/make-collage.mjs` is hard-coded to `couple-photo-prompts` (folder, file names, output). Make it take arguments, e.g.:
  ```
  node scripts/make-collage.mjs --dir src/content/posts/aesthetic-photo-prompts --out aesthetic-prompt-hero.jpg a.jpg b.jpg c.jpg
  ```
  - With no arguments, it must still build the couple hero exactly as before.
  - Keep its layout: three 396×630 panels, 6 px gaps, the same dark background.
  - If you'd rather not touch it, copy its logic into a one-off command, and say so in the report.
- No text in it.
- Save it as `aesthetic-prompt-hero.jpg`.

### 3.4 Contact-sheet QA (`05_IMAGES_AND_AI_RULES.md` §6)
1. Render all 48 images with slot number + title on one contact sheet. Read every title and recipe against its image.
2. Defect scan: seams, borders, extra limbs, garbled text, logos. Look at every flag yourself.
3. Fix or regenerate. Never leave a mismatch.
4. Save the contact sheet outside `src/`, e.g. `assets-src/qa/aesthetic-contact-sheet.jpg`, and mention it in the report.

### 3.5 Near-duplicate check
- Compare the perceptual hash (dHash) of every new image with **every image already on the site**, especially the men, saree and couple posts.
- Check anything close by eye. Replace near-copies.

### 3.6 Alt text
- Look at each accepted image and write its alt with the pattern in page-spec §8: 8–25 words, unique, describing what is visible.
- The hero alt is in the spec. Make sure it still matches the 3 accepted images.

### 3.7 IPTC
- Run `node scripts/tag-ai-images.mjs src/content/posts/aesthetic-photo-prompts/*.jpg`.
- **Re-run it after any crop or resize.**

### 3.8 Log
Write the tool name(s), the month and the stand-in method into `SEO-Documents/pending-tasks/aesthetic-photo-prompts.md`.

Commit `feat(post): aesthetic prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/aesthetic-photo-prompts/index.mdx`
**Frontmatter:**
- Exactly as page-spec §2, with `draft: true`.
- All 48 `gallery` items in page-spec §6 order. Fields:
  - `id`, `section`, `uploads` (1, or 2 for #41–#44), `aspect`
  - `model` (the real tool)
  - `title`, `spec` (the recipe line), `prompt` (expanded)
  - `tip` (starts with "Best for:")
  - `src`, `alt`

**FAQs:** the 7 from page-spec §7, word for word, in `faqs:`. **Don't** also write them in the body; the layout renders them with `faqTitle`.

### 4.2 Body (MDX)
Copy the structure of `saree-ai-photo-prompts/index.mdx`, using the layout in page-spec §3 and the copy in §4 and §7.

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import PromptGrid from '@components/content/PromptGrid.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import Checklist from '@components/content/Checklist.astro';
import KeyTakeaways from '@components/content/KeyTakeaways.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCKS, NEGS } from '@data/prompt-snippets';
{/* + PromptGenerator only if Phase 2.3 was done */}

{intro — page-spec §4}

<HowToSteps tool="both" title="Quick start" steps={[...]} />
<p>Tip line…</p>

<KeyTakeaways title="What Makes a Photo Look Aesthetic?" items={[...4 items...]} />
<p>Every card below lists its recipe in this order: palette · light · lens.</p>

<Checklist title="Which photo works best?" items={[...5 items...]} />

<ChipNav items={[{ label: 'Golden Hour', href: '#golden-hour--film-look-prompts' }, …]} />

<AdSlot placement="in-article" />

## Golden Hour & Film Look Prompts
{section intro}
<PromptGrid section="golden-hour" ads={false} />
…every section in page-spec §3 order…
```

- **Chip hrefs** must equal the auto-generated H2 ids. Build once and read the ids from `dist/aesthetic-photo-prompts/index.html`. Don't guess them.
- Put the 4 `AdSlot`s **only** where page-spec §3 marks them.
- **Section intros with links:**
  - Indian section → `/saree-ai-photo-prompts/`
  - Couple section → `/couple-photo-prompts/`
- **Formula section:**
  - the 8-part table;
  - the mix-and-match table;
  - the builder (if built);
  - two `CopyButton` boxes using the `LOCKS` and `NEGS` constants, so the text is identical to the prompts.
- **Fix table:** a Markdown table with the "Reply with this" cells in inline code.
- **ChatGPT line:**
  - every `#n` links to `#{id}` of that card;
  - the list must equal the cards whose `model` is `chatgpt`.
- **Internal links:** only live, indexable pages: `/saree-ai-photo-prompts/`, `/couple-photo-prompts/`, `/ai-photo-prompts-for-men/`. Run `node scripts/check-links.mjs`.
- **External links:**
  - gemini.google.com
  - chatgpt.com
  - the Gemini Apps Privacy Hub
  - the OpenAI privacy page

  All with `rel="nofollow noopener"` and `target="_blank"`.
- **"How We Made These Examples":** fill in the real tool(s), the real month and the real method.

### 4.3 Review log
Add a row to `SEO-Documents/seo-safety-photopromptideas/REVIEW_LOG.md`:

`| prompts-aesthetic | src/content/posts/aesthetic-photo-prompts/index.mdx | 48 prompts + intro + FAQs + alt texts | en | | | pending | Proofread prompts; check each sample matches its prompt and recipe line |`

Leave Reviewer, Date and Status for the human.

Commit `feat(post): aesthetic prompts — content (draft)`.

---

## Phase 5 — QA (all must pass; paste the results in the report)

**Build & content**
- [ ] `npm run build`: 0 errors, and **0 warnings** about counts.
- [ ] `node scripts/check-links.mjs`: 0 broken links. No link to a noindex hub.
- [ ] `node scripts/verify-post-html.mjs aesthetic-photo-prompts`: counts match.
- [ ] `node scripts/shingle-scan.mjs aesthetic-photo-prompts`: OK.
- [ ] 48 cards render, numbered 1–48. Each has:
  - image, title, badges (photos, ratio, tool);
  - the recipe line (`spec`);
  - the full prompt;
  - a tip starting "Best for:";
  - Copy and Download.
- [ ] The count in the title, seoTitle and subhead = 48 = gallery items with an image.
- [ ] Copy works on 5 random cards and copies the **full** prompt (expanded tokens).
- [ ] Every chip lands on its section. Every `#n` in the ChatGPT line and the FAQs lands on the right card.
- [ ] A full-text search of the built HTML finds **none** of:
  - `[LOCK`, `[NEG`, `--ar`, "watermark";
  - brand names (iPhone, Starbucks…), real person names;
  - "trending", "viral", "most copied", "tested", "verified", "official", "editorial team", "every week".

**SEO (built HTML)**
- [ ] `<title>` = seoTitle.
- [ ] Meta description = the spec text (148 characters).
- [ ] Canonical = `https://photopromptideas.com/aesthetic-photo-prompts/`.
- [ ] `robots` includes `max-image-preview:large`.
- [ ] One H1. The H2 order matches page-spec §3 (17 H2s incl. the KeyTakeaways box). Prompt titles are H3.
- [ ] "aesthetic prompt(s)" appears in at most 4 H2s.
- [ ] JSON-LD validates (validator.schema.org): BlogPosting, BreadcrumbList, ItemList (48), ImageObject, FAQPage (7). FAQ text = visible text. No HowTo, Review or AggregateRating.
- [ ] While the post is a draft it is not in any sitemap.

**Images**
- [ ] The contact sheet was reviewed. 0 title, alt or recipe mismatches.
- [ ] The dHash check is clean against all site images.
- [ ] IPTC `DigitalSourceType = trainedAlgorithmicMedia` is present (check 3 files with exiftool or the tag script's verify mode).
- [ ] Alts are unique and 8–25 words.

**Performance & UX** (Lighthouse mobile on `astro preview`)
- [ ] Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] LCP < 2.5 s, CLS < 0.1.
- [ ] Only the hero is eager. All cards lazy-load with width and height set.
- [ ] At 390 px wide: no horizontal scroll, tap targets ≥ 44 px, dark mode looks right.
- [ ] The first screen shows the H1 and real content.

**Policy:** go through page-spec §9 and `04_PUBLISH_GATE.md` Gate 1 line by line, and tick each with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. Check again:
   - the cadence and core-update lines from Phase 0;
   - **`REVIEW_LOG.md` row `prompts-aesthetic` is `approved` by the human reviewer.** If it isn't, stop.
2. Set `draft: false` and `publishDate` = today.
3. Run `npm run build` and confirm:
   - the post is in `dist/sitemap-0.xml`;
   - its 48 + 1 images are in `dist/image-sitemap.xml`;
   - it is in `rss.xml`.
4. Commit `feat(post): publish aesthetic prompts`.
5. Add a `CHANGELOG.md` row: date, commit, "New post: Aesthetic Photo Prompts (48 prompts, 49 images)", "1 post", "A50 keyword group".
6. ASK KISHAN to:
   - push and deploy (or deploy yourself if you have access);
   - in Search Console → URL Inspection, **Test live URL**, then **Request indexing** for `https://photopromptideas.com/aesthetic-photo-prompts/`.
7. The next new post goes live **≥ 3 days later**.

---

## Final report to Kishan

- Phase 0 results (cadence date, core-update status, open P0 items) and the answers from Phase 1.
- Code changes: the snippets, the shingle scan, the builder (done or skipped, with the couple diff), and any new dev dependency with its reason.
- The image method (stand-ins or Plan B), the tool and month, and every prompt you rewrote, with the reason.
- QA output: build, check-links, verify-post-html, shingle scan, Lighthouse scores and validator results.
- The contact sheet path.
- Open items for Kishan:
  - `REVIEW_LOG` approval
  - screenshots
  - deploy
  - Test live URL and Request indexing
- Phone screenshots of the top of the page, one prompt card, the fix table and the builder (if built).
