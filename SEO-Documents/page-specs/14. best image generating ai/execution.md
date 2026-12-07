# EXECUTION PLAN — Build the "Best Free AI Image Generators" guide (G1)

> ## ⛔ HOLD
> This page **must not go live** until page-spec's three HOLD conditions are met:
> 1. a real test session with evidence;
> 2. Kishan's phone read-through;
> 3. ≥ 6 live prompt posts.
>
> You may build the skeleton as a draft (Phases 0–2 and 4A). **Phases 3 and 4B need the test evidence.**

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer and SEO specialist, together with **Kishan (or the author), who runs the tests**.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md` (C1, C2), `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (**Gate 1 + Gate 3**), `05_IMAGES_AND_AI_RULES.md`
2. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
3. `page-spec.md` (this folder): **the source of truth.** Note the ✅ / 🧪 markers.
4. `competitor-analysis.md` (this folder)
5. Code:
   - `src/content.config.ts`, `src/data/taxonomy.ts`, `scripts/taxonomy-slugs.mjs`
   - the layout used for `type: "guide"` posts. Find how `demo-us-passport-photo-requirements` renders; it's a draft demo of a guide.
   - `KeyTakeaways.astro`, `ComparisonTable.astro`, `CopyButton.astro`, `HowToSteps.astro`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `check-links.mjs`
   - the `isThinHub` logic (pillar and category hubs)

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs best-ai-image-generators
  ```
  (The last one only once the post exists.)
- No new runtime dependencies.
- **ASK KISHAN** where marked. **Never write `approved` in `REVIEW_LOG.md`.**
- **Never write a result, a comparison, a "best for" or a limit value that isn't in the evidence folder.** If something is missing, leave the 🧪 placeholder and report it.
- Commit after each phase.

---

## Phase 0 — Pre-flight

1. `git status` is clean, or ASK KISHAN.
2. **HOLD status:** count the live, indexable prompt posts.
   - If fewer than 6, you may build the draft, but the report must say: "HOLD: N of 6 prompt posts live".
   - Note: this page isn't a wishes page, so W8 doesn't apply.
3. **First guide check (Gate 3):**
   - Is any `type: "guide"` post live?
   - If not, this is the **first post of a new page type**. Confirm that the guide layout renders properly by building the demo draft locally (don't publish it).
   - Confirm the `photo-guides` pillar hub is hidden from nav, footer and sitemap while it has fewer than 3 real posts (`isThinHub`). Report what you find.
4. **Uniqueness:** no existing post targets "best AI image generator" or "AI tools". If one does, STOP and ASK KISHAN.
5. **Core update / cadence:** as in other posts. Only relevant at publish time.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Test session:** this guide needs one real session where you (or the author) run the same 5 prompts in 6 free tools on the same day, using your own free accounts. It takes about 1.5–2 hours. I'll prepare all the files, the prompts and a notes template. Who will run it, and on what date?
> 2. **Tools:** the plan is Gemini, ChatGPT, Meta AI, Microsoft Copilot, Canva AI and Leonardo. Want to swap any (e.g. Ideogram instead of Leonardo)? Any tool you can't access is dropped, and the count changes.
> 3. **Author:** the byline should be the person who ran (or supervised) the test. Is that `karan-kumar-yadav`?
> 4. **New category:** OK to add `ai-tools` under the Photo Guides pillar? It stays hidden (noindex, out of nav) until it has 3 posts.
> 5. **Hindi check for Test 5:** who can check whether each tool wrote "शुभ दीपावली" correctly?
> 6. **Phone read-through:** after the draft is complete, you read the whole page on your phone before it goes live (Gate 3). OK?

---

## Phase 2 — Code changes (small)

### 2.1 Add the `ai-tools` category (only after Kishan's yes)
1. `src/data/taxonomy.ts`, in the `photo-guides` categories:
   ```ts
   {
     slug: 'ai-tools',
     pillar: 'photo-guides',
     name: 'AI Photo Tool Guides',
     shortName: 'AI Tools',
     description: 'Plain-English guides to free AI image tools for editing your own photos, based on our own side-by-side test runs.',
     icon: 'wand-sparkles',
     accent: 'brand',
   },
   ```
   The description says "based on our own side-by-side test runs". That's only true once the test happens; the hub stays hidden until then anyway.
2. `scripts/taxonomy-slugs.mjs`: add `'photo-guides/ai-tools'` to `CATEGORIES`.
3. Build. Check that the hub renders, is noindex, and is out of the sitemap and nav.

### 2.2 Results-grid helper (only if no existing script fits)
Add `scripts/make-results-grid.mjs` (dev-only, uses `sharp`):
- Inputs: N image files in a given order, plus `--cols` (default 3).
- Output: a grid 1200 px wide with equal square cells (`fit: 'contain'` on `#F5F5F5` so no tool's output gets cropped), 8 px gaps, JPG q≈88.
- **No labels drawn.** The order is given in the caption.
- Print the order to the console so it can be pasted into the caption.

Build, then commit `feat(guide): ai tools category + grid helper`.

---

## Phase 3 — The test session (Kishan / the tester, with the agent preparing)

### 3.1 Agent prepares (before the session)
- Create `assets-src/guide-tests/<date>/` with:
  - `inputs/`: copies of `women-w1.jpg` (test-face), `men-m1.jpg` (pair left) and `women-w2.jpg` (pair right). If these stand-ins don't exist yet, create fictional ones with the briefs in `10. aesthetic prompt/execution.md` Phase 3.1 and `2. prompt for men/execution.md`.
  - `prompts.md`: the 5 prompts from page-spec §5, exactly.
  - `notes.md`: a template with one block per tool × test:
    `tool | test | time | tries | result file | refused? | face kept? (what changed) | output px | visible marks | other notes`
  - `limits-privacy.md`: one block per tool: the free-limit page URL + a quote; the privacy page URL + a quote; the terms page URL + the output-use quote; the date.
- Send Kishan a one-page checklist (§5 rules: same day, once per tool, save raw downloads and screenshots, note refusals).

### 3.2 Tester runs it
- In each tool, run the 5 prompts with the inputs, in order.
- Save the raw downloads and screenshots with the names from page-spec §5, and fill `notes.md` as you go.
- Fill `limits-privacy.md` the same day.

### 3.3 Agent checks the evidence (after the session)
- Every tool × test has a raw file, a screenshot, or a recorded refusal/failure. List any gaps for Kishan.
- Measure the output pixel sizes from the files. Don't trust memory.
- **Face comparisons:** put each Test 1/2/4 result next to its stand-in on a sheet (`assets-src/guide-tests/<date>/face-check.jpg`) for Kishan to confirm the notes.
- **Test 5:** send the 6 outputs to the Hindi checker (Q5); record their verdicts in `notes.md`.
- **Terms:** for each tool, decide from `limits-privacy.md` whether its outputs may be shown on our site. If it's unclear, show no image for that tool and say so in a note.

Commit `chore(guide): test evidence <date>` (only `assets-src/`, nothing published).

---

## Phase 4 — Write the post

### 4A — Skeleton (allowed before the test)
- Create `src/content/posts/best-ai-image-generators/index.mdx` with page-spec §2 frontmatter, **`draft: true`**, and the §3 structure.
- Write all ✅ copy from page-spec §4. Leave every 🧪 part as a visible placeholder like `<!-- PENDING TEST: … -->` plus a short `[pending test]` text, so nothing is mistaken for a result.
- Prompt copy boxes (the 5 test prompts) with `CopyButton`.
- The "Which Tool for Which Job?" table: only rows whose posts are live, with the tool column pending.
- **The build must not publish this page while `draft: true`.** Confirm it's absent from `dist/` and the sitemaps.

Commit `feat(guide): best ai image generators — skeleton (draft)`.

### 4B — Results (only after Phase 3)
1. Build the 5 results grids with `make-results-grid.mjs` from the raw files, in the same tool order everywhere. Save them in the post folder as `best-ai-image-generators-test{n}.jpg`. Hero = the Test 1 grid cropped to 1200×630.
2. Fill every 🧪 part **only from `notes.md` and `limits-privacy.md`**:
   - the at-a-glance table;
   - the per-tool notes for each test (one line each, observations);
   - the quick-answer box (if no clear best, say so);
   - the free text-to-image table (sourced cells link to the quoted pages);
   - the privacy lines (quoted pages, checked-on date);
   - FAQs #1, #2, #3 and #5.
3. Final title, subhead, intro and description: the real tool count and the real date. Re-count the characters.
4. Alts: describe each grid. Captions list the tool order.
5. IPTC: run `node scripts/tag-ai-images.mjs` on our composites only.
6. **Traceability table** in `SEO-Documents/pending-tasks/best-ai-image-generators.md`: every factual sentence on the page → its evidence file and line. The reviewer uses this.
7. `REVIEW_LOG.md` row:
   `| guide-best-ai | src/content/posts/best-ai-image-generators/index.mdx | full guide + 5 grids + 3 tables + FAQs | en (hi in Test 5) | | | pending | Every result traces to guide-tests/<date>; limits/privacy/terms sourced and dated; owner phone read (Gate 3) |`

Commit `feat(guide): best ai image generators — results (draft)`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors / 0 warnings · `check-links` 0 broken · `verify-post-html` OK.
- [ ] **No `[pending test]` or `PENDING TEST` left** in the built HTML.
- [ ] Every result sentence has a row in the traceability table.
- [ ] A search of the built HTML finds none of: "winner", "rated", "score", "stars", "tested by experts", "no restrictions", "remove watermark", or claim words. "We ran" / "compared" appear only in context of the real test.

**SEO**
- [ ] `<title>` = seoTitle (≤ 60). Meta description = spec (re-counted). Canonical = `https://photopromptideas.com/best-ai-image-generators/`.
- [ ] One H1. H2 order as in page-spec §3.
- [ ] JSON-LD: Article/BlogPosting, BreadcrumbList, FAQPage (7), ImageObject. **No Review, AggregateRating, HowTo or Product schema.**

**Gate 3**
- [ ] The `photo-guides` pillar and `ai-tools` hub are hidden (noindex, out of nav, footer and sitemap) while thin.
- [ ] Every number (limits, sizes) has a source link or says "observed in our test", plus the checked-on date on the page.

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. Tables scroll inside their box at 390 px; grids are readable on a phone.

**Policy:** go through page-spec §7 and Gate 1 line by line, with evidence.

---

## Phase 6 — Publish (only after Kishan says go)

1. **All three HOLD conditions are met**, written in the report with evidence:
   - the evidence folder and date;
   - the phone read: Kishan's message;
   - the count of live prompt posts ≥ 6.
2. Cadence and core-update status are OK.
3. `REVIEW_LOG.md` row `guide-best-ai` is `approved` by the human. If not, stop.
4. **Freshness check:** if more than 30 days have passed since the test, ASK KISHAN whether to re-run the tests first. Tools change fast; a stale "checked on" date undermines the page.
5. Set `draft: false` and `publishDate` = today. Build. Confirm the URL is in `sitemap-0.xml` and `rss.xml`, and that the hubs are still hidden.
6. Commit `feat(guide): publish best ai image generators`.
7. Add `CHANGELOG.md` rows:
   - "New category: ai-tools (hidden until 3 posts)";
   - "New guide: Best Free AI Image Generators (6 tools, 5 tests, test date <date>; G1)", "1 post", "G1".
8. ASK KISHAN to deploy, then **Test live URL** → **Request indexing** in Search Console.
9. Add a reminder to the pending-tasks file: **re-run the tests in 3–4 months** (page-spec §8).

---

## Final report to Kishan

- HOLD status (each of the 3 conditions).
- Phase 0 findings (guide layout, hub visibility) and Phase 1 answers.
- Code changes (category, grid helper).
- The evidence folder path, the test date, gaps found and how they were handled.
- Tools dropped (and why) and tools whose images weren't shown because of their terms.
- QA outputs: build, links, verify, Lighthouse, schema validator.
- The traceability table path.
- Open items:
  - `REVIEW_LOG` approval
  - phone read
  - deploy
  - indexing
  - the 3–4-month re-run
