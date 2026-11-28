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

## Pending Checks (after all 60 images are ready)
- [ ] Optional IPTC AI metadata (`scripts/tag-ai-images.mjs`)
- [ ] Verify H2 ids match `ChipNav` hrefs in `dist/ai-photo-prompts-for-men/index.html` (`INCLUDE_DRAFTS=true`)
- [ ] Phase 5 QA (Lighthouse mobile ≥ 90 perf / 100 SEO, Schema validator, `check-links.mjs`, raw HTML text checks)
- [ ] Phase 6 Publish (`draft: false` after Kishan approves preview)
