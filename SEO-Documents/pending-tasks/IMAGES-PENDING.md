# Master Image & Pending Tasks Tracker (`IMAGES-PENDING.md`)

All no-image code, shared components, fonts, expanded prompts, manifests, Hindi/Bengali review sheets, FAQs, and MDX pages for **posts #2–#7** are complete and kept at `draft: true` until images and human checks are finished.

## Post-by-post image status

| # | Post | Status | Gallery needed | Gallery done | Gallery pending | Other visual / review tasks | Pending file |
|--:|---|---|--:|--:|--:|---|---|
| 1 | `couple-photo-prompts` | **Live** (`draft: false`) | 74 | 38 | **36** | Hero done; optional Gemini screenshots | [couple-photo-prompts.md](./couple-photo-prompts.md) |
| 2 | `ai-photo-prompts-for-men` | `draft: true` | 60 | 7 | **53** | 4 stand-ins + hero done; regenerate `#2`; publish month check | [ai-photo-prompts-for-men.md](./ai-photo-prompts-for-men.md) |
| 3 | `saree-ai-photo-prompts` | `draft: true` | 40 | 0 | **40** | 4 stand-ins (`W1`–`W4`), hero collage, regional drape review | [saree-ai-photo-prompts.md](./saree-ai-photo-prompts.md) |
| 4 | `shiv-good-morning-images` | `draft: true` | 100 | 0 | **100** | Hero collage, Hindi proofread (`review.md`, 145 lines) | [shiv-good-morning-images.md](./shiv-good-morning-images.md) |
| 5 | `good-night-images-in-bengali` | `draft: true` | 60 | 0 | **60** | Hero collage, **mandatory native Bengali review** (160 lines + Tagore check) | [good-night-images-in-bengali.md](./good-night-images-in-bengali.md) |
| 6 | `good-morning-god-images` | `draft: true` | 108 | 0 | **108** | Hero collage, Hindi proofread (143 lines), deity iconography check | [good-morning-god-images.md](./good-morning-god-images.md) |
| 7 | `sunday-good-morning-images-with-quotes` | `draft: true` | 60 | 0 | **60** | Hero collage, Hindi proofread (110 lines), weekly refresh decision | [sunday-good-morning-images-with-quotes.md](./sunday-good-morning-images-with-quotes.md) |
| | **Total** | **1 live, 6 draft** | **502** | **45** | **457** | **4 stand-ins + 5 heroes + 1 regen** | — |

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
1. Generate with the stand-in photo and expanded prompt (`W1`–`W4` first for Saree).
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
- **Cross-links pending publish order:** once Men, Shiv, and God hub go live in sequence, add the internal links noted in Saree (`→ /ai-photo-prompts-for-men/`), Shiv (`↔ /good-morning-god-images/`), Bengali (`→ /shiv-good-morning-images/`, `/good-morning-god-images/`), God hub (`→ /shiv-good-morning-images/`, `/sunday-good-morning-images-with-quotes/`), and Sunday (`→ /good-morning-god-images/#monday`…`#sunday`).
- **Proofreading sheets ready now:**
  - Shiv: `assets-src/wishes/shiv-good-morning-images/review.md`
  - Bengali (**hard stop**): `assets-src/wishes/good-night-images-in-bengali/review.md`
  - God hub: `assets-src/wishes/good-morning-god-images/review.md`
  - Sunday: `assets-src/wishes/sunday-good-morning-images-with-quotes/review.md`
