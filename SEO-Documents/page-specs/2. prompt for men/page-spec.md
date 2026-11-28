# PAGE SPEC — AI Photo Prompts for Men (post #2)

> **For:** Antigravity (Gemini). This file says **what** the page contains: every heading, every line of copy, all 60 prompts, the FAQs, image briefs, SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:** `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`.
> **Project:** `d:\1_programmins\6. MrMatch-SEO` (Astro 7).
> **Research behind this spec (same folder):**
> - `competitor-analysis.md`: all top-10 pages read one by one
> - `2. prompt for men - supporting keywords/2. prompt for men.csv`: Semrush India keywords
> - `SEO-Documents/target-keywords/india/india - SERP data/10. prompt-for-men-SERP-CHECK.md`: the Google India SERP
>
> **Rule #1:** do not invent numbers, tests or claims. Everything on the page must be true when it goes live.

---

## 0. Why this page is built this way (read once)

**The SERP is the weakest in our list.**
- All 10 slots are weak (SBMM: "Very easy win", average DR 27).
- 8 of the 10 sites are DR 0–25 and only 1–8 months old.
- The AI Overview cites 5 sites, all with DR 21 or less.

**The ranking pages are poor:**
- PromptPlum shows 30 of its "401" prompts, all Western looks.
- PromptPin shows ~40 of its "175+", and several are garbled ("wers dlaack", "davlightt").
- AIPrompts.buzz shows 10 of its "100+", with duplicate bodies and popups.
- LocalBanana ranks #6 with **no men's page at all**.
- Nobody has on-page categories. Nobody shows real everyday Indian looks or groom looks (one sherwani across all ten pages).

**Our edge comes from 8 things:**
1. Honest count: all 60 prompts are on the page.
2. A real example image for each prompt.
3. 12 categories with jump chips.
4. Clean, proofread prompts of 80–150 words, with face-lock and an avoid line.
5. Full sections for **Traditional Indian** and **Groom & Wedding** looks.
6. A beard/hairline fix table.
7. A "Best for" label on every card (DP / Instagram / Status / LinkedIn).
8. A real author and a true "How we made these" section.

---

## 1. Keyword map (Semrush India + SERP PASF)

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | prompt for men | 2,400 | 4 | 67% | seoTitle, first sentence, H2 "Trending Prompts for Men", meta description, FAQ #5 |
| Core | ai prompts for men / ai prompt for men | 2,400 / 1,300 | 4–5 | 28–33% | H1 area ("AI Photo Prompts for Men"), intro |
| Core | men prompt / mens prompt | 1,000 / 590 | 4–8 | 67–79% | intro, "How to write" H2 |
| Core | photo prompt for men / prompt for men photo | 480 / 480 | 3–8 | 58–92% | subhead, alt-text pattern, FAQ #1 |
| Core (spike) | gemini prompt for men / gemini prompts for men / gemini ai prompts for men / best gemini prompts for men | 3,600 ×3 / 2,400 | 3–10 | 3–21% | H1 ("Gemini"), H2 "How to Use These Prompts in Gemini", badges, FAQ #2. **Do not build the page around these: the trend is falling.** |
| Section | stylish photo prompt / stylish prompt for men chatgpt (PASF) | 1,000 | 22 | 89% | H2 "Stylish Casual & Street Style Prompts for Men" |
| Section | prompt for men attitude (PASF) | — | — | — | H2 "Attitude & Cinematic Prompts for Men" |
| Section | best prompt for men photo / realistic men photo prompt (PASF) | — | — | — | H2 "Studio & Editorial Portrait Prompts" |
| Section | gemini prompts for men professional | 390 | 19 | 20% | H2 "Professional, LinkedIn & DP Prompts" |
| Section | 1980 prompt chatgpt for men | 480 | — | 33% | H2 "Retro 70s, 80s & 90s Prompts for Men" |
| Section | simple photo prompt for men (PASF) | — | — | — | H2 "Simple Short Prompts for Men" |
| Section | trending prompt for men (PASF) | — | — | — | H2 "Trending Prompts for Men" |
| Natural use | men photo prompt chatgpt, gemini boy, ai photo prompts for boys | 260 | 24 | — | ChatGPT H2, intro (once each) |

**Do NOT target on this page** (each has its own post; link to it only after it is published):
- `hairstyle prompt for men`, `prompt for hairstyle men` → A34 Hairstyle Prompts for Men
- `independence day prompt for men` → A22. We keep only one 15 August prompt here, and its heading must not use that phrase.
- `vishu prompt for men` → A27
- `gemini prompt photo` (KD 51, broad) → A55
- The NSFW row in the CSV: excluded completely.

---

## 2. URL, meta, frontmatter

```yaml
title: "60 AI Photo Prompts for Men: Gemini & ChatGPT (Copy & Paste)"   # H1, 60 chars
seoTitle: "Prompt for Men: 60 AI Photo Prompts for Gemini & ChatGPT"         # <title>, 56 chars
subhead: "60 free prompts · a sample photo with every prompt · face-lock included · works in Gemini and ChatGPT"
aiNote: "All sample photos on this page are AI-generated with fictional men. No real person's photo was used."
faqTitle: "Prompt for Men FAQs"
description: "Copy-paste prompts for men with a sample photo for each: studio, street, kurta, sherwani, bike, gym & LinkedIn. Works in Gemini & ChatGPT. Face stays same."
slug: "ai-photo-prompts-for-men"     # URL: https://photopromptideas.com/ai-photo-prompts-for-men/
type: "prompts"
pillar: "ai-photo-prompts"
category: "men"
occasions: ["wedding-engagement", "indian-festivals"]   # only slugs that exist in src/data/taxonomy.ts
countries: ["in", "global"]
keywordIds: ["A37"]
mainKeyword: "prompt for men"
supportingKeywords:
  - "ai prompts for men"
  - "gemini prompt for men"
  - "men prompt"
  - "photo prompt for men"
  - "stylish photo prompt"
  - "prompt for men attitude"
  - "gemini prompts for men professional"
  - "1980 prompt chatgpt for men"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./men-prompt-hero.jpg"
  alt: "Three AI photo prompt results for men: cream kurta with Nehru jacket on haveli steps, black suit studio portrait and classic motorcycle on a mountain road"
ogImage: "./men-prompt-hero.jpg"
featured: true
trending: true
draft: true   # false only at Phase 6 of execution.md
```

**Rules:**
- The `description` must be 120–160 characters.
- **Count rule:** "60" appears in the title, seoTitle, subhead and intro **only if** 60 prompts with accepted images are published. If fewer are ready, use the real number everywhere (e.g. "40") and raise it in a later update.

**Hero image:** `men-prompt-hero.jpg`, 1200×630.
- A collage of 3 accepted results: #21 (kurta haveli), #6 (black suit studio) and #31 (motorcycle mountain road).
- No text in the image.

---

## 3. Page layout, top to bottom

```
Breadcrumb: Home › AI Photo Prompts › Men
H1 + subhead + LastUpdated + author byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
Photo checklist (5 bullets)
Jump-to chips (12 categories + Fix + FAQ)
[Ad 1: after the chips, only if AdSense is configured]
H2 Trending Prompts for Men (5)                      section: trending
H2 Studio & Editorial Portrait Prompts (5)           section: studio
H2 Stylish Casual & Street Style Prompts for Men (5) section: street
H2 Attitude & Cinematic Prompts for Men (5)          section: cinematic
[Ad 2]
H2 Traditional Indian Prompts for Men (5)            section: traditional
H2 Groom & Wedding Guest Prompts (5)                 section: groom
H2 Bike & Car Prompts for Men (5)                    section: bike-car
H2 Gym & Fitness Prompts for Men (5)                 section: gym
[Ad 3]
H2 Professional, LinkedIn & DP Prompts (5)           section: professional
H2 Retro 70s, 80s & 90s Prompts for Men (5)          section: retro
H2 Festival Look Prompts for Men (5)                 section: festival
H2 Simple Short Prompts for Men (5)                  section: simple
[Ad 4]
H2 How to Write Your Own Prompt for Men (formula + 2 copy boxes)
H2 How to Use These Prompts in Gemini (5 steps)
H2 Men Photo Prompts for ChatGPT (what changes)
H2 Beard or Face Changed? Fixes That Work (table)
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (layout renders it, title "Prompt for Men FAQs")
Author box · Share bar · Related posts
```

**Ads:** maximum 4 in-article ads, at the 4 marked places only. Never between a prompt and its Copy button.

---

## 4. Copy above the prompts (exact text, small edits allowed)

### Subhead (frontmatter `subhead`)
`60 free prompts · a sample photo with every prompt · face-lock included · works in Gemini and ChatGPT`

### Intro (~120 words)
> These **prompts for men** turn one clear photo of you into a studio portrait, a street-style shot, a kurta or sherwani look, a bike photo or a LinkedIn headshot, while keeping your own face. There are 60 copy-paste AI photo prompts for Google Gemini and ChatGPT on this page, in 12 styles, and every prompt shows the sample photo it made. Each prompt already ends with a face-lock line that tells the AI to keep your face, beard, hairline and skin tone the same. That matters because most men's edits go wrong in exactly those places. Pick a style, tap **Copy prompt**, upload your photo and paste. If your beard or face changes anyway, use the fix table further down.

### Quick start (`HowToSteps`, tool="both")
1. **Copy a prompt.** Tap *Copy prompt* under any sample photo you like.
2. **Upload one clear photo.** Open Gemini or ChatGPT and upload a photo where your face is sharp and well lit.
3. **Paste and send.** Paste the prompt, send it, then save the result or reply with a fix from the table below.

Tip line under the steps:
`Tip: Gemini usually keeps your face closest to the original. ChatGPT is better at posters, text and illustrated styles.`

### Photo checklist (use the existing `Checklist` component; heading "Which photo should you upload?")
- Your face looks straight or slightly turned towards the camera.
- No sunglasses, cap shadow or hand covering your face.
- Even daylight, not a dark room or a strong filter.
- Only you in the photo. Crop out friends.
- A recent photo, so your beard and hairstyle match how you look now.

### Jump-to chips (`ChipNav`)
`Trending · Studio · Street Style · Attitude · Traditional · Groom · Bike & Car · Gym · LinkedIn & DP · Retro · Festival · Simple · Fix Face · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

The prompts below use tokens to keep this spec short. **On the live page, every prompt must contain the full text.** No token may remain in the built site. (The `execution.md` adds these strings to `src/data/prompt-snippets.ts` and extends the token guard.)

| Token | Expand to (exactly) |
|---|---|
| `[LOCKM]` | `Use the uploaded photo only as the face reference for me. Keep my face, skin tone, hairline, hairstyle, beard or moustache (or clean-shaven look), age and body shape exactly the same. Do not slim, reshape or lighten me.` |
| `[NEG1]` | `Avoid: changed face, extra people, extra fingers, distorted hands, plastic or over-smoothed skin, lighter skin tone, text, logos, watermark.` |
| `[NEG1T]` (prompts that contain text) | `Avoid: changed face, extra people, extra fingers, distorted hands, plastic skin, lighter skin tone, spelling mistakes, logos, watermark.` |

**Placeholders users replace** are in square brackets inside prompts, e.g. `[your name]`. Keep them exactly like that and say so in the card tip.

---

## 6. The 60 prompts

**Card format** (one `gallery` item per prompt):
- `title`: the H3 text
- `id`: the anchor
- `section`: the section key
- `uploads: 1`
- `aspect`
- `model`: the tool that worked best for us; both tools are shown anyway
- `prompt`: with the tokens expanded
- `tip`: the customise line
- `src` / `alt`: see §8

**Best for:** each prompt lists a "Best for" use. Put it at the start of the tip, e.g. `Best for: Instagram post. …`

Each section starts with the 1–2 sentence intro given below, then `<PromptGrid section="…" ads={false} />`.

---

### 6.1 `trending`: H2 "Trending Prompts for Men (December 2026)"
Intro: `These are the men's photo styles people are copying most right now. We refresh this list every month, so the trending prompts for men here stay current.`

**1. 3×3 Instagram Grid Photoshoot**: `grid-3x3-photoshoot` · 1:1 · gemini
> [LOCKM] Create a 3×3 grid of nine square photos of me from one stylish photoshoot, separated by thin white lines. Same outfit in all nine: black overshirt over a white tee and dark jeans. Nine different poses: walking towards the camera, laughing while looking away, close-up portrait, sitting on concrete steps, hands in pockets, looking over the shoulder, adjusting a wristwatch, leaning on a wall, and a low-angle full-length shot. Same soft afternoon light in every frame, clean urban background. Aspect ratio 1:1. [NEG1]

Tip: `Best for: Instagram post. Change the outfit once and all nine frames follow it.`

**2. Y2K Flash Night Street Portrait**: `y2k-flash-street-night` · 4:5 · gemini
> [LOCKM] Recreate me as a 2005 point-and-shoot digital camera photo taken at night with direct on-camera flash. I stand on a city footpath in an oversized graphic tee and a silver chain, half-smiling at the lens. Harsh flash on my face, dark background with blurry street lights, slightly washed-out early-digital colours, small orange date stamp in the bottom-right corner. Aspect ratio 4:5. [NEG1T]

Tip: `Best for: Instagram story. Remove "date stamp" for a clean image.`

**3. 90s School Yearbook Portrait**: `90s-yearbook-portrait` · 4:5 · chatgpt
> [LOCKM] Create a 1990s school yearbook portrait of me as an adult man, head and shoulders, in a collared shirt and a loose tie, smiling politely. Mottled blue-grey studio backdrop, soft flat studio flash, slightly faded film colours, fine grain, rounded-corner print look. Keep my real age and face. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a fun DP. Swap "blue-grey" for a "laser backdrop" for an 80s version.`

**4. Window Blind Shadow Portrait**: `blinds-shadow-window-portrait` · 4:5 · gemini
> [LOCKM] Create a moody indoor portrait of me standing next to a window with venetian blinds. Warm late-afternoon sun throws sharp striped shadows across my face and a plain white t-shirt. I look calmly past the camera. Dark warm background, high contrast, realistic skin texture, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "cool blue morning light" for a colder mood.`

**5. Blue Hour Rooftop in a Hoodie**: `blue-hour-rooftop-hoodie` · 4:5 · gemini
> [LOCKM] Create a cinematic photo of me sitting on the edge of a safe rooftop terrace at blue hour, wearing a grey hoodie and over-ear headphones around my neck. City lights are starting to glow far behind me, the sky is deep blue with a little orange at the horizon. I look at the camera with a relaxed half-smile. Soft cool light, shallow depth of field, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: phone wallpaper (change the ratio to 9:16).`

---

### 6.2 `studio`: H2 "Studio & Editorial Portrait Prompts"
Intro: `Clean, magazine-style portraits with controlled studio light. These are the best prompts for men's photos when you want a realistic, professional look.`

**6. Black Suit on a Wooden Stool**: `black-suit-wooden-stool` · 4:5 · gemini
> [LOCKM] Create an ultra-realistic studio fashion portrait of me in a tailored black two-piece suit and a white shirt, seated on a minimalist wooden stool, one elbow on my knee. Soft directional light from the left, crisp shadows, clean warm-grey backdrop. Natural skin texture with visible pores, calm confident expression, 85mm lens, sharp focus on the eyes. Aspect ratio 4:5. [NEG1]

Tip: `Best for: profile picture. Change the suit to "charcoal grey" or "deep green".`

**7. White Shirt on Grey Seamless**: `white-shirt-grey-seamless` · 4:5 · gemini
> [LOCKM] Create a minimal studio portrait of me in a crisp white cotton shirt with the top button open and sleeves rolled once, standing with my arms loosely crossed. Plain mid-grey seamless backdrop, one large soft light from the front-left, gentle shadow on the right side of my face. Realistic, calm and simple, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: LinkedIn or a portfolio. Write "black t-shirt" for a casual version.`

**8. Navy Blazer Leaning on a Wall**: `navy-blazer-leaning-wall` · 4:5 · gemini
> [LOCKM] Create an editorial portrait of me leaning one shoulder against a textured off-white plaster wall, wearing a navy blazer over a light-blue shirt and beige chinos, hands in my pockets. Soft daylight from a large window on the right, warm natural tones, relaxed smile. Magazine lifestyle look, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: office profile. Add "brown leather watch" for a detail shot.`

**9. Side Profile in a Warm Spotlight**: `side-profile-warm-spotlight` · 4:5 · gemini
> [LOCKM] Create a dramatic side-profile portrait of me looking to the left, in a black turtleneck. A warm circular spotlight glows on the dark brown backdrop behind my head, a thin rim light outlines my profile and hair. Low-key lighting, rich shadows, fine skin texture, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Keep "side profile" only if your side angle looks like you in real life.`

**10. Denim Jacket with Colour Gel Lights**: `colour-gel-denim-studio` · 4:5 · chatgpt
> [LOCKM] Create a bold studio portrait of me in a denim jacket over a white tee, half-turned towards the camera. Two colour gel lights: magenta from the left and teal from the right, mixing softly on my face. Dark grey backdrop, crisp detail, confident expression. Modern music-poster look without any text. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Try "orange and blue gels" for a warmer look.`

---

### 6.3 `street`: H2 "Stylish Casual & Street Style Prompts for Men"
Intro: `Everyday outfits, real places and golden light. These stylish photo prompts look like a friend with a good camera took them.`

**11. Light-Blue Shirt at Golden Hour**: `light-blue-shirt-golden-hour` · 4:5 · gemini
> [LOCKM] Create a candid street portrait of me in a light-blue open-collar shirt with rolled-up sleeves and dark trousers, sunglasses folded in my shirt pocket, standing on a city footpath at golden hour. Warm low sun behind me, soft rim light on my hair, blurred traffic and trees in the background. Shallow depth of field, natural film grain, realistic proportions. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Swap the shirt for "olive linen shirt".`

**12. Café Corner with a Crew-Neck Sweater**: `cafe-sweater-wristwatch` · 4:5 · gemini
> [LOCKM] Create a natural photo of me sitting at a corner table in a modern café, wearing a fitted cream crew-neck sweater and a simple wristwatch, holding a cup of coffee and smiling slightly. Soft window light, warm wooden interior and plants softly blurred behind. Real-photo look, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: dating or social profile. Write "cutting chai in a glass" for a desi café.`

**13. White Tee at a Metro Station**: `metro-station-white-tee` · 4:5 · gemini
> [LOCKM] Create a street-style photo of me standing on a clean metro station platform, wearing a plain white tee, a black bomber jacket, black joggers and white sneakers. A train is arriving in soft motion blur behind me, cool overhead lights, reflections on the polished floor. I look at the camera with a calm expression. 35mm lens. No readable signs. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Add "rain on the jacket" for a monsoon version.`

**14. Linen Shirt at a Beach Shack**: `goa-beach-shack-linen` · 4:5 · gemini
> [LOCKM] Create a relaxed holiday photo of me sitting on a wooden bench outside a colourful beach shack, wearing a white linen shirt with the sleeves rolled and beige shorts. Palm trees, sea and soft late-afternoon light behind me. Laughing naturally while looking slightly away from the camera. Warm summery colours, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: travel post. Write "hill-station café" for a winter trip.`

**15. Old City Lane with Cutting Chai**: `old-city-lane-chai` · 4:5 · gemini
> [LOCKM] Create a realistic candid photo of me in a narrow old-city lane with colourful old houses and hanging wires, holding a small glass of cutting chai near a tea stall. I wear an olive overshirt and jeans and smile at the camera. Soft morning light, a few blurred passers-by, documentary-photo feel, natural colours. No readable shop signs. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram story. Swap chai for "a plate of street-side poha".`

---

### 6.4 `cinematic`: H2 "Attitude & Cinematic Prompts for Men"
Intro: `Strong light, strong mood. Use these prompt for men attitude looks when you want a movie-still feel without looking fake.`

**16. Black & White High-Contrast Portrait**: `bw-high-contrast-portrait` · 4:5 · gemini
> [LOCKM] Create a black and white high-contrast portrait of me, head and shoulders, in a dark crew-neck tee, looking straight into the camera with a serious, confident expression. One hard light from the side, deep shadows on the other half of my face, pure black background, fine film grain, sharp detail in the eyes and beard. Aspect ratio 4:5. [NEG1]

Tip: `Best for: DP. Write "slight smile" if the serious look feels too strong.`

**17. Red Neon Alley at Night**: `red-neon-alley` · 4:5 · gemini
> [LOCKM] Create a cinematic night photo of me standing in a narrow alley lit by glowing red and pink neon light, wearing a black leather jacket over a dark tee. Light mist, wet ground reflecting the neon, my face lit by the red glow with a soft white fill. Looking slightly off-camera. Film-still colour grade, shallow depth of field. No readable signs. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Change "red" to "blue and purple".`

**18. Rainy Night in a Trench Coat**: `rain-night-trench-coat` · 4:5 · gemini
> [LOCKM] Create a cinematic photo of me walking towards the camera on a rainy city street at night, wearing a long dark trench coat over a black shirt. Rain falling in the street-light glow, reflections on the wet road, blurred car lights behind. Calm, determined expression. Moody blue-orange colour grade, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: phone wallpaper (change the ratio to 9:16).`

**19. Desert Sunset with a Shawl**: `desert-sunset-shawl` · 4:5 · gemini
> [LOCKM] Create an epic cinematic photo of me standing on golden sand dunes at sunset, a long earthy-brown shawl over a white kurta blowing in the wind. Huge orange sky, warm rim light on my face and beard, soft sand texture, distant dunes. Looking towards the horizon, face clearly visible. Wide film frame, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: travel or Rajasthan trip post.`

**20. Low-Angle Rooftop Attitude Shot**: `low-angle-rooftop-attitude` · 4:5 · chatgpt
> [LOCKM] Create a low-angle attitude photo of me standing tall on a rooftop terrace with a safe railing, wearing an all-black outfit: black shirt, black jeans and boots, sunglasses pushed up on my head. Dramatic cloudy sky, strong evening backlight, a confident expression looking down at the camera. Bold contrast, modern film-poster mood without any text. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "white shirt" to soften the look.`

---

### 6.5 `traditional`: H2 "Traditional Indian Prompts for Men"
Intro: `Kurta, bandhgala, veshti and Pathani: everyday and festive Indian looks that most prompt sites skip. Write your real outfit colour to get closer to your style.`

**21. Cream Kurta & Nehru Jacket on Haveli Steps**: `cream-kurta-nehru-jacket-haveli` · 4:5 · gemini
> [LOCKM] Create a traditional portrait of me sitting on the stone steps of an old haveli courtyard with carved arches, wearing a cream silk kurta, white churidar, a maroon Nehru jacket and brown juttis. Warm afternoon light, marigold strings on the arches, relaxed smile. Rich colours, fine fabric detail, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: festival DP. Change the jacket to "bottle green" or "mustard".`

**22. Royal Bandhgala in a Palace Corridor**: `royal-bandhgala-palace` · 4:5 · gemini
> [LOCKM] Create a regal portrait of me standing in a long sandstone palace corridor with arched windows, wearing an ivory bandhgala with gold buttons, a matching pocket square and slim trousers. Soft golden window light falling in stripes across the floor. Upright, confident posture, gentle smile. Elegant, timeless, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding guest or formal post. Try a "navy blue" bandhgala.`

**23. White Kurta at River Ghats at Sunrise**: `white-kurta-river-ghats` · 4:5 · gemini
> [LOCKM] Create a peaceful photo of me sitting on old stone river ghats at sunrise, wearing a simple white cotton kurta pyjama and Kolhapuri chappals, a thin shawl on one shoulder. Soft orange sunlight, light mist on the river, a few small boats far away. Calm, thoughtful expression. Natural colours, documentary feel. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "foggy winter morning" for a softer look.`

**24. Veshti & Silk Shirt in a Stone Corridor**: `veshti-silk-shirt-corridor` · 4:5 · gemini
> [LOCKM] Create a traditional South Indian portrait of me walking through a long carved stone pillared corridor, wearing a white silk veshti with a thin gold border, a cream silk shirt and an angavastram on one shoulder. Warm side light through the pillars, polished stone floor. Gentle smile. Fine fabric detail, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Pongal or Onam post. Change the border to "maroon and gold".`

**25. Pathani Suit at an Old Fort Gate**: `pathani-suit-fort-gate` · 4:5 · gemini
> [LOCKM] Create a strong portrait of me standing in front of a massive old wooden fort gate with iron studs, wearing a charcoal-grey Pathani suit and brown leather sandals. Late-afternoon sun, warm stone walls, a light breeze in the fabric. Confident, calm look at the camera. Rich textures, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Eid or festive post. Try "sand beige" for summer.`

---

### 6.6 `groom`: H2 "Groom & Wedding Guest Prompts"
Intro: `Haldi, mehendi, sangeet, pheras or the reception: groom and wedding-guest looks that match Indian weddings. Use your real outfit colours for the most natural result.`

**26. Ivory Sherwani with a Safa**: `ivory-sherwani-safa-groom` · 4:5 · gemini
> [LOCKM] Create a royal groom portrait of me in an ivory sherwani with gold embroidery, a red-and-gold safa, a pearl mala and juttis, standing in a palace courtyard decorated with marigold and white flowers. Warm golden light, soft background blur of the decor. Proud, gentle smile. Rich detail on the fabric and turban, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding DP. Change the safa colour to match the bride's outfit.`

**27. Haldi Kurta with Marigold Petals**: `haldi-yellow-kurta-marigold` · 4:5 · gemini
> [LOCKM] Create a joyful candid haldi photo of me sitting on a low wooden chowki in a yellow cotton kurta, turmeric paste on my cheeks and arms, laughing as yellow marigold petals are thrown over me. Bright daylight, marigold decor, festive happy mood, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding story. Add "white pyjama and a thin gold chain".`

**28. Sangeet Night Bandhgala**: `sangeet-bandhgala-pocket-square` · 4:5 · chatgpt
> [LOCKM] Create a stylish sangeet-night photo of me in a midnight-blue velvet bandhgala with a silver pocket square, standing in front of a stage with soft fairy lights and warm bokeh. Confident smile, one hand adjusting the cuff. Rich night colours, warm spotlight on my face, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Swap velvet for "black silk".`

**29. Mehendi Guest in a Pastel Kurta**: `mehendi-green-kurta-guest` · 4:5 · gemini
> [LOCKM] Create a cheerful wedding-guest photo of me at a daytime mehendi function in a garden, wearing a pastel mint-green kurta with a white churidar and a light printed stole. Colourful umbrellas and floral decor softly blurred behind, bright natural light. Laughing naturally. 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding guest post. Try "peach kurta" or "lavender kurta".`

**30. Reception Tuxedo Portrait**: `reception-tuxedo-portrait` · 4:5 · gemini
> [LOCKM] Create an elegant reception-night portrait of me in a black tuxedo with satin lapels, a white shirt and a black bow tie, standing in a grand hall with a crystal chandelier and warm lights behind me. Soft key light on my face, polished floor reflections, confident smile. Luxury editorial look, 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: reception or party post. Write "ivory dinner jacket" for a twist.`

---

### 6.7 `bike-car`: H2 "Bike & Car Prompts for Men"
Intro: `For bike lovers and road-trip photos. Each prompt asks the AI to keep your real size next to the vehicle. That is the most common mistake in these edits. Vehicles stay unbranded.`

**31. Classic Motorcycle on a Mountain Road**: `classic-motorcycle-mountain-road` · 4:5 · gemini
> [LOCKM] Create a cinematic photo of me standing next to a parked classic retro motorcycle with a round headlamp on a winding mountain road, holding an open-face helmet, wearing a brown leather jacket, jeans and boots. Snowy peaks and pine trees behind, crisp evening light. Keep realistic human proportions next to the motorcycle. No brand names or logos. 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "Ladakh-style desert mountains" for a different trip.`

**32. Sports Bike Parked in the City at Night**: `sports-bike-city-night` · 4:5 · gemini
> [LOCKM] Create a night photo of me sitting sideways on a parked black sports bike on an empty city road, wearing a black riding jacket, holding a full-face helmet on my knee. City lights and light trails blurred behind, cool blue tones with warm street-lamp highlights on my face. Realistic proportions. No brand names or logos. Aspect ratio 4:5. [NEG1]

Tip: `Best for: DP. Change the bike colour to "red" or "matte grey".`

**33. Off-Road SUV Bonnet at Sunset**: `suv-bonnet-sunset` · 9:16 · gemini
> [LOCKM] Create a road-trip photo of me sitting on the bonnet of a parked black off-road SUV on a dusty highway at sunset, wearing a white tee, an open denim shirt and sunglasses folded on the collar. Orange sky, long road and hills behind. Relaxed smile at the camera. Keep realistic human size compared with the vehicle. No brand names or logos. Aspect ratio 9:16. [NEG1]

Tip: `Best for: WhatsApp status or phone wallpaper.`

**34. Vintage Car in an Old City Street**: `vintage-car-old-city` · 4:5 · chatgpt
> [LOCKM] Create a stylish vintage-style photo of me leaning against a polished cream 1960s classic car parked on an old city street with heritage buildings. I wear a beige suit with a brown tie and a flat cap held in my hand. Soft warm afternoon light, slightly faded film colours. No brand names, logos or number plates. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "black and white" for a classic look.`

**35. Scooter Ride on a College Street**: `scooter-college-street` · 4:5 · gemini
> [LOCKM] Create a realistic candid photo of me riding a scooter slowly on a tree-lined street, wearing a helmet with the visor open, a checked shirt over a tee and a backpack. Bright morning light through trees, slight motion blur in the background, happy expression. Natural phone-photo look. No brand names or logos. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram story. Keep "wearing a helmet": it looks real and safe.`

---

### 6.8 `gym`: H2 "Gym & Fitness Prompts for Men"
Intro: `Workout photos that still look like you. These prompts keep your real body shape, so the AI adds light and mood, not fake muscles.`

**36. Gym Mirror after a Workout**: `gym-mirror-tank-top` · 4:5 · gemini
> [LOCKM] Create a realistic gym photo of me standing in front of a large gym mirror after a workout, wearing a dark grey tank top and black shorts, a towel on my shoulder and a water bottle in my hand. Light sweat, warm gym lights, dumbbell racks blurred behind. Keep my real body shape and muscle size. Natural phone-photo look. Aspect ratio 4:5. [NEG1]

Tip: `Best for: fitness story. Write "early morning, empty gym" for a calm look.`

**37. Boxing Gym with Hand Wraps**: `boxing-gym-hand-wraps` · 4:5 · gemini
> [LOCKM] Create a gritty portrait of me in a boxing gym, wearing a black training tee, wrapping my hands with white hand wraps, looking at the camera. Hanging punching bags blurred behind, a single warm overhead light, dust in the air. Keep my real body shape. High contrast, cinematic sports feel, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post.`

**38. Sunrise Run on a Bridge**: `sunrise-run-bridge` · 4:5 · gemini
> [LOCKM] Create an action photo of me running across a long pedestrian bridge at sunrise, wearing a navy running tee, black shorts and running shoes. Golden low sunlight from the side, slight motion blur on my arms, the city skyline soft in the distance. Determined, relaxed face clearly visible. Keep my real body shape. Aspect ratio 4:5. [NEG1]

Tip: `Best for: fitness DP. Write "beach at sunrise" instead of the bridge.`

**39. Sunrise Yoga on a Terrace**: `sunrise-yoga-terrace` · 4:5 · gemini
> [LOCKM] Create a peaceful photo of me doing a simple standing yoga pose with my hands joined at my chest on a home terrace at sunrise, wearing a white tee and grey track pants. Soft orange sky, potted plants around, calm expression with eyes open. Natural light, realistic. Keep my real body shape. Aspect ratio 4:5. [NEG1]

Tip: `Best for: International Yoga Day post.`

**40. Outdoor Pull-Up Bars at Dusk**: `outdoor-pull-up-bars` · 4:5 · gemini
> [LOCKM] Create a realistic fitness photo of me standing next to outdoor calisthenics pull-up bars in a park at dusk, one hand on the bar, wearing a black tee and joggers, a gym bag on the ground. Warm sky, park lights turning on, slight sweat. Keep my real body shape and muscle size. 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post.`

---

### 6.9 `professional`: H2 "Professional, LinkedIn & DP Prompts"
Intro: `Clean, trustworthy photos for work profiles and WhatsApp DPs. These gemini prompts for men professional looks keep a natural face, not a filtered one.`

**41. LinkedIn Headshot on a Soft Grey Background**: `linkedin-grey-headshot` · 1:1 · gemini
> [LOCKM] Create a professional LinkedIn headshot of me, head and shoulders, in a navy blazer over a white shirt without a tie. Soft even studio light, a plain light-grey background, a friendly closed-mouth smile, eyes looking into the camera. Natural skin texture, no beauty filter, sharp focus, centred composition. Aspect ratio 1:1. [NEG1]

Tip: `Best for: LinkedIn and Naukri profile. Add "light blue background" if you prefer colour.`

**42. Glass Office Portrait**: `glass-office-portrait` · 4:5 · gemini
> [LOCKM] Create a corporate portrait of me standing with my arms loosely crossed in a modern office with glass walls, wearing a light-grey suit and a white shirt. Soft daylight from tall windows, desks and plants softly blurred behind. Confident, approachable smile. Realistic, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: company website or LinkedIn banner photo.`

**43. Co-Working Space with a Laptop**: `coworking-laptop` · 4:5 · gemini
> [LOCKM] Create a natural work photo of me sitting at a wooden table in a bright co-working space, typing on an open laptop, looking up at the camera with a friendly smile. I wear a dark polo t-shirt. Warm daylight, plants and other desks softly blurred. The laptop has no logo. Real-photo look, 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: freelancer or startup profile.`

**44. Speaker on a Conference Stage**: `conference-speaker-stage` · 4:5 · chatgpt
> [LOCKM] Create a photo of me speaking on a conference stage with a clip-on microphone, wearing a charcoal blazer over a black tee, one hand raised mid-sentence. A large blank screen behind me with soft blue light, a blurred audience in the foreground. Warm spotlight on my face, realistic event-photography look. No text on the screen. Aspect ratio 4:5. [NEG1]

Tip: `Best for: LinkedIn post about a talk or event.`

**45. Warm WhatsApp DP Portrait**: `whatsapp-dp-warm` · 1:1 · gemini
> [LOCKM] Create a warm, friendly close-up portrait of me for a profile picture, head and shoulders, in a soft olive shirt, smiling naturally. A plain warm beige background, soft window light from the side, gentle background blur. My face is centred with space around it so it fits a round crop. Natural skin texture. Aspect ratio 1:1. [NEG1]

Tip: `Best for: WhatsApp DP. Write "pastel blue background" to change the colour.`

---

### 6.10 `retro`: H2 "Retro 70s, 80s & 90s Prompts for Men"
Intro: `Old-school Bollywood and film-camera looks. Try the 1980s prompt in ChatGPT for the best vintage poster colours.`

**46. 90s Hero in a Leather Jacket on a Meadow**: `90s-hero-leather-jacket` · 4:5 · chatgpt
> [LOCKM] Create a 1990s Bollywood-style film still of me standing on a green Swiss-style meadow with snowy mountains behind, wearing a brown leather jacket over a white tee and blue jeans, arms open wide, smiling dramatically. Hand-painted film colours, soft glow, slight grain, vintage movie look. No title text. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a fun Instagram post. Add "a red scarf blowing in the wind".`

**47. 80s Small-Town Photo Studio**: `80s-small-town-studio` · 4:5 · gemini
> [LOCKM] Create a photo that looks like a 1980s Indian small-town photo studio picture of me. A painted backdrop of a garden with a waterfall, a plastic flower vase on a side table. I stand with one hand on a carved chair, wearing a wide-collar printed shirt and flared trousers. Slightly faded colours, flash shadows, a white border like an old printed photo. Aspect ratio 4:5. [NEG1]

Tip: `Best for: family WhatsApp group laughs.`

**48. 70s Disco Night**: `70s-disco-night` · 4:5 · chatgpt
> [LOCKM] Create a 1970s disco-night photo of me in a wide-collar satin shirt, a fitted vest and flared trousers, mid-dance step on a glowing tiled dance floor. A mirror ball scatters light spots around, warm saturated colours, soft focus glow, vintage film grain. Big joyful smile. Aspect ratio 4:5. [NEG1]

Tip: `Best for: party invite post.`

**49. 1960s Black & White Classic**: `1960s-bw-classic-suit` · 4:5 · gemini
> [LOCKM] Create a classic 1960s black and white studio portrait of me in a dark suit, a thin tie and neatly combed hair, sitting on a carved wooden armchair and looking at the camera with a gentle smile. Soft studio light, fine film grain, timeless elegant feel. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a classic DP. Write "sepia tone" for an older look.`

**50. 1980s Railway Platform Film Still**: `1980s-railway-film-still` · 4:5 · chatgpt
> [LOCKM] Create a 1980s Hindi film still of me waiting on an old railway platform with a vintage leather suitcase, wearing a checked shirt, a sleeveless sweater and wide trousers. An old train and steam in the background, morning light through the platform roof. Faded warm film colours, slight grain, nostalgic movie mood. No text. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Add "holding a transistor radio" for fun.`

---

### 6.11 `festival`: H2 "Festival Look Prompts for Men"
Intro: `Festive outfits for Diwali, Holi, Eid, Navratri and Independence Day. Each look keeps your face and adds the festival around you.`

**51. Diwali Kurta with Diyas**: `diwali-kurta-diyas` · 4:5 · gemini
> [LOCKM] Create a festive Diwali photo of me at home in a mustard silk kurta and white pyjama, holding a lit clay diya near my chest. Rows of glowing diyas, fairy lights and a colourful rangoli around me, warm golden light on my face, joyful smile. Rich warm colours, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Diwali DP. Change the kurta to "maroon" or "royal blue".`

**52. Holi Colours on a White Kurta**: `holi-colours-white-kurta` · 4:5 · gemini
> [LOCKM] Create a joyful Holi photo of me laughing in a white kurta covered with pink, yellow and green gulal, colour powder floating in the air around me. Bright daylight, festive outdoor courtyard, colourful splashes. My face is clearly visible with only a little colour on the cheeks. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Holi story. Write "more colour on the face" if you want the full Holi look.`

**53. Eid Kurta with a Lantern**: `eid-kurta-lantern` · 4:5 · gemini
> [LOCKM] Create a festive Eid portrait of me in an ivory kurta pyjama with fine embroidery and a light grey waistcoat, standing in a courtyard decorated with hanging brass lanterns and fairy lights at dusk. A thin crescent moon in the evening sky, warm lantern glow on my face, gentle smile. Elegant and respectful, 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Eid DP. Add "attar bottle and dates on a small table" for detail.`

**54. 15 August Tricolour Kites on a Rooftop**: `tricolour-kites-rooftop` · 4:5 · gemini
> [LOCKM] Create a proud Independence Day photo of me on a rooftop in a white kurta with a light saffron-and-green stole, holding a kite string, with saffron, white and green kites flying in a clear blue sky behind me. Bright morning light, happy expression. The colours appear only on the stole and the kites, used respectfully. Aspect ratio 4:5. [NEG1]

Tip: `Best for: 15 August or 26 January DP.`

**55. Navratri Kediyu with Dandiya Sticks**: `navratri-kediyu-dandiya` · 4:5 · gemini
> [LOCKM] Create a festive Navratri photo of me in a traditional colourful kediyu top with mirror work and a red dhoti-style bottom, holding decorated dandiya sticks mid-dance. Garba night decor with string lights and colourful fabric canopies behind me, warm festive lights, big smile. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Navratri post. Write "black and gold kediyu" for a modern look.`

---

### 6.12 `simple`: H2 "Simple Short Prompts for Men"
Intro: `Short and easy simple photo prompts for men. Copy one, paste it and you are done. The face-lock and avoid lines are already included.`

**56. Simple Studio Look**: `simple-studio-look` · 4:5 · gemini
> [LOCKM] Make this a clean professional studio portrait with soft light and a plain grey background. Aspect ratio 4:5. [NEG1]

Tip: `Best for: when you just want a better version of your own photo.`

**57. Simple Golden Hour Look**: `simple-golden-hour` · 4:5 · gemini
> [LOCKM] Put me outdoors at golden hour with warm sunlight and a softly blurred green park behind me. Aspect ratio 4:5. [NEG1]

Tip: `Best for: quick DP.`

**58. Simple Black & White**: `simple-black-white` · 4:5 · gemini
> [LOCKM] Turn this into a sharp black and white portrait with soft contrast and a dark background. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a classic profile photo.`

**59. Simple Kurta Look**: `simple-kurta-look` · 4:5 · gemini
> [LOCKM] Change my outfit to a simple white kurta and keep the background as a warm, softly blurred festive room. Aspect ratio 4:5. [NEG1]

Tip: `Best for: festival wishes on WhatsApp.`

**60. Simple Background Change**: `simple-background-change` · 4:5 · gemini
> [LOCKM] Keep my pose and clothes the same and only change the background to a beach at sunset. Aspect ratio 4:5. [NEG1]

Tip: `Best for: when you like your photo and only want a new place. Replace "a beach at sunset" with any place.`

---

## 7. Copy below the prompts (exact text, small edits allowed)

### H2 "How to Write Your Own Prompt for Men"
`Every good men prompt has the same 8 parts. Fill them in, in this order:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock | *Use the uploaded photo only as the face reference for me…* |
| 2 | Pose | *standing with my arms loosely crossed* |
| 3 | Outfit and fabric | *cream silk kurta with a maroon Nehru jacket* |
| 4 | Grooming | *keep my beard and hairline exactly the same* |
| 5 | Place | *old haveli courtyard with carved arches* |
| 6 | Light | *warm afternoon light from the left* |
| 7 | Camera and size | *85mm lens, shallow depth of field, aspect ratio 4:5* |
| 8 | Avoid list | *Avoid: changed face, extra fingers, text, watermark.* |

Under the table, put two copyable boxes using the existing `CopyButton`:
- **Face-lock line:** the `[LOCKM]` text
- **Avoid line:** the `[NEG1]` text

### H2 "How to Use These Prompts in Gemini"
1. Open **gemini.google.com** or the Gemini app and sign in.
2. Tap **+ / Upload** and add one clear photo of yourself.
3. Paste the prompt you copied and send it.
4. Wait for the image, then download it.
5. Not quite right? Reply in the same chat with a short fix from the table below.

- Add the 4 Gemini screenshots only if Kishan provides them (see execution). **Do not** create fake screenshots.
- Note line: `Gemini's image editing model is often called "Nano Banana". These prompts work with it.`

### H2 "Men Photo Prompts for ChatGPT"
> Every prompt on this page also works in ChatGPT. Upload your photo, paste the prompt and send it. ChatGPT is usually better at **retro posters, colour-gel studio looks and illustrated styles**. Gemini is usually better at keeping your real face, beard and hairline close to the original. Free ChatGPT accounts have a daily image limit, so start with your favourite.

Line: `Best ChatGPT picks on this page: #3, #10, #20, #28, #34, #44, #46, #48 and #50.`
- Each number links to its card anchor.
- If the published order changes, update these numbers.

### H2 "Beard or Face Changed? Fixes That Work"
Intro: `AI tools often change small details on men's faces. Reply with these fixes in the same chat. Don't start a new chat.`

| Problem | Reply with this |
|---|---|
| Face doesn't look like me | `Keep my face exactly like the uploaded photo. Do not change my face shape, eyes, nose, lips or skin tone.` |
| Beard or moustache changed | `Keep my beard and moustache exactly as in my photo: same length, shape and density.` |
| Hairline or hairstyle changed | `Keep my real hairline and hairstyle from the photo. Do not add or remove hair.` |
| Looks fairer or older | `Keep my natural skin tone and real age. Do not lighten my skin or add wrinkles.` |
| Body looks bigger or thinner | `Keep my real body shape and size from the photo. Do not add muscles or slim me.` |
| Too small or too big next to the bike/car | `Keep realistic human proportions next to the vehicle. I am an average adult height.` |
| Extra fingers or strange hands | `Fix the hands so each hand has five natural fingers.` |
| Text or watermark appeared | `Remove all text, logos and watermarks from the image.` |
| Gemini says it can't edit this image | Try a clearer photo of only yourself, in good light, without sunglasses. Then send the prompt again. |

Muted line: `Even with the best prompt, AI may change small details. Always check your face before you post.`

### H2 "Use Your Photos Safely"
- `Only upload your own photo, or a photo you have permission to use.`
- `Never upload photos of children, or of anyone who hasn't agreed to it.`
- `Don't create images that could fool people, such as fake uniforms, fake IDs or fake news photos.`
- `Read how Gemini and ChatGPT handle your photos in their privacy settings before uploading.` Link to Google's Gemini Apps Privacy Hub and OpenAI's privacy page, with `rel="nofollow noopener"`.

### FAQs (frontmatter `faqs:`; the layout renders them with FAQPage schema)
1. **Are these AI photo prompts for men free?**
   Yes. Every prompt on this page is free to copy and use in Gemini or ChatGPT. You only need your own account on those tools, and some of their features have daily limits.
2. **Which is better for men's photos: Gemini or ChatGPT?**
   Gemini usually keeps your real face, beard and hairline closer to the original, so it's our first choice for realistic, traditional and studio looks. ChatGPT is better for retro posters, colour-gel styles and anything with text. Every prompt here works in both.
3. **How do I keep my face and beard the same?**
   Upload a sharp, front-facing photo without sunglasses, and keep the face-lock line at the start of the prompt. If your beard or face still changes, reply in the same chat with a fix from the "Beard or Face Changed?" table.
4. **Can I change only my clothes or the background?**
   Yes. Use the simple prompts #59 (outfit) or #60 (background), or add "keep my pose and background the same" to any prompt so only the part you name changes.
5. **What is the trending prompt for men right now?**
   Right now the 3×3 Instagram grid, the Y2K night-flash street portrait and the window-blind shadow portrait are the most copied styles. You'll find them in the "Trending Prompts for Men" section, which we refresh every month.
6. **Which prompt is best for a WhatsApp or Instagram DP?**
   For a DP, use the warm WhatsApp DP portrait (#45), the black suit studio portrait (#6) or the black and white portrait (#16). They keep your face centred, so it fits a round crop.
7. **Can I make a LinkedIn headshot with these prompts?**
   Yes. Use #41 for a classic headshot or #42 for an office portrait. Keep "no beauty filter" in the prompt so the photo still looks like you in a video call.
8. **Do these prompts work with Nano Banana?**
   Yes. Nano Banana is the name of Gemini's image editing model, so every Gemini prompt on this page works with it.

### H2 "How We Made These Examples"
> Every sample photo on this page was made with AI by our editorial team using the exact prompt shown under it. To protect privacy, the "uploaded photo" was a **fictional AI-generated man**, never a real user's photo. Images were created with Google's Gemini image model in <month year>. AI results change from run to run, so your photo will look different, but the outfit, light and setting should match. We refresh the trending prompts every month and remove styles that stop working.

Fill `<month year>` with the real month. If Plan B was used (see execution), change the method sentence to match.

### Related posts block
Use the existing `RelatedPosts` component. **Only published posts.** When they are live, the most relevant are:
- `couple-photo-prompts`
- the saree prompts post (A35)
- the hairstyle prompts post (A34)
- the gym post (A38)
- the car & bike post (A39)
- the DP post (A49)
- the LinkedIn post (A56)

---

## 8. Images (summary; the full process is in execution.md)

- **60 gallery images + 1 hero.** Optional Gemini screenshots come from Kishan.
- **Master sizes:**
  - 4:5 → 1080×1350 JPG (q 90)
  - 1:1 → 1080×1080 JPG
  - 9:16 → 1080×1920 JPG
  - hero → 1200×630 JPG
  - The existing pipeline makes the WebP versions.
- **Filenames:** `men-prompt-{id}.jpg`, e.g. `men-prompt-cream-kurta-nehru-jacket-haveli.jpg`.
- **Alt text** (written after looking at the image; 80–140 characters, no stuffing):
  - Pattern: `AI photo for men: {what he is doing}, {outfit}, {place}, {light}`
  - Example: `AI photo for men: man sitting on haveli steps in a cream kurta and maroon Nehru jacket in warm afternoon light`
- Every image keeps the visible "AI-generated" badge.

---

## 9. Policy checklist for THIS page (on top of GOOGLE-SAFE-RULES.md)

- [ ] The count in the title, seoTitle, subhead and intro = the gallery items with accepted images.
- [ ] Every image matches its prompt (outfit, place, light). There are no reused images from the couple post.
- [ ] Only fictional adult men (25+). No celebrity look-alikes, no real people.
- [ ] No shirtless images, no smoking, alcohol or weapons, no police or army uniforms, no deity look-alikes.
- [ ] No vehicle, phone or clothing brands, and no readable logos or number plates. Regenerate if one appears.
- [ ] The tricolour (#54) appears only on kites and the stole, used respectfully: not on the ground, not below the waist.
- [ ] The gym prompts keep real body shape. The images show no exaggerated muscles.
- [ ] No body-image or skin-lightening wording anywhere.
- [ ] Hairstyle-focused prompts are not added here (that is A34's job), and no H2 uses "hairstyle prompt for men".
- [ ] The FAQ schema equals the visible FAQ. No HowTo, Review or AggregateRating markup.

---

## 10. Refresh plan

- **Every month:** replace 1–3 prompts in "Trending" with real new styles, add their images, update `updatedDate`, and keep the count honest.
- **Seasonal:** before Diwali, Eid, Holi, Navratri and wedding season (Nov–Feb), check that the festival and groom prompts still work, and re-run the image if the tools changed.
- **After 4–6 weeks:** check the Search Console queries for this URL. If many queries mention "boys", add a short "college look" section with 18+ adult examples only.
