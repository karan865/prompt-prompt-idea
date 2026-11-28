# PAGE SPEC — Saree AI Photo Prompts for Gemini & ChatGPT (post #3)

> **For:** Antigravity (Gemini). This file says **what** the page contains: every heading, every line of copy, all 40 prompts, the FAQs, image briefs, SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:** `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`.
> **Project:** `d:\1_programmins\6. MrMatch-SEO` (Astro 7).
> **Research behind this spec:**
> - `competitor-analysis.md` (this folder): every top-10 page read, plus 4 close competitors
> - `SEO-Documents/target-keywords/india/india-target-keywords.md` → A35
> - `SEO-Documents/target-keywords/india/india - SERP data/9. saree-prompt-for-gemini-SERP-CHECK.md`
> - ⚠️ The CSV in `related keywords/` is a copy of the men CSV. **Do not use it.** Keywords below come from A35 and the SERP's PASF.
>
> **Rule #1:** do not invent numbers, tests or claims. Everything on the page must be true when it goes live.

---

## 0. Why this page is built this way (read once)

**The SERP is very weak.**
- #1 is DR 5, #2 is DR 1 and #4 is DR 0. All three sites are 1–8 months old. SBMM calls it "Very easy win" (average DR 34).
- Four of the six sites cited in the AI Overview are DR 0–5.

**The ranking pages fail in clear ways:**
- AuraPrompt splits 40 prompts over 8 URLs and bakes "auraprompt.in" into every prompt as a watermark.
- AIPrompts.buzz says "100+" but has 10 prompts, all chiffon, and tells the AI to keep a "slim body".
- AIPromy hides prompts behind a login.
- PresetEditor says "200+" and has 4 prompts.
- **Nobody** covers Nauvari or Bengali drapes properly.

**Our edge comes from 8 things:**
1. All 40 prompts on **one** open page, with no login.
2. An honest count.
3. **15+ saree types and regional drapes.**
4. A saree **spec line** on every card (fabric, border, drape, pallu, blouse, jewellery).
5. A separate avoid line on every prompt.
6. A saree prompt formula with a swap table.
7. A face and drape fix table.
8. A cultural-respect line, a real author and a true "How we made these".

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | saree prompt for gemini | 8,100 | 7 | 35% | seoTitle, first sentence, H2 "How to Make a Saree Photo in Gemini", meta description, FAQ #2 |
| Core (alive) | saree prompt | 9,900 | 15 | 63% | seoTitle start, H1, intro, H2 "Trending Saree Prompts" |
| Core | gemini saree prompt | 8,100 | 25 | 29% | Gemini how-to H2 intro, badges |
| Section | trending saree prompt | 1,900 | 6 | 22% | H2 "Trending Saree Prompts" |
| Section | traditional saree prompt / traditional saree prompt for girl (PASF) | 720 | 16 | 17% | H2 "Traditional Silk Saree Prompts" |
| Section | saree prompt for chatgpt / chatgpt prompt for saree look (PASF) | 1,300 | 13 | 46% | H2 "Saree Prompts for ChatGPT", FAQ #4 |
| Section | prompt for gemini ai girl modern saree (PASF) | — | — | — | H2 "Modern Party Saree Prompts" |
| Section | prompt for saree look for girl / … instagram (PASF) | — | — | — | intro, FAQ #8 |
| Section | prompt for gemini ai girl in saree copy and paste (PASF) | — | — | — | H2 "Simple Short Saree Prompts" |
| Natural use | prompt for gemini girl in saree instagram, seen girl saree, retro saree prompt | — | — | — | retro section intro, FAQ #7 |

**Do NOT target on this page:**
- Saree **poses without AI** → C2 Saree Photo Pose Ideas (link only after it is published).
- Couple-in-saree prompts → `couple-photo-prompts` (link).
- Lehenga or outfit-change prompts → A47.

---

## 2. URL, meta, frontmatter

```yaml
title: "40 Saree AI Photo Prompts for Gemini & ChatGPT (Copy & Paste)"   # H1, 61 chars
seoTitle: "Saree Prompt for Gemini: 40 AI Saree Photo Prompts (2026)"          # <title>, 57 chars
subhead: "40 free prompts · a sample photo with every prompt · face and drape stay right · no login"
aiNote: "All sample photos on this page are AI-generated with fictional women. No real person's photo was used."
faqTitle: "Saree Prompt FAQs"
description: "Copy-paste saree prompts for Gemini & ChatGPT with a sample photo each: Banarasi, Kanjeevaram, Kerala kasavu, Bengali, Nauvari, black & retro. Face stays same."
slug: "saree-ai-photo-prompts"        # URL: https://photopromptideas.com/saree-ai-photo-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "saree"
occasions: ["wedding-engagement", "indian-festivals"]
countries: ["in", "global"]
keywordIds: ["A35"]
mainKeyword: "saree prompt for gemini"
supportingKeywords:
  - "saree prompt"
  - "gemini saree prompt"
  - "trending saree prompt"
  - "traditional saree prompt"
  - "saree prompt for chatgpt"
  - "prompt for saree look for girl"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./saree-prompt-hero.jpg"
  alt: "Three AI saree photo prompt results: emerald Banarasi silk in a haveli, Kerala kasavu saree by the backwaters and a 1970s polka-dot saree studio portrait"
ogImage: "./saree-prompt-hero.jpg"
featured: true
trending: true
draft: true
```

**Rules:**
- The `description` must be 120–160 characters.
- **Count rule:** "40" appears only if 40 prompts with accepted images are published. Otherwise use the real number everywhere.
- If the seoTitle year is no longer current when it goes live, change it.

**Hero:** `saree-prompt-hero.jpg`, 1200×630. A collage of the accepted #5, #10 and #24 images, with no text.

---

## 3. Page layout, top to bottom

```
Breadcrumb: Home › AI Photo Prompts › Saree
H1 + subhead + LastUpdated + author byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
Photo checklist (5 bullets)
Jump-to chips
[Ad 1]
H2 Trending Saree Prompts (December 2026) (4)             section: trending
H2 Traditional Silk Saree Prompts (5)                      section: silk
H2 Regional Saree Looks: Kasavu, Bengali, Nauvari & More (6)   section: regional
[Ad 2]
H2 Black Saree Prompts (3)                                 section: black
H2 Red Bridal & Wedding Saree Prompts (4)                  section: bridal
H2 Retro 60s, 70s, 80s & 90s Saree Prompts (4)             section: retro
[Ad 3]
H2 Modern Party Saree Prompts (4)                          section: modern
H2 Festival Saree Prompts (4)                              section: festival
H2 Saree Collage & Photo Strip Prompts (2)                 section: collage
H2 Saree Prompts for ChatGPT (2 + what changes)            section: chatgpt
H2 Simple Short Saree Prompts (2)                          section: simple
[Ad 4]
H2 How to Write Your Own Saree Prompt (formula + swap table + 2 copy boxes)
H2 How to Make a Saree Photo in Gemini (5 steps)
H2 Face or Saree Looks Wrong? Fixes That Work (table)
H2 Respect & Safety
H2 How We Made These Examples
FAQ (title "Saree Prompt FAQs")
Author box · Share bar · Related posts
```

**Ads:** at most 4, only at the marked places. Never between a prompt and its Copy button.

---

## 4. Copy above the prompts

### Intro (~120 words)
> Want a **saree prompt for Gemini** that keeps your face and gets the drape right? This page has 40 copy-paste saree prompts for Google Gemini and ChatGPT, and every one shows the sample photo it made. They cover Banarasi, Kanjeevaram and Paithani silks, regional looks such as Kerala kasavu, Bengali lal-paar and Maharashtrian Nauvari, plus black, bridal, retro, party and festival sarees. Each card lists the fabric, border, drape and jewellery, so you know exactly what you'll get. All prompts are open, with no login. Pick a look, tap **Copy prompt**, upload one clear photo of yourself and paste. If the face or pallu comes out wrong, use the fix table below.

### Quick start (`HowToSteps`, tool="both")
1. **Copy a prompt.** Tap *Copy prompt* under the saree look you like.
2. **Upload your photo.** Open Gemini or ChatGPT and upload one clear, front-facing photo of yourself. Waist-up works best.
3. **Paste and send.** Paste the prompt and send it. Save the result, or reply with a fix from the table below.

Tip line: `Tip: Gemini usually keeps your face closest to the original. ChatGPT is good for retro posters, illustrations and text.`

### Photo checklist (`Checklist`, title "Which photo should you upload?")
- Your face is sharp and facing the camera.
- Daylight or bright indoor light, with no heavy beauty filter.
- A waist-up or half-body photo, so the AI can place the drape well.
- Only you in the photo.
- Your hair visible as you normally wear it.

### Jump-to chips
`Trending · Silk · Regional · Black · Bridal · Retro · Party · Festival · Collage · ChatGPT · Simple · Fix · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens)

| Token | Expand to (exactly) |
|---|---|
| `[LOCKW]` | `Use the uploaded photo only as the face reference for me. Keep my face, skin tone, hairstyle, age and body shape exactly the same. Do not slim, reshape or lighten me.` |
| `[NEG1]` | `Avoid: changed face, extra people, extra fingers, distorted hands, plastic or over-smoothed skin, lighter skin tone, text, logos, watermark.` |
| `[NEG1T]` | `Avoid: changed face, extra people, extra fingers, distorted hands, plastic skin, lighter skin tone, spelling mistakes, logos, watermark.` |
| `[SKIN]` | `Natural skin texture with visible pores, no beauty filter.` |

**Spec line:** every card has a `spec` value. It is shown under the H3 as a small muted line (see execution §2.2). Format: `Fabric · Colour · Border · Drape · Pallu · Blouse · Jewellery`.

---

## 6. The 40 prompts

**Card format:**
- `id`, `section`, `uploads: 1`, `aspect`, `model`, `title`, `spec`
- `prompt`: tokens expanded
- `tip`: starts with "Best for: …"
- `src` / `alt`

---

### 6.1 `trending`: H2 "Trending Saree Prompts (December 2026)"
Intro: `The saree looks people are copying most this month. This trending saree prompt list is refreshed every month.`

**1. Vintage Window Light with Jasmine Gajra**: `vintage-window-jasmine` · 4:5 · gemini
Spec: `Mysore silk · ivory · thin gold border · Nivi drape · pallu on left shoulder · elbow-sleeve ivory blouse · small gold studs, jasmine gajra`
> [LOCKW] Create a soft vintage portrait of me sitting by an old wooden window in an ivory Mysore silk saree with a thin gold border, Nivi drape with the pallu over my left shoulder, a matching elbow-sleeve blouse, small gold studs and a fresh jasmine gajra in a low bun. Warm late-afternoon light through the window, gentle film grain, calm half-smile. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Swap ivory for "dusty rose".`

**2. Monsoon Balcony with a Transparent Umbrella**: `monsoon-balcony-umbrella` · 4:5 · gemini
Spec: `Georgette · white · thin red border · Nivi drape · pallu on left shoulder · red short-sleeve blouse · small silver jhumkas`
> [LOCKW] Create a monsoon photo of me standing on a home balcony holding a clear umbrella, wearing a white georgette saree with a thin red border, Nivi drape, the pallu neatly over my left shoulder, a red short-sleeve blouse and small silver jhumkas. Light rain, wet green plants, soft grey daylight, happy expression. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: rainy-day story. Write "yellow umbrella" for a colour pop.`

**3. Cotton Saree with White Sneakers in a Café**: `cotton-saree-sneakers-cafe` · 4:5 · gemini
Spec: `Handloom cotton · mustard · black temple border · Nivi drape · pallu pinned · black half-sleeve blouse · oxidised silver earrings`
> [LOCKW] Create a modern casual photo of me in a bright café, wearing a mustard handloom cotton saree with a black temple border, Nivi drape with the pallu pinned at the shoulder, a black half-sleeve blouse, oxidised silver earrings and clean white sneakers. I sit on a high stool with a coffee cup, smiling. Soft daylight, plants and wooden tables blurred behind. [SKIN] 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: office-wear or college fest post.`

**4. Saree on a Vintage Scooter**: `saree-vintage-scooter` · 4:5 · chatgpt
Spec: `Chiffon · coral pink · plain border · Nivi drape · pallu tucked · white short-sleeve blouse · round sunglasses on head`
> [LOCKW] Create a playful retro photo of me sitting sideways on a parked pastel-blue vintage scooter on a quiet seaside road, wearing a coral pink chiffon saree with the pallu tucked at the waist, a white short-sleeve blouse and round sunglasses pushed up on my head. Warm sunny afternoon, palm trees, slightly faded film colours. Big smile. No brand names. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Remove the sunglasses to keep your eyes clear.`

---

### 6.2 `silk`: H2 "Traditional Silk Saree Prompts"
Intro: `Classic Indian silks with the right weave, border and jewellery. Use these traditional saree prompts for weddings, pujas and family functions.`

**5. Emerald Banarasi Silk in a Haveli**: `emerald-banarasi-haveli` · 4:5 · gemini
Spec: `Banarasi silk · emerald green · gold zari border and buttis · Nivi drape · pallu on left shoulder · matching blouse · gold jhumkas, small bindi`
> [LOCKW] Create an ultra-realistic portrait of me standing in a sunlit haveli courtyard with carved arches, wearing a deep emerald green Banarasi silk saree with a gold zari border and small zari buttis, Nivi drape with the pallu over my left shoulder, a matching emerald blouse, gold jhumkas and a small bindi. Warm golden-hour light, graceful pose with one hand holding the pallu. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: festival DP. Write your real saree colour, e.g. "wine red Banarasi".`

**6. Magenta Kanjeevaram on Temple-Style Steps**: `magenta-kanjeevaram-steps` · 4:5 · gemini
Spec: `Kanjeevaram silk · magenta · wide gold korvai border · Nivi drape · pallu on left shoulder · gold blouse · temple jewellery, jasmine in braid`
> [LOCKW] Create a traditional South Indian portrait of me sitting on old carved stone steps, wearing a magenta Kanjeevaram silk saree with a wide gold contrast border, Nivi drape with the pallu over my left shoulder, a gold silk blouse, a temple-jewellery necklace, jhumkas and jasmine flowers in a long braid. Soft morning light, rich silk sheen. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Pongal or wedding post. Try "mango yellow with a green border".`

**7. Peacock Paithani by a Wada Window**: `peacock-paithani-wada` · 4:5 · gemini
Spec: `Paithani silk · purple · green-gold peacock-motif pallu · Nivi drape · pallu spread on left arm · green blouse · nath, green bangles`
> [LOCKW] Create a Maharashtrian portrait of me beside a wooden window in an old wada-style house, wearing a purple Paithani silk saree with a green-and-gold border and a peacock-motif pallu spread over my left arm, a green blouse, a pearl nath, green glass bangles and a crescent bindi. Warm side light. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Gudi Padwa post.`

**8. Mysore Silk Crepe in a Garden**: `mysore-silk-garden` · 4:5 · gemini
Spec: `Mysore crepe silk · sky blue · thin gold border · Nivi drape · pallu pleated on left shoulder · matching blouse · pearl studs`
> [LOCKW] Create an elegant, simple portrait of me walking in a green garden in a sky-blue Mysore crepe silk saree with a thin gold border, neat Nivi pleats and the pallu pleated on my left shoulder, a matching blouse and pearl studs. Soft morning daylight, gentle smile. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: office function or family lunch.`

**9. Tussar Silk with Hand-Painted Motifs**: `tussar-silk-studio` · 4:5 · gemini
Spec: `Tussar silk · natural beige · hand-painted madhubani-style border · Nivi drape · pallu on left shoulder · rust blouse · terracotta jewellery`
> [LOCKW] Create a warm studio portrait of me in a natural beige Tussar silk saree with a hand-painted folk-art border in rust and black, Nivi drape with the pallu over my left shoulder, a rust blouse and terracotta jewellery. Warm earthy backdrop, soft light from the left, calm expression. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: art-lover or handloom-day post.`

---

### 6.3 `regional`: H2 "Regional Saree Looks: Kasavu, Bengali, Nauvari & More"
Intro: `Each state has its own weave and its own way of draping. These prompts name the drape correctly, so Gemini doesn't mix up a Bengali saree with a Gujarati one.`

**10. Kerala Kasavu Saree by the Backwaters**: `kerala-kasavu-backwaters` · 4:5 · gemini
Spec: `Kasavu cotton · off-white · broad gold zari border · Nivi drape · pallu on left shoulder · gold blouse · temple necklace, jasmine`
> [LOCKW] Create a serene Kerala photo of me standing by calm backwaters with coconut palms, wearing an off-white kasavu saree with a broad gold zari border, Nivi drape, a gold blouse, a traditional gold temple necklace, jhumkas and jasmine in my hair. Soft golden sunset light on the water. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Onam or Vishu post. Add "pookalam flower rangoli in front" for Onam.`

**11. Bengali Lal-Paar Saree in Atpoure Drape**: `bengali-lal-paar-atpoure` · 4:5 · gemini
Spec: `Garad silk · white · wide red border · Bengali Atpoure drape (box pleats, pallu over right shoulder) · red blouse · shankha-pola bangles, big red bindi`
> [LOCKW] Create a festive Bengali portrait of me in an old house with green wooden windows, wearing a white garad silk saree with a wide red border in the traditional Bengali Atpoure drape (box pleats in front, pallu brought over the right shoulder), a red blouse, white shankha and red pola bangles and a big red bindi. Soft daylight, warm festive mood. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Durga Puja or Poila Baishakh post.`

**12. Maharashtrian Nauvari on Fort Steps**: `nauvari-fort-steps` · 4:5 · gemini
Spec: `Nauvari (nine-yard) silk · green · gold border · kashta drape · pallu over left shoulder · green blouse · nath, chandrakor bindi`
> [LOCKW] Create a proud Maharashtrian portrait of me on old stone fort steps, wearing a green nine-yard Nauvari silk saree in the traditional kashta drape with a gold border, a green blouse, a pearl nath nose ring and a crescent chandrakor bindi. Golden evening light, hills behind. Confident smile. [SKIN] 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Gudi Padwa or Shiv Jayanti post. Write "pink Nauvari" for a softer look.`

**13. Gujarati Bandhani with a Seedha Pallu**: `gujarati-bandhani-seedha-pallu` · 4:5 · gemini
Spec: `Bandhani georgette · red and yellow tie-dye · gota border · Gujarati seedha pallu (pallu from back over right shoulder, spread in front) · red blouse · silver oxidised jewellery`
> [LOCKW] Create a Gujarati-style portrait of me in a courtyard with mirror-work torans, wearing a red-and-yellow Bandhani saree with a gota border in the Gujarati seedha pallu drape, with the pallu coming over my right shoulder and spread across the front, a red blouse and oxidised silver jewellery. Bright warm daylight. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Navratri or a family wedding.`

**14. Pochampally Ikat in a Handloom Village**: `pochampally-ikat-handloom` · 4:5 · gemini
Spec: `Pochampally ikat silk · indigo and white geometric · plain border · Nivi drape · pallu on left shoulder · white blouse · silver jhumkas`
> [LOCKW] Create a natural portrait of me standing beside a wooden handloom in a village weaving shed, wearing an indigo-and-white Pochampally ikat silk saree with sharp geometric patterns, Nivi drape, a white blouse and silver jhumkas. Soft light from an open door, earthy textures. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: National Handloom Day post.`

**15. Sambalpuri Saree in a Courtyard**: `sambalpuri-courtyard` · 4:5 · gemini
Spec: `Sambalpuri cotton ikat · maroon with black and white motifs · temple border · Nivi drape · pallu on left shoulder · black blouse · silver filigree earrings`
> [LOCKW] Create a warm photo of me in a village courtyard with a tulsi platform, wearing a maroon Sambalpuri ikat cotton saree with black-and-white traditional motifs and a temple border, Nivi drape, a black blouse and silver filigree earrings. Late-afternoon sunlight, relaxed smile. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Odisha festival post.`

---

### 6.4 `black`: H2 "Black Saree Prompts"
Intro: `Black sarees are among the most-searched saree looks. Here are three very different ones: party, minimal and retro.`

**16. Black Sequin Chiffon at a Party**: `black-sequin-chiffon-party` · 4:5 · gemini
Spec: `Chiffon · black · fine silver sequin border · Nivi drape · pallu on left shoulder · black elbow-sleeve blouse · silver statement earrings`
> [LOCKW] Create an elegant evening photo of me at a rooftop party with warm fairy lights, wearing a black chiffon saree with a fine silver sequin border, Nivi drape with the pallu over my left shoulder, a black elbow-sleeve blouse and silver statement earrings. City lights bokeh behind, soft warm key light on my face. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: party or New Year post.`

**17. Minimal Black Cotton with Oxidised Silver**: `black-cotton-oxidised` · 4:5 · gemini
Spec: `Handloom cotton · black · thin white border · Nivi drape · pallu pinned · white blouse · oxidised silver jhumkas, small black bindi`
> [LOCKW] Create a minimal portrait of me against a plain white-washed wall, wearing a black handloom cotton saree with a thin white border, the pallu neatly pinned, a white blouse, big oxidised silver jhumkas and a small black bindi. Soft window daylight, clean simple composition. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: work or college DP.`

**18. Black Silk Saree at Dusk (Retro Look)**: `black-silk-dusk-retro` · 4:5 · chatgpt
Spec: `Silk · black · thin gold border · Nivi drape · pallu flowing in wind · black short-sleeve blouse · gold hoops, red lipstick`
> [LOCKW] Create a 1990s film-style portrait of me on an old terrace at dusk, wearing a black silk saree with a thin gold border, the pallu flowing in the evening breeze, a black short-sleeve blouse, gold hoop earrings and a soft red lip. A purple-orange sky, warm vintage film colours, slight grain, calm look over my shoulder. [SKIN] Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. This is the "seen girl" style many people search for.`

---

### 6.5 `bridal`: H2 "Red Bridal & Wedding Saree Prompts"
Intro: `For brides, wedding guests and anniversaries. Mention your real jewellery to get closer to your own look.`

**19. Red Banarasi Bridal in a Mandap**: `red-banarasi-bridal-mandap` · 4:5 · gemini
Spec: `Banarasi silk · bridal red · heavy gold zari · Nivi drape · pallu over head and left shoulder · red blouse · kundan set, maang tikka, chooda`
> [LOCKW] Create a bridal portrait of me sitting under a flower-decorated mandap, wearing a bridal red Banarasi silk saree with heavy gold zari, the pallu draped over my head and left shoulder, a red blouse, a kundan necklace set, a maang tikka and red-and-white chooda bangles. Warm festive light, marigold and rose decor, gentle smile. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding DP. Write "maroon" or "pink" for a modern bride.`

**20. Pastel Organza as a Wedding Guest**: `pastel-organza-wedding-guest` · 4:5 · gemini
Spec: `Organza · pastel peach · floral embroidered border · Nivi drape · pallu on left shoulder · peach blouse · pearl drop earrings`
> [LOCKW] Create a daytime wedding-guest photo of me in a garden decorated with white flowers, wearing a pastel peach organza saree with a floral embroidered border, Nivi drape, a peach blouse and pearl drop earrings. Soft bright daylight, a natural laugh. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: wedding-guest post. Try "mint green" or "lilac".`

**21. Haldi in a Yellow Saree**: `haldi-yellow-saree` · 4:5 · gemini
Spec: `Cotton silk · bright yellow · thin pink border · Nivi drape · pallu tucked · yellow blouse · marigold flower jewellery`
> [LOCKW] Create a joyful haldi photo of me sitting on a low wooden chowki in a bright yellow cotton-silk saree with a thin pink border, the pallu tucked at the waist, a yellow blouse and fresh marigold flower jewellery, turmeric paste on my cheeks, laughing as yellow petals fall. Bright daylight, festive marigold decor. [SKIN] 35mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: haldi story.`

**22. Silver Tissue Saree at a Reception**: `silver-tissue-reception` · 4:5 · gemini
Spec: `Tissue silk · silver · embellished border · Nivi drape · pallu on left shoulder · silver blouse · diamond-look earrings`
> [LOCKW] Create a glamorous reception-night portrait of me in a shimmering silver tissue silk saree with an embellished border, Nivi drape, a silver blouse and diamond-look earrings, standing in a grand hall with a crystal chandelier. Warm key light on my face, soft bokeh behind. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: reception or anniversary post.`

---

### 6.6 `retro`: H2 "Retro 60s, 70s, 80s & 90s Saree Prompts"
Intro: `Old Bollywood and vintage studio looks. This is the retro saree look behind most "prompt for saree look for girl Instagram" searches.`

**23. 1960s Black & White Bouffant**: `1960s-bw-bouffant` · 4:5 · gemini
Spec: `Silk · light (shown in B&W) · thin border · Nivi drape · pallu on left shoulder · puff-sleeve blouse · winged eyeliner, bouffant bun`
> [LOCKW] Create a classic 1960s black and white studio portrait of me in a light silk saree with a thin border, Nivi drape, a puff-sleeve blouse, winged eyeliner and a bouffant bun with a flower, sitting on a carved wooden sofa and looking at the camera. Soft studio light, fine film grain, timeless look. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a classic DP. Write "sepia" for an older look.`

**24. 1970s Polka-Dot Studio Portrait**: `1970s-polka-dot-studio` · 4:5 · chatgpt
Spec: `Georgette · navy with white polka dots · plain border · Nivi drape · pallu on left shoulder · white sleeveless-collar blouse · big round earrings`
> [LOCKW] Create a 1970s colour studio portrait of me in a navy georgette saree with white polka dots, Nivi drape, a white blouse with a collar, big round earrings and a side-swept hairstyle with a scarf, against a mustard-yellow backdrop. Warm saturated film colours, soft focus glow, slight grain. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post.`

**25. 1980s Small-Town Studio Photo**: `1980s-painted-backdrop-studio` · 4:5 · gemini
Spec: `Silk · bottle green · gold border · Nivi drape · pallu on left shoulder · matching blouse · gold chain, flowers in braid`
> [LOCKW] Create a photo that looks like a 1980s Indian small-town photo studio picture of me in a bottle-green silk saree with a gold border, sitting on a chair in front of a painted garden-and-waterfall backdrop with a plastic flower vase beside me. Slightly faded colours, flash shadows, a white border like an old printed photo. Aspect ratio 4:5. [NEG1]

Tip: `Best for: family WhatsApp group fun.`

**26. 1990s Chiffon on a Windy Hilltop**: `1990s-chiffon-hilltop` · 4:5 · chatgpt
Spec: `Chiffon · lemon yellow · plain border · Nivi drape · pallu flowing in wind · yellow elbow-sleeve blouse · small studs`
> [LOCKW] Create a 1990s Bollywood-style film still of me standing on a green hilltop with snowy mountains behind, wearing a lemon-yellow chiffon saree, the pallu flowing in the wind, a matching elbow-sleeve blouse and small studs, smiling with my arms slightly open. Soft glow, hand-painted film colours, slight grain. No title text. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram post. Write "pink" for another classic colour.`

---

### 6.7 `modern`: H2 "Modern Party Saree Prompts"
Intro: `Organza, georgette, sequins and modern drapes. Use these when you want a modern saree look for a party or an office event.`

**27. Organza Floral Editorial**: `organza-floral-editorial` · 4:5 · gemini
Spec: `Organza · ivory · delicate floral embroidery · Nivi drape · pallu on left shoulder · ivory blouse · statement earrings`
> [LOCKW] Create an editorial fashion portrait of me in an ivory organza saree with delicate floral embroidery, Nivi drape with the pallu over my left shoulder, an ivory blouse and statement earrings. A clean studio with soft light and a pale pink backdrop, rich textile detail, natural pose. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: portfolio or engagement post.`

**28. Pastel Georgette at a Garden Party**: `pastel-georgette-garden` · 4:5 · gemini
Spec: `Georgette · lavender · thin silver border · Nivi drape · pallu on left shoulder · lavender blouse · pearl earrings`
> [LOCKW] Create a cheerful garden-party photo of me in a lavender georgette saree with a thin silver border, Nivi drape, a matching blouse and pearl earrings, holding a glass of juice. Soft sunlight through trees, pastel decor softly blurred, natural smile. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: kitty party or day event.`

**29. Saree with a Belt and a Blazer**: `saree-belt-blazer-office` · 4:5 · gemini
Spec: `Crepe · charcoal grey · plain · Nivi drape · pallu pleated and belted · white blouse · black blazer on shoulders, small hoops`
> [LOCKW] Create a modern office-event photo of me in a charcoal-grey crepe saree with the pallu pleated and held with a thin black belt at the waist, a white blouse, a black blazer over my shoulders and small gold hoops, standing in a bright glass-walled office. Confident smile. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Women's Day or office ethnic-day post.`

**30. Silver Sequin Cocktail Saree**: `silver-sequin-cocktail` · 4:5 · gemini
Spec: `Net with sequins · silver-grey · sequin all over · Nivi drape · pallu on left shoulder · silver blouse · drop earrings`
> [LOCKW] Create a cocktail-party portrait of me in a silver-grey sequinned net saree, Nivi drape, a silver blouse and long drop earrings, standing near a staircase with warm golden lights. Soft sparkle on the fabric, elegant pose. [SKIN] 85mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: sangeet or party post.`

---

### 6.8 `festival`: H2 "Festival Saree Prompts"
Intro: `Saree looks for the festivals Indian families dress up for most. Each one keeps your face and adds the festival around you.`

**31. Diwali Silk with Diyas**: `diwali-silk-diyas` · 4:5 · gemini
Spec: `Silk · maroon · gold border · Nivi drape · pallu on left shoulder · gold blouse · gold jhumkas`
> [LOCKW] Create a festive Diwali photo of me at home in a maroon silk saree with a gold border, Nivi drape, a gold blouse and jhumkas, holding a lit diya near my face. Rows of diyas, fairy lights and a colourful rangoli around me, warm golden glow. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Diwali DP.`

**32. Durga Puja Pandal with a Dhunuchi**: `durga-puja-dhakai` · 4:5 · gemini
Spec: `Dhakai jamdani · red and white · woven motifs · Bengali Atpoure drape · pallu over right shoulder · red blouse · gold jewellery, sindoor`
> [LOCKW] Create a Durga Puja evening photo of me in a red-and-white Dhakai jamdani saree in the Bengali Atpoure drape, a red blouse and gold jewellery, holding a smoking dhunuchi with both hands at a decorated puja pandal with warm lights and drums blurred behind. Festive, joyful expression. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Durga Puja story. The pandal is shown without any idol face, by design.`

**33. Karwa Chauth under the Moon**: `karwa-chauth-moon` · 4:5 · gemini
Spec: `Georgette · bright red · gold gota border · Nivi drape · pallu over head · red blouse · maang tikka, mehendi`
> [LOCKW] Create a Karwa Chauth night photo of me on a rooftop in a bright red georgette saree with a gold gota border, the pallu over my head, a red blouse, a maang tikka and mehendi on my hands, holding a decorated sieve and a small diya with a full moon in the sky. Warm diya glow, soft night blue. [SKIN] Aspect ratio 4:5. [NEG1]

Tip: `Best for: Karwa Chauth post.`

**34. Teej in a Green Leheriya Saree**: `teej-green-leheriya` · 4:5 · gemini
Spec: `Leheriya chiffon · green · gota border · Nivi drape · pallu on left shoulder · green blouse · green bangles, mehendi`
> [LOCKW] Create a Teej photo of me sitting on a flower-decorated swing in a monsoon garden, wearing a green leheriya chiffon saree with a gota border, Nivi drape, a green blouse, green glass bangles and fresh mehendi. Soft cloudy light, light drizzle, happy smile. [SKIN] 50mm lens. Aspect ratio 4:5. [NEG1]

Tip: `Best for: Hariyali Teej post.`

---

### 6.9 `collage`: H2 "Saree Collage & Photo Strip Prompts"
Intro: `One prompt, several photos. These multi-frame saree prompts are great for an Instagram carousel.`

**35. 2×2 Four-Frame Saree Selfie Grid**: `saree-2x2-selfie-grid` · 4:5 · gemini
Spec: `Silk · rani pink · gold border · Nivi drape · pallu on left shoulder · gold blouse · gold jhumkas`
> [LOCKW] Create a 2×2 grid of four photos of me in the same rani pink silk saree with a gold border and gold jhumkas, separated by thin white lines. Frame 1: close-up smiling selfie. Frame 2: half-body, holding the pallu. Frame 3: looking away, laughing. Frame 4: full-length standing by a window. Same soft daylight in all four frames, same face in every frame. [SKIN] Aspect ratio 4:5. [NEG1]

Tip: `Best for: Instagram carousel.`

**36. Three-Photo Polaroid Strip**: `saree-polaroid-strip` · 9:16 · chatgpt
Spec: `Cotton · indigo · white block-print border · Nivi drape · pallu on left shoulder · white blouse · silver earrings`
> [LOCKW] Create a vertical strip of three polaroid photos of me in an indigo block-print cotton saree with a white border, taped on a cream background with dried flowers: a smiling close-up, a twirl with the pleats moving and a candid laugh with a cup of chai. Soft warm light, real paper texture. Aspect ratio 9:16. [NEG1]

Tip: `Best for: Instagram story.`

---

### 6.10 `chatgpt`: H2 "Saree Prompts for ChatGPT"
Intro (paragraph, then the 2 cards):
> Every saree prompt on this page also works in ChatGPT: upload your photo, paste and send. ChatGPT is usually better at **illustrated styles and text on the image**, like the two prompts below. Gemini is usually better at keeping your real face. Free ChatGPT accounts have a daily image limit, so start with your favourite. Best ChatGPT picks on this page: #4, #18, #24, #26, #36, #37 and #38.

(Each `#n` links to its card anchor. If the published order changes, update the numbers.)

**37. Watercolour Saree Illustration**: `saree-watercolour-illustration` · 4:5 · chatgpt
Spec: `Silk · teal · gold border · Nivi drape · pallu on left shoulder · gold blouse · small jhumkas`
> [LOCKW] Turn me into a soft watercolour illustration on textured paper, wearing a teal silk saree with a gold border and small jhumkas, waist-up, with a few painted lotus flowers around me. Loose brush strokes, pastel washes, white paper edges. Keep my face clearly recognisable. Aspect ratio 4:5. [NEG1]

Tip: `Best for: printing as a gift.`

**38. Vintage Magazine Cover with Your Name**: `saree-magazine-cover-name` · 4:5 · chatgpt
Spec: `Banarasi silk · royal blue · silver zari · Nivi drape · pallu on left shoulder · silver blouse · silver jhumkas`
> [LOCKW] Create a glossy vintage-style magazine cover of me in a royal blue Banarasi silk saree with silver zari and silver jhumkas, posing gracefully in a bright studio. Big title at the top: "SAREE". Small cover line: "[your name]: The Festive Issue". Clean fashion layout, sharp studio light. [SKIN] Aspect ratio 4:5. [NEG1T]

Tip: `Best for: a fun DP. Replace [your name]. Do not use a real magazine's name.`

---

### 6.11 `simple`: H2 "Simple Short Saree Prompts"
Intro: `Copy and paste in one tap. These short saree prompts are good for a first try. The face-lock line is already included.`

**39. Simple Red Silk Saree**: `simple-red-silk-saree` · 4:5 · gemini
Spec: `Silk · red · gold border · Nivi drape · pallu on left shoulder · matching blouse · gold jhumkas`
> [LOCKW] Dress me in a red silk saree with a gold border, Nivi drape with the pallu on my left shoulder, and gold jhumkas, in soft daylight with a softly blurred festive background. Aspect ratio 4:5. [NEG1]

Tip: `Best for: a quick festive DP. Change "red" to any colour.`

**40. Simple Saree Outfit Change Only**: `simple-saree-outfit-change` · 4:5 · gemini
Spec: `Any fabric · your choice · your choice · Nivi drape · pallu on left shoulder · matching blouse · simple earrings`
> [LOCKW] Keep my pose and background the same and only change my outfit to a [colour] [fabric] saree with a matching blouse, Nivi drape with the pallu on my left shoulder, and simple earrings. Aspect ratio 4:5. [NEG1]

Tip: `Best for: when you like your photo and only want the saree. Replace [colour] and [fabric], e.g. "peach chiffon".`

---

## 7. Copy below the prompts

### H2 "How to Write Your Own Saree Prompt"
`A good saree prompt names the fabric, the drape and the jewellery. Fill these 9 parts in order:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock | *Use the uploaded photo only as the face reference for me…* |
| 2 | Fabric + colour + border | *emerald Banarasi silk with a gold zari border* |
| 3 | Drape + pallu side | *Nivi drape, pallu over my left shoulder* |
| 4 | Blouse | *matching elbow-sleeve blouse* |
| 5 | Jewellery, hair, bindi | *gold jhumkas, jasmine in a low bun, small bindi* |
| 6 | Place | *sunlit haveli courtyard with carved arches* |
| 7 | Light | *warm golden-hour light* |
| 8 | Camera, skin, size | *85mm lens, natural skin with visible pores, aspect ratio 4:5* |
| 9 | Avoid list | *Avoid: changed face, extra fingers, lighter skin tone, text, watermark.* |

**Swap table** (H3 "Swap these words to change the look"):

| Change | Words you can use |
|---|---|
| Drape | Nivi (most common) · Bengali Atpoure · Maharashtrian Nauvari (kashta) · Gujarati seedha pallu · Kerala style · pallu pinned / pallu flowing / pallu over head |
| Fabric | Banarasi · Kanjeevaram · Paithani · Mysore silk · Tussar · kasavu · garad · Dhakai jamdani · Pochampally ikat · Sambalpuri · Bandhani · leheriya · chiffon · georgette · organza · tissue · cotton handloom |
| Jewellery | temple jewellery · kundan · polki · oxidised silver · pearl · gold jhumkas · nath · maang tikka · shankha-pola · green glass bangles |
| Place | haveli courtyard · temple-style stone steps · backwaters · fort steps · old wada window · garden · rooftop at dusk · studio backdrop |

Two `CopyButton` boxes: **Face-lock line** (`LOCKW`) and **Avoid line** (`NEG1`).

### H2 "How to Make a Saree Photo in Gemini"
Intro line: `This works whether you edit your own photo or create a new one. For your own face, always upload a photo.`
1. Open **gemini.google.com** or the Gemini app and sign in.
2. Tap **+ / Upload** and add one clear, front-facing photo of yourself.
3. Paste the saree prompt and send it.
4. Download the image you like.
5. Wrong drape or face? Reply in the same chat with a fix from the table below.

- Screenshots only if Kishan supplies them. **Never** fake them.
- Note: `Gemini's image model is often called "Nano Banana". Every gemini saree prompt here works with it.`

### H2 "Face or Saree Looks Wrong? Fixes That Work"
Intro: `Reply with these fixes in the same chat. Don't start a new chat.`

| Problem | Reply with this |
|---|---|
| Face doesn't look like me | `Keep my face exactly like the uploaded photo. Do not change my face shape, eyes, nose, lips or skin tone.` |
| Skin looks fairer or too smooth | `Keep my natural skin tone and real skin texture. No beauty filter, no skin lightening.` |
| Body looks slimmer or different | `Keep my real body shape from the photo. Do not slim or reshape me.` |
| Pallu on the wrong shoulder | `Move the pallu over my left shoulder in a neat Nivi drape.` |
| Drape looks wrong for the region | `Use the traditional [Bengali Atpoure / Nauvari kashta / Gujarati seedha pallu] drape correctly.` |
| Fabric looks plastic or shiny | `Make the saree fabric look like real [silk / cotton] with a natural weave and soft folds.` |
| Jewellery looks heavy or fake | `Make the jewellery smaller and more realistic, like real gold.` |
| Extra hands or fingers | `Fix the hands so I have two hands with five natural fingers each.` |
| Gemini says it can't edit this image | Use a clearer photo of only yourself in good light. Then send the prompt again. |

Muted line: `AI may still change small details. Always check your face and the drape before you post.`

### H2 "Respect & Safety"
- `Only upload your own photo, or a photo you have permission to use. Never upload photos of children.`
- `Regional sarees are part of living traditions. Name them correctly and wear them with respect.`
- `Don't use AI to dress real people as goddesses or religious figures, and don't create images that could mislead people.`
- `Check how Gemini and ChatGPT handle your photos in their privacy settings.` Links to the Gemini Apps Privacy Hub and OpenAI privacy, `rel="nofollow noopener"`.

### FAQs (frontmatter `faqs:`)
1. **Are these saree prompts free? Do I need to log in?**
   Yes, they are all free, and you don't need an account on our site. Tap Copy prompt on any card. You only need your own Gemini or ChatGPT account to create the image.
2. **How do I make a saree photo with Gemini?**
   Open Gemini, upload one clear front-facing photo of yourself, paste a saree prompt for Gemini from this page and send it. Download the result, or reply with a fix from the table if the face or drape is off.
3. **Will Gemini keep my face the same?**
   Usually, yes, if you upload a sharp, well-lit photo and keep the face-lock line at the start of the prompt. If your face still changes, reply with "Keep my face exactly like the uploaded photo" in the same chat.
4. **Does a saree prompt for ChatGPT work the same way?**
   Yes. Upload your photo in ChatGPT and paste the same prompt. ChatGPT is often better for retro posters, illustrations and text, while Gemini usually keeps real faces closer.
5. **Which photo should I upload for the best saree result?**
   A recent waist-up photo with your face clearly visible, in daylight, without a heavy filter or sunglasses, and with only you in the frame.
6. **Can I do this on my phone?**
   Yes. The Gemini and ChatGPT apps both let you upload a photo and paste a prompt. Every step on this page works on a phone.
7. **How do I get the viral retro or "seen girl" saree look?**
   Use the retro section (#23–#26) or the black silk dusk prompt (#18). They add film grain, vintage colours and a flowing pallu, the look behind most retro saree trends.
8. **Which saree prompt works best for Instagram?**
   For a single post, try the emerald Banarasi (#5) or the vintage window look (#1). For a carousel, use the 2×2 selfie grid (#35). For a story, use the polaroid strip (#36), which is already 9:16.

### H2 "How We Made These Examples"
> Every sample photo on this page was made with AI by our editorial team using the exact prompt shown under it. The "uploaded photo" was a **fictional AI-generated woman**, never a real user's photo. Images were created with Google's Gemini image model in <month year>. AI results change from run to run, so yours will look a little different, but the saree, drape and setting should match. Regional drapes were checked against how each saree is traditionally worn. We refresh the trending prompts every month.

- The sentence "Regional drapes were checked…" stays **only** if the regional review in execution Phase 3.5 was really done. Otherwise remove it.
- Fill `<month year>` with the real month.

### Related posts
`RelatedPosts`, published posts only:
- `couple-photo-prompts`
- `ai-photo-prompts-for-men`
- the women prompts post (A36), saree poses (C2) and the Onam post (A32), once each is live

---

## 8. Images

- **40 gallery images + 1 hero.**
- **Sizes:**
  - 4:5 → 1080×1350 JPG
  - 9:16 → 1080×1920 JPG (#36)
  - hero → 1200×630 JPG
- **Filenames:** `saree-prompt-{id}.jpg`.
- **Alt text pattern:** `AI saree photo: {who/what}, {fabric + colour + drape}, {place}, {light}`.
  - Example: `AI saree photo: woman in an emerald Banarasi silk saree with gold zari and Nivi drape in a sunlit haveli courtyard`
- Keep the "AI-generated" badge on every image.

---

## 9. Policy checklist for THIS page

- [ ] Count = 40 = gallery items with accepted images.
- [ ] Every image matches its spec line: the right fabric, colour, drape and **pallu side**.
- [ ] Only fictional adult women (25+), with **varied skin tones and body types**. No real people or celebrity look-alikes.
- [ ] No body-image instructions ("slim", "fair"). No skin lightening in any image.
- [ ] Modest blouses: no backless, deep-neck or sheer-body styling. No suggestive pose. The rain and wind prompts stay family-friendly.
- [ ] No goddess or deity look-alikes. The Durga Puja image shows no idol face.
- [ ] No brands or logos (the scooter in #4 is unbranded). The magazine name is the made-up "SAREE".
- [ ] No placeholders left except `[your name]`, `[colour]` and `[fabric]`, which are explained in their tips.
- [ ] No reused images from the couple or men posts (the hash check passes).

---

## 10. Refresh plan

- **Monthly:** rotate 1–2 trending prompts.
- **Before the season:** check and refresh the festival prompts:
  - Durga Puja / Navratri → by September
  - Karwa Chauth / Diwali → by October
  - Teej → by July
  - Wedding season → by November
- **After 4–6 weeks:** check the Search Console queries. If "saree prompt for chatgpt" brings many impressions, expand the ChatGPT section with 2–3 more prompts.
