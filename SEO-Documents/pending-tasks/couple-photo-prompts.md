# Pending Tasks — `couple-photo-prompts`

- **Post MDX:** `src/content/posts/couple-photo-prompts/index.mdx`
- **Status:** `draft: true` (Local preview: `http://localhost:4321/couple-photo-prompts/`)
- **Progress:** Content & QA complete (74 prompts, Generator, ChipNav, 4 AdSlots, FAQs, Lighthouse mobile 91 / LCP 2.3s / 100 SEO). **7 imported in post + 20 newly generated & QA-verified in artifacts** (`generated-artifacts-manifest.json`, run `node scripts/import-wave-images.mjs && node scripts/make-collage.mjs` to import all 20 + build final Hero collage); **47 images + owner inputs + final publish** still to generate.

---

## 1. Owner Inputs Needed (Kishan se)

- [ ] **Real Author Profile (`src/data/authors.ts`):**
  - Currently set to `author: "team"`. Do **not** switch `draft: false` until a real author is added.
  - Needed:
    - Name (real name or pen name)
    - Role / Title (e.g., `Founder & AI Prompt Creator`)
    - 2–3 line bio about experience with AI photo prompts
    - Expertise tags (e.g., `Gemini Image Prompts`, `ChatGPT Portrait Editing`)
    - Square author photo (min `400×400` px) -> save in `src/assets/authors/`
    - Optional: social profile links
- [ ] **Optional 4 Gemini App Screenshots (Phone):**
  - For "How to Use Couple Prompts in Gemini" steps (blur face or use a non-personal sample photo):
    - [ ] (a) Upload (`+`) button
    - [ ] (b) Photo attached + prompt pasted
    - [ ] (c) Generated result
    - [ ] (d) Download option
  - *(If skipped, publish steps as text-only — never fake screenshots.)*
- [ ] **`"pothu tamil couple prompt"` (3.6K searches):**
  - Confirm what this exact trend/look is; if wanted, write & add a prompt + image for it, otherwise leave it out.
- [ ] **Final Preview Approval:**
  - Review on `http://localhost:4321/couple-photo-prompts/` before flipping `draft: false`.

---

## 2. Already Generated Images (7 / 74 Complete)

Do **not** regenerate unless improving quality. Saved in `src/content/posts/couple-photo-prompts/`:

- [x] `#1` `photobooth-strip` (`9:16`, Gemini, `couple-a`) → `couple-prompt-photobooth-strip.jpg`
- [x] `#6` `winter-hill-station` (`4:5`, Gemini, `couple-a`) → `couple-prompt-winter-hill-station.jpg`
- [x] `#7` `golden-hour-mustard-field` (`4:5`, Gemini, `couple-a`) → `couple-prompt-golden-hour-mustard-field.jpg` *(currently used in temp Hero collage)*
- [x] `#11` `lakeside-boat-dusk` (`4:5`, Gemini, `couple-a`) → `couple-prompt-lakeside-boat-dusk.jpg` *(currently used in temp Hero collage)*
- [x] `#12` `fairy-lights-balcony` (`4:5`, Gemini, `couple-a`) → `couple-prompt-fairy-lights-balcony.jpg`
- [x] `#16` `tight-hug-snowfall` (`4:5`, Gemini, `couple-a`) → `couple-prompt-tight-hug-snowfall.jpg`
- [x] `#73` `two-photos-wedding-portrait` (`4:5`, Gemini, `couple-a-left` + `couple-a-right`) → `couple-prompt-two-photos-wedding-portrait.jpg` *(currently used in temp Hero collage)*

---

## 2B. Newly Generated & QA-Passed in Artifacts (20 Ready to Import)

Saved in `C:\Users\sky4u\.gemini\antigravity\brain\0ade4e74-1645-4872-9eeb-09d2063316fd\` and mapped in `SEO-Documents/pending-tasks/generated-artifacts-manifest.json`.
Run inside `D:\1_programmins\6. photopromptideas-web`:
```powershell
node scripts/import-wave-images.mjs
node scripts/make-collage.mjs
```
- [x] `#2` `polaroid-scrapbook` (`4:5`, gemini) → `p02_polaroid_scrapbook_1795884512622.jpg`
- [x] `#3` `y2k-digital-camera-flash` (`4:5`, gemini) → `p03_y2k_digital_camera_flash_1795884513276.jpg`
- [x] `#4` `rainy-street-umbrella` (`4:5`, gemini) → `p04_rainy_street_umbrella_1795884565139.jpg`
- [x] `#5` `double-exposure-portrait` (`4:5`, chatgpt) → `p05_double_exposure_portrait_1795884516161.jpg`
- [x] `#8` `candlelight-rooftop-dinner` (`4:5`, gemini) → `p08_candlelight_rooftop_dinner_1795884602631.jpg` *(usable; shows 3 juice glasses vs 2 in prompt — optional retry)*
- [x] `#9` `forehead-kiss-sunset-beach` (`4:5`, gemini) → `p09_forehead_kiss_sunset_beach_1795884604502.jpg`
- [x] `#10` `rose-petal-rain-studio` (`4:5`, gemini) → `p10_rose_petal_rain_studio_1795884601011.jpg`
- [x] `#13` `slow-dance-grand-hall` (`4:5`, chatgpt) → `p13_slow_dance_grand_hall_1795884610096.jpg`
- [x] `#14` `red-rim-light-closeup` (`4:5`, gemini) → `p14_red_rim_light_closeup_1795885251620.jpg`
- [x] `#17` `piggyback-park` (`4:5`, gemini) → `p17_piggyback_park_1795885247961.jpg`
- [x] `#18` `cheek-kiss-selfie` (`4:5`, gemini) → `p18_cheek_kiss_selfie_1795885256276.jpg`
- [x] `#19` `matching-hoodies-cuddle` (`4:5`, gemini) → `p19_matching_hoodies_cuddle_1795885280858.jpg`
- [x] `#20` `railway-platform-hug` (`4:5`, chatgpt) → `p20_railway_platform_hug_1795885287422.jpg`
- [x] `#21` `red-saree-cream-kurta-haveli` (`4:5`, gemini, `couple-b`) → `p21_red_saree_haveli_1795884517323.jpg` *(hero collage panel #2!)*
- [x] `#22` `rajasthani-poshak-safa` (`4:5`, gemini, `couple-b`) → `p22_rajasthani_poshak_safa_1795885392401.jpg`
- [x] `#23` `punjabi-phulkari-couple` (`4:5`, gemini, `couple-b`) → `p23_punjabi_phulkari_couple_1795885423675.jpg`
- [x] `#24` `kerala-kasavu-backwaters` (`4:5`, gemini, `couple-b`) → `p24_kerala_kasavu_backwaters_1795885381991.jpg`
- [x] `#25` `tamil-silk-saree-veshti` (`4:5`, gemini, `couple-b`) → `p25_tamil_silk_saree_veshti_1795885387142.jpg`
- [x] `#26` `bengali-laal-paar-saree` (`4:5`, gemini, `couple-b`) → `p26_bengali_laal_paar_saree_1795885416685.jpg`
- [x] `#41` `90s-bollywood-poster` (`4:5`, chatgpt, `couple-c`) → `p41_90s_bollywood_poster_1795884539874.jpg` *(hero collage panel #3!)*

---

## 3. Pending Sample Images (47 / 74 Still to Generate)

Generate using stand-in references in `assets-src/stand-ins/` (`couple-a.jpg`, `couple-b.jpg`, `couple-c.jpg`, `couple-d.jpg`, plus `couple-a-left.jpg` + `couple-a-right.jpg` for two-photo prompts).

**Save path pattern:** `src/content/posts/couple-photo-prompts/couple-prompt-<id>.jpg`  
**Sizes:** `4:5` → `1080×1350`, `9:16` → `1080×1920` (JPG q≈90).  
**After each accepted image:** inspect visually (faces match stand-in, 2 adults, natural hands, no watermarks/unwanted text, matches prompt) and add `src` + descriptive `alt` (per `PAGE SPEC §8`) to that item in `src/content/posts/couple-photo-prompts/index.mdx`.

### Batch A — Stand-in `couple-a.jpg` (1 remaining of #1–#20)
- [ ] `#15` `morning-back-hug-window` (`4:5`, gemini) — Morning Back Hug at the Window *(1st attempt rejected for extra arm artifact; retry cleanly)*
- *(Optional retry)* `#8` `candlelight-rooftop-dinner` (`4:5`, gemini) — 3 juice glasses instead of 2

### Batch B — Stand-in `couple-b.jpg` (8 remaining of #21–#34)
- [ ] `#27` `marathi-nauvari-pheta` (`4:5`, gemini) — Marathi Nauvari & Pheta on Fort Steps
- [ ] `#28` `pastel-lehenga-sherwani-mandap` (`4:5`, gemini) — Pastel Lehenga & Sherwani in a Garden Mandap
- [ ] `#29` `varmala-moment` (`4:5`, gemini) — Varmala Moment on the Stage
- [ ] `#30` `haldi-candid-laughs` (`4:5`, gemini) — Haldi Ceremony Candid Laughs
- [ ] `#31` `prewedding-fort-ruins` (`4:5`, gemini) — Pre-Wedding Shoot in Old Fort Ruins
- [ ] `#32` `newly-married-mirror` (`4:5`, gemini) — Newly Married Mirror Portrait
- [ ] `#33` `husband-wife-swing` (`4:5`, gemini) — Husband & Wife on an Old Wooden Swing
- [ ] `#34` `sparkler-exit` (`4:5`, chatgpt) — Wedding Night Sparkler Exit

### Batch C — Stand-in `couple-c.jpg` (23 remaining of #35–#58)
- [ ] `#35` `candid-cafe-window` (`4:5`, gemini) — Candid Café Window Seat
- [ ] `#36` `street-food-date` (`4:5`, gemini) — Street Food Date
- [ ] `#37` `morning-chai-terrace` (`4:5`, gemini) — Morning Chai on the Terrace
- [ ] `#38` `scooter-ride-city` (`4:5`, gemini) — Scooter Ride Through the City
- [ ] `#39` `vegetable-market-candid` (`4:5`, gemini) — Vegetable Market Candid
- [ ] `#40` `bookstore-aisle-candid` (`4:5`, gemini) — Bookstore Aisle Candid
- [ ] `#42` `80s-laser-studio` (`4:5`, chatgpt) — 80s Studio Portrait with Laser Background
- [ ] `#43` `1960s-black-white` (`4:5`, gemini) — 1960s Black & White Classic
- [ ] `#44` `old-studio-painted-backdrop` (`4:5`, gemini) — Old Photo Studio Painted Backdrop
- [ ] `#45` `35mm-film-grain` (`4:5`, gemini) — 35mm Film Golden Grain
- [ ] `#46` `70s-retro-scooter` (`4:5`, chatgpt) — 70s Retro Scooter Ride
- [ ] `#47` `mountain-road-car-sunset` (`4:5`, gemini) — Mountain Road Sunset on the Car Bonnet
- [ ] `#48` `neon-rain-night` (`4:5`, gemini) — Neon Rain Night City
- [ ] `#49` `desert-dunes-silhouette` (`4:5`, gemini) — Desert Dunes Silhouette
- [ ] `#50` `train-window-golden-light` (`4:5`, gemini) — Train Window Golden Light
- [ ] `#51` `foggy-forest-lantern` (`4:5`, chatgpt) — Foggy Forest with a Lantern
- [ ] `#52` `cliffside-wind-waves` (`4:5`, gemini) — Cliffside Wind and Waves
- [ ] `#53` `elevator-mirror-selfie` (`9:16`, gemini) — Elevator Mirror Selfie
- [ ] `#54` `golden-hour-grass-selfie` (`4:5`, gemini) — Golden Hour Grass Selfie
- [ ] `#55` `night-drive-car-selfie` (`4:5`, gemini) — Night Drive Car Selfie
- [ ] `#56` `windy-beach-selfie` (`4:5`, gemini) — Windy Beach Selfie
- [ ] `#57` `diwali-selfie-diyas` (`4:5`, gemini) — Diwali Selfie with Diyas
- [ ] `#58` `black-outfits-mirror-selfie` (`9:16`, gemini) — Matching Black Outfits Mirror Selfie

### Batch D — Stand-in `couple-d.jpg` (13 pending: #59–#71)
*(For text prompts `#59–#62`, generate examples using sample names `"Aarav & Meera"`, year `"2026"`, date `"12.02.2020"`, message `"Forever us"`, keeping `[Name 1]` placeholders inside the copyable `prompt:` text!)*
- [ ] `#59` `movie-poster-names` (`4:5`, chatgpt) — Movie Poster with Your Names
- [ ] `#60` `couple-magazine-cover` (`4:5`, chatgpt) — Couple Magazine Cover
- [ ] `#61` `anniversary-date-card` (`4:5`, chatgpt) — Anniversary Date Card
- [ ] `#62` `polaroid-handwritten-note` (`4:5`, chatgpt) — Polaroid with Handwritten Note
- [ ] `#63` `maternity-golden-field` (`4:5`, gemini) — Maternity Gown in a Golden Field
- [ ] `#64` `maternity-saree-studio` (`4:5`, gemini) — Maternity Saree Studio Portrait
- [ ] `#65` `baby-shoes-announcement` (`4:5`, gemini) — Baby Shoes Announcement
- [ ] `#66` `moonlit-couple-wallpaper` (`9:16`, gemini) — Moonlit Night Couple Wallpaper
- [ ] `#67` `minimal-couple-wallpaper` (`9:16`, gemini) — Minimal Couple Wallpaper
- [ ] `#68` `3d-cartoon-couple` (`4:5`, chatgpt) — 3D Animated Cartoon Couple
- [ ] `#69` `anime-cherry-blossom` (`4:5`, chatgpt) — Anime Couple Under Cherry Blossoms
- [ ] `#70` `watercolour-couple` (`4:5`, chatgpt) — Watercolour Couple Illustration
- [ ] `#71` `pencil-sketch-couple` (`4:5`, chatgpt) — Pencil Sketch Couple Portrait

### Batch E — Two-Photo Stand-ins `couple-a-left.jpg` + `couple-a-right.jpg` (2 pending of #72–#74)
- [ ] `#72` `two-photos-park-portrait` (`4:5`, gemini) — Golden Hour Park Portrait from Two Photos
- [ ] `#74` `two-photos-cafe-selfie` (`4:5`, gemini) — Cozy Café Selfie from Two Photos

---

## 4. Hero Collage, Metadata & Final Publish Steps

- [ ] **Regenerate final Hero Collage (`1200×630`):** once `#21` (`red-saree-cream-kurta-haveli`) and `#41` (`90s-bollywood-poster`) exist, update `scripts/make-collage.mjs` back to `#7 + #21 + #41`, run it, inspect `couple-photo-prompts-hero.jpg`, and update `hero.alt` in `index.mdx`.
- [ ] **Optional IPTC AI Tagging:** run `exiftool-vendored` script `scripts/tag-ai-images.mjs` to set `DigitalSourceType = trainedAlgorithmicMedia` on `src/content/posts/couple-photo-prompts/*.jpg`.
- [ ] **Clean draft notes in `index.mdx`:**
  - Remove the temporary `(Draft preview: 7 of 74 sample photos generated so far; remaining 67 pending.)` note from `aiNote` and the intro paragraph.
  - Set `author: "<kishan-author-id>"` and `publishDate` / `updatedDate` to actual publish date.
  - Put back the spec wording once every prompt has a photo: `subhead` → add "a sample photo with every prompt"; `description` → "with a sample photo for each" (keep 120–160 chars); intro → "and every prompt shows the sample photo it made".
- [ ] **Set `draft: false`** in `src/content/posts/couple-photo-prompts/index.mdx` once all 74 images & real author are in place.
- [ ] **Final Verification & Commit:**
  - Run `npm run check`, `npm run build`, `node scripts/check-links.mjs` (0 errors, all 74 images present, `ItemList: 74`, `ImageObject: 12`, projected `dist/` files logged).
  - Run Lighthouse mobile on built `/couple-photo-prompts/`.
  - Commit (`feat(post): couple photo prompts — all images & publish`) and verify `sitemap-0.xml`, `image-sitemap.xml`, `rss.xml`, and Pagefind search.
