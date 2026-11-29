# Pending Tasks — `ai-photo-prompts-for-men`

- **Post MDX:** `src/content/posts/ai-photo-prompts-for-men/index.mdx`
- **Status:** `draft: true`
- **Progress:**
  - Phase 0 (site-level fixes): Done (`3493aa8`)
  - Phase 2 (snippets + stricter `check-content.mjs`): Done (`28a4687`)
  - Phase 3.1 (4 fictional male stand-ins `men-m1.jpg`–`men-m4.jpg`): Done in `assets-src/stand-ins/`
  - Phase 3.2 (60 sample images): **7 / 60 generated & QA-passed** (`#1`, `#2`, `#4`, `#5`, `#6`, `#21`, `#31`) + `men-prompt-hero.jpg` (1200×630 collage of `#21`, `#6`, `#31`). **53 remaining** (`#3` retry with tie + `#7–#20`, `#22–#30`, `#32–#60`) paused on 5h image-gen quota (`429 RESOURCE_EXHAUSTED`).
  - Phase 4 (draft MDX with all 60 expanded prompts, sections, FAQs, ChipNav, Fix table): Written (`draft: true`).

## Remaining Images (53 / 60)
- **M1 (`men-m1.jpg`, #1–#15):** `#3` (retry with loose tie), `#7–#15` (10 images)
- **M2 (`men-m2.jpg`, #16–#30):** `#16–#20`, `#22–#30` (14 images)
- **M3 (`men-m3.jpg`, #31–#45):** `#32–#45` (14 images; note `#33` is 9:16, `#41` & `#45` are 1:1)
- **M4 (`men-m4.jpg`, #46–#60):** `#46–#60` (15 images)

## Review notes (29 Nov 2026, Claude Code review of the 7 accepted images)
- [ ] **Regenerate `#2 y2k-flash-street-night`.**
  - Stand-in M1 has a clear trimmed beard. This image shows only light stubble and looks younger, which breaks the page's "beard stays the same" promise.
  - The graphic tee also has pseudo-letter scribbles.
  - Regenerate with M1, keeping his trimmed beard, and add "graphic tee with abstract shapes only, no letters" to the scene for this run.
  - Update the alt text after viewing the new image.
- [x] `#4 blinds-shadow-window-portrait`: the image shows a plain white **t-shirt**. The prompt (MDX + page-spec) and the alt text were changed from "shirt" to "t-shirt" so they match the image. No regeneration needed.
- [ ] `#31 classic-motorcycle-mountain-road`: OK to keep. The road markings and mountains look North American, which is acceptable because the prompt doesn't name a country. Optional: regenerate later with "Himalayan mountain road" for a more Indian feel, and update the prompt to match.
- [x] Trending H2 + ChipNav changed to "December 2026" (Claude Code review, 29 Nov). If publishing slips to January, change it again.
- [ ] Update *How We Made These Examples* month from `"November 2026"` to `"November–December 2026"` (or actual months) when remaining 53 images are created.
- [x] Sitemap: author pages with 0 published posts (e.g. `/authors/team/`) were noindex but still in `sitemap-0.xml`. They are now excluded in `astro.config.mjs`.

## Pending Checks (remaining after all 60 images are ready)
- [x] Optional IPTC AI metadata (`scripts/tag-ai-images.mjs` created using `exiftool-vendored` dev dep and run on all 8 existing Men JPGs; run again as remaining 53 are added)
- [x] Verify `ChipNav` hrefs, `check-links`, JSON-LD (`BlogPosting`, `BreadcrumbList`, `ItemList`, `FAQPage`), and all 60 raw HTML prompt blocks under `INCLUDE_DRAFTS=true`
- [ ] Re-run IPTC + full Phase 5 QA (Lighthouse mobile ≥ 90 perf / 100 SEO, image sitemap, contact sheet, 360px screenshots) after remaining 53 images are added
- [ ] Phase 6 Publish (`draft: false` after Kishan approves preview)
