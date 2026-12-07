# PAGE SPEC — Aesthetic Photo Prompts (group A50)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 48 prompts, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Project:** `d:\1_programmins\6. MrMatch-SEO` (Astro 7).
> **Research behind this spec:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM data, 6 Dec 2026
> - `SEO-Documents/target-keywords/india/india-target-keywords.csv`: group **A50** (10 keywords, Semrush India)
>
> **Rule #1:** do not invent numbers, tests or claims. Everything on the page must be true on the day it goes live.

---

## 0. Why this page is built this way (read once)

**The SERP is wide open.**
- SBMM label: **"Very easy win"**, KD 22/100.
  - 8 of the 9 page-1 results are weak, and **all of the top 5** are weak.
  - Average DR is 35.6, and that average is pulled up only by Pinterest, Instagram and PromptBase.
- **Demand is rising.**
  - SBMM shows ▲ "Increasing", with 8.1K/mo in India and 9.9K/mo worldwide.
  - Semrush shows 3,600 for the main keyword (81% of peak) and a topic volume of 15,480.
- **SERP features: only the AI Overview and "People also search for".**
  - There is no image pack, no PAA, no video block and no forum block.
  - So the organic blue links plus the AI Overview get every click.
- **The AI Overview** cites Pinterest, promptpin.in (DR 9) and atlabs.ai.
  - It answers with **named mood recipes**, e.g. *"Golden Hour Film: A candid 35mm film portrait in warm golden hour sunlight, soft lens flare, subtle film grain…"*.
  - Our cards copy that pattern on purpose: a clear name + a one-line recipe (palette · light · lens) + the full prompt. That makes them easy to quote.

**The ranking pages are thin or blocked:**

| # | Site | Problem we beat |
|--:|---|---|
| 2 | promptpin.in (DR 9, 5 months old) | Category page has **95 words** of text. Each card links out, so the prompt is not on the page |
| 4 | allaiprompthub.in (DR 0) | Off-topic **homepage**, no H1, and a 403 "Checking your browser" wall |
| 5 | promptplum.com (DR 16) | 86 cards, but a React hydration error, an AdSense stack and a "Premium — remove ads" upsell |
| 6 | aixplore.in (DR 1) | General gallery (not aesthetic) behind a 403 wall |
| 7 | faymas.in | General "10,000+" feed with 5 ad networks (AdPushup, AdSense, Teads, Ezoic, Media.net) |
| 8 | promptbase.com | Marketplace behind a Cloudflare Turnstile check |
| 9 | promptcam.in (DR 0) | 97 cards and 672 words. The best of the weak pages, but it explains nothing |
| 10 | promptpx.com | **109 words** of text |

**Nobody explains *why* a photo looks aesthetic.** Nobody gives a colour/light/lens recipe. Nobody splits the page into girls, boys, Indian looks and scenes, and nobody has a real how-to or a fix table.

**Our edge comes from 9 things:**
1. **All 48 prompts in full on one page.** No click-through to card pages.
2. **A sample photo made with each prompt** (fictional adult stand-ins).
3. **An "aesthetic recipe" line on every card** (`spec` field): palette · light · lens/film. No competitor has this.
4. A short **"What makes a photo look aesthetic?"** box. It is the only real explanation in this SERP and good material for the AI Overview.
5. Sections that match the PASF searches: **girls, boys, Indian/saree, scenes, couple, copy-paste simple edits**.
6. Short face-lock and avoid lines: no skin lightening, no beauty filter, hair kept as it is.
7. A **"write your own" formula + mix-and-match table**, plus (if built) a small **Aesthetic Prompt Builder**. This serves the PASF "Aesthetic Prompt Generator" honestly: it builds text, it is not an AI tool.
8. A fast page: no 403 wall, no popups, no premium upsell.
9. A real author and a true "How we made these".

---

## 1. Keyword map (Semrush India + SERP "People also search for")

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | aesthetic prompt | 3,600 | 14 | 81% | seoTitle, first sentence, meta description, H2 "How to Write Your Own Aesthetic Prompt", FAQ #1 |
| Core | aesthetic photo prompt | 2,400 | 17 | 94% | H1, slug, intro (last line), alt-text pattern |
| Core | prompt for aesthetic photo | 390 | 14 | 74% | FAQ #1 answer (once) |
| Core (falling) | aesthetic prompt for gemini | 3,600 | 16 | 31% (SBMM ▼) | H1 ("Gemini"), H2 "How to Use These Prompts in Gemini" body, FAQ #3. **Do not build the page around it.** |
| Core (rising) | aesthetic prompt for chatgpt / aesthetic photo prompts for chat gpt | 1,000 / 480 | 20 / 12 | 87% / 46% | H1 ("ChatGPT"), H2 "Using These Prompts in ChatGPT" body, FAQ #3 |
| Core | aesthetic ai prompts | 720 | 22 | 58% | Intro (once) |
| Section | aesthetic prompts for instagram (+ PASF "…for girl", "…for boy") | 390 | 12 | 85% | H2 "Aesthetic Prompts for Girls (Instagram Ready)", "Best for:" tips, FAQ #5 |
| Section | aesthetic prompt girl (PASF) | — | — | — | H2 girls |
| Section | aesthetic prompts for instagram boy / aesthetic prompt for gemini men (PASF) | — | — | — | H2 "Aesthetic Prompts for Boys & Men" |
| Section | aesthetic prompt for gemini girl in saree instagram (PASF) | — | — | — | H2 "Indian Aesthetic: Saree, Kurta & Festive Looks", FAQ #6 |
| Section | aesthetic prompt seen (PASF; people mean "scene") | — | — | — | H2 "Aesthetic Scene Prompts…" + its intro line |
| Section | aesthetic prompt for gemini couple (PASF) | — | — | — | H2 "Dreamy Couple Photo Prompts" (intro) |
| Section | aesthetic prompt copy and paste (PASF) | — | — | — | H1 "(Copy-Paste)", H2 "Simple Copy-Paste Edits…" |
| Section | aesthetic prompt generator (PASF) | — | — | — | The builder/mix table inside "How to Write Your Own Aesthetic Prompt". **Never call it an AI generator.** |
| Natural use | stylish prompt / stylish photo prompt | 1,900 / 1,000 | 16 / 22 | 51% / 89% | Intro (once) and the boys intro (once). The men post already uses "stylish photo prompt" in one H2, so no H2 here |

**Do NOT target on this page** (each has, or will have, its own post; link only when it is live):
- `ghibli art prompt` and any studio-name style: excluded completely (see `15. oil painting prompt`).
- `saree prompt for gemini` → the live saree post. Here we keep only 2 saree looks.
- `couple prompt` → the live couple post. Only 4 couple prompts here.
- `hairstyle prompt` → `8. chatgpt hairstyle prompt male`. **No prompt on this page changes hair.**
- `best prompt for gemini photo` (PASF, broad) → the future A55 editing pillar.

---

## 2. URL, meta, frontmatter

```yaml
title: "48 Aesthetic Photo Prompts for Gemini & ChatGPT (Copy-Paste)"   # H1, 60 chars
seoTitle: "Aesthetic Prompt: 48 Photo Prompts for Gemini & ChatGPT"        # <title>, 55 chars
subhead: "48 free prompts · a sample photo and a colour-light-lens recipe with each · your face stays the same"
aiNote: "All sample photos on this page are AI-generated with fictional adults. No real person's photo was used."
faqTitle: "Aesthetic Prompt FAQs"
description: "Copy-paste aesthetic prompts with a sample photo for each: golden hour, film, girls, boys, saree, rain, travel and night city. For Gemini & ChatGPT."
slug: "aesthetic-photo-prompts"        # URL: https://photopromptideas.com/aesthetic-photo-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "styles"                     # existing category; no new category needed
occasions: []                          # no occasion fits; don't force one
countries: ["in", "global"]
keywordIds: ["A50"]
mainKeyword: "aesthetic prompt"
supportingKeywords:
  - "aesthetic photo prompt"
  - "aesthetic prompt for gemini"
  - "aesthetic prompt for chatgpt"
  - "aesthetic ai prompts"
  - "aesthetic prompts for instagram"
  - "prompt for aesthetic photo"
  - "stylish prompt"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"            # only after the owner confirms (REVIEW_LOG row author-karan)
hero:
  src: "./aesthetic-prompt-hero.jpg"
  alt: "Three aesthetic AI photos: a golden-hour walk in a wheat field, a cotton saree at a lotus pond, a moody single-bulb portrait"
ogImage: "./aesthetic-prompt-hero.jpg"
featured: false
trending: false                        # never true: "trending" is a claim we can't prove
draft: true                            # false only in execution Phase 6
```

**Rules:**
- The `description` must be 120–160 characters. The one above is 148.
- **Count rule:** "48" appears in the title, seoTitle and subhead **only if** 48 prompts with accepted images are published. If fewer are ready, use the real number everywhere and raise it in a later update.

**Hero image:** `aesthetic-prompt-hero.jpg`, 1200×630.
- A triptych of 3 accepted results: #1 (wheat field), #16 (lotus pond saree) and #11 (single-bulb portrait).
- Use the same 3-panel layout as `scripts/make-collage.mjs` (1200×630, three 396×630 panels, 6 px gaps). That script is hard-coded to the couple post; execution Phase 3.3 explains how to reuse it.
- No text in the image.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as the layout renders it; see execution Phase 0 about noindex hubs)
H1 + subhead + LastUpdated + author byline + aiNote
Intro (~125 words)
Quick start (3 steps) + tip line
KeyTakeaways box: "What Makes a Photo Look Aesthetic?"  (renders as an H2)
Photo checklist (5 bullets)
Jump-to chips (10 sections + Builder + Fix + FAQ)
[Ad 1]
H2 Golden Hour & Film Look Prompts (5)                         section: golden-hour
H2 Aesthetic Prompts for Girls (Instagram Ready) (5)           section: girls
H2 Aesthetic Prompts for Boys & Men (5)                        section: boys
[Ad 2]
H2 Indian Aesthetic: Saree, Kurta & Festive Looks (5)          section: indian
H2 Cosy Indoor Prompts: Books, Music & Rainy Days (5)          section: indoor
H2 Aesthetic Scene Prompts: Beach, Hills, Tea Gardens & City Nights (5)   section: scene
[Ad 3]
H2 Mirror Selfie & Candid Phone-Photo Prompts (5)              section: candid
H2 Vintage Film & Black-and-White Prompts (5)                  section: vintage
H2 Dreamy Couple Photo Prompts (4)                             section: couple
H2 Simple Copy-Paste Edits for Your Own Photo (4)              section: simple
[Ad 4]
H2 How to Write Your Own Aesthetic Prompt (formula + mix table + builder + 2 copy boxes)
H2 How to Use These Prompts in Gemini (5 steps)
H2 Using These Prompts in ChatGPT
H2 Face or Colours Look Wrong? Fixes That Work (table)
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (layout renders it, title "Aesthetic Prompt FAQs")
Author box · Share bar · Related posts
```

**Heading check (G6):**
- There are 17 H2s including the KeyTakeaways box. The phrase "aesthetic prompt(s)" is in 4 of them: Girls, Boys, Scene and "How to Write…". That is under 1 in 3.
- Don't add it to more H2s.

**Ads:**
- `AdSlot` renders nothing until AdSense passes Gate 5 of `04_PUBLISH_GATE.md`. Keep the 4 slots at the marked places only.
- Never put a slot between a prompt and its Copy button.

---

## 4. Copy above the prompts (exact text, small edits allowed)

### Subhead (frontmatter `subhead`)
`48 free prompts · a sample photo and a colour-light-lens recipe with each · your face stays the same`

### Intro (~125 words)
> This page has 48 **aesthetic prompts** for Google Gemini and ChatGPT. Each one shows the sample photo it made and a one-line recipe: the colours, the light and the camera feel. Upload one clear photo of yourself, copy a prompt and paste it. The AI keeps your face and changes the mood around you. You'll find golden-hour and film looks, soft styles for girls, muted stylish looks for boys, saree and kurta moods, cosy indoor scenes, travel scenes, mirror selfies, vintage film and a few couple ideas. Every prompt starts with a short line that keeps your face, skin tone and hair the same, and ends with a short avoid line. Want a mood that isn't here? Use the recipe under any card to write your own **aesthetic photo prompt**.

(The word "aesthetic ai prompts" can replace "aesthetic prompts" in the first sentence if it reads naturally. Use it only once.)

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Pick a mood and copy its prompt.** Tap *Copy prompt* under any sample photo you like.
2. **Upload one clear photo.** Open Gemini or ChatGPT and attach a sharp, well-lit photo of only you.
3. **Paste, send and save.** If your face or the colours drift, reply with a fix from the table further down.

Tip line under the steps:
`Tip: if one tool changes your face, paste the same prompt into the other one. Results change from run to run.`

### KeyTakeaways (title "What Makes a Photo Look Aesthetic?")
- **A small colour palette.** Two or three soft colours repeat through the photo, for example cream, gold and olive.
- **Soft light with a direction.** Golden hour, window light or warm lamps, not flat overhead light.
- **A camera feel.** Film grain, a 35mm or 85mm lens look, or a gently blurred background.
- **A calm frame.** One clear subject, simple props and some empty space.

Line under the box: `Every card below lists its recipe in this order: palette · light · lens.`

### Photo checklist (`Checklist`, title "Which photo works best?")
- Your face is sharp, well lit and facing the camera or slightly turned.
- Only you in the photo. For the couple prompts, use one photo of each person.
- No sunglasses, mask, heavy filter or beauty mode.
- Your hair already looks the way you want: these prompts keep your hair as it is.
- A recent photo, so the result looks like you today.

### Jump-to chips (`ChipNav`)
`Golden Hour · Girls · Boys · Indian · Indoor · Scenes · Mirror & Candid · Vintage · Couple · Simple Edits · Write Your Own · Fix Face · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

The prompts below use tokens to keep this spec short. **On the live page every prompt must contain the full text.** No token may remain in the built site (`check-content.mjs` already fails on `[LOCK…]` / `[NEG…]`).

These tokens are **short on purpose** (≤ 18 words), so that no 25-word block repeats more than 3 times on the page (MUST G5, planned check C2). The old `LOCKM`/`LOCKW` lines are 30+ words, so **do not use them here**.

| Token | Expand to (exactly) | Words |
|---|---|--:|
| `[LOCKS]` | `Keep my face, age, skin tone, hair and body shape exactly as in my photo.` | 15 |
| `[NEGS]` | `Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.` | 14 |
| `[LOCK2P]` (couple, 2 uploads) | `Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.` | 18 |
| `[NEGG]` (2+ people) | `Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.` | 16 |

**Writing rule that keeps G5 green:**
- The first 8 words after a lock token must not be the same in more than 3 prompts.
- The last 8 words before "Aspect ratio" must not be the same in more than 3 prompts.
- The prompts below already follow this. If you rewrite one, keep its opening and ending unique.

**No "watermark" in the avoid lines.** `05_IMAGES_AND_AI_RULES.md` §5.4: if a sample shows the Gemini ✦ mark, the shown prompt must not ask to avoid a watermark.

---

## 6. The 48 prompts

**Card format** (one `gallery` item per prompt):
- `title`: the H3 text
- `id`: the anchor
- `section`: the section key
- `uploads`: 1 (2 for the couple section)
- `aspect`
- `model`: **the tool that made the accepted sample image**, not a guess. The model below is only a suggestion of which tool to try first.
- `spec`: the recipe line, max 220 characters
- `prompt`: with the tokens expanded
- `tip`: it **starts with** `Best for: …`
- `src` / `alt`: see §8

Each section starts with its 1–2 sentence intro, then `<PromptGrid section="…" ads={false} />`.

---

### 6.1 `golden-hour`: H2 "Golden Hour & Film Look Prompts"
Intro: `Low warm sun and a little film grain are the base of most aesthetic photos. These five give you that look without any filter app.`

**1. Golden Hour Walk in a Wheat Field**: `golden-hour-wheat-field` · 4:5 · gemini
Spec: `Warm gold & cream · low sun behind, soft lens flare · 35mm film grain`
> [LOCKS] Photograph me walking slowly through a tall wheat field at golden hour, looking back over my shoulder with a relaxed smile. Cream linen shirt with the sleeves rolled up. The low sun sits behind me, warm rim light on my hair and a soft lens flare. Shot on 35mm film, gentle grain, shallow depth of field, faded warm colours. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "mustard field" instead of "wheat field" for a Punjab winter look.`

**2. Sheer Curtain Window Light**: `sheer-curtain-window-light` · 4:5 · gemini
Spec: `Peach & white · late-afternoon window light through sheer curtains · 50mm, soft edges`
> [LOCKS] Show me sitting near a tall window with white sheer curtains moving slightly, late-afternoon sun coming through and making soft patterned light on my face and shoulders. Plain white cotton top, calm expression, eyes looking just past the camera. Soft peach tones, creamy highlights, 50mm lens, a whisper of film grain. Aspect ratio 4:5. [NEGS]

Tip: `Best for: profile photo. Add "a small potted plant on the sill" for detail.`

**3. Backlit Tall Grass at Sunset**: `backlit-tall-grass-sunset` · 4:5 · gemini
Spec: `Amber & dusty rose · sun behind the grass, glowing edges · 85mm, dreamy haze`
> [LOCKS] Frame me standing in waist-high wild grass at sunset, the sun low behind me so every grass tip glows amber. Soft knit sweater, hands brushing the grass, eyes closed with a peaceful smile. Warm haze over the whole frame, dusty rose sky, 85mm lens, dreamy background blur, true skin texture. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Ask for "eyes open, looking at the camera" if you prefer.`

**4. Instant-Film Look on a Garden Swing**: `instant-film-garden-swing` · 1:1 · chatgpt
Spec: `Faded teal & warm yellow · bright afternoon sun through leaves · instant-film colours, light vignette`
> [LOCKS] Make a square instant-film style photo of me sitting on an old wooden garden swing, laughing and looking down, sunlight falling through the leaves above. Faded teal greens, warm yellow highlights, slightly soft focus and a light vignette, like a picture from a family album. Simple white kurta or shirt. Aspect ratio 1:1. [NEGS]

Tip: `Best for: Instagram grid. Square photos look neat when you post several in a row.`

**5. Golden Hour Close-Up with Lens Flare**: `golden-hour-closeup-flare` · 4:5 · gemini
Spec: `Honey gold · sun just above the horizon, flare across the frame · 85mm at f/1.8`
> [LOCKS] Capture a close-up portrait of me at golden hour, sun just above the horizon behind my right shoulder, a soft streak of lens flare crossing the frame. Hair lightly backlit, warm honey tones on my cheeks, eyes looking into the camera with a calm half-smile. 85mm lens at f/1.8, creamy background blur, real skin texture. Aspect ratio 4:5. [NEGS]

Tip: `Best for: DP. A close face crop fits the round profile circle well.`

---

### 6.2 `girls`: H2 "Aesthetic Prompts for Girls (Instagram Ready)"
Intro: `Soft, clean looks for girls' Instagram posts: pastels, flowers, minimal beige and easy street style. Each one keeps your real face and skin tone.`

**6. Pastel Flower Market Morning**: `pastel-flower-market` · 4:5 · gemini
Spec: `Blush pink & mint · open shade · 50mm, soft pastel grade`
> [LOCKS] Picture me at a morning flower market holding a bunch of pink roses and white baby's breath, smiling down at the flowers. Blush pink kurti, hair loose as in my photo. Open shade, soft even light, buckets of flowers in pastel colours softly blurred behind me. Clean pastel colour grade, 50mm lens, natural skin with visible texture. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "marigolds and jasmine" for a desi flower market.`

**7. Minimal Beige Wall Portrait**: `minimal-beige-wall-portrait` · 4:5 · gemini
Spec: `Beige, ivory & gold · large soft window light from the left · 85mm, clean minimal`
> [LOCKS] Create a clean, minimal portrait of me against a warm beige wall, wearing an ivory blouse and small gold hoops, one hand lightly touching my collar. Large soft window light from the left, a gentle shadow on the wall, nothing else in the frame. Calm, confident expression. Neutral beige and ivory palette, 85mm lens, sharp eyes. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a polished DP. Replace "gold hoops" with "pearl studs".`

**8. Lavender Sunset Street Style**: `lavender-sunset-street-style` · 4:5 · gemini
Spec: `Lavender & peach · just after sunset, first street lights · 35mm street style`
> [LOCKS] Turn this into a street-style photo of me crossing a quiet tree-lined road just after sunset, mid-step, holding a small tote bag and glancing sideways. Oversized lavender shirt over a white top, loose blue jeans and white sneakers. Lavender and peach sky, the first warm street lights turning on. 35mm lens, slight motion, soft contrast. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Change "lavender" to "sage green" to match your feed.`

**9. Sunflower Field in a Yellow Sundress**: `sunflower-field-yellow-dress` · 4:5 · gemini
Spec: `Sunny yellow & sky blue · bright late-morning sun · 35mm, light and airy`
> [LOCKS] Place me in a sunflower field wearing a flowy yellow sundress with short sleeves, holding a straw hat by my side, tall sunflowers all around. Bright late-morning sun, clear blue sky, an airy and fresh feel. Natural pose, small laugh, looking slightly off-camera. 35mm lens, light airy edit, real skin texture. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "white cotton dress" if yellow is not your colour.`

**10. Pink Bougainvillea Bokeh Close-Up**: `pink-bougainvillea-bokeh` · 4:5 · gemini
Spec: `Rose pink & cream · soft front light · 85mm wide open, heavy bokeh`
> [LOCKS] Frame a close-up of me with pink bougainvillea flowers in the foreground, out of focus, so they make a pink haze across the lower part of the photo. I look into the camera with a gentle smile, small silver earrings. Soft front light, cream background, dreamy rose tones, 85mm lens wide open. Aspect ratio 4:5. [NEGS]

Tip: `Best for: DP. Flowers close to the lens make the photo dreamy without any filter.`

---

### 6.3 `boys`: H2 "Aesthetic Prompts for Boys & Men"
Intro: `Aesthetic doesn't have to mean pastel. These stylish looks for boys use muted colours, film grain and clean framing that suit a guy's Instagram feed.`

**11. Moody Portrait Under a Single Bulb**: `moody-single-bulb-portrait` · 4:5 · gemini
Spec: `Charcoal & warm amber · one bare bulb above · 50mm, deep shadows`
> [LOCKS] Make a moody portrait of me in a plain black tee under a single warm bulb hanging from the ceiling, the rest of the room in soft darkness. Looking slightly down and to the side, calm and thoughtful. Warm amber light on my face, charcoal shadows, fine film grain, 50mm lens. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Ask for "black and white" if you want it even moodier.`

**12. Old-Money Linen on Stone Steps**: `old-money-linen-stone-steps` · 4:5 · gemini
Spec: `Beige, white & olive · soft afternoon sun · 50mm, clean classic`
> [LOCKS] Show me sitting on wide old stone steps in a relaxed beige linen shirt with the top button open, white trousers and brown loafers, a light olive cardigan over my shoulders. Soft afternoon sun, an old heritage building and green trees behind me. Calm, classic pose with forearms on my knees. Quiet colours, 50mm lens. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "heritage haveli steps" for an Indian setting.`

**13. Underpass Tunnel Lights at Night**: `underpass-tunnel-lights` · 4:5 · gemini
Spec: `Cool white & teal · rows of tunnel lights · 35mm, symmetrical night`
> [LOCKS] Picture me standing in the middle of a long pedestrian underpass at night, rows of cool white ceiling lights leading to a vanishing point behind me, teal-tinted tiled walls. Dark bomber jacket, hands in pockets, steady look at the camera. Symmetrical frame, light haze, rich shadows, 35mm lens, no signs or graffiti. Aspect ratio 4:5. [NEGS]

Tip: `Best for: story or reel cover. Strong lines make a simple outfit look sharp.`

**14. Old Bicycle by a Lake at Dawn**: `old-bicycle-lake-dawn` · 4:5 · gemini
Spec: `Misty blue & soft gold · dawn light over water · 35mm film, quiet`
> [LOCKS] Show me standing beside an old black bicycle on a lakeside path at dawn, one hand on the handlebar, light mist over the water and hills behind. Grey hoodie and light trousers, looking out at the lake. Soft gold light breaking through the blue mist, calm and nostalgic mood, 35mm film grain. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "Nainital lake" or "Ooty lake" for a named place.`

**15. Film-Camera Street Portrait**: `film-camera-street-portrait` · 4:5 · chatgpt
Spec: `Warm brown & cream · late-afternoon side light · 35mm film, soft light leak`
> [LOCKS] Make a 35mm film photo of me leaning against an old painted wall in a quiet lane, holding a vintage film camera at chest height, half-smiling. Brown corduroy overshirt over a cream tee. Late-afternoon sun from the side, a soft warm light leak at the edge of the frame, gentle grain, slightly faded blacks. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Write "blue painted wall" for a Jodhpur-style look.`

---

### 6.4 `indian`: H2 "Indian Aesthetic: Saree, Kurta & Festive Looks"
Intro: `Desi aesthetic looks with soft light and real fabrics, for girls and boys. For 40 saree looks with drape details, see our saree prompts post.` (Link "saree prompts post" to `/saree-ai-photo-prompts/`.)

**16. Cotton Saree at a Lotus Pond**: `cotton-saree-lotus-pond` · 4:5 · gemini
Spec: `Off-white & lotus pink · soft morning light · 50mm, calm temple-town mood`
> [LOCKS] Picture me sitting on the stone steps of a lotus pond early in the morning, in a simple off-white handloom cotton saree with a thin pink border and small gold jhumkas. Soft morning light, pink lotus flowers and green pads on the water, a calm temple-town feel. Gentle smile, 50mm lens, soft warm tones. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Swap "off-white" for "mustard yellow" for a festive feel.`

**17. Chikankari Kurta Under a Neem Tree**: `chikankari-kurta-neem-tree` · 4:5 · gemini
Spec: `White & leaf green · dappled shade · 50mm, airy summer`
> [LOCKS] Show me in a white chikankari kurta with a light pastel dupatta, standing under a big neem tree in a quiet courtyard, dappled sunlight falling through the leaves onto my face and clothes. Relaxed pose, holding the dupatta edge, soft smile. Airy whites and fresh greens, 50mm lens, natural texture. Aspect ratio 4:5. [NEGS]

Tip: `Best for: summer post. For men, write "white chikankari kurta and churidar, no dupatta".`

**18. Marigold Strings in Warm Bokeh**: `marigold-strings-warm-bokeh` · 4:5 · gemini
Spec: `Marigold orange & deep red · warm string lights · 85mm, festive bokeh`
> [LOCKS] Frame me between hanging strings of orange marigold flowers at a festive doorway, warm string lights glowing into soft bokeh behind me. Deep red outfit with simple gold jewellery, looking at the camera with a soft smile. Rich warm festive colours, 85mm lens, shallow depth of field. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Diwali, Navratri or wedding-season DP. Change "deep red" to "emerald green".`

**19. Stepwell Steps in Soft Light**: `stepwell-steps-soft-light` · 4:5 · gemini
Spec: `Sandstone beige & soft blue shadows · indirect midday light · 35mm, geometric`
> [LOCKS] Place me sitting halfway down the carved sandstone steps of an ancient stepwell, the repeating geometric steps rising around me, soft indirect light and cool blue shadows. Rust-orange kurta set, looking up towards the camera with a calm expression. Warm beige stone, symmetrical frame, 35mm lens, crisp detail. Aspect ratio 4:5. [NEGS]

Tip: `Best for: travel post. Write "Chand Baori stepwell" or "Rani ki Vav" for a named place.`

**20. Monsoon Chai on a Verandah**: `monsoon-chai-verandah` · 4:5 · gemini
Spec: `Grey-green & warm yellow · rainy daylight · 50mm, cosy and misty`
> [LOCKS] Show me on an old verandah during heavy monsoon rain, holding a small glass of cutting chai, wearing a mustard yellow kurta and watching the rain with a calm smile. Rain falling from the roof edge in front of me, a wet green garden behind. Soft grey daylight with warm skin tones, 50mm lens, slightly misty. Aspect ratio 4:5. [NEGS]

Tip: `Best for: rainy-day story. Works for men and women without changes.`

---

### 6.5 `indoor`: H2 "Cosy Indoor Prompts: Books, Music & Rainy Days"
Intro: `Indoor aesthetic is about warm light, a few tidy props and a calm pose. Use these when it's too hot, too cold or too rainy to go out.`

**21. Pottery Wheel Workshop**: `pottery-wheel-workshop` · 4:5 · gemini
Spec: `Clay brown & cream · soft window light · 35mm, hands-on and warm`
> [LOCKS] Show me at a pottery wheel in a small sunlit workshop, shaping a clay bowl with both hands, a few light clay marks on my apron. Shelves of handmade pots behind me, soft window light from the side, focused half-smile. Clay brown and cream palette, 35mm lens, fine grain, natural hands with five fingers. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post that feels like a hobby, not a pose.`

**22. Record Player Corner with a Warm Lamp**: `record-player-warm-lamp` · 4:5 · chatgpt
Spec: `Walnut brown & amber · warm table lamp · 50mm, evening calm`
> [LOCKS] Picture me sitting on the floor beside a wooden record player in a cosy corner, holding a vinyl record sleeve with an abstract cover and no words. Warm table lamp, a few plants and a rug around me, relaxed smile looking at the record. Walnut brown and amber tones, 50mm lens, soft evening light. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a music-lover post. Write "headphones around my neck" for a modern version.`

**23. Journaling at a Desk at Night**: `journaling-desk-night` · 4:5 · gemini
Spec: `Amber & cream · desk lamp + fairy lights · 35mm, cosy night`
> [LOCKS] Create a cosy night photo of me writing in a notebook at a wooden study desk, a warm desk lamp on, fairy lights on the wall, a cup of tea and a small plant beside me. Looking down at the page with a small smile, no readable writing on the page. Amber and cream tones, soft shadows, 35mm lens, light grain. Aspect ratio 4:5. [NEGS]

Tip: `Best for: study-aesthetic post.`

**24. Rainy Window Seat with a Blanket**: `rainy-window-seat-blanket` · 4:5 · gemini
Spec: `Cool blue-grey & warm cream · rainy daylight through glass · 50mm, soft`
> [LOCKS] Show me curled up on a cushioned window seat with a cream blanket over my legs, holding a mug, raindrops running down the glass beside me and a grey sky outside. Calm, dreamy expression watching the rain. Cool blue-grey window light with warm cream tones inside, 50mm lens, soft focus edges. Aspect ratio 4:5. [NEGS]

Tip: `Best for: monsoon story.`

**25. Plant-Filled Sunroom**: `plant-filled-sunroom` · 4:5 · gemini
Spec: `Leafy green & white · bright soft daylight · 35mm, fresh`
> [LOCKS] Place me in a bright sunroom full of indoor plants, sitting on a rattan chair and holding a small watering can, in light white clothes. Soft daylight from big windows, leafy shadows on the wall, a fresh green and white palette, relaxed smile. 35mm lens, airy edit, natural skin. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Add "a cat sleeping on the windowsill" for a cute detail.`

---

### 6.6 `scene`: H2 "Aesthetic Scene Prompts: Beach, Hills, Tea Gardens & City Nights"
Intro: `Looking for an aesthetic scene (some people type "aesthetic prompt seen")? These five are about the place and the mood around you. You stay small in the frame.`

**26. Shoreline Walk at Blue Hour**: `shoreline-walk-blue-hour` · 4:5 · gemini
Spec: `Dusty blue & soft pink · blue hour · 35mm, calm`
> [LOCKS] Show me walking barefoot along the edge of the sea at blue hour, holding my sandals, small waves around my feet. Light linen clothes moving in the wind. Dusty blue sky with a soft pink line on the horizon, wet sand reflecting the sky, calm and peaceful mood. 35mm lens, soft grain. Aspect ratio 4:5. [NEGS]

Tip: `Best for: travel post. Write "Goa beach with palm trees" for a local look.`

**27. Pine Road in Fog with Roadside Tea**: `pine-road-fog-tea` · 4:5 · gemini
Spec: `Foggy green & grey · overcast mist · 50mm, moody`
> [LOCKS] Picture me standing on a winding hill road lined with tall pine trees, thick morning fog, wearing a warm jacket and a woollen scarf, both hands around a cup of tea from a roadside stall. Soft grey light, muted greens, quiet and moody. 50mm lens, gentle depth, natural skin. Aspect ratio 4:5. [NEGS]

Tip: `Best for: winter trip post. Add "snow on the trees" for a snowy version.`

**28. City Lights from a Bridge at Night**: `city-bridge-night-bokeh` · 4:5 · gemini
Spec: `Deep blue & warm gold · city lights · 85mm wide open, night bokeh`
> [LOCKS] Show me leaning on the railing of a bridge at night, city lights glowing into soft golden bokeh behind me. Dark denim jacket, calm look towards the camera. Deep blue night tones with warm golden highlights on my face, 85mm lens wide open, sharp eyes. Aspect ratio 4:5. [NEGS]

Tip: `Best for: DP. The dark background makes your face stand out in a small circle.`

**29. Tea Garden Rows in Morning Mist**: `tea-garden-morning-mist` · 4:5 · gemini
Spec: `Fresh green & pale grey · misty morning · 35mm, layered hills`
> [LOCKS] Place me on a narrow path between neat rows of tea bushes on a hillside, morning mist drifting over the layered green hills behind me. Light cardigan, a woven basket on my arm, looking out at the view. Fresh greens and pale grey mist, soft light, 35mm lens, me small in the lower third. Aspect ratio 4:5. [NEGS]

Tip: `Best for: travel post. Write "Munnar" or "Darjeeling" for a named place.`

**30. Snowy Lane with Warm Window Lights**: `snowy-lane-warm-windows` · 4:5 · gemini
Spec: `Snow white & warm amber · evening snowfall · 50mm, cosy`
> [LOCKS] Place me on a quiet snowy lane in a hill town in the evening, light snow falling, warm yellow light from wooden house windows behind me. Long woollen coat, a knit cap held in my hand, cheeks lightly pink from the cold. Soft snowflakes in front of the lens, white and amber palette, 50mm lens. Aspect ratio 4:5. [NEGS]

Tip: `Best for: winter post. Write "Manali" or "Gulmarg" for a named place.`

---

### 6.7 `candid`: H2 "Mirror Selfie & Candid Phone-Photo Prompts"
Intro: `Phone-style photos look natural on Instagram. The prompts already ask for a plain phone with no logo.`

**31. Clean Mirror Selfie in a Bright Room**: `mirror-selfie-bright-room` · 4:5 · gemini
Spec: `White & warm wood · soft daylight · phone-camera look`
> [LOCKS] Recreate me taking a mirror selfie in a bright, tidy room, phone at chest height so my whole face stays visible. Plain phone case with no logo. Oversized white shirt and light jeans. Soft daylight, a plant and wooden furniture in the reflection, natural phone-camera colours. Aspect ratio 4:5. [NEGS]

Tip: `Best for: outfit post. Add "full-length mirror with a wooden frame" for a full outfit shot.`

**32. Reflection in a Shop Window**: `shop-window-reflection` · 4:5 · gemini
Spec: `Mixed street colours & soft reflections · overcast daylight · 35mm, layered`
> [LOCKS] Capture me from the side looking into a shop window on a quiet street, my reflection showing faintly in the glass over soft blurred street colours. Simple beige trench coat, relaxed expression. Overcast daylight, layered reflections, nothing readable on the glass or behind it. 35mm lens, gentle contrast. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post with a "street photographer" feel.`

**33. Candid Laugh on a Market Street**: `candid-laugh-market-street` · 4:5 · gemini
Spec: `Natural daylight colours · bright day · phone photo, slight motion`
> [LOCKS] Make it look like a friend took a candid phone photo of me laughing while walking past a row of small market stalls, looking away from the camera, one hand holding my bag strap. Bright daylight, natural colours, slight motion blur on the background, everyday casual outfit. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a "photo dump" post.`

**34. Low-Angle Shot Against the Sky**: `low-angle-shot-sky` · 4:5 · gemini
Spec: `Sky blue & cloud white · bright sun · wide phone lens, low angle`
> [LOCKS] Shoot me from a very low angle, as if the phone is on the ground, while I stand against a bright blue sky with big white clouds, looking down at the camera with a playful smile. Casual summer clothes, slight wide-angle phone lens look, crisp clean colours. Aspect ratio 4:5. [NEGS]

Tip: `Best for: reel cover. Easy and eye-catching.`

**35. One-Day Photo Dump Grid**: `one-day-photo-dump-grid` · 1:1 · chatgpt
Spec: `Warm natural colours · morning to sunset · 2×2 phone-photo grid`
> [LOCKS] Create a 2×2 grid of four phone photos from one relaxed day, same person and outfit in every frame: me sipping tea by a window, me walking on a leafy street, me laughing at a street-food stall, me on a balcony at sunset. Thin white gaps between the photos, candid phone-camera look, warm natural colours. Aspect ratio 1:1. [NEGS]

Tip: `Best for: carousel cover. Cut the grid into four if you want separate photos.`

---

### 6.8 `vintage`: H2 "Vintage Film & Black-and-White Prompts"
Intro: `Old-camera looks add a story to a simple photo. Pick a decade or a film style and keep the first line of the prompt so your face stays yours.`

**36. Disposable-Camera Day Out**: `disposable-camera-day-out` · 4:5 · chatgpt
Spec: `Punchy greens & warm skin · daylight with direct flash · disposable-camera look`
> [LOCKS] Recreate me as a disposable-camera photo taken on a day out at a park, direct flash even in daylight, slightly crooked framing, punchy greens, warm skin and soft corners. Holding an ice cream cone, mid-laugh, casual tee. Light grain, a little overexposed. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram story. Change "park" to "beach" or "fair".`

**37. 1970s Living-Room Film Portrait**: `seventies-living-room-film` · 4:5 · chatgpt
Spec: `Mustard, rust & brown · soft daylight · 70s film stock, strong grain`
> [LOCKS] Make a 1970s film portrait of me sitting in an armchair with an orange-and-brown patterned cushion, wooden wall panels behind me, wearing a rust-coloured shirt with a wide collar. Soft daylight, warm mustard and brown tones, strong film grain, slightly faded blacks, the feel of an old family photograph. Aspect ratio 4:5. [NEGS]

Tip: `Best for: retro post. Change "rust shirt" to "printed kurta" for a desi 70s feel.`

**38. Black-and-White Street Candid in the Rain**: `bw-street-candid-rain` · 4:5 · gemini
Spec: `Black, white & silver greys · rainy overcast light · 35mm documentary`
> [LOCKS] Turn this into a black-and-white street photograph of me crossing a wet road in light rain under a plain black umbrella, reflections shining on the road. Taken from across the street like documentary photography, natural mid-step pose. Rich silver greys, deep blacks, visible grain, 35mm lens. Aspect ratio 4:5. [NEGS]

Tip: `Best for: Instagram post. Black and white hides messy colours in the background.`

**39. Sepia Portrait in a Palace Window**: `sepia-palace-window` · 4:5 · gemini
Spec: `Sepia brown & cream · window light in a carved frame · old studio-plate look`
> [LOCKS] Make a sepia-toned portrait of me seated inside a carved stone palace window, soft light falling on my face, in a simple traditional outfit. Calm, dignified expression, hands resting on my lap. Warm sepia browns and creams, slight fading at the edges, fine texture like an early 1900s photograph. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a heritage-trip post. Write "jharokha window" for a Rajasthan feel.`

**40. Super 8 Home-Movie Frame in a Garden**: `super8-garden-frame` · 4:5 · chatgpt
Spec: `Faded green & warm orange · hazy afternoon · Super 8 film frame, soft focus`
> [LOCKS] Make this look like a single frame from a Super 8 home movie: me in a sunny garden turning towards the camera mid-laugh, hazy afternoon light, faded greens and warm orange highlights, soft focus, gentle flicker and dust specks. Simple summer clothes, natural pose. Aspect ratio 4:5. [NEGS]

Tip: `Best for: reel cover. Pairs well with a nostalgic song.`

---

### 6.9 `couple`: H2 "Dreamy Couple Photo Prompts"
Intro: `A soft, aesthetic mood for two. Upload one clear photo of each person. For 74 more couple ideas, see our couple photo prompts post.` (Link to `/couple-photo-prompts/`.)

All four use `uploads: 2`, `[LOCK2P]` and `[NEGG]`. Only fictional adult couples (25+). Nothing suggestive.

**41. Pink Trumpet-Tree Avenue**: `pink-trumpet-tree-avenue` · 4:5 · gemini
Spec: `Blossom pink & fresh green · soft spring morning · 50mm, petals in the air`
> [LOCK2P] Show the two of us walking hand in hand down an avenue lined with pink trumpet trees in full bloom, fallen petals on the road and a few drifting in the air. Light pastel casual clothes, both smiling at each other. Soft spring morning light, blossom pink and fresh green palette, 50mm lens. Aspect ratio 4:5. [NEGG]

Tip: `Best for: couple post in March or April, when these trees flower in many Indian cities.`

**42. Back to Back on a Jetty at Sunset**: `back-to-back-jetty-sunset` · 4:5 · gemini
Spec: `Peach, orange & lake blue · sunset · 35mm, calm wide frame`
> [LOCK2P] Picture the two of us sitting back to back at the end of a wooden jetty on a calm lake at sunset, legs stretched out, both turning our heads slightly towards the camera with relaxed smiles. Simple cotton outfits. Peach and orange sky reflected in the water, wide 35mm frame with lots of sky. Aspect ratio 4:5. [NEGG]

Tip: `Best for: anniversary post. Write "sea pier" for a beach version.`

**43. Park Picnic with a Film Camera**: `park-picnic-film-camera` · 4:5 · chatgpt
Spec: `Gingham red & meadow green · dappled midday shade · 35mm film`
> [LOCK2P] Show the two of us on a red-and-white gingham picnic blanket under a big tree, a basket of fruit and sandwiches beside us. The person on the left is taking a photo of the other with a vintage film camera, both laughing. Dappled shade, meadow greens, 35mm film grain and warm colours. Aspect ratio 4:5. [NEGG]

Tip: `Best for: a weekend couple post.`

**44. Cooking Together in a Sunlit Kitchen**: `cooking-together-sunlit-kitchen` · 4:5 · gemini
Spec: `Warm white & copper · morning sun through a window · 35mm, homely`
> [LOCK2P] Picture the two of us cooking together in a sunlit home kitchen, one rolling rotis and the other stirring a pot, both laughing at a shared joke. Copper pots, fresh vegetables and herbs on the counter, morning sun through the window. Warm white and copper tones, 35mm lens, candid moment. Aspect ratio 4:5. [NEGG]

Tip: `Best for: "our Sunday" post. Change "rotis" to "pasta" if you like.`

---

### 6.10 `simple`: H2 "Simple Copy-Paste Edits for Your Own Photo"
Intro: `Short edits that keep your own photo, pose and background and only change the colours and light. Copy, paste, done.`

**45. Soft Film Edit**: `simple-soft-film-edit` · 4:5 · gemini
Spec: `Your own colours, softened · same light, warmer · fine film grain`
> [LOCKS] Keep my pose, clothes and background. Give the photo a soft film look: warmer colours, gently lifted shadows and fine grain. Aspect ratio 4:5. [NEGS]

Tip: `Best for: making a plain phone photo look aesthetic in one step.`

**46. Pastel Dream Colour Grade**: `simple-pastel-dream-grade` · 4:5 · gemini
Spec: `Pastel pink, mint & cream · soft bright light · light pastel grade`
> [LOCKS] Keep everything in my photo where it is and only change the colours to soft pastels: pale pink, mint and cream, with brighter, softer light. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a soft Instagram feed.`

**47. Moody Dark Grade**: `simple-moody-dark-grade` · 4:5 · gemini
Spec: `Deep teal & warm skin · darker shadows · cinematic grade`
> [LOCKS] Do not change the scene. Make the photo moody: darker shadows, deep teal tones in the background and warm natural tones on my face. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a night or rainy-day post.`

**48. Clean Bright Airy Edit**: `simple-bright-airy-edit` · 4:5 · gemini
Spec: `White & soft beige · bright even light · clean airy edit`
> [LOCKS] Leave my pose and background as they are. Make the whole photo bright and airy: clean whites, soft beige tones and gentle, even light. Aspect ratio 4:5. [NEGS]

Tip: `Best for: a fresh profile photo.`

**Samples for #45–#48:** the "uploaded photo" is a plain, unedited-looking photo of a stand-in. To keep the edit honest, show the result only (one image), and say in the tip or the "How we made" section that the starting photo was a plain photo of a fictional person.

---

## 7. Copy below the prompts (exact text, small edits allowed)

### H2 "How to Write Your Own Aesthetic Prompt"
`A good aesthetic prompt has 8 parts. Fill them in, in this order:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock | *Keep my face, age, skin tone, hair and body shape exactly as in my photo.* |
| 2 | Pose and action | *sitting on a window seat, holding a mug* |
| 3 | Outfit | *cream knit sweater* |
| 4 | Place | *a quiet room with rain on the window* |
| 5 | Palette | *cool blue-grey and warm cream* |
| 6 | Light | *soft daylight through the window* |
| 7 | Camera feel and size | *50mm lens, fine film grain, aspect ratio 4:5* |
| 8 | Avoid line | *Avoid: changed face, lighter skin, extra fingers…* |

**Mix-and-match table** (Markdown table, heading text above it: `Not sure which colours go with which light? Pick one row:`)

| Mood | Palette | Light | Camera feel |
|---|---|---|---|
| Dreamy soft | blush pink, cream | soft window light | 85mm, creamy blur |
| Golden film | honey gold, olive | golden-hour backlight | 35mm film grain |
| Moody dark | charcoal, deep teal | one bulb or one window | 50mm, deep shadows |
| Clean minimal | beige, ivory | big soft daylight | 85mm, sharp and simple |
| Desi festive | marigold orange, deep red | string lights, diyas | 85mm, festive bokeh |
| Vintage | mustard, rust, faded black | soft daylight | 1970s film, strong grain |
| City night | deep blue, warm gold | street and city lights | 85mm, wide open |
| Fresh green | leaf green, white | bright shade | 35mm, airy |

**Aesthetic Prompt Builder (recommended, see execution Phase 2.3):** under the table, render the generalised `PromptGenerator` with these dropdowns:
- Mood (the 8 rows above, which fill palette, light and camera)
- Place: window seat, wheat field, beach at blue hour, city bridge at night, tea garden, flower market, stepwell, cosy room with fairy lights
- Outfit: keep my outfit, cream knit sweater, white kurta, saree, linen shirt, denim jacket
- Size: 4:5, 1:1, 9:16

It outputs `[LOCKS] Show me {place}, wearing {outfit}. {palette} palette, {light}, {camera}. Aspect ratio {size}. [NEGS]` with the tokens expanded, plus a Copy button.
- Heading: H3 "Aesthetic Prompt Builder (no sign-up)". It is a text builder, so never call it "AI" or "generator tool".
- If the builder is not built, skip it. The two tables already do the job.

Under it, two copyable boxes using the existing `CopyButton`:
- **Face-lock line:** the `LOCKS` text
- **Avoid line:** the `NEGS` text

### H2 "How to Use These Prompts in Gemini"
1. Open **gemini.google.com** or the Gemini app and sign in.
2. Tap **+** and upload one clear photo of yourself.
3. Paste the prompt you copied and send it.
4. Wait for the image, open it and download it.
5. Not quite right? Reply in the same chat with a short fix from the table below. Don't start a new chat.

- Add the 4 Gemini screenshots only if Kishan provides them (execution Phase 1). **Never** make fake screenshots.
- Note line: `Gemini's image model is often called "Nano Banana". Every aesthetic prompt for Gemini on this page works with it.`

### H2 "Using These Prompts in ChatGPT"
> Every prompt here also works in ChatGPT. Upload your photo, paste the prompt and send it. ChatGPT can take a little longer to make an image, and free accounts have a daily image limit, so start with your favourite. If ChatGPT changes your face, reply with the first fix in the table below, or try the same prompt in Gemini.

Line: `Good starting points for ChatGPT: #4, #15, #22, #35, #36, #37, #40 and #43.`
- Each number links to its card anchor.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.** Update it if they differ.

### H2 "Face or Colours Look Wrong? Fixes That Work"
Intro: `AI tools often drift on faces, skin and colours. Reply with one of these in the same chat.`

| Problem | Reply with this |
|---|---|
| Face doesn't look like me | `Keep my face exactly as in my photo: same eyes, nose, lips, face shape and skin tone.` |
| Skin looks lighter or too smooth | `Keep my real skin tone and natural skin texture. No beauty filter.` |
| Hair changed | `Keep my hair exactly as in my photo: same length, colour and style.` |
| Colours are too strong or too orange | `Make the colours softer and more natural. Keep the same mood.` |
| Looks like a cheap filter | `Make it look like a real camera photo with natural light and fine film grain.` |
| Background is too busy | `Simplify the background: fewer objects and more empty space.` |
| Extra person or strange hands | `Remove the extra person. Fix the hands so each hand has five natural fingers.` |
| Text or fake letters appeared | `Remove all text, letters and logos from the image.` |
| Couple faces swapped | `Image 1 is the person on the left and image 2 is the person on the right. Swap them back.` |
| The tool refuses to edit | Try a clearer photo of only yourself, in good light, without sunglasses, then send the prompt again. |

Muted line: `Even with a good prompt, AI may change small details. Always check your face before you post.`

### H2 "Use Your Photos Safely"
- `Only upload your own photo, or a photo you have permission to use.`
- `Never upload photos of children, or of anyone who hasn't agreed to it.`
- `Don't make images that could fool people, such as fake IDs, fake news photos or someone else's face on your body.`
- `Read how Gemini and ChatGPT handle your photos before you upload.` Link to Google's Gemini Apps Privacy Hub and OpenAI's privacy page, with `rel="nofollow noopener"` and `target="_blank"`.

### FAQs (frontmatter `faqs:`, max 7; the layout renders them)
1. **What is an aesthetic prompt?**
   An aesthetic prompt is a text instruction for an AI image tool that describes a mood, not just a place: a small colour palette, soft light, a camera or film feel and a calm frame. Add your photo and a face-lock line, and Gemini or ChatGPT turns it into a styled photo of you. A good prompt for an aesthetic photo names all four parts.
2. **Are these aesthetic prompts free?**
   Yes. All 48 prompts are free to copy. You only need your own Gemini or ChatGPT account. Free plans on both tools limit how many images you can make in a day.
3. **Do these prompts work in Gemini and ChatGPT?**
   Yes. They are plain English with no special codes, so they work in both. Results change from run to run. If one tool changes your face, paste the same prompt into the other.
4. **How do I keep my face the same?**
   Upload a sharp, front-facing photo with no filter, and keep the first line of the prompt. If your face, skin tone or hair still changes, reply in the same chat with a line from the "Face or Colours Look Wrong?" table.
5. **Which aesthetic prompt is best for Instagram?**
   For feed posts, use any 4:5 prompt, such as #1, #8 or #12. For a carousel cover, try the 2×2 photo dump grid (#35). For a DP, close-ups like #5 or #10 fit the round crop best.
6. **Is there an aesthetic prompt for a saree photo?**
   Yes. Try #16 (cotton saree at a lotus pond) or #18 (marigold strings with warm bokeh). For 40 saree looks with fabric and drape details, see our saree prompts post.
7. **Can I make my photo aesthetic without changing the background?**
   Yes. The four simple edits (#45–#48) keep your pose and background and only change the colours and light.

**Answer rule:** if a number in an answer changes after the images are made (for example a prompt is replaced), update the answer.

### H2 "How We Made These Examples"
> We wrote every prompt on this page for this site. Each sample photo was made with AI using the exact prompt shown under it. To protect privacy, the "uploaded photo" was always a **fictional AI-generated adult**, never a real user's photo. The images were made with <tool name(s)> in <month year>. AI results change from run to run, so your photo will look different, but the colours, light and setting should match the recipe line on each card.

- Fill in the real tool name(s) and the real month.
- If Plan B was used (execution Phase 3), change the method sentence to match.
- **Don't** write "editorial team", "tested", "trending" or "every week/month".

### Related posts block
Use the existing `RelatedPosts` component. **Only published, indexable posts.** Right now that means:
- `saree-ai-photo-prompts`
- `ai-photo-prompts-for-men`
- `couple-photo-prompts`

When they are live, also link:
- oil painting prompts (`15.`)
- background change prompts (`17.`)
- hairstyle prompts (`8.`)
- friends prompts (`13.`)

---

## 8. Images (summary; the full process is in execution.md)

- **48 gallery images + 1 hero.** Optional Gemini screenshots come only from Kishan.
- **Master sizes:**
  - 4:5 → 1080×1350 JPG (q 90)
  - 1:1 → 1080×1080
  - hero → 1200×630
  - The pipeline makes the WebP/AVIF versions.
- **Filenames:** `aesthetic-prompt-{id}.jpg`, e.g. `aesthetic-prompt-cotton-saree-lotus-pond.jpg`.
- **Alt text** (written after looking at the image; 8–25 words; unique; no "HD", "free", "best" or keyword lists):
  - Pattern: `{who} {doing what} in/at {place}, {light or palette}`
  - Example: `Woman in an off-white cotton saree sitting on lotus pond steps in soft morning light`
  - Example: `Man in a black tee lit by a single warm bulb in a dark room`
- Every image keeps the visible "AI-generated" badge and gets the IPTC tag.

---

## 9. Policy checklist for THIS page (on top of the safety files)

- [ ] The count in the title, seoTitle and subhead = gallery items with an accepted image.
- [ ] Every sample was made with **the exact prompt shown**, from a fictional adult stand-in (25+). There are no reused or near-duplicate images from the men, saree or couple posts (dHash check).
- [ ] **Hair is unchanged** in every sample (the lock keeps hair). If a result changes the hairstyle, regenerate it.
- [ ] No suggestive pose or clothing. Mirror selfies are fully clothed, everyday poses. No bed scenes.
- [ ] No alcohol, smoking or weapons. No brand logos on phones, cups, records, books or clothes. No readable text anywhere.
- [ ] Skin tones across the page run from light to deep. No sample looks lighter than its stand-in.
- [ ] Couple samples show fictional adults only, in affectionate but non-sexual poses.
- [ ] No claim words on the page: "trending", "viral", "most copied", "tested", "verified", "official", "every week", "editorial team", "100%".
- [ ] "aesthetic prompt(s)" appears in 4 of the 17 H2s, not more (G6).
- [ ] The shingle scan shows no 25-word block repeated more than 3× (G5 / C2).
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to a noindex hub (e.g. the thin `/ai-photo-prompts/styles/` hub).

---

## 10. Refresh plan

- **After 4–6 weeks:** read the Search Console queries for this URL.
  - If "for instagram boy/girl" or "for gemini men" queries lead, add 2–3 prompts with images to that section and update the counts.
  - If "aesthetic prompt generator" brings clicks and the builder is live, consider moving it higher on the page.
- **Seasonal:**
  - Before the monsoon (June): re-check #20, #24 and #38.
  - Before winter (November): re-check #27 and #30.
  - Before festival and wedding season: re-check #18.
  - Regenerate a sample only if the tools have changed how the prompt behaves.
- **Never** bump the date without a real change (NEVER C3). Log every change in `CHANGELOG.md`.
