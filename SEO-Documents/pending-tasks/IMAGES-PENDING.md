# Master Image & Pending Tasks Tracker (`IMAGES-PENDING.md`)

All no-image code, shared components, fonts, expanded prompts, manifests, Hindi/Bengali review sheets, FAQs, and MDX pages for **posts #2–#7** are complete and kept at `draft: true` until images and human checks are finished.

## Post-by-post image status

| # | Post | Status | Gallery needed | Gallery done | Gallery pending | Other visual / review tasks | Pending file |
|--:|---|---|--:|--:|--:|---|---|
| 1 | `couple-photo-prompts` | **Live** (`draft: false`) | 74 | 47 | **27** | Hero done; optional Gemini screenshots; [Flow prompts](./couple-remaining-prompts-flow.md) | [couple-photo-prompts.md](./couple-photo-prompts.md) |
| 2 | `ai-photo-prompts-for-men` | `draft: true` | 60 | 7 | **53** | 4 stand-ins + hero done; regenerate `#2`; publish month check | [ai-photo-prompts-for-men.md](./ai-photo-prompts-for-men.md) |
| 3 | `saree-ai-photo-prompts` | `draft: true` | 40 | 0 | **40** | Hero done (`1200×630`); 4 stand-ins (`W1`–`W4`), regional drape review | [saree-ai-photo-prompts.md](./saree-ai-photo-prompts.md) |
| 4 | `shiv-good-morning-images` | `draft: true` | 100 | 0 | **100** | Hero done (`1200×630`); Hindi proofread (`review.md`, 145 lines) | [shiv-good-morning-images.md](./shiv-good-morning-images.md) |
| 5 | `good-night-images-in-bengali` | `draft: true` | 60 | 0 | **60** | Hero done (`1200×630`); **mandatory native Bengali review** (160 lines + Tagore check) | [good-night-images-in-bengali.md](./good-night-images-in-bengali.md) |
| 6 | `good-morning-god-images` | `draft: true` | 108 | 0 | **108** | Hero done (`1200×630`); Hindi proofread (143 lines), deity iconography check | [good-morning-god-images.md](./good-morning-god-images.md) |
| 7 | `sunday-good-morning-images-with-quotes` | `draft: true` | 60 | 0 | **60** | Hero done (`1200×630`); Hindi proofread (110 lines), weekly refresh decision | [sunday-good-morning-images-with-quotes.md](./sunday-good-morning-images-with-quotes.md) |
| | **Total** | **1 live, 6 draft** | **502** | **54** | **448** | **All 7 heroes done; 4 stand-ins + 1 regen pending** | — |

---

## Quick workflows as images are generated

### Wishes cards (`shiv`, `bengali`, `god`, `sunday`)
1. Generate text-free AI art to `assets-src/wishes/<slug>/art/<id>.png` (`>= 1080px` on short side).
2. Compose with `compose-wishes.mjs` (pass `--no-mark` if skipping `photopromptideas.com` mark):
   ```powershell
   node scripts/compose-wishes.mjs assets-src/wishes/<slug>/manifest.json --prefix <prefix> --only <id>
   # or by section:
   node scripts/compose-wishes.mjs assets-src/wishes/<slug>/manifest.json --prefix <prefix> --section <section>
   # generate contact sheet for proofreader:
   node scripts/compose-wishes.mjs assets-src/wishes/<slug>/manifest.json --prefix <prefix> --contact-sheet
   ```
3. Visually QA the output JPG, add `src` and `alt` in `src/content/posts/<slug>/index.mdx`, and update `<slug>.md` + this tracker.

### Prompt example images (`couple`, `men`, `saree`)
1. Generate with the stand-in photo and expanded prompt (`W1`–`W4` first for Saree; for Couple's remaining 27, batch prompts are ready in [couple-remaining-prompts-flow.md](./couple-remaining-prompts-flow.md) and mapped to stand-in IDs in [couple-photo-prompts.md](./couple-photo-prompts.md)).
2. Save as `src/content/posts/<slug>/<prefix>-<id>.jpg` (`1080×1350` for 4:5, `1080×1920` for 9:16, `1080×1080` for 1:1).
3. Add `src` and `alt` in `index.mdx`.

### Hero collages, IPTC AI tags, and validation
- Build 1200×630 hero collages from 3 accepted text-free panels using `scripts/make-collage.mjs`.
- Tag newly added JPGs with IPTC `DigitalSourceType = trainedAlgorithmicMedia`:
  ```powershell
  node scripts/tag-ai-images.mjs src/content/posts/<slug>
  ```
- Verify both production and draft builds:
  ```powershell
  npm run check
  npm run build
  $env:INCLUDE_DRAFTS='true'; npm run build
  node scripts/check-links.mjs
  $env:INCLUDE_DRAFTS='false'; npm run build
  ```

---

## Decisions & human blockers before publishing each post
- **Publishing cadence (`GOOGLE-SAFE-RULES` §5):** at most 2 posts live per week, never 2 on the same day. Order: Men → Saree → Shiv → Bengali → God hub → Sunday.
- **Cross-links pending publish order:** once Men, Shiv, and God hub go live in sequence, add the internal links noted in Saree (`→ /ai-photo-prompts-for-men/`), Shiv (`↔ /good-morning-god-images/`), Bengali (`→ /shiv-good-morning-images/`, `/good-morning-god-images/`), God hub (`→ /shiv-good-morning-images/`, `/sunday-good-morning-images-with-quotes/`), and Sunday (`→ /good-morning-god-images/#monday`…`#sunday`). Update each earlier post's `updatedDate` when inserting new cross-links.
- **Proofreading sheets ready now:**
  - Shiv: `assets-src/wishes/shiv-good-morning-images/review.md`
  - Bengali (**hard stop**): `assets-src/wishes/good-night-images-in-bengali/review.md`
  - God hub: `assets-src/wishes/good-morning-god-images/review.md`
  - Sunday: `assets-src/wishes/sunday-good-morning-images-with-quotes/review.md`

### Pending choices from Kishan (6 items)
- [ ] **Hindi proofreader:** assign reviewer (name + sign-off) for Shiv (`145` lines), God hub (`143` lines), and Sunday (`110` lines).
- [ ] **Native Bengali reviewer (**HARD STOP**):** assign native Bengali proofreader (plus first name for author/credit transparency) to approve `review.md` (`160` lines) + Gitabitan Tagore check before Bengali post goes live.
- [ ] **Saree regional drape reviewer:** assign reviewer to verify Kanjeevaram, Banarasi, Paithani, Tant, Kasavu, Bandhani, and organza drape accuracy across the 40 generated images.
- [ ] **Site corner mark on wishes cards:** confirm whether to include `photopromptideas.com` mark or compose with `--no-mark`.
- [ ] **Sunday weekly refresh cadence:** decide whether Sunday post will get weekly quote/image refreshes or remain evergreen.
- [ ] **Optional 4 Gemini phone screenshots:** capture real Gemini mobile screenshots for Couple (and/or Men) "How to Use" `HowToSteps` if desired.

---

## Consolidated pending tasks by post (all non-image content complete)

### Post #1 — `couple-photo-prompts` (Live)
- [ ] Generate remaining **27** gallery images (`#47–#72`, `#74`) using Flow batch prompts in [couple-remaining-prompts-flow.md](./couple-remaining-prompts-flow.md) and stand-in mappings (`couple-c.jpg`, `couple-d.jpg`, `couple-a-left.jpg + couple-a-right.jpg`) in [couple-photo-prompts.md](./couple-photo-prompts.md); add `src`/`alt` in `index.mdx`.
- [ ] Optional: retry `#8` if desired for stronger likeness/lighting; add `pothu tamil couple prompt` variation note/H3 if verified.
- [ ] Restore `"74/74"` copy across `index.mdx` once all 74 images are present; optional 4 Gemini phone screenshots.
- [ ] Tag all newly added JPGs with `node scripts/tag-ai-images.mjs src/content/posts/couple-photo-prompts`.
- [ ] December refresh rule: add 2–6 real new trending prompts (with images) before updating `(November 2026)` heading (`GOOGLE-SAFE-RULES` §2.10).

### Post #2 — `ai-photo-prompts-for-men` (`draft: true`)
- [ ] Generate remaining **53** gallery images using stand-ins `M1`–`M4` (see [ai-photo-prompts-for-men.md](./ai-photo-prompts-for-men.md)), regenerate `#2` (`men-prompt-02.jpg`, distorted limbs/face), and optional retry on `#31`.
- [ ] Add `src`/`alt` in `index.mdx` and tag newly added JPGs with `tag-ai-images.mjs`.
- [ ] Update `"How We Made These Examples"` month to `November–December 2026` if completed in December.
- [ ] Run Phase 5 QA and publish (`draft: false`) on Kishan approval.

### Post #3 — `saree-ai-photo-prompts` (`draft: true`)
- [x] **1200×630** hero (`saree-prompt-hero.jpg`) generated, IPTC tagged, and wired (optional 3-panel collage replacement after gallery images).
- [ ] Generate **4** female stand-ins (`W1`–`W4`) and **40** gallery images (see [saree-ai-photo-prompts.md](./saree-ai-photo-prompts.md)).
- [ ] Human regional drape accuracy review + IPTC tagging (`tag-ai-images.mjs`) + add `src`/`alt` in `index.mdx`.
- [ ] Add internal link `→ /ai-photo-prompts-for-men/` once Men is live; run Phase 5 QA and publish on Kishan approval.

### Post #4 — `shiv-good-morning-images` (`draft: true`)
- [x] **1200×630** hero (`shiv-good-morning-hero.jpg`) generated, IPTC tagged, and wired (optional 3-panel collage replacement after gallery images).
- [ ] Generate **100** text-free art PNGs; verify Shaivite iconography & hands-only rule on `#49` and `#86` (see [shiv-good-morning-images.md](./shiv-good-morning-images.md)).
- [ ] Inspect calm text area per art image, update `place` (`top`/`bottom`) in `manifest.json` if needed, compose JPGs + `--contact-sheet` (`compose-wishes.mjs`).
- [ ] Human Hindi proofread on `review.md` (`145` lines: 100 card lines + 45 WishList lines) + IPTC tagging + add `src`/`alt` in `index.mdx`.
- [ ] Run Phase 5 QA and publish on Kishan approval (cross-link to `/good-morning-god-images/` once God hub goes live).

### Post #5 — `good-night-images-in-bengali` (`draft: true`)
- [x] **1200×630** hero (`bengali-good-night-hero.jpg`) generated, IPTC tagged, and wired (optional 3-panel collage replacement after gallery images).
- [ ] Generate **60** text-free art PNGs (symbolic Kali/Durga/Lakshmi depictions; see [good-night-images-in-bengali.md](./good-night-images-in-bengali.md)).
- [ ] Inspect `place` (`top`/`bottom`) per art image in `manifest.json`, compose JPGs + `--contact-sheet`.
- [ ] **HARD STOP:** Mandatory native Bengali reviewer sign-off on `review.md` (`160` lines) + verify authentic Tagore 2-line quotes against Gitabitan; record reviewer first name.
- [ ] IPTC tagging + add `src`/`alt` in `index.mdx`; add internal links (`→ /shiv-good-morning-images/`, `/good-morning-god-images/` once live); run Phase 5 QA and publish on Kishan approval.

### Post #6 — `good-morning-god-images` (`draft: true`)
- [x] **1200×630** hero (`god-good-morning-hero.jpg`) generated, IPTC tagged, and wired (optional 3-panel collage replacement after gallery images).
- [ ] Generate **108** text-free art PNGs; verify deity iconography (Sai Baba symbolic only on `#45–#48`, Hanuman Chalisa `#22`, Monday visuals distinct from Shiv post; see [good-morning-god-images.md](./good-morning-god-images.md)).
- [ ] Inspect `place` (`top`/`bottom`) per art image in `manifest.json`, compose JPGs + `--contact-sheet`.
- [ ] Human Hindi proofread on `review.md` (`143` lines) + IPTC tagging + add `src`/`alt` in `index.mdx`.
- [ ] Add sequential cross-links (`→ /shiv-good-morning-images/`, `/sunday-good-morning-images-with-quotes/` once live); run Phase 5 QA and publish on Kishan approval.

### Post #7 — `sunday-good-morning-images-with-quotes` (`draft: true`)
- [x] **1200×630** hero (`sunday-good-morning-hero.jpg`) generated, IPTC tagged, and wired (optional 3-panel collage replacement after gallery images).
- [ ] Generate **60** text-free art PNGs (`#53` art must contain zero ON/OFF letters; Surya artwork distinct from God hub; zero emoji rendered onto composed images; see [sunday-good-morning-images-with-quotes.md](./sunday-good-morning-images-with-quotes.md)).
- [ ] Inspect `place` (`top`/`bottom`) per art image in `manifest.json`, compose JPGs + `--contact-sheet`.
- [ ] Human Hindi proofread on `review.md` (`110` lines) + IPTC tagging + add `src`/`alt` in `index.mdx`.
- [ ] Add sequential cross-links (`→ /good-morning-god-images/#monday`…`#sunday` once God hub is live); run Phase 5 QA and publish on Kishan approval.

---

## Technical QA, publishing & post-publish tasks
- [ ] **IPTC + uniqueness check per batch:** run `node scripts/tag-ai-images.mjs src/content/posts/<slug>` on every new JPG and verify zero duplicate images across posts (SHA-1).
- [ ] **Phase 5 QA before setting any post to `draft: false`:**
  - `npm run check`, `npm run build` (`INCLUDE_DRAFTS=false`), `node scripts/check-links.mjs`
  - JSON-LD validation (`BlogPosting`, `BreadcrumbList`, `ItemList`, `FAQPage`)
  - Lighthouse targets (`>= 90` Perf, `100` Accessibility, `>= 95` Best Practices, `>= 95` SEO), LCP `< 2.5s`, CLS `< 0.1`, `< 600 KB` first load
  - 360px mobile & dark-mode visual check + Android/iOS/Desktop Web Share (`share-image.ts`) check
- [ ] **Post-publish per post:** deploy live, submit URL to Google Search Console for indexing, and create Pinterest boards/pins per each `page-spec.md` §6.
- [ ] **Starter demo cleanup:** archive/delete remaining starter demo draft posts once real wishes and guide posts replace them.

---

## Claude Code review notes (29 Nov 2026)
Verified by Claude Code:
- All 6 drafts match their page-specs letter for letter: 428 prompts and image quotes, 230 WishList lines, and every FAQ. Every `manifest.json` text equals its MDX `quote`. Both builds (normal + `INCLUDE_DRAFTS=true`) pass, all chips resolve, and the JSON-LD is valid. The shaping test and a composer end-to-end test (Hindi 1:1 + Bengali 9:16 on a plain gradient) render correctly.

Fixed in this review:
- `src/scripts/share-image.ts` made robust for mobile:
  - the image starts downloading on pointerdown and is cached
  - a cached image shares instantly
  - if the tap "expires" (`NotAllowedError`), a toast asks the user to tap again
  - the WhatsApp fallback opens inside the tap
- `HowToSteps.astro` has a new `headingLevel` prop (2 / 3 / 0). The 4 wishes pages use `headingLevel={0}`, which removes the duplicate H2 shown right after "WhatsApp par … kaise bheje" / "How to Send…".
- Men post: the trending H2 and its chip now say **December 2026**. The post can't go live in November, because 53 images are still pending.

Still to do while adding images:
- [ ] **Choose `place` (top/bottom) after seeing each art image.** The manifests have a default `place` for every card. Before composing, check where the calm area of the art is, update `place` in `manifest.json` if needed, and make sure the text never covers a face or the deity.
- [ ] **Men "How We Made These Examples"** says "created … in November 2026". If the remaining 53 images are made in December, change it to "November–December 2026".
- [ ] **Couple post (live):** its trending H2 says "(November 2026)". In December, add 2–6 real new trending prompts (with images) and then change the month. Don't change the month without new content (GOOGLE-SAFE-RULES §2.10).
