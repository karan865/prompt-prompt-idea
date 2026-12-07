# PAGE SPEC — Oil Painting Prompts (group A43)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 30 prompts, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **A43** (3 keywords)
>
> **Rule #1:** do not invent numbers, tests or claims.

---

## 0. Why this page is built this way (read once)

**An easy SERP, and the AI Overview tells us exactly what Google wants.**
- SBMM label: **"Very easy win"**, KD 24/100. 7 of 10 results are weak.
- Average DR is 40.4 across #1–#10, or 43.1 across page 1 (#1–#8).
- Demand: 3.6K/mo India (SBMM, ▼ decreasing). Semrush gives 1,900 for the main keyword and 7,890 for the topic.
  - The topic number includes `ghibli art prompt` (5,400), which we **exclude** (see §1).
- **SERP features:** the AI Overview and "People also search for" only. No image pack, no PAA, no video.
- **The AI Overview cites 6 sources:** techpresso (DR 32), Instagram, lettercrafted.com (DR 8), magggic.com (DR 0), geminiaiprompt.co.in (DR 0) and promptplum.com (DR 16). It opens with:
  > *"A strong oil painting prompt pairs a clear subject with physical paint details—like visible brushstrokes, impasto texture, canvas grain, and lighting."*

  It also mentions the palette-knife impasto look. So our page leads with a box that explains exactly those 4 parts, and every card lists its **technique · palette · light**.

**What ranks:**

| # | Site | DR | What it has | Its weak spot |
|--:|---|--:|---|---|
| 3 | lettercrafted.com | 8 | 100 **text-only subject ideas for human painters** | Not photo-to-painting, no samples, **no H1** |
| 4 | openart.ai | 78 | 25 prompts | Written for **Stable Diffusion in 2024**; 358 words |
| 5 | entrobase.ai | 19 | A builder + **10** prompts | — |
| 6 | art8ai.com | 3 | — | 403 wall |
| 7 | bloggerohan.com | 5 | "Digital painting" prompts, 1,425 words | Sticky ads, last updated Jan 2026 |
| 8 | nemovideo.com | 35 | **1** starter prompt | — |
| 9 | magggic.com | 0 | 4 featured prompts | Credits needed |
| 10 | morphic.com | 59 | A good library | Generic, no Indian looks |

**What people actually want (PASF):** to turn **their own photo** into an oil painting in Gemini or ChatGPT:
- "oil painting prompts ChatGPT", "Gemini oil painting prompt";
- "**couple** oil painting prompt", "oil painting prompt **boys**";
- "**white shirt** oil painting prompt";
- "ChatGPT oil painting prompt free/generator".

None of the ranking pages serves this with face-locked photo-to-painting prompts and Indian looks.

**Our edge comes from 9 things:**
1. 30 **photo-to-painting** prompts with a face-keep line, all visible.
2. A sample painting made with each prompt (fictional adult stand-ins).
3. A **"What makes it look like a real oil painting?"** box that matches the AI Overview's 4 parts.
4. **Royal Indian, Ravi Varma–inspired** portraits. The painter died in 1906, so his work is public domain. No competitor has this.
5. Sections for **boys (incl. the white-shirt look), girls, couples, adult families**, plus sketch and watercolour (`sketch prompts`, 590).
6. A **paint-palette table** with real paint names (burnt sienna, ultramarine, yellow ochre…).
7. An honest **"Printing on canvas"** section with the pixel maths.
8. No ghibli or living-artist styles. We describe techniques, not other people's brands.
9. A fast page with a real author and a true "How we made these".

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | oil painting prompt | 1,900 | 13 | 51% | seoTitle, H1, first sentence, meta, H2 "How to Write Your Own Oil Painting Prompt", FAQ #1 |
| PASF | gemini oil painting prompt | — | — | — | H2 "How to Turn a Photo into an Oil Painting in Gemini", FAQ #2 |
| PASF | oil painting prompts chatgpt / chatgpt oil painting prompt free / …generator | — | — | — | H2 "Using These Prompts in ChatGPT", FAQ #3. **Never call the formula table a "generator".** |
| PASF | couple oil painting prompt (SBMM shows it as "Trending couple oil painting prompt") | — | — | — | H2 "Couple Oil Painting Prompts", FAQ #5. **Never use the word "trending".** |
| PASF | oil painting prompt boys | — | — | — | H2 "Oil Portraits for Boys & Men" + its intro ("oil painting prompts for boys") |
| PASF | white shirt oil painting prompt | — | — | — | Card #12 title + boys intro |
| AIO term | palette knife / impasto | — | — | — | H2 "Palette-Knife & Thick Impasto Oil Painting Prompts", FAQ #4 |
| Supporting | sketch prompts | 590 | 29 | 56% | H2 "Pencil Sketch & Watercolour Prompts" |
| Natural use | photo to oil painting, oil painting effect, oil portrait | — | — | — | Intro, alts (natural, not repeated) |

**Do NOT target:**
- **`ghibli art prompt` (5,400) and any studio or brand name**: excluded completely. Copying a living studio's or a living artist's style is an ethical and legal grey area, and it is not our content.
- Any **living artist's name** (no "in the style of <living artist>").
- `SeeDream`, `Midjourney` model prompts (the AIO mentions SeeDream): we write for Gemini and ChatGPT only.
- Text-only "painting subject ideas for artists" (lettercrafted's intent). Our page is photo-to-painting.

---

## 2. URL, meta, frontmatter

```yaml
title: "30 Oil Painting Prompts for Gemini & ChatGPT (Turn Your Photo to Art)"     # H1, 69 chars
seoTitle: "Oil Painting Prompt: 30 Photo-to-Painting Prompts for Gemini"               # <title>, 60 chars
subhead: "30 free prompts · palette knife, old-master, royal Indian, couple and sketch looks · a sample painting with each"
aiNote: "All sample paintings on this page are AI-generated from fictional adults. No real person's photo was used."
faqTitle: "Oil Painting Prompt FAQs"
description: "Turn your photo into an oil painting with 30 copy-paste prompts for Gemini & ChatGPT: palette knife, royal Indian, white shirt, couple and pencil sketch."
slug: "oil-painting-prompts"            # URL: https://photopromptideas.com/oil-painting-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "styles"
occasions: []
countries: ["in", "global"]
keywordIds: ["A43"]
mainKeyword: "oil painting prompt"
supportingKeywords:
  - "gemini oil painting prompt"
  - "oil painting prompts chatgpt"
  - "couple oil painting prompt"
  - "oil painting prompt boys"
  - "white shirt oil painting prompt"
  - "sketch prompts"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./oil-painting-prompt-hero.jpg"
  alt: "Three AI oil paintings: a palette-knife portrait in orange and teal, a woman in a silk saree, a wedding couple"
ogImage: "./oil-painting-prompt-hero.jpg"
featured: false
trending: false
draft: true
```

**Rules:**
- The `description` is 153 characters. Re-count it if you edit.
- **The title is 69 characters**; the schema maximum is 70. If you change it, keep it ≤ 70. Shorter is fine: "30 Oil Painting Prompts for Gemini & ChatGPT (Photo to Art)".
- **Count rule:** "30" appears only if 30 prompts with accepted images are published.

**Hero:** `oil-painting-prompt-hero.jpg`, 1200×630, a triptych of the accepted #1, #8 and #20 (three 396×630 panels, 6 px gaps). No text.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
KeyTakeaways: "What Makes an AI Image Look Like a Real Oil Painting?"   (renders as an H2)
Photo checklist "Which photo works best?"
Jump-to chips
[Ad 1]
H2 Palette-Knife & Thick Impasto Oil Painting Prompts (4)      section: impasto
H2 Classic Old-Master Portrait Prompts (3)                     section: classic
H2 Royal Indian Oil Portraits (Ravi Varma–Inspired) (4)        section: royal
[Ad 2]
H2 Oil Portraits for Boys & Men (4)                            section: boys
H2 Oil Portraits for Girls & Women (4)                         section: girls
H2 Couple Oil Painting Prompts (4)                             section: couple
[Ad 3]
H2 Family Oil Portraits (Adults Only) (2)                      section: family
H2 Pencil Sketch & Watercolour Prompts (3)                     section: sketch
H2 Simple Copy-Paste Painting Prompts (2)                      section: simple
[Ad 4]
H2 Paint Colour Palettes That Look Right (table)
H2 How to Write Your Own Oil Painting Prompt (formula + copy boxes)
H2 How to Turn a Photo into an Oil Painting in Gemini (5 steps)
H2 Using These Prompts in ChatGPT
H2 Face Looks Different or Too Digital? Fixes That Work (table)
H2 Printing Your Painting on Canvas
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (title "Oil Painting Prompt FAQs")
Author box · Share bar · Related posts
```

**G6:** 18 H2s. "oil painting prompt(s)" is in 3: impasto, couple and how-to-write (17%). Keep it that way. The boys/girls H2s say "Oil Portraits" on purpose.

---

## 4. Copy above the prompts

### Subhead
`30 free prompts · palette knife, old-master, royal Indian, couple and sketch looks · a sample painting with each`

### Intro (~120 words)
> These **oil painting prompts** turn one photo of you into a painting that looks brushed on canvas, in Google Gemini or ChatGPT, while keeping your face recognisable. There are 30 on this page: thick palette-knife portraits, old-master light, royal Indian portraits inspired by Raja Ravi Varma, the white-shirt look for men, saree portraits, couple and family paintings, and pencil, charcoal and watercolour sketches. Each card shows the sample painting it made and a short recipe: the technique, the paint colours and the light. Upload a clear photo, copy a prompt, paste it and download your painting. If the result looks too digital or your face changes, the fix table further down has a reply that works.

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Copy a prompt.** Tap *Copy prompt* under the painting you like.
2. **Upload one clear photo.** For a couple or family painting, upload one photo with everyone in it.
3. **Paste and send.** Download the painting, or reply with a fix from the table further down.

Tip line: `Tip: a photo with soft, directional light (like window light) turns into the most painterly result.`

### KeyTakeaways (title "What Makes an AI Image Look Like a Real Oil Painting?")
- **Brushwork words:** visible brushstrokes, palette-knife strokes or thick impasto ridges.
- **The surface:** canvas weave, a slight varnish sheen, and fine cracks for an old painting.
- **One clear light:** a strong side light (old-master style) or soft window light.
- **Real paint colours:** name 3–4 pigments, such as burnt sienna, yellow ochre, ultramarine and titanium white.

Line: `Every card below lists its recipe as technique · palette · light.`

### Photo checklist (`Checklist`, title "Which photo works best?")
- Your face is sharp and well lit, without sunglasses or a heavy filter.
- Head and shoulders, or half body. Very small faces lose likeness in a painting.
- For couples and families: one photo where every face is clear and about the same size.
- Plain or simple backgrounds work best. The prompt replaces them anyway.
- A recent photo, so the painting looks like you today.

### Jump-to chips (`ChipNav`)
`Palette Knife · Old Master · Royal Indian · Boys & Men · Girls & Women · Couple · Family · Sketch & Watercolour · Simple · Palettes · Fixes · Canvas Print · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

| Token | Expand to (exactly) | Words |
|---|---|--:|
| `[LOCKO]` | `Keep my face, features, skin tone and age clearly recognisable from my uploaded photo.` | 14 |
| `[LOCKO2]` (couple, one photo of both) | `Keep both faces, skin tones and ages clearly recognisable from my uploaded photo of the two of us.` | 18 |
| `[LOCKG]` (one group photo) | `Keep every person's face, age, skin tone and place exactly as in my group photo.` | 15 |
| `[NEGO]` | `Avoid: changed faces, plastic digital look, photo-real skin, extra fingers, distorted hands, signature, text, fake letters.` | 16 |

- `LOCKG` is shared with the sibling (`11.`) and friends (`13.`) posts.
- **G5 rule:** the first 8 words after a lock and the last 8 words before "Aspect ratio" must not repeat in more than 3 prompts. The prompts below follow it.
- `NEGO` says "signature" because AI paintings often add a fake painter's signature in a corner.

---

## 6. The 30 prompts

**Card format:**
- `title`, `id`, `section`
- `uploads: 1`
- `aspect`
- `model`: the real tool used
- `spec`: **technique · palette · light**
- `prompt` (expanded)
- `tip`: starts with "Best for:"
- `src`, `alt`

---

### 6.1 `impasto`: H2 "Palette-Knife & Thick Impasto Oil Painting Prompts"
Intro: `Thick paint you can almost touch. Palette-knife and impasto styles look great on a phone screen and in print.`

**1. Palette-Knife Portrait in Burnt Orange & Teal**: `palette-knife-orange-teal` · 4:5 · chatgpt
Spec: `Palette-knife impasto · burnt orange, teal, cream · warm side light, thick paint ridges`
> [LOCKO] Repaint my photo as a palette-knife oil painting: thick ridges of paint, bold flat knife strokes, a burnt orange and teal palette with cream highlights. Warm light from the left across my face, an abstract background of broad knife marks, the canvas weave showing at the edges. Head and shoulders. Aspect ratio 4:5. [NEGO]

Tip: `Best for: Instagram post or a print. Swap "orange and teal" for "deep red and gold" for a festive feel.`

**2. Thick Impasto Flowers Around Me**: `impasto-flowers-around-me` · 4:5 · gemini
Spec: `Heavy impasto · rose pink, sap green, Naples yellow · soft daylight, raised petals`
> [LOCKO] Paint me surrounded by flowers in heavy impasto: every rose and leaf built up in thick, raised strokes, my face painted smoother so it stays clear. Rose pink, sap green and Naples yellow on a warm cream ground, soft daylight, a happy relaxed expression. Visible canvas texture. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a birthday or Mother's Day gift print.`

**3. Swirling Night-Sky Brushstrokes**: `swirling-night-sky-strokes` · 4:5 · chatgpt
Spec: `Swirling post-impressionist strokes · ultramarine, cobalt, lemon yellow · starlight and a warm window glow`
> [LOCKO] Turn me into a post-impressionist oil painting at night: I stand on a village path in the foreground while the sky above swirls in thick curved brushstrokes of ultramarine and cobalt, with glowing lemon-yellow stars. A warm lit window behind me catches one side of my face. Expressive, rhythmic paint, canvas texture. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a dreamy wall print.`

**4. Monochrome Knife-Painted Portrait**: `monochrome-knife-portrait` · 4:5 · gemini
Spec: `Palette-knife strokes · ivory black, Payne's grey, titanium white · single top light`
> [LOCKO] Create a monochrome palette-knife portrait of me using only ivory black, Payne's grey and titanium white, with bold knife strokes in the background and finer strokes on my face. A single light from above, strong contrast, calm serious expression. Thick, glossy paint texture. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a modern black-and-white DP.`

---

### 6.2 `classic`: H2 "Classic Old-Master Portrait Prompts"
Intro: `The deep shadows and glowing faces of 17th-century portraits. These describe the technique instead of copying any one painting.`

**5. Baroque Chiaroscuro Portrait**: `baroque-chiaroscuro-portrait` · 4:5 · gemini
Spec: `Glazed oil layers · raw umber, burnt sienna, warm flesh tones · strong single side light`
> [LOCKO] Paint me as a Baroque oil portrait with dramatic chiaroscuro: a near-black background, one strong warm light from the upper left sculpting my face, soft glazed layers of raw umber and burnt sienna. Dark velvet clothing with a soft collar, a calm gaze towards the viewer. Fine craquelure and a light varnish sheen. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a dramatic wall print.`

**6. Dutch Golden Age Portrait in a Dark Coat**: `dutch-golden-age-dark-coat` · 4:5 · gemini
Spec: `Smooth glazing with loose highlights · black, white, ochre · soft north-window light`
> [LOCKO] Recreate me as a Dutch Golden Age oil portrait: dark wool coat, a crisp white collar, soft light from a tall north-facing window, a plain olive-brown wall behind. Confident half-smile, hands resting on a wooden table. Smooth glazing on the face, looser strokes on the clothes, a warm ochre undertone. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a classic portrait for a study or office wall.`

**7. Renaissance Portrait by an Arched Window**: `renaissance-arched-window` · 4:5 · chatgpt
Spec: `Soft sfumato edges · lapis blue, olive, warm rose · even diffused light`
> [LOCKO] Paint me in the manner of an early Renaissance oil portrait, standing beside an arched stone window that opens onto distant blue hills, holding a small closed book. Soft sfumato edges, a lapis blue garment with warm rose accents, olive tones in the landscape, gentle diffused light and fine detail in the hair. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a gift for a book lover.`

---

### 6.3 `royal`: H2 "Royal Indian Oil Portraits (Ravi Varma–Inspired)"
Intro: `Raja Ravi Varma (1848–1906) painted Indian women and men in rich silks with soft European-style oil technique. These prompts borrow that 19th-century feel, never a specific painting.`

**8. Silk Saree Portrait, Ravi Varma–Inspired**: `ravi-varma-inspired-silk-saree` · 4:5 · gemini
Spec: `Smooth academic oil · crimson, gold, deep green · soft warm studio light`
> [LOCKO] Paint me as a 19th-century Indian oil portrait inspired by Raja Ravi Varma: a crimson silk saree with a gold zari border, traditional gold temple jewellery, seated on a carved wooden chair against a soft draped green curtain. Smooth, refined brushwork, glowing warm skin, gentle studio light, a dignified calm expression. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a family gift or a wedding-season print.`

**9. Brass Lamp at Dusk**: `brass-lamp-dusk-portrait` · 4:5 · gemini
Spec: `Classical oil with soft glazes · amber, ivory, deep indigo · warm lamplight at dusk`
> [LOCKO] Create a classical Indian oil painting of me standing in an evening courtyard holding a lit brass lamp near my face, an ivory silk outfit with a thin gold border. Warm amber lamplight on my face, a deep indigo dusk sky behind carved pillars, soft glazed shadows. Peaceful, graceful mood. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a Diwali print or DP.`

**10. Royal Achkan and Safa Portrait**: `royal-achkan-safa-portrait` · 4:5 · gemini
Spec: `Rich academic oil · maroon, gold, ivory · warm palace light`
> [LOCKO] Paint a royal Indian portrait of me in a maroon brocade achkan with gold buttons and an ivory safa with a small jewelled ornament, seated on a carved throne-like chair in a palace hall. Warm palace light, rich gold detail, a confident steady gaze, smooth 19th-century oil technique with a gentle varnish glow. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a groom's gift print or a family wall portrait.`

**11. Veena Player in a Palace Room**: `veena-player-palace-room` · 4:5 · chatgpt
Spec: `Classical oil · teal silk, gold, warm wood · soft window light`
> [LOCKO] Create a classical oil painting of me seated on a woven mat playing a veena in a quiet palace room, a teal silk saree with gold borders, jasmine in my hair. Soft window light on my face and hands, warm polished wood of the instrument, gentle smile, smooth refined brushwork with natural hands and fingers. Aspect ratio 4:5. [NEGO]

Tip: `Best for: musicians, or a Navratri or Saraswati Puja print.`

---

### 6.4 `boys`: H2 "Oil Portraits for Boys & Men"
Intro: `Oil painting prompts for boys and men: the popular white-shirt look, moody jackets, kurtas and music.`

**12. White Shirt Oil Portrait**: `white-shirt-oil-portrait` · 4:5 · gemini
Spec: `Loose painterly strokes · titanium white, warm grey, ochre · soft side light`
> [LOCKO] Paint me in a crisp white shirt with the sleeves rolled up, sitting on a wooden stool against a warm grey background, as a modern oil portrait with loose, confident brushstrokes. Soft side light from the right, the folds of the white shirt in cool and warm whites, a relaxed confident expression. Visible canvas weave. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a classic men's DP. Add "black trousers and a wristwatch" for a sharper look.`

**13. Leather Jacket in Moody Oil**: `leather-jacket-moody-oil` · 4:5 · chatgpt
Spec: `Expressive brushwork · deep brown, black, crimson · low dramatic light`
> [LOCKO] Turn my photo into a moody oil painting: dark brown leather jacket, a city at night suggested by loose crimson and gold dabs behind me, low dramatic light from one side. Expressive brushwork, deep shadows, a steady look into the viewer. Rich, buttery paint texture. Aspect ratio 4:5. [NEGO]

Tip: `Best for: Instagram post.`

**14. Kurta on a Terrace at Golden Hour**: `kurta-terrace-golden-oil` · 4:5 · gemini
Spec: `Impressionist strokes · saffron, cream, sky blue · golden-hour backlight`
> [LOCKO] Paint me as an impressionist oil painting on a rooftop terrace at golden hour, in a cream cotton kurta, leaning on the parapet with kites dotting the sky. Short broken brushstrokes, saffron light on my face and hair, a soft sky-blue background. Warm, happy and alive. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a festival post or Sankranti DP.`

**15. Guitarist in Warm Lamplight**: `guitarist-warm-lamplight` · 4:5 · gemini
Spec: `Rich oil with soft edges · amber, walnut brown, deep blue · warm lamp light`
> [LOCKO] Create an oil painting of me playing an acoustic guitar on a sofa in a dim room, a warm table lamp beside me, eyes half closed as if lost in the song. Amber and walnut-brown tones against deep blue shadows, soft painterly edges, natural hands on the strings. Aspect ratio 4:5. [NEGO]

Tip: `Best for: music lovers. Write "harmonium" or "tabla" for an Indian instrument.`

---

### 6.5 `girls`: H2 "Oil Portraits for Girls & Women"
Intro: `Sarees, gardens, books and dance, painted with soft light and real canvas texture.`

**16. Modern Saree Oil Portrait**: `modern-saree-oil-portrait` · 4:5 · gemini
Spec: `Painterly modern oil · mustard, plum, warm cream · soft window light`
> [LOCKO] Paint me in a mustard cotton saree with a plum border, sitting by a tall window in a simple room, as a modern oil portrait with loose, visible brushstrokes. Soft window light on my face, the pallu painted in quick flowing strokes, warm cream walls, a gentle smile. Aspect ratio 4:5. [NEGO]

Tip: `Best for: Instagram post. Change the saree colours to match your own saree.`

**17. Impressionist Garden in a Sundress**: `impressionist-garden-sundress` · 4:5 · chatgpt
Spec: `Broken impressionist strokes · lilac, leaf green, sun yellow · dappled sunlight`
> [LOCKO] Paint me as a 19th-century impressionist painting, walking through a sunny garden in a white sundress and holding a parasol, dappled sunlight falling through trees onto my dress. Short broken strokes of lilac, leaf green and sun yellow, light and airy, my face painted gently so it stays clear. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a soft wall print.`

**18. Reading by the Window**: `reading-by-window-oil` · 4:5 · gemini
Spec: `Quiet realist oil · grey-blue, ivory, warm ochre · cool window light`
> [LOCKO] Create a quiet realist oil painting of me reading a book in an armchair by a window, cool grey-blue daylight falling across the pages and my face, a cup of tea on the sill. Ivory and grey-blue palette with warm ochre accents, soft calm brushwork, peaceful mood. Aspect ratio 4:5. [NEGO]

Tip: `Best for: book lovers.`

**19. Bharatanatyam Pose in Oil**: `bharatanatyam-pose-oil` · 4:5 · gemini
Spec: `Dynamic classical oil · temple red, gold, deep green · warm stage light`
> [LOCKO] Paint me as a classical oil painting in a Bharatanatyam dance pose, wearing a red-and-gold dance costume with temple jewellery, one hand in a graceful mudra, a soft dark green background. Warm stage light on my face and hands, flowing fabric in confident strokes, an expressive joyful face. Aspect ratio 4:5. [NEGO]

Tip: `Best for: dancers. Write "Kathak" or "Odissi" and change the costume to match.`

---

### 6.6 `couple`: H2 "Couple Oil Painting Prompts"
Intro: `Upload **one** photo of the two of you. These four paintings work as anniversary gifts or wedding prints. For 74 photo-style couple prompts, see our couple photo prompts post.` (Link to `/couple-photo-prompts/`.)

All four use `[LOCKO2]`. Only fictional adult couples.

**20. Indian Wedding Couple Oil Portrait**: `wedding-couple-oil-portrait` · 4:5 · gemini
Spec: `Rich classical oil · red, gold, ivory · warm glowing light`
> [LOCKO2] Paint us as a classical Indian wedding portrait in oil: the bride in a red bridal lehenga with gold jewellery, the groom in an ivory sherwani, standing close with gentle smiles in front of a softly painted mandap with marigolds. Warm glowing light, rich gold detail, smooth refined brushwork. Aspect ratio 4:5. [NEGO]

Tip: `Best for: an anniversary gift. Change the outfits to match your own wedding.`

**21. Couple on a Lotus Lake (Impressionist)**: `couple-lotus-lake-impressionist` · 4:5 · chatgpt
Spec: `Impressionist strokes · lotus pink, jade green, morning gold · soft morning light`
> [LOCKO2] Create an impressionist oil painting of the two of us in a small wooden boat on a lake full of pink lotus flowers, early morning mist, sunlight sparkling on the water. Short broken brushstrokes in lotus pink, jade green and soft gold, simple cotton clothes, relaxed smiles. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a calm wall print.`

**22. Palace Balcony at Sunset**: `palace-balcony-couple-oil` · 4:5 · gemini
Spec: `Romantic realist oil · rose, sandstone, deep orange · sunset glow`
> [LOCKO2] Paint us standing on a carved sandstone palace balcony at sunset, looking out over a lake and old city, in elegant festive clothes. Deep orange and rose sky, warm sunset glow on our faces, detailed carved arches in soft brushwork, a romantic realist oil style. Aspect ratio 4:5. [NEGO]

Tip: `Best for: an anniversary post. Write "Udaipur palace" for a named place.`

**23. Palette-Knife Couple at Sunset**: `palette-knife-couple-sunset` · 4:5 · chatgpt
Spec: `Palette-knife impasto · magenta, orange, deep purple · sunset backlight`
> [LOCKO2] Turn our photo into a palette-knife oil painting: the two of us walking on a beach at sunset, seen from the side, in thick knife strokes of magenta, orange and deep purple. Our faces painted with finer strokes so they stay recognisable, the sun glowing behind us, raised paint texture everywhere. Aspect ratio 4:5. [NEGO]

Tip: `Best for: Valentine's Day or an anniversary.`

---

### 6.7 `family`: H2 "Family Oil Portraits (Adults Only)"
Intro: `Upload one clear family photo. For privacy, our samples, and our advice, use adult family members only: parents with grown-up children, or grandparents with adult grandchildren.`

Both use `[LOCKG]`.

**24. Classic Family Oil Portrait**: `classic-family-oil-portrait` · 4:5 · gemini
Spec: `Classical oil · warm browns, deep green, gold · soft studio light`
> [LOCKG] Paint my family as a classic oil portrait: the parents seated on a carved sofa, the grown-up children standing behind them, everyone in elegant festive clothes. A softly painted green drape and a gold-framed mirror behind, warm studio light, smooth refined brushwork and gentle smiles. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a 25th or 50th anniversary gift.`

**25. Family Diwali Evening in Oil**: `family-diwali-evening-oil` · 4:5 · gemini
Spec: `Warm painterly oil · marigold, deep red, candle gold · diya light`
> [LOCKG] Create a warm oil painting of my family on Diwali evening, gathered on the front steps lighting diyas together, rangoli at their feet, everyone in festive clothes. Golden diya light on every face, marigold and deep red tones, soft painterly brushwork, a happy, close feeling. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a Diwali family print.`

---

### 6.8 `sketch`: H2 "Pencil Sketch & Watercolour Prompts"
Intro: `Not oil, but often what people want next: clean pencil, smudgy charcoal and loose watercolour portraits.`

**26. Graphite Pencil Sketch Portrait**: `graphite-pencil-sketch` · 4:5 · gemini
Spec: `Graphite pencil · greys on off-white paper · soft side light, cross-hatching`
> [LOCKO] Turn my photo into a realistic graphite pencil sketch on off-white textured paper: fine cross-hatching in the shadows, softly blended skin, sharp detail in the eyes and hair, light pencil lines left unfinished at the edges. Head and shoulders, soft side light. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a minimal DP or a framed gift.`

**27. Charcoal Sketch with Smudged Shadows**: `charcoal-sketch-smudged` · 4:5 · chatgpt
Spec: `Compressed charcoal · deep blacks, smudged greys · strong top light`
> [LOCKO] Draw me as an expressive charcoal portrait on rough cream paper: deep black strokes, smudged grey shadows made with a finger, white chalk highlights on my forehead and cheekbones, loose gestural lines for my shoulders. Strong light from above, an intense calm expression. Aspect ratio 4:5. [NEGO]

Tip: `Best for: an art-style Instagram post.`

**28. Loose Watercolour Portrait**: `loose-watercolour-portrait` · 4:5 · gemini
Spec: `Wet-on-wet watercolour · peach, turquoise, violet · bright paper white`
> [LOCKO] Paint me as a loose watercolour portrait on cold-press paper: soft wet-on-wet washes of peach, turquoise and violet blooming into each other, white paper left showing for highlights, a few crisp brush lines defining my eyes and lips. Light, fresh and airy. Aspect ratio 4:5. [NEGO]

Tip: `Best for: a soft gift card or a print.`

---

### 6.9 `simple`: H2 "Simple Copy-Paste Painting Prompts"
Intro: `Two short prompts for when you just want it done.`

**29. Simple Oil Painting of My Photo**: `simple-oil-painting-photo` · 4:5 · gemini
Spec: `Classic oil · your photo's own colours · your photo's own light`
> [LOCKO] Turn this exact photo into a realistic oil painting on canvas with visible brushstrokes. Keep my pose, clothes and background. Aspect ratio 4:5. [NEGO]

Tip: `Best for: the quickest photo-to-painting.`

**30. Framed Oil Painting on a Living-Room Wall**: `framed-oil-painting-wall` · 4:5 · gemini
Spec: `Oil portrait in a gold frame · warm room tones · soft daylight`
> [LOCKO] Show my portrait as a finished oil painting in an ornate gold frame, hanging on a warm beige living-room wall above a wooden console with a plant, soft daylight in the room. Aspect ratio 4:5. [NEGO]

Tip: `Best for: seeing how a canvas print would look before you order one.`

---

## 7. Copy below the prompts

### H2 "Paint Colour Palettes That Look Right"
Intro: `Naming real paint colours makes the AI paint like a person would. Pick a mood:`

| Mood | Paint colours to name | Works with |
|---|---|---|
| Warm classic | burnt sienna, yellow ochre, raw umber, titanium white | Old-master and royal portraits |
| Royal Indian | crimson, gold ochre, deep green, ivory | Ravi Varma–inspired portraits |
| Bold modern | burnt orange, teal, cream | Palette-knife portraits |
| Soft pastel | rose madder, sap green, Naples yellow | Flowers, gardens, gifts |
| Night | ultramarine, cobalt blue, lemon yellow | Swirling skies, night scenes |
| Monochrome | ivory black, Payne's grey, titanium white | Dramatic DPs |

### H2 "How to Write Your Own Oil Painting Prompt"
`A good oil painting prompt has 7 parts:`

| # | Part | Example |
|--:|---|---|
| 1 | Face keep line | *Keep my face, features, skin tone and age clearly recognisable…* |
| 2 | Technique | *palette-knife oil painting with thick ridges of paint* |
| 3 | Subject and pose | *sitting by a tall window in a mustard saree* |
| 4 | Paint colours | *burnt orange, teal and cream* |
| 5 | Light | *warm light from the left* |
| 6 | Surface and size | *visible canvas weave, aspect ratio 4:5* |
| 7 | Avoid line | *Avoid: changed faces, plastic digital look, signature…* |

Copy boxes (`CopyButton`) with the constants: **Face keep line** (`LOCKO`), **Couple face keep line** (`LOCKO2`), **Avoid line** (`NEGO`).

### H2 "How to Turn a Photo into an Oil Painting in Gemini"
1. Open **gemini.google.com** or the Gemini app.
2. Tap **+** and upload one clear photo.
3. Paste the prompt and send it.
4. Download the painting.
5. If it looks too smooth or digital, reply: `Make the brushstrokes thicker and show the canvas texture.`

Note line: `Gemini's image model is often called "Nano Banana". Every Gemini oil painting prompt on this page works with it.`

### H2 "Using These Prompts in ChatGPT"
> Every prompt here also works in ChatGPT, and they're free to copy. ChatGPT is often good at painterly textures and impressionist light. It may change faces a little more, so check the likeness. Free accounts have a daily image limit. Upload the photo, paste the prompt and send.

Line: `Good starting points for ChatGPT: #1, #3, #7, #11, #13, #17, #21, #23 and #27.`
- The `#n` links go to the card anchors.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.**

### H2 "Face Looks Different or Too Digital? Fixes That Work"
| Problem | Reply with this |
|---|---|
| Face doesn't look like me | `Keep my face exactly as in my photo. Only change the style to an oil painting.` |
| Looks like a filter, not paint | `Make it look hand-painted: thicker brushstrokes, visible canvas weave, slight paint texture on the face.` |
| Skin looks plastic or too smooth | `Show real paint strokes on the skin, not smooth digital skin.` |
| Colours are too bright | `Use a more muted, natural paint palette.` |
| A signature or letters appeared | `Remove the signature and all letters.` |
| Hands look strange | `Fix the hands: five natural fingers each, painted simply.` |
| Couple: faces swapped or merged | `Keep both faces exactly as in our photo, each in their own place.` |
| Family: someone is missing | `Include every person from my photo, in the same order.` |

### H2 "Printing Your Painting on Canvas"
- `AI downloads are usually around 1,000–2,000 pixels on the long side, depending on the tool and your plan. At 150 DPI, which is a common minimum for canvas, a 1,350-pixel-tall image prints about 23 cm tall (9 inches).`
- `For bigger prints, use the highest-resolution download your tool offers, and ask the print shop to check the file before printing.`
- `Ask for a matte canvas. It hides small AI details better than gloss.`
- **Builder:**
  - re-check the maths before publishing: 1,350 px ÷ 150 DPI = 9 inches ≈ 22.9 cm;
  - write the pixel range only after checking your own downloads from Gemini and ChatGPT;
  - if your downloads differ, write the sizes you actually got.

### H2 "Use Your Photos Safely"
- `Only upload your own photo, or one you have permission to use.`
- `Don't upload children's photos to AI tools.`
- `Don't paint real public figures or make paintings that could mislead people.`
- `Don't sell paintings that copy a living artist's style or signature.`
- Privacy links (Gemini Apps Privacy Hub, OpenAI privacy), `rel="nofollow noopener"`.

### FAQs (7)
1. **What is an oil painting prompt?**
   An oil painting prompt is a text instruction that tells an AI tool to turn your photo into something that looks painted with oil paint. A good one names four things: the brushwork (brushstrokes, palette knife or impasto), the surface (canvas texture), the light, and a few real paint colours, plus a line that keeps your face recognisable.
2. **How do I turn my photo into an oil painting in Gemini?**
   Open Gemini, upload one clear photo, paste any prompt from this page and send it. If the result looks too smooth, reply "Make the brushstrokes thicker and show the canvas texture." Gemini's image model is often called Nano Banana, and these prompts work with it.
3. **Do these oil painting prompts work in ChatGPT for free?**
   Yes. The prompts are free to copy and work in ChatGPT too. Free ChatGPT accounts have a daily image limit, so start with your favourite. ChatGPT is often good at impressionist and palette-knife textures.
4. **What is the palette-knife or impasto oil painting look?**
   Impasto means paint laid on so thickly that the strokes stand up from the canvas. A palette knife makes flat, sharp-edged strokes instead of brush marks. Prompts #1 to #4 use these looks, and keep your face smoother so it stays recognisable.
5. **Can I make a couple oil painting from one photo?**
   Yes. Upload one photo where both faces are clear, then use #20 to #23. The first line tells the AI to keep both faces, skin tones and ages from that one photo.
6. **Can I print the AI oil painting on canvas?**
   Yes, at small to medium sizes. A normal download prints well up to roughly 20–25 cm tall at 150 DPI. For bigger canvases, use your tool's highest-resolution download and ask the print shop to check the file first.
7. **Is it okay to ask for a famous painter's style?**
   We describe techniques (brushwork, light, colours) instead of copying living artists or studios. Our royal Indian portraits are inspired by Raja Ravi Varma, a 19th-century painter whose work is in the public domain. Don't name living artists or copy their signatures, especially if you plan to sell the image.

**Answer rule:** FAQ #6 must match the canvas section after the builder checks the real download sizes.

### H2 "How We Made These Examples"
> We wrote every prompt on this page for this site. Each sample painting was made with AI using the exact prompt shown under it, starting from a photo of a **fictional AI-generated adult** (or a fictional couple or family), never a real person. The images were made with <tool name(s)> in <month year>. AI paintings change from run to run, so yours will look different, but the technique, colours and light should match the recipe line on each card.

### Related posts block
Only live, indexable posts. Today: `couple-photo-prompts`, `saree-ai-photo-prompts`, `ai-photo-prompts-for-men`. Later, when live:
- aesthetic prompts (`10.`)
- background change prompts (`17.`)
- friends prompts (`13.`)

---

## 8. Images (summary)

- **30 gallery images + 1 hero**, all 4:5 (1080×1350).
- **Filenames:** `oil-painting-prompt-{id}.jpg`.
- **Alt text** (8–25 words, unique, describes the painting):
  - Pattern: `{technique} of {who} {doing what/where}, {palette or light}`
  - Example: `Palette-knife oil painting of a man in burnt orange and teal with thick ridges of paint`
  - Example: `Classical oil portrait of a woman in a crimson silk saree with gold temple jewellery`
- **No signatures, no text** in any image. Check the corners.
- IPTC tag on every image. "AI-generated" badge on every card.

---

## 9. Policy checklist for THIS page

- [ ] Count = 30 = gallery items with images.
- [ ] Every sample was made with the exact prompt shown, from fictional adult stand-ins (25+). Family samples show adults only.
- [ ] Faces stay recognisable against the stand-in. No skin lightening in any painting.
- [ ] **No fake signatures or letters** anywhere (check the corners).
- [ ] No ghibli, no studio names, no living artist names, no copy of a specific famous painting's composition.
- [ ] The Ravi Varma line names him as an inspiration for a public-domain 19th-century style only.
- [ ] Royal and religious details are respectful. No deity figures in the paintings. If one appears in a background, regenerate.
- [ ] No suggestive poses or clothing (classical styles can drift; check every sample).
- [ ] No claim words ("trending", "viral", "most copied", "tested", "editorial team", "100%").
- [ ] G5 shingle scan OK. G6: "oil painting prompt" is in 3 H2s only.
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to the noindex `styles` hub.

---

## 10. Refresh plan

- **After 4–6 weeks:** read the Search Console queries.
  - If "couple" or "boys" queries lead, add 2 prompts with samples to that section.
  - If "sketch" queries grow, the sketch section can become its own post later (A43's `sketch prompts`). Don't stuff it here.
- **Before Valentine's Day and the wedding season:** re-check #20–#23.
- If Gemini or ChatGPT changes how they render paint texture, regenerate only the samples that no longer match their prompts (Gate 2).
- Log every change in `CHANGELOG.md`.
