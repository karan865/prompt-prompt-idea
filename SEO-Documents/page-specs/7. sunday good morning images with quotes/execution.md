# EXECUTION PLAN — Build the "Sunday Good Morning Images with Quotes" post (post #7)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** Gemini Hydrogen makes the **art only**. Quotes are added by `scripts/compose-wishes.mjs`.

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` §3
2. `page-spec.md` (this folder): **the source of truth**
3. `SEO-Documents/page-specs/4. shiv good morning images/execution.md`: the shared wishes components. **Reuse them.**
4. The published God hub (`src/content/posts/good-morning-god-images/`). This page links to its day sections, and its Sunday art must not be repeated here.

**Working rules:** as before. Run `npm run check` and `npm run build` after each phase, commit after each phase, never fake anything.
**Timing:** week 3, at least 3 days after the God hub. **The hub must be live first**, because this page links to its sections.

---

## Phase 0 — Prerequisites

1. The Shiv components work, and the God hub is published with stable anchor ids (`#monday` … `#sunday`). Read the real ids from the hub's built HTML.
2. Run `git status` (clean), then `npm run check` and `npm run build`.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Hindi proofreader:** the same person as before, for 35 Hindi lines (10 + Hindi lines in other sections + 25 quotes). English lines I'll check myself.
> 2. **Weekly refresh: yes or no?** The page says "We add new Sunday images every week". If you want that, each Saturday I (or you) will add 4–6 new images, following §7 below. If you don't want the weekly work, I'll remove that sentence and FAQ #6 before publishing. **Please decide.**
> 3. **Go-live date:** week 3. Preview first?

---

## Phase 2 — Code changes

**None expected.** `ImageGallery` sections, the share button, `WishList`, the composer and the guard all exist.
- Only if needed: a small `DayLinks` list. A plain Markdown list of 7 links is enough. Don't build a component for it.

---

## Phase 3 — Images

### 3.1 Generate the 60 art pieces (Gemini Hydrogen)
Art prompt template:

> {Scene from page-spec §6}. Bright, warm, airy morning digital art with soft realistic illustration, Indian home and nature details, gentle sunlight. No human faces (hands only, or small figures from behind, if any). Leave the {top or bottom} third calm and empty for text. No text, no letters, no numbers, no watermark, no logo. {1:1 square / 9:16 vertical}.

**Rules:**
- **#19–#24 (Sunday God):** respectful Surya imagery. Compare with the hub's Sunday art (`god-good-morning-sun-*`) and reject anything that looks similar.
- **#51–#54 (funny):** cute, clean illustration style; harmless.
- **#53:** the art must have **no** "ON/OFF" letters. The joke comes from the quote text added by the composer.
- **#36 and #46:** no readable screen or newspaper text.

Save each one to `assets-src/wishes/sunday-good-morning-images-with-quotes/art/{id}.png`.

**Art QA (regenerate up to 4 times):**
- no faces
- no fake letters
- Indian details look natural (chai, kulhad, paratha, charpai)
- a calm text area
- not too similar to any other post's art

### 3.2 Compose
1. Write `manifest.json` with all 60 rows (exact text, `lang`, `place`, `font`). Fonts:

   | Font | Lines / sections |
   |---|---|
   | Poppins SemiBold or Playfair Display (OFL; add the TTF to `assets-src/fonts/`) | English lines |
   | Yatra One | Hindi lines in `shubh-ravivar` and `status` |
   | Tiro Devanagari Hindi | Hindi lines in `sunday-god` |
   | Kalam Bold | Hindi lines in `inspirational`, `family-friends`, `chai-relax` and `funny` |
2. Run `node scripts/compose-wishes.mjs …/manifest.json --prefix sunday-good-morning`.
3. **Composite QA:**
   - The text equals the spec.
   - No emoji.
   - It is readable at 360 px.
   - No clipping.
   - The site mark is small.
4. Run `--contact-sheet` and `--review-md`, send them to the proofreader, apply the fixes to the manifest, the spec and the post, and recompose.

### 3.3 Hero
1200×630 collage of the text-free art of #1, #10 and #39. Save as `src/content/posts/sunday-good-morning-images-with-quotes/sunday-good-morning-hero.jpg`.

### 3.4 Alt text, IPTC, dedupe
Alt text written after viewing (page-spec §5 pattern), the IPTC tag, and the hash check against all posts.

Commit `feat(post): sunday good morning — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/sunday-good-morning-images-with-quotes/index.mdx`
- **Frontmatter:** page-spec §2, `draft: true`, 60 gallery items.
- **FAQs:** page-spec §7. Remove #6 if Kishan said no to the weekly refresh.

### 4.2 Body
- Follow the page-spec §3 order. Use `ImageGallery section="…"` for the 9 sections, then the `WishList` (2 groups), `HowToSteps`, the day-links list, "How We Made" and the FAQ via the layout.
- **The Sunday God intro** links to the hub's Sunday anchor (the real id).
- **Day links:**
  - The 6 other days link to the hub anchors.
  - Sunday links to this page's own `#…sunday-god…` anchor (the real id).
  - B09 and B10 replace the hub links once they are published.
- **After publishing:** edit the hub's Sunday intro to link here, as page-spec §6.7 of the hub asks. This is a real change, so update the hub's `updatedDate`.
- **Internal links:** run `check-links`.

Commit `feat(post): sunday good morning — content`.

---

## Phase 5 — QA (paste the results in the report)

- [ ] `npm run check` and `npm run build`: 0 errors and 0 warnings. 60 images in 9 sections; 50 WishList lines.
- [ ] Each card: the AI badge, the size badge, Download (`sunday-good-morning-{id}.jpg`), Copy, and Share (tested on Android, iOS and desktop).
- [ ] The Hindi has `lang="hi"`, and it renders correctly.
- [ ] The day links and the hub links all work.
- [ ] **SEO:** title, description and canonical (`https://photopromptideas.com/sunday-good-morning-images-with-quotes/`) are correct. One H1, H2 order as specified, valid JSON-LD (FAQ = visible), the images are in the image sitemap, and all text is in the raw HTML.
- [ ] **Performance:** Lighthouse mobile ≥ 90 / 100 / 95 / 95, LCP < 2.5 s, CLS < 0.1, first load < 600 KB.
- [ ] **Policy:** page-spec §9 and GOOGLE-SAFE-RULES §3 and §6.

---

## Phase 6 — Publish

1. After QA and Kishan's go:
   - Set `draft: false` and `publishDate` = today.
   - Run `npm run build` and commit `feat(post): publish sunday good morning images`.
2. Add the link from the hub's Sunday intro (Phase 4.2) and rebuild.
3. ASK KISHAN to deploy and request indexing for this URL and the hub.
4. **Suggest:** a Pinterest board "Sunday Good Morning Images with Quotes", pinned on Saturday nights (Pinterest holds 3 of the top 5).

---

## §7 — Weekly refresh procedure (only if Kishan said yes)

**Every Saturday (before Sunday morning searches):**
1. Write 4–6 new rows in page-spec §6: new ids, unique quotes, spread over 2–3 sections. Rotate seasonal themes (monsoon, winter, festival Sundays).
2. Generate the art, compose, QA and proofread the Hindi, exactly as in Phase 3.
3. Add the gallery items.
4. Update the counts in the **title, seoTitle, subhead and intro** (e.g. 60 → 65), and set `updatedDate` = today.
5. Run `npm run build`, check that the guard passes, commit `content(sunday): weekly refresh +N images`, and deploy.
6. **Monthly:** if the page passes about 100 images, ask Kishan whether to keep growing or to start rotating (removing the weakest images). Don't let the page get too heavy (keep first load < 600 KB).

**Never** change `updatedDate` without adding real images.

---

## Final report to Kishan

- The images made, the proofreader's fixes, and the weekly-refresh decision.
- Lighthouse, validator and page-weight numbers.
- Screenshots: the top, the Hindi section, the WishList, the day links, mobile and desktop.
