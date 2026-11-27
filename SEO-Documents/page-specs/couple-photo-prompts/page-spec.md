# PAGE SPEC — Couple Photo Prompts (post #1)

> **For:** Antigravity (Gemini). This file says **what** the page contains: every heading, every line of copy, all 74 prompts, FAQs, image briefs, SEO and policy rules.
> **How to build it:** follow `couple-photo-prompts - EXECUTION (Antigravity).md` (same folder).
> **Project:** `d:\1_programmins\6. kkcgyan.com\photopromptideas-web` (Astro 7, built from `BUILD-PROMPT - PhotoPromptIdeas Website (Astro).md`).
> **Research behind this spec (same folder):**
> - `couple-prompt-top-serp-results-detailed.md`: Google India SERP
> - `couple-prompt-competitor-analysis.md`: top 5 pages analysed
> - `couple prompt  - Supporting keywords/1. couple prompt - supporting keywords.csv`: 99 Semrush India keywords
>
> **Rule #1:** do not invent numbers, tests or claims. Everything on the page must be true when it goes live.

---

## 0. Why this page is built this way (read once)

**The SERP is weak.** 6 of the 9 Google India results are weak:
- 2 sites with DR 9 and DR 16, both under 1 year old
- an Instagram tag page
- a Pinterest "journal" page
- a broad Gemini page
- a 6-month-old gallery

**The top 2 pages have clear flaws:**
- They promise "80+" and "98" prompts but show ~30 and ~65.
- Their prompts have typos, Midjourney flags, hard-coded names and watermarks.
- They have no categories, no author and no troubleshooting.

**Our edge comes from 7 things:**
1. Honest count: all 74 prompts are on the page.
2. Each prompt has a real example image.
3. 13 jump-to categories.
4. Clean prompts with face-lock wording.
5. Gemini **and** ChatGPT coverage. ChatGPT keywords are rising (52–83% of peak) while Gemini keywords are falling (5–40%).
6. A free on-page **Couple Prompt Generator** (`couple prompt generator`, 6.6K/mo).
7. A "faces changed?" fix table, a real author and a "how we made these" section.

---

## 1. Keyword map (from the Semrush CSV, India)

| Role | Keyword | Vol | KD | Where it goes |
|---|---|--:|--:|---|
| **MAIN** | couple prompt | 49,500 | 10 | Title, H1 area, first sentence, H2 "Trending Couple Prompts", FAQ #1 |
| Core | couple photo prompt | 27,100 | 17 | **URL slug**, meta description, intro |
| Core | couple prompt for gemini ai / gemini couple photo prompt / gemini prompt couple / couple prompt gemini / google gemini couple photo prompt | 49.5K / 40.5K / 12.1K / 8.1K / 8.1K | 9–30 | H1 ("Gemini"), H2 "How to Use Couple Prompts in Gemini", badges, FAQ #3 |
| Core | couple prompt chatgpt / couple photo prompt chatgpt / chatgpt couple prompt / couples prompt for chatgpt | 14.8K / 2.4K / 1.9K / 1.6K | 10–17 | H1 ("ChatGPT"), H2 "Couple Prompts for ChatGPT", FAQ #2 |
| Section | romantic couple ai prompts / couple romantic prompt for gemini ai / romantic couple prompt / romantic couple ai prompt copy and paste | 12.1K / 9.9K / 5.4K / 3.6K | 10–16 | H2 "Romantic Couple AI Prompts" |
| Section | prompt for gemini ai retro style couple photo / 80s look prompt couple | 18.1K / 1.6K | 11 / – | H2 "Retro, 80s & 90s Couple Prompts" |
| Section | couple hug prompt for gemini ai / prompt seen couple hug / couple kissing prompt for gemini ai | 4.4K / 1.6K / 1.9K | 4–19 | H2 "Couple Hug & Cute Prompts" (cheek and forehead kisses only, see policy) |
| Section | couple prompt chatgpt indian / indian couple prompt / gemini indian couple photo prompt / traditional couple prompt for gemini ai | 4.4K / 1.9K / 880 / 880 | 2–12 | H2 "Traditional Indian Couple Prompts" |
| Section | husband and wife prompt / husband wife prompt / marriage prompt gemini / indian couple wedding prompt for gemini ai free | 2.9K / 1.9K / 1K / 1K | 3–23 | H2 "Husband & Wife and Wedding Couple Prompts" |
| Section | realistic couple photo prompt / chatgpt couple photo prompt realistic copy and paste | 1.9K / 720 | 8–10 | H2 "Realistic Couple Photo Prompts" |
| Section | chatgpt couple photo editing prompts text | 1.6K | 14 | H2 "Couple Photo Prompts with Names & Text" |
| Section | couple maternity photoshoot prompt ideas indian | 880 | 10 | H2 "Maternity & Anniversary Couple Prompts" |
| Section | couple pic prompt / couple image prompt / cute couple prompt | 1K / 1.6K / 720 | 13–15 | Selfie, cute and wallpaper sections |
| Tool | couple prompt generator | 6,600 | 17 | H2 "Free Couple Prompt Generator" (interactive) |
| Section | couples posing prompts | 880 | 10 | Small H2 "Couple Posing Prompts for a Real Photoshoot" |
| Natural use | couple prompt copy paste, couples prompt, couple ai prompt, prompt for couple photo, love prompt, lovers prompt, best couple prompt, trending couple photo prompt, new couple prompt, chatgpt couple photo editing prompts, prompt seen couple ai photo editing ("prompt scene") | 0.9–8.1K | 4–26 | Spread naturally in the intro, section intros, tips and FAQ. **Never** as a keyword list, and never repeated unnaturally. |

**Do NOT target on this page:**
- `gemini prompts`, `all prompt for gemini` (KD 32–50, broad)
- `pothu tamil couple prompt` (meaning not confirmed; Kishan will check)

`couple prompt chatgpt` may get its own post later, after a SERP check. For now, cover it here.

---

## 2. URL, meta, frontmatter

```yaml
title: "70+ Couple AI Photo Prompts for Gemini & ChatGPT (Copy & Paste)"   # H1, 63 chars
seoTitle: "Couple Prompt: 70+ AI Photo Prompts for Gemini & ChatGPT"           # <title>, 56 chars
description: "Free couple prompts for Gemini & ChatGPT with a sample photo for each: romantic, hug, traditional Indian, wedding, retro & selfie. Copy, paste, keep faces."
slug: "couple-photo-prompts"          # URL: https://photopromptideas.com/couple-photo-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "couple"
occasions: ["couple-love", "wedding-engagement"]   # only slugs that exist in src/data/taxonomy.ts
countries: ["in", "global"]
keywordIds: ["A09", "UM01"]
mainKeyword: "couple prompt"
supportingKeywords:
  - "couple photo prompt"
  - "couple prompt for gemini ai"
  - "gemini couple photo prompt"
  - "couple prompt chatgpt"
  - "romantic couple ai prompts"
  - "couple prompt generator"
  - "couple hug prompt for gemini ai"
  - "indian couple prompt"
  - "husband and wife prompt"
  - "realistic couple photo prompt"
publishDate: <the real date it goes live>
# updatedDate: only add when the content is really changed later
author: "<real author id: see EXECUTION step 1>"
featured: true
trending: true
draft: false
```

**Rules:**
- The `description` must be 120–160 characters. If `check-content` fails, shorten it but keep "couple prompts", "Gemini", "ChatGPT" and "sample photo".
- Count rule: the "70+" in the title and H1 is true **only if** at least 70 prompts with images are published. If fewer images are ready, change the number to the real count (e.g. "40+") and raise it later as prompts are added.

**Hero image:** `couple-photo-prompts-hero.jpg`, 1200×630.
- Content: a collage-style banner of 3 example results (romantic, traditional Indian, retro) side by side.
- No text in the image.
- Alt text: `Three AI couple photo prompt results: a golden hour field walk, a red saree and kurta portrait, and a 90s retro poster`
- `ogImage` = the hero.

---

## 3. Page layout, top to bottom

```
Breadcrumb: Home › AI Photo Prompts › Couple
H1 + subhead line + LastUpdated + author byline + "AI-generated examples" note
Intro (~110 words)
Quick start (3 steps)
Jump-to chips (13 categories + Generator + Fix faces + FAQ)
[Ad slot: after intro, only if AdSense is configured]
H2 Trending Couple Prompts (6)
H2 Free Couple Prompt Generator (interactive)
H2 Romantic Couple AI Prompts (8)
H2 Couple Hug & Cute Prompts (6)
H2 Traditional Indian Couple Prompts (8)
H2 Husband & Wife and Wedding Couple Prompts (6)
H2 Realistic Couple Photo Prompts (6)
H2 Retro, 80s & 90s Couple Prompts (6)
H2 Cinematic & Golden Hour Couple Prompts (6)
H2 Couple Selfie & Mirror Selfie Prompts (6)
H2 Couple Photo Prompts with Names & Text (4)
H2 Maternity & Anniversary Couple Prompts (3)
H2 Couple Wallpaper, Cartoon & Sketch Prompts (6)
H2 Couple Photo from Two Separate Photos (3)
H2 How to Write Your Own Couple Prompt (formula)
H2 How to Use Couple Prompts in Gemini (steps)
H2 Couple Prompts for ChatGPT (what changes)
H2 Faces Changed? Fixes That Work (table)
H2 Couple Posing Prompts for a Real Photoshoot (short list)
H2 Use Your Photos Safely (short)
H2 Couple Prompt FAQs (8)
H2 How We Made These Examples (method)
Author box · Share bar · Related posts
```

**Ads:** maximum **4 in-article ads on this page**. Place them after the intro, after the Generator, after "Husband & Wife…" and after "Selfie…".
- Never put an ad between a prompt and its Copy button, inside the Generator, or right next to a Copy button. This avoids accidental clicks, which AdSense does not allow.
- Ads show nothing until AdSense is configured.

---

## 4. Copy above the prompts (exact text, small edits allowed)

### Subhead line (under H1)
`74 free prompts · a sample photo with every prompt · face-lock wording included · works in Gemini and ChatGPT`

### Note under the byline (small, muted)
`All sample photos on this page are AI-generated with fictional people. No real person's photo was used.`

### Intro (~110 words)
> Looking for a **couple prompt** that keeps both your faces looking like you? This page has 74 copy-paste couple photo prompts for Google Gemini and ChatGPT, and every prompt shows the sample photo it made. They are grouped into 13 styles: romantic, hug, traditional Indian, wedding, retro 90s, cinematic, selfie, wallpaper and more. Pick a style, tap **Copy prompt**, upload one clear photo of the two of you, and paste. Every prompt already includes a face-lock line, so Gemini or ChatGPT is told to keep both faces, skin tones and positions the same. If a result still looks off, jump to the **fix table** below.

### Quick start: use the existing `HowToSteps` component (tool="both"), with these 3 steps
1. **Copy a prompt.** Tap *Copy prompt* under any photo you like.
2. **Upload your photo.** Open Gemini or ChatGPT and upload one clear photo where both faces are visible. Use two photos for the "separate photos" prompts.
3. **Paste and send.** Paste the prompt and send it. Save the result, or reply with a fix from the table below.

Add one line under the steps:
`Tip: Gemini usually keeps faces closest to the original. ChatGPT is better at text on images and illustrated styles.`

### Jump-to chips
`Trending · Generator · Romantic · Hug & Cute · Traditional Indian · Wedding · Realistic · Retro · Cinematic · Selfie · Names & Text · Maternity · Wallpaper & Cartoon · Two Photos · Fix Faces · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

The prompts below use tokens to keep this spec short. **On the live page, every prompt must contain the full text.** No `[LOCK]` or similar token may remain anywhere in the built site.

| Token | Expand to (exactly) |
|---|---|
| `[LOCK]` | `Use the uploaded photo only as the face reference for both people. Keep both faces, skin tones, hairstyles, ages and body shapes exactly the same, and keep the same person on the left and on the right.` |
| `[LOCK2]` | `Image 1 is the person on the left and image 2 is the person on the right. Use each image only as the face reference for that person. Keep both faces, skin tones, hairstyles and ages exactly the same, and make them look naturally photographed together with matching light.` |
| `[NEG]` | `Avoid: changed or blended faces, extra people, extra fingers, distorted hands, plastic or over-smoothed skin, text, logos, watermark.` |
| `[NEGT]` (prompts with text on image) | `Avoid: changed or blended faces, extra people, extra fingers, distorted hands, plastic skin, spelling mistakes, logos, watermark.` |

**Placeholders users replace** are written in square brackets inside prompts, e.g. `[Name 1]`, `[date]`. Keep them exactly like that and say so in the card tip.

---

## 6. The 74 prompts

**Card format** (one `gallery` item per prompt; see the EXECUTION file for the new schema fields):
- `title`: the H3 text
- `id`: the anchor
- `section`: the section key
- `uploads`: 1 or 2
- `aspect`: `4:5` or `9:16`
- `model`: `gemini` or `chatgpt`. This is the tool that worked best for us. Both tools are shown on the card anyway.
- `prompt`: with the tokens expanded
- `tip`: the customise line
- `src` / `alt`: the generated image and its alt text (see §8)

Each section starts with **one or two intro sentences** (given below), then the prompt grid.

---

### 6.1 `trending`: H2 "Trending Couple Prompts (November 2026)"
Intro: `These are the couple prompt styles people are copying most right now. We refresh this list every month, so check back for new trending couple photo prompts.`

**1. Photobooth Strip with Four Poses**: `photobooth-strip` · 1 photo · 9:16 · gemini
> [LOCK] Create a vintage photobooth strip with four stacked frames of the couple on a plain cream curtain background. Frame 1: both smiling at the camera. Frame 2: laughing and looking at each other. Frame 3: she kisses his cheek while he grins. Frame 4: forehead to forehead with eyes closed. Soft flash light, slight film grain, white paper border around the strip. Aspect ratio 9:16. [NEG]

Tip: `Change the curtain colour (red, mint, black) to match your outfits.`

**2. Polaroid Scrapbook Collage**: `polaroid-scrapbook` · 1 photo · 4:5 · gemini
> [LOCK] Create a flat-lay scrapbook page with five polaroid photos of the couple in different candid moments: walking on a beach, sharing an ice cream, a selfie in a café, holding hands in a garden, and laughing on a sofa. The polaroids are taped at slight angles on a cream paper background with dried flowers, washi tape and small hand-drawn hearts. Warm soft daylight from above. Aspect ratio 4:5. [NEG]

Tip: `Name the places you have actually been together to make it personal.`

**3. Y2K Digital Camera Night Flash**: `y2k-digital-camera-flash` · 1 photo · 4:5 · gemini
> [LOCK] Recreate the couple as a 2005 point-and-shoot digital camera photo taken at night with direct on-camera flash. They stand close on a city street, she leans on his shoulder, both smiling at the lens. Harsh flash on faces, dark background with blurry street lights, slight red-eye-free sharpness, low-resolution early-digital look, orange date stamp in the bottom-right corner. Aspect ratio 4:5. [NEG]

Tip: `Remove "date stamp" if you want a clean image.`

**4. Rainy Street Under One Umbrella**: `rainy-street-umbrella` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic photo of the couple sharing one transparent umbrella on a wet city street at night. He holds the umbrella, she holds his arm, both looking at each other and smiling. Raindrops on the umbrella, warm shop lights and colourful bokeh reflecting on the wet road, light mist. Realistic skin texture, 50mm lens, shallow depth of field. Aspect ratio 4:5. [NEG]

Tip: `Swap "city street" for "old Mumbai lane" or "hill-station market" for a desi feel.`

**5. Double Exposure Love Portrait**: `double-exposure-portrait` · 1 photo · 4:5 · chatgpt
> [LOCK] Create an artistic double exposure portrait. The couple's side profiles face each other in the foreground, and inside their silhouettes blend a sunset sky, mountain peaks and a soft pine forest. Clean white background, gentle warm-to-purple colour gradient, fine detail, elegant and minimal. Faces must remain clear and recognisable. Aspect ratio 4:5. [NEG]

Tip: `Replace the landscape with "a city skyline at night" or "ocean waves".`

**6. Winter Hill Station Cozy Couple**: `winter-hill-station` · 1 photo · 4:5 · gemini
> [LOCK] Create a cozy winter photo of the couple on a hill-station mall road in the evening. Both wear thick woollen sweaters, mufflers and beanies; she holds a cup of hot coffee and he wraps his arm around her. Light snowfall, pine trees, warm street lamps and small shop lights in the background. Soft cinematic light, 50mm lens, shallow depth of field. Aspect ratio 4:5. [NEG]

Tip: `Name the outfit colours, e.g. "maroon sweater and cream muffler".`

---

### 6.2 H2 "Free Couple Prompt Generator" (interactive tool, not gallery cards)
Intro: `Can't find the exact look? Build your own couple prompt in five taps. Pick the options, then copy the prompt it writes. The face-lock line is added automatically.`

The tool spec is in the EXECUTION file (§ Generator). The options shown to users:
- **Photos:** One photo of both of us · Two separate photos
- **Style:** Romantic · Traditional Indian · Cinematic · Realistic candid · Retro 90s Bollywood · Black & white classic · 3D cartoon · Watercolour illustration
- **Outfits:** Keep our current outfits · Red saree and cream kurta · Pastel lehenga and sherwani · Matching black outfits · Casual denim and white tees · Cozy winter sweaters · Wedding outfits
- **Place:** Beach at sunset · Mountain viewpoint · Cozy café · Royal haveli courtyard · City street at night · Flower garden · Plain studio backdrop · Rooftop with fairy lights
- **Pose:** Holding hands and walking · Back hug · Forehead touch · Sitting close and laughing · Looking into each other's eyes · Dancing
- **Light:** Golden hour · Soft daylight · Candlelight · Neon night · Studio softbox
- **Size:** 4:5 Instagram post · 9:16 Story / wallpaper · 1:1 square · 16:9 wide

Output template:
`{LOCK or LOCK2} Create a {style} photo of the couple {pose}, wearing {outfits}, at {place}, with {light} lighting. Realistic skin texture, natural expressions, 50mm lens, shallow depth of field. Aspect ratio {size}. {NEG}`

For the 3D cartoon and watercolour styles, replace `Realistic skin texture… depth of field.` with `Keep both faces clearly recognisable in this style.`

---

### 6.3 `romantic`: H2 "Romantic Couple AI Prompts"
Intro: `Soft light, slow moments and a lot of warmth. These romantic couple AI prompts work for anniversaries, Valentine's Day or just a lovely profile picture. All are copy and paste ready for Gemini and ChatGPT.`

**7. Golden Hour Mustard Field Walk**: `golden-hour-mustard-field` · 1 photo · 4:5 · gemini
> [LOCK] Create a romantic candid photo of the couple walking hand in hand through a blooming yellow mustard field at golden hour. She wears a flowing white kurta with a light dupatta, he wears a cream linen shirt. She looks back at the camera smiling while he looks at her. Warm backlight, soft lens flare, gentle breeze in her dupatta. 85mm lens, shallow depth of field. Aspect ratio 4:5. [NEG]

Tip: `Use "sunflower field" or "tea garden" for a different setting.`

**8. Candlelight Rooftop Dinner**: `candlelight-rooftop-dinner` · 1 photo · 4:5 · gemini
> [LOCK] Create a romantic photo of the couple at a candlelit dinner table on a rooftop at night. Small table with white cloth, candles, roses and two glasses of juice. They hold hands across the table and smile at each other. Warm fairy lights above, soft city lights blurred behind. She wears a black dress, he wears a navy blazer. Warm cinematic tones, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Change the outfits to "red saree and black kurta" for an Indian look.`

**9. Forehead Kiss at Sunset Beach**: `forehead-kiss-sunset-beach` · 1 photo · 4:5 · gemini
> [LOCK] Create a tender romantic photo of the couple standing on a beach at sunset. He gently kisses her forehead, she smiles with closed eyes and holds his shirt. Gentle waves, wet sand reflecting the orange and pink sky, warm rim light outlining them. Casual white outfits, natural wind in their hair. 85mm lens, soft focus background. Aspect ratio 4:5. [NEG]

Tip: `Gemini may refuse very intimate scenes; forehead and cheek kisses work reliably.`

**10. Rose Petal Rain Studio Portrait**: `rose-petal-rain-studio` · 1 photo · 4:5 · gemini
> [LOCK] Create an elegant studio portrait of the couple standing close while red rose petals fall around them. Dark maroon backdrop, soft spotlight from above, petals frozen in mid-air. She rests her head on his chest, he looks down at her. She wears a deep red gown, he wears a black suit. Rich colours, fine detail, magazine-style lighting. Aspect ratio 4:5. [NEG]

Tip: `Try "white jasmine petals" with pastel outfits for a softer look.`

**11. Lakeside Boat Ride at Dusk**: `lakeside-boat-dusk` · 1 photo · 4:5 · gemini
> [LOCK] Create a dreamy photo of the couple sitting together in a small wooden boat on a calm lake at dusk. Lanterns hang on the boat, the water reflects a purple and orange sky, mountains in the soft distance. She leans on his shoulder, he holds the oar. Cozy shawls, peaceful expressions. Cinematic colour grade, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write "shikara on Dal Lake style" for a Kashmir feel without using a real landmark photo.`

**12. Fairy Lights Balcony Night**: `fairy-lights-balcony` · 1 photo · 4:5 · gemini
> [LOCK] Create a warm night photo of the couple on a small home balcony decorated with fairy lights and potted plants. They sit on a swing chair wrapped in one blanket, holding mugs, laughing together. Soft yellow bokeh lights, city lights far behind, cozy and intimate mood. Natural skin texture, 35mm lens, slight film grain. Aspect ratio 4:5. [NEG]

Tip: `Add "it is raining softly outside" for a monsoon mood.`

**13. Slow Dance in a Grand Hall**: `slow-dance-grand-hall` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a cinematic photo of the couple slow dancing alone in a grand empty hall with a crystal chandelier and tall windows. Warm golden light, polished floor reflecting them. She wears a flowing champagne gown, he wears a black tuxedo. His hand on her waist, her hand on his shoulder, both smiling softly. Wide shot, elegant, timeless. Aspect ratio 4:5. [NEG]

Tip: `Use "lehenga and sherwani" for a sangeet-night version.`

**14. Red Rim Light Close-Up**: `red-rim-light-closeup` · 1 photo · 4:5 · gemini
> [LOCK] Create a moody close-up portrait of the couple with their foreheads touching, eyes closed. Dark black background, strong red rim light from behind outlining their faces and hair, a soft white key light on their faces. High contrast, cinematic, fine skin texture, 85mm lens. Aspect ratio 4:5. [NEG]

Tip: `Swap red for blue or purple rim light.`

---

### 6.4 `hug`: H2 "Couple Hug & Cute Prompts"
Intro: `Hugs, giggles and small cute moments. These couple hug prompts for Gemini AI keep things sweet and natural, and they make great DPs.`

**15. Morning Back Hug at the Window**: `morning-back-hug-window` · 1 photo · 4:5 · gemini
> [LOCK] Create a soft morning photo of the couple by a big window. He hugs her from behind, chin on her shoulder, both looking outside and smiling. She holds a cup of chai. Sheer white curtains, gentle sunlight on their faces, plants on the windowsill. Cozy home clothes, warm and calm mood, natural skin texture, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Swap who hugs whom by writing "she hugs him from behind".`

**16. Tight Hug in Snowfall**: `tight-hug-snowfall` · 1 photo · 4:5 · gemini
> [LOCK] Create a heartwarming photo of the couple hugging tightly in falling snow. Both wear warm coats and scarves, her face on his chest, his arms around her, both smiling with eyes closed. Snowflakes in the air, blurred pine trees and warm street lamps behind. Soft cinematic light, 85mm lens, shallow depth of field. Aspect ratio 4:5. [NEG]

Tip: `Add "red scarf" to make a nice colour pop.`

**17. Piggyback Ride in the Park**: `piggyback-park` · 1 photo · 4:5 · gemini
> [LOCK] Create a fun candid photo of the couple in a green park. He gives her a piggyback ride; she wraps her arms around his neck and both laugh loudly. Casual denim and white tees, sneakers. Bright afternoon sunlight through trees, dappled light, blurred background. Natural, joyful, 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write "she gives him a piggyback ride" for a funny twist.`

**18. Cheek Kiss Selfie Moment**: `cheek-kiss-selfie` · 1 photo · 4:5 · gemini
> [LOCK] Create a cute close-up selfie of the couple. She kisses his cheek while he smiles widely at the camera with his eyes squinting. Soft daylight, plain warm background, casual outfits. Natural skin texture, phone-camera look, slight wide-angle. Aspect ratio 4:5. [NEG]

Tip: `Swap roles: "he kisses her cheek while she laughs".`

**19. Matching Hoodies Sofa Cuddle**: `matching-hoodies-cuddle` · 1 photo · 4:5 · gemini
> [LOCK] Create a cozy photo of the couple cuddling on a sofa under a blanket, wearing matching oversized beige hoodies, watching a movie. A bowl of popcorn on her lap, warm lamp light, a blurred TV glow on their faces. Relaxed smiles, homely and cute. 35mm lens, soft grain. Aspect ratio 4:5. [NEG]

Tip: `Change the hoodie colour to match your favourite.`

**20. Railway Platform Running Hug**: `railway-platform-hug` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a cinematic photo of the couple hugging on an old railway platform. She has jumped into his arms, her feet off the ground, his arms around her waist, both laughing. A vintage train in the background, morning mist, warm sunlight through the platform roof. Movie-scene feel, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write "she runs towards him" for a reunion-scene version.`

---

### 6.5 `traditional`: H2 "Traditional Indian Couple Prompts"
Intro: `Saree, lehenga, kurta, sherwani: these Indian couple prompts dress you in looks from different states. Mention your real outfit colours to get closer to your style.`

**21. Red Banarasi Saree & Cream Kurta in a Haveli**: `red-saree-cream-kurta-haveli` · 1 photo · 4:5 · gemini
> [LOCK] Create a royal traditional portrait of the couple in a sunlit haveli courtyard with carved arches and marigold garlands. She wears a red Banarasi silk saree with gold zari, gold jhumkas and a small bindi; he wears a cream silk kurta with a maroon stole. They stand close, she holds his arm, both smiling softly. Warm afternoon light, rich colours, 85mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write your real saree colour, e.g. "bottle-green Banarasi saree".`

**22. Rajasthani Poshak & Safa at a Palace**: `rajasthani-poshak-safa` · 1 photo · 4:5 · gemini
> [LOCK] Create a regal Rajasthani portrait of the couple in a sandstone palace courtyard. She wears a pink Rajputi poshak with gota-patti work, borla and heavy kundan jewellery; he wears a white bandhgala with a colourful leheriya safa. They sit on a carved jharokha bench, looking at each other. Warm golden light, rich detail. Aspect ratio 4:5. [NEG]

Tip: `Change the safa colour to match her poshak.`

**23. Punjabi Phulkari Suit & Kurta Pyjama**: `punjabi-phulkari-couple` · 1 photo · 4:5 · gemini
> [LOCK] Create a joyful Punjabi-style photo of the couple in a village courtyard with a charpai and brass utensils. She wears a bright suit with a phulkari dupatta and parandi; he wears a white kurta pyjama with a colourful turban-style pagg. Both laugh together in a bhangra pose. Bright warm daylight, festive mood. Aspect ratio 4:5. [NEG]

Tip: `If he does not wear a pagg, write "short hair, no turban".`

**24. Kerala Kasavu Saree & Mundu by the Backwaters**: `kerala-kasavu-backwaters` · 1 photo · 4:5 · gemini
> [LOCK] Create a serene Kerala-style photo of the couple by the backwaters with coconut palms and a houseboat behind. She wears a cream kasavu saree with a gold border, jasmine flowers in her hair and a gold necklace; he wears a cream mundu with a gold border and a matching shirt. They stand close, smiling. Soft morning light, green reflections in the water. Aspect ratio 4:5. [NEG]

Tip: `Perfect for Onam: add "pookalam flower rangoli in front".`

**25. Tamil Silk Saree & Veshti in a Stone Corridor**: `tamil-silk-saree-veshti` · 1 photo · 4:5 · gemini
> [LOCK] Create a traditional South Indian photo of the couple in a long carved stone pillared corridor. She wears a deep magenta Kanjivaram silk saree with a gold border, temple jewellery and a jasmine gajra; he wears a white silk veshti and shirt with an angavastram. They walk together holding hands, looking at each other. Warm side light through the pillars. Aspect ratio 4:5. [NEG]

Tip: `Change the saree colour to "mango yellow" or "peacock blue".`

**26. Bengali Laal Paar Saree & Dhoti**: `bengali-laal-paar-saree` · 1 photo · 4:5 · gemini
> [LOCK] Create a festive Bengali photo of the couple in an old North Kolkata-style house with green wooden windows. She wears a white saree with a red border (laal paar), red alta on her feet, shakha-pola bangles and a big red bindi; he wears a cream dhoti-kurta. Soft daylight, a dhunuchi smoke haze, warm festive mood. Aspect ratio 4:5. [NEG]

Tip: `Good for Durga Puja and Bengali New Year posts.`

**27. Marathi Nauvari & Pheta on Fort Steps**: `marathi-nauvari-pheta` · 1 photo · 4:5 · gemini
> [LOCK] Create a proud Maharashtrian photo of the couple on old stone fort steps. She wears a green nauvari saree, a nath nose ring and a chandrakor bindi; he wears a white kurta, dhoti and an orange pheta. Both smile confidently. Golden evening light, hills in the background. Aspect ratio 4:5. [NEG]

Tip: `Great for Gudi Padwa: add "a gudi decoration on the side".`

**28. Pastel Lehenga & Sherwani in a Garden Mandap**: `pastel-lehenga-sherwani-mandap` · 1 photo · 4:5 · gemini
> [LOCK] Create an elegant photo of the couple under a floral garden mandap decorated with white and peach flowers. She wears a pastel peach lehenga with mirror work and a sheer dupatta; he wears an ivory sherwani with a peach stole. They stand facing each other, holding hands, smiling. Soft daylight, dreamy and airy. Aspect ratio 4:5. [NEG]

Tip: `Try "mint green" or "lavender" for a different pastel look.`

---

### 6.6 `wedding`: H2 "Husband & Wife and Wedding Couple Prompts"
Intro: `For newly married couples, anniversaries and wedding memories. These husband and wife prompts cover the big moments, from haldi to varmala.`

**29. Varmala Moment on the Stage**: `varmala-moment` · 1 photo · 4:5 · gemini
> [LOCK] Create a grand Indian wedding photo of the couple exchanging varmala garlands on a decorated stage. She wears a red bridal lehenga and gold jewellery, he wears a cream sherwani with a red safa. Both smile at each other, garlands mid-exchange, flower petals in the air. Warm stage lights, blurred guests clapping in the background. Aspect ratio 4:5. [NEG]

Tip: `Use "pastel pink lehenga" for a modern bridal look.`

**30. Haldi Ceremony Candid Laughs**: `haldi-candid-laughs` · 1 photo · 4:5 · gemini
> [LOCK] Create a joyful candid haldi photo of the couple sitting side by side, both in yellow outfits with marigold flower jewellery, turmeric paste on their cheeks. They laugh loudly while yellow flower petals are thrown around them. Bright daylight, marigold decor, festive happy mood. 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Add "mehendi on her hands" for more detail.`

**31. Pre-Wedding Shoot in Old Fort Ruins**: `prewedding-fort-ruins` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic pre-wedding photo of the couple in ancient fort ruins with tall arches. She wears a flowing red gown with a long trail blowing in the wind, he wears a black suit. They stand in the archway looking at each other. Golden hour light streaming through the arch, dust in the air. Wide cinematic shot. Aspect ratio 4:5. [NEG]

Tip: `Swap the gown for "a red lehenga" for an Indian pre-wedding look.`

**32. Newly Married Mirror Portrait**: `newly-married-mirror` · 1 photo · 4:5 · gemini
> [LOCK] Create a soft portrait of a newly married couple reflected in an ornate antique mirror. She wears a red saree, sindoor and a mangalsutra, and gently adjusts her earring; he stands behind her in a cream kurta, smiling at her in the mirror. Warm window light, carved wooden room, intimate and graceful. Aspect ratio 4:5. [NEG]

Tip: `Write "green bangles" or "nath" to add your own traditions.`

**33. Husband & Wife on an Old Wooden Swing**: `husband-wife-swing` · 1 photo · 4:5 · gemini
> [LOCK] Create a warm photo of the husband and wife sitting together on an old wooden swing in a courtyard with bougainvillea flowers. She wears a cotton saree, he wears a kurta. She rests her head on his shoulder, both smiling peacefully. Soft evening light, calm homely mood, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Lovely for anniversary posts: add "25th anniversary" only in the caption, not in the image.`

**34. Wedding Night Sparkler Exit**: `sparkler-exit` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a magical wedding night photo of the couple walking through a tunnel of guests holding sparklers. She wears a bridal lehenga, he wears a sherwani. They hold hands and laugh, looking at each other. Golden sparks all around, dark night background, warm glow on their faces, slight motion blur on the sparks. Aspect ratio 4:5. [NEG]

Tip: `Use "reception gown and tuxedo" for a reception-night version.`

---

### 6.7 `realistic`: H2 "Realistic Couple Photo Prompts"
Intro: `These look like real phone photos, not AI art. Use them when you want a natural couple pic that friends won't spot as edited.`

**35. Candid Café Window Seat**: `candid-cafe-window` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic candid photo of the couple sitting at a café window seat, sharing a slice of cake. She laughs at something he said, he smiles at her. Natural daylight from the window, real café background with other tables softly blurred. Casual outfits. Looks like a real smartphone photo: natural colours, no heavy edit, realistic skin with pores. Aspect ratio 4:5. [NEG]

Tip: `Keep "no heavy edit" so the photo stays natural.`

**36. Street Food Date**: `street-food-date` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic photo of the couple eating pani puri at a street food stall in the evening. She is laughing with a puri in her hand, he is feeding her another one. Warm stall lights, busy street blurred behind. Casual kurta and jeans. Natural phone-camera look, real colours, realistic skin texture. Aspect ratio 4:5. [NEG]

Tip: `Swap pani puri for "momos" or "chai and vada pav".`

**37. Morning Chai on the Terrace**: `morning-chai-terrace` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic early-morning photo of the couple sitting on a home terrace with cutting chai in glass cups. He reads a newspaper, she leans on him smiling. Rooftops and water tanks in the background, soft morning sunlight, a few potted plants. Simple home clothes. Natural colours, real phone photo look. Aspect ratio 4:5. [NEG]

Tip: `Add "light rain and wet floor" for a monsoon morning.`

**38. Scooter Ride Through the City**: `scooter-ride-city` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic candid photo of the couple riding a scooter on a city road, both wearing helmets with open visors. He drives, she sits behind holding him and smiling at the camera. Afternoon light, slight motion blur in the background traffic, shop signs blurred and unreadable. Natural documentary-style photo. Aspect ratio 4:5. [NEG]

Tip: `Keep "wearing helmets": safe and realistic.`

**39. Vegetable Market Candid**: `vegetable-market-candid` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic candid photo of the couple shopping at a local vegetable market. She picks tomatoes and shows them to him, he holds a cloth bag and laughs. Colourful vegetable stalls, natural daylight, other shoppers blurred. Casual outfits. Real-life photo look, natural colours. Aspect ratio 4:5. [NEG]

Tip: `Swap the market for "a flower market".`

**40. Bookstore Aisle Candid**: `bookstore-aisle-candid` · 1 photo · 4:5 · gemini
> [LOCK] Create a realistic candid photo of the couple in a narrow bookstore aisle with tall wooden shelves. She reads a book, he peeks over her shoulder smiling. Warm tungsten light, cozy atmosphere, slight film grain. Casual sweaters. Natural expressions, real-photo look, 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write "library" for a quieter, brighter scene.`

---

### 6.8 `retro`: H2 "Retro, 80s & 90s Couple Prompts"
Intro: `Bring back the old-school vibe. These retro style couple photo prompts give you 90s Bollywood posters, 80s studio portraits and classic black and white looks.`

**41. 90s Bollywood Movie Poster Look**: `90s-bollywood-poster` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a 1990s Bollywood-style romantic film still of the couple. She wears a chiffon saree blowing in the wind, he wears a leather jacket over a white tee. They stand on a Swiss-style green meadow with snowy mountains behind, arms open, smiling dramatically. Hand-painted poster colours, soft glow, slight grain, vintage film look. No title text. Aspect ratio 4:5. [NEG]

Tip: `For a poster with your names, use prompt #59 instead.`

**42. 80s Studio Portrait with Laser Background**: `80s-laser-studio` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a 1980s studio portrait of the couple in front of a purple and blue laser-beam backdrop. Big permed hair, shoulder-pad blazer for her, a bright windbreaker for him. They pose cheek to cheek, smiling at the camera. Soft focus glow, slight vignette, vintage colour film look. Aspect ratio 4:5. [NEG]

Tip: `Remove "big permed hair" if you want to keep your current hairstyles.`

**43. 1960s Black & White Classic**: `1960s-black-white` · 1 photo · 4:5 · gemini
> [LOCK] Create a classic 1960s black and white portrait of the couple. She wears a saree with a puff-sleeve blouse and a neat bun with flowers, he wears a suit with slicked-back hair. They sit on a carved wooden sofa in a vintage studio, looking at the camera. Fine film grain, soft studio light, timeless elegant feel. Aspect ratio 4:5. [NEG]

Tip: `Write "sepia tone" for an older look.`

**44. Old Photo Studio Painted Backdrop**: `old-studio-painted-backdrop` · 1 photo · 4:5 · gemini
> [LOCK] Create a photo that looks like a 1980s Indian small-town photo studio picture of the couple. A painted backdrop of a garden with a waterfall, a plastic flower vase on a side table. She sits on a chair in a silk saree, he stands behind with one hand on her shoulder. Slightly faded colours, flash shadows, a white border like an old printed photo. Aspect ratio 4:5. [NEG]

Tip: `This one gets a lot of laughs on family WhatsApp groups.`

**45. 35mm Film Golden Grain**: `35mm-film-grain` · 1 photo · 4:5 · gemini
> [LOCK] Create a 35mm film photo of the couple sitting on old stone steps in an old city street. She wears a polka-dot dress, he wears a striped shirt and suspenders. They share a laugh, looking at each other. Warm faded colours, visible film grain, light leaks on the edges, soft focus, nostalgic summer afternoon. Aspect ratio 4:5. [NEG]

Tip: `Add "light leak in orange" for a stronger vintage feel.`

**46. 70s Retro Scooter Ride**: `70s-retro-scooter` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a 1970s retro photo of the couple on a vintage scooter on a seaside road. She sits sideways behind him with a silk headscarf and big round sunglasses, he wears a wide-collar shirt. Both laugh as the wind blows. Warm saturated colours, faded film look, palm trees, sunny afternoon. Aspect ratio 4:5. [NEG]

Tip: `Remove the sunglasses if you want your eyes visible.`

---

### 6.9 `cinematic`: H2 "Cinematic & Golden Hour Couple Prompts"
Intro: `Movie-frame shots with big skies and dramatic light. These cinematic couple prompts look best as wide 4:5 posts or phone wallpapers.`

**47. Mountain Road Sunset on the Car Bonnet**: `mountain-road-car-sunset` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic photo of the couple sitting on the bonnet of a black off-road SUV parked on a mountain road at sunset. She leans on his shoulder, he points at the view. Layers of blue mountains, orange sky, winding road behind. Warm golden light, wide cinematic frame, 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Use "vintage car" or "bike" instead of the SUV.`

**48. Neon Rain Night City**: `neon-rain-night` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic night photo of the couple standing close on a rainy city street lit by pink and blue neon lights. Reflections on the wet road, light rain falling. She wears a black jacket, he wears a dark trench coat. They look at each other, almost smiling. Moody colour grade, shallow depth of field, film-still look. Aspect ratio 4:5. [NEG]

Tip: `Write "no readable signboards" if text appears in the background.`

**49. Desert Dunes Silhouette**: `desert-dunes-silhouette` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic photo of the couple walking on golden sand dunes at sunset. She wears a long red dress flowing in the wind, he wears a white linen shirt. Shot from slightly behind and to the side so their faces are visible in warm rim light. Huge orange sky, soft sand texture, epic wide frame. Aspect ratio 4:5. [NEG]

Tip: `Great for Rajasthan trip memories.`

**50. Train Window Golden Light**: `train-window-golden-light` · 1 photo · 4:5 · gemini
> [LOCK] Create a cinematic photo of the couple sitting by a train window during a journey. Golden sunlight flickers across their faces, green fields blur outside. She rests her head on his shoulder, he holds her hand and looks outside. Warm nostalgic colour grade, soft film grain. Aspect ratio 4:5. [NEG]

Tip: `Add "monsoon rain on the window" for a dreamy rainy version.`

**51. Foggy Forest with a Lantern**: `foggy-forest-lantern` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a mysterious cinematic photo of the couple walking through a foggy pine forest at dusk. He holds an old lantern, she holds his arm. Warm lantern light on their faces, cool blue fog around them, tall trees fading into mist. Fantasy-film mood, 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Write "fireflies around them" for extra magic.`

**52. Cliffside Wind and Waves**: `cliffside-wind-waves` · 1 photo · 4:5 · gemini
> [LOCK] Create a dramatic cinematic photo of the couple standing on a grassy cliff above the ocean on a windy evening. Her dress and his open shirt blow in the wind, they hold each other close and smile. Waves crash below, soft orange clouds, golden side light. Epic wide frame, 35mm lens. Aspect ratio 4:5. [NEG]

Tip: `Use "monsoon clouds" for a moody Konkan-coast look.`

---

### 6.10 `selfie`: H2 "Couple Selfie & Mirror Selfie Prompts"
Intro: `Easy, casual and perfect for Instagram. These couple selfie prompts look like you took them yourself.`

**53. Elevator Mirror Selfie**: `elevator-mirror-selfie` · 1 photo · 9:16 · gemini
> [LOCK] Create a mirror selfie of the couple in a modern elevator with mirrored walls. She holds the phone covering part of her chin, he hugs her from the side and makes a funny face. Stylish casual outfits, soft overhead light, clean reflections. Phone screen shows no logo. Realistic phone photo look. Aspect ratio 9:16. [NEG]

Tip: `Write "outfit check pose" for a fashion-style version.`

**54. Golden Hour Grass Selfie**: `golden-hour-grass-selfie` · 1 photo · 4:5 · gemini
> [LOCK] Create a top-down selfie of the couple lying on green grass, heads close together, both smiling at the camera. Golden hour sunlight on their faces, small wildflowers around, her hair spread on the grass. Natural phone selfie look, soft warm tones. Aspect ratio 4:5. [NEG]

Tip: `Add "white daisies around us" for a cute look.`

**55. Night Drive Car Selfie**: `night-drive-car-selfie` · 1 photo · 4:5 · gemini
> [LOCK] Create a selfie of the couple inside a car at night, she in the passenger seat holding the phone, he leaning towards her smiling. Warm dashboard glow and city lights blurring through the windows. Casual outfits, cozy mood, realistic phone camera look with slight grain. Aspect ratio 4:5. [NEG]

Tip: `Write "parked car" so it is clear nobody is driving while taking a selfie.`

**56. Windy Beach Selfie**: `windy-beach-selfie` · 1 photo · 4:5 · gemini
> [LOCK] Create a fun beach selfie of the couple, hair blowing in the wind, both laughing. Blue sea and white waves behind, bright afternoon sun, she wears sunglasses on her head, he wears a linen shirt. Slight wide-angle phone selfie, vibrant natural colours. Aspect ratio 4:5. [NEG]

Tip: `Use "Goa beach shack in the background" for a holiday feel.`

**57. Diwali Selfie with Diyas**: `diwali-selfie-diyas` · 1 photo · 4:5 · gemini
> [LOCK] Create a festive Diwali selfie of the couple at home. She wears a gold-and-maroon saree, he wears a mustard kurta. Behind them rows of lit diyas, fairy lights and a colourful rangoli. Warm glowing light on their faces, both smiling at the camera. Natural phone selfie look. Aspect ratio 4:5. [NEG]

Tip: `Change to "Holi colours on our faces" for a Holi version.`

**58. Matching Black Outfits Mirror Selfie**: `black-outfits-mirror-selfie` · 1 photo · 9:16 · gemini
> [LOCK] Create a stylish full-length mirror selfie of the couple in a minimal bedroom. Both wear matching all-black outfits; he holds the phone, she leans on him with one hand on his chest. Soft daylight, beige walls, a plant in the corner. Clean aesthetic, realistic phone photo. Aspect ratio 9:16. [NEG]

Tip: `Swap to "all-white outfits" for a summer look.`

---

### 6.11 `text`: H2 "Couple Photo Prompts with Names & Text"
Intro: `Want your names or a date on the photo? ChatGPT is usually better at clean text than Gemini. Replace the words in [brackets] with your own before you paste.`

**59. Movie Poster with Your Names**: `movie-poster-names` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a romantic movie poster of the couple. They stand back to back, looking over their shoulders, under a dramatic sunset sky. At the top in elegant gold letters: "[Name 1] & [Name 2]". At the bottom in smaller text: "A Love Story · [Year]". Cinematic colour grade, professional poster layout. Aspect ratio 4:5. [NEGT]

Tip: `Replace [Name 1], [Name 2] and [Year]. Keep names short for clean text.`

**60. Couple Magazine Cover**: `couple-magazine-cover` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a glossy lifestyle magazine cover featuring the couple, posing stylishly in coordinated outfits in a bright studio. Big title at the top: "LOVE". Side headlines: "[Name 1] & [Name 2]: Our Story" and "[number] Years Together". Clean fashion-magazine layout, sharp studio lighting. Aspect ratio 4:5. [NEGT]

Tip: `Do not use a real magazine's name. Keep the made-up title "LOVE".`

**61. Anniversary Date Card**: `anniversary-date-card` · 1 photo · 4:5 · chatgpt
> [LOCK] Create an elegant anniversary photo of the couple smiling together in a softly lit room with flowers. At the bottom, beautiful calligraphy text: "Happy Anniversary · [date]". Cream and gold colour palette, soft bokeh lights, classy greeting-card design. Aspect ratio 4:5. [NEGT]

Tip: `Write the date like "12.02.2020" for cleaner text.`

**62. Polaroid with Handwritten Note**: `polaroid-handwritten-note` · 1 photo · 4:5 · chatgpt
> [LOCK] Create a single polaroid photo of the couple hugging and laughing, lying on a wooden table with fairy lights and dried roses around it. On the white bottom strip of the polaroid, handwritten blue-ink text: "[your short message]". Warm cozy light, realistic paper texture. Aspect ratio 4:5. [NEGT]

Tip: `Keep the message under 5 words, e.g. "Forever us ❤".`

---

### 6.12 `maternity`: H2 "Maternity & Anniversary Couple Prompts"
Intro: `For a baby on the way or a milestone year. These Indian couple maternity photoshoot prompt ideas are gentle, elegant and family-friendly.`

**63. Maternity Gown in a Golden Field**: `maternity-golden-field` · 1 photo · 4:5 · gemini
> [LOCK] Create a graceful maternity photo of the couple in a golden wheat field at sunset. She wears a flowing pastel pink maternity gown, he stands behind her with both hands gently on her baby bump, both smiling. Warm backlight, soft lens flare, dreamy and peaceful. 85mm lens. Aspect ratio 4:5. [NEG]

Tip: `Change "pastel pink" to "white" or "sky blue".`

**64. Maternity Saree Studio Portrait**: `maternity-saree-studio` · 1 photo · 4:5 · gemini
> [LOCK] Create an elegant Indian maternity studio portrait of the couple. She wears a deep red silk saree draped to show her baby bump, gold jewellery, a gajra in her hair; he wears a cream kurta and gently kisses her forehead. Dark backdrop, soft spotlight, fine detail. Aspect ratio 4:5. [NEG]

Tip: `Good for a godh bharai or baby shower post.`

**65. Baby Shoes Announcement**: `baby-shoes-announcement` · 1 photo · 4:5 · gemini
> [LOCK] Create a sweet pregnancy announcement photo of the couple sitting on a bed with white sheets, both smiling and holding a tiny pair of white baby shoes between them in their hands. Soft morning window light, cozy neutral bedroom, warm natural tones. Aspect ratio 4:5. [NEG]

Tip: `Add a small letter board with your due month by writing "a letter board that says [month year]".`

---

### 6.13 `wallpaper`: H2 "Couple Wallpaper, Cartoon & Sketch Prompts"
Intro: `For your phone lock screen or a cute DP. Wallpapers are 9:16, and the cartoon and sketch styles keep both faces recognisable.`

**66. Moonlit Night Couple Wallpaper**: `moonlit-couple-wallpaper` · 1 photo · 9:16 · gemini
> [LOCK] Create a phone wallpaper of the couple sitting on a hilltop at night under a huge glowing full moon, seen from slightly behind at an angle so both faces are visible. Starry sky, soft blue light, fireflies, calm and dreamy. Leave empty sky space at the top for the clock. Aspect ratio 9:16. [NEG]

Tip: `Write "pink sunset sky" for a warmer wallpaper.`

**67. Minimal Couple Wallpaper**: `minimal-couple-wallpaper` · 1 photo · 9:16 · gemini
> [LOCK] Create a minimal aesthetic phone wallpaper of the couple standing close, holding hands, small in the lower third of the frame. A clean soft beige-to-peach gradient background, a few tiny floating hearts, lots of empty space. Soft shadows, calm and modern. Aspect ratio 9:16. [NEG]

Tip: `Swap the gradient colours to match your phone theme.`

**68. 3D Animated Cartoon Couple**: `3d-cartoon-couple` · 1 photo · 4:5 · chatgpt
> [LOCK] Turn the couple into cute 3D animated movie characters while keeping their faces clearly recognisable. Big expressive eyes, soft rounded features, the same hairstyles and outfit colours as the photo. They stand side by side making a heart with their hands, on a pastel background with soft studio light. Aspect ratio 4:5. [NEG]

Tip: `Do not name a film studio in the prompt; "3D animated movie style" works well.`

**69. Anime Couple Under Cherry Blossoms**: `anime-cherry-blossom` · 1 photo · 4:5 · chatgpt
> [LOCK] Turn the couple into a hand-drawn anime-style illustration, keeping their hairstyles, skin tones and face shapes recognisable. They walk under blooming pink cherry blossom trees, petals falling, soft spring sunlight. Gentle watercolour background, warm and peaceful. Aspect ratio 4:5. [NEG]

Tip: `Use "autumn maple trees" for an orange version.`

**70. Watercolour Couple Illustration**: `watercolour-couple` · 1 photo · 4:5 · chatgpt
> [LOCK] Turn the couple into a soft watercolour illustration on textured paper, waist-up, she rests her head on his shoulder. Loose brush strokes, pastel pink and blue washes, a few painted flowers around them, white paper edges. Faces clearly recognisable. Aspect ratio 4:5. [NEG]

Tip: `Great for printing and framing as a gift.`

**71. Pencil Sketch Couple Portrait**: `pencil-sketch-couple` · 1 photo · 4:5 · chatgpt
> [LOCK] Turn the couple into a realistic graphite pencil sketch on white paper. Fine shading, visible pencil strokes, detailed eyes and hair, a soft smudged background. Keep their exact faces and expressions from the photo. Aspect ratio 4:5. [NEG]

Tip: `Write "charcoal sketch" for darker, bolder lines.`

---

### 6.14 `two-photos`: H2 "Couple Photo from Two Separate Photos"
Intro: `No photo together? Upload two photos, one of each person, in the right order. Image 1 becomes the person on the left and image 2 the person on the right.`

**72. Golden Hour Park Portrait from Two Photos**: `two-photos-park-portrait` · 2 photos · 4:5 · gemini
> [LOCK2] Create a natural golden hour photo of the two people standing close in a green park, smiling at the camera, her arm through his. Casual outfits in matching earthy tones. Warm sunlight from the side on both faces, soft blurred trees behind. Realistic skin texture, 50mm lens. Aspect ratio 4:5. [NEG]

Tip: `Use front-facing photos with similar lighting for the best match.`

**73. Wedding Portrait from Two Photos**: `two-photos-wedding-portrait` · 2 photos · 4:5 · gemini
> [LOCK2] Create a traditional Indian wedding portrait of the two people as bride and groom. She wears a red bridal lehenga with gold jewellery, he wears a cream sherwani and safa. They stand side by side in a flower-decorated mandap, smiling. Warm festive light, rich colours, realistic photo. Aspect ratio 4:5. [NEG]

Tip: `If heights look wrong, add "he is slightly taller than her" (or the other way round).`

**74. Cozy Café Selfie from Two Photos**: `two-photos-cafe-selfie` · 2 photos · 4:5 · gemini
> [LOCK2] Create a casual selfie of the two people sitting side by side in a cozy café, cheeks close, both smiling at the camera. Warm café lights, coffee cups on the table, soft blurred background. Natural phone selfie look, realistic skin texture. Aspect ratio 4:5. [NEG]

Tip: `Upload the person who should be on the left first.`

---

## 7. Copy below the prompts (exact text, small edits allowed)

### H2 "How to Write Your Own Couple Prompt"
`Every good couple prompt has the same 8 parts. Fill them in, in this order:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock | *Use the uploaded photo only as the face reference for both people…* |
| 2 | Who & where they stand | *she is on the left, he is on the right* |
| 3 | Outfits | *red silk saree and cream kurta* |
| 4 | Pose | *holding hands, looking at each other* |
| 5 | Place | *royal haveli courtyard with marigold garlands* |
| 6 | Light | *warm golden hour light* |
| 7 | Camera & size | *85mm lens, shallow depth of field, aspect ratio 4:5* |
| 8 | Avoid list | *Avoid: changed faces, extra people, extra fingers, text, watermark.* |

Under the table, put two copyable boxes using the existing `CopyButton`:
- **Face-lock line:** the `[LOCK]` text
- **Avoid line:** the `[NEG]` text

Line: `Or skip the typing and use the free couple prompt generator above.` (link it to #generator)

### H2 "How to Use Couple Prompts in Gemini"
1. Open **gemini.google.com** or the Gemini app and sign in.
2. Tap **+ / Upload** and add one clear photo of both of you. For two-photo prompts, add the left person's photo first.
3. Paste the prompt you copied and send it.
4. Wait for the image, then download it.
5. Not quite right? Reply in the same chat with a short fix, such as *"Keep both faces exactly like the uploaded photo"* (see the fix table).

Add the 4 Gemini screenshots that Kishan provides (see EXECUTION). If the screenshots are not ready, publish without images. **Do not** create fake screenshots.

Note line: `Gemini's image editing is often called "Nano Banana". These prompts work with it.`

### H2 "Couple Prompts for ChatGPT"
Para:
> Every prompt on this page also works in ChatGPT. Upload your photo, paste the prompt and send it. ChatGPT is usually better at **text on images** (names, dates, posters) and **illustrated styles** (3D cartoon, anime, watercolour). Gemini is usually better at keeping real faces close to the original. Free ChatGPT accounts have a daily image limit, so pick your favourite prompt first.

Line: `Best ChatGPT picks on this page: #5, #13, #41, #42, #59–#62 and #68–#71.`
- Each number must link to its card anchor.
- If the published order changes, update these numbers.

### H2 "Faces Changed? Fixes That Work"
Intro: `AI tools sometimes change faces, especially with two people. Reply with these fixes in the same chat. Don't start a new chat.`

| Problem | Reply with this |
|---|---|
| Faces don't look like us | `Keep both faces exactly like the uploaded photo. Do not change face shape, eyes, nose, lips or skin tone.` |
| We look older or younger | `Keep our real age. Do not add wrinkles or smooth our skin.` |
| Skin tone changed / too fair | `Keep our natural skin tones exactly as in the photo. Do not lighten the skin.` |
| Left and right are swapped | `The person on the left in my photo must stay on the left.` |
| Extra person or extra fingers | `Only two people in the image. Fix the hands so each has five fingers.` |
| Result looks like plastic / cartoon | `Make it photorealistic with natural skin texture and pores. No beauty filter.` |
| Gemini says it can't edit this image | Try a clearer photo, remove other people from the photo, and avoid photos of children. Then send the prompt again. |
| Blurry or low quality | `Make the image sharp and high resolution, with clear details on both faces.` |

Add one muted line: `Even with the best prompt, AI may change small details. Always check the faces before you post.`

### H2 "Couple Posing Prompts for a Real Photoshoot"
Intro: `Shooting with a real camera instead of AI? Photographers use these posing prompts to get natural couple photos:`
- "Whisper the worst joke you know in their ear."
- "Walk towards me and only look at each other."
- "Give a slow forehead kiss and hold it for three seconds."
- "Hug from behind and sway side to side."
- "Tell each other what you first noticed about them."
- "Hold hands, walk away, and look back over your shoulder."
- "Sit back to back and lean your heads together."
- "Dance slowly as if no one is watching."

Line: `More real-life couple pose ideas are coming soon in our Photo Ideas section.`
- Link this to the `/photo-ideas/` hub. Link to a specific post only once it is published.

### H2 "Use Your Photos Safely"
- `Only upload photos of yourself and your partner, or photos you have permission to use.`
- `Never upload photos of children or anyone who hasn't agreed to it.`
- `AI images can be shared and misused. Don't create images that could fool or embarrass someone.`
- `Read how Gemini and ChatGPT handle your photos in their own privacy settings before uploading.` Link to Google's Gemini Apps Privacy Hub and OpenAI's privacy page, using `rel="nofollow noopener"`.

### H2 "Couple Prompt FAQs" (use the existing FAQ component; it adds FAQPage schema)
1. **Are these couple prompts free?**
   Yes. Every couple prompt on this page is free to copy and use in Gemini or ChatGPT. You only need your own account on those tools. Some of their features have daily limits.
2. **Which is better for couple photos: Gemini or ChatGPT?**
   Gemini usually keeps real faces closer to the original photo, so it's our first choice for realistic and traditional looks. ChatGPT is better for names or dates on the image and for illustrated styles like 3D cartoon, anime and watercolour. Both work with every prompt here.
3. **How do I make a couple photo in Gemini?**
   Open Gemini, upload one clear photo of both of you, paste a couple prompt from this page and send it. Download the result, or reply with a fix from the table above if something looks off.
4. **Can I make a couple photo from two separate photos?**
   Yes. Use one of the two-photo prompts (#72–#74). Upload the left person's photo first and the right person's photo second, then paste the prompt.
5. **Why does Gemini change our faces, and how do I fix it?**
   With two people, AI tools sometimes blend or redraw faces. Use a sharp, front-facing photo, keep the face-lock line in the prompt, and if faces still change, reply with: "Keep both faces exactly like the uploaded photo."
6. **Can I add our names or a date on the photo?**
   Yes. Use the prompts in the Names & Text section and replace the words in brackets. ChatGPT usually spells text more cleanly than Gemini. Keep names and messages short.
7. **Is it safe to upload our photos to AI tools?**
   Only upload photos of yourselves, never of children or people who haven't agreed. Check the privacy settings of Gemini or ChatGPT before uploading, and don't share AI images that could mislead people.
8. **Do these prompts work with Nano Banana?**
   Yes. Nano Banana is the name of Gemini's image editing model, so every Gemini prompt on this page works with it.

### H2 "How We Made These Examples"
> Every sample photo on this page was made with AI by our editorial team using the exact prompt shown under it. To protect privacy, we used **fictional AI-generated people** as the "uploaded photo", never real users' photos. Images were created with Google's Gemini image model in <month year>. Because AI results change from run to run, your photo will look different, but the style, pose and setting should match. We update this page every month with new trending couple prompts and remove styles that stop working.

Fill `<month year>` with the real month.

### Related posts block
Use the existing `RelatedPosts` component. Only **published** posts are allowed. Until more posts exist, it shows the category hub. Do not add links to pages that don't exist yet.

---

## 8. Images: what to generate (summary; the full process is in EXECUTION)

- **74 gallery images**, plus **1 hero**, plus optional Gemini screenshots that Kishan supplies.
- **Master size:**
  - 4:5 → **1080×1350 JPG** (quality 90)
  - 9:16 → **1080×1920 JPG**
  - hero → **1200×630 JPG**
  - The existing image pipeline makes the 480/960 WebP and 1080 JPG versions.
- **Filenames:** `couple-prompt-{id}.jpg`, e.g. `couple-prompt-golden-hour-mustard-field.jpg`. Lowercase, hyphens only. The descriptive name helps Google Images.
- **Alt text (write it AFTER seeing the image; it must describe the real image):**
  - Pattern: `AI couple photo: {who/what is happening}, {outfit}, {place}, {light}`
  - 80–140 characters. Do not stuff keywords.
  - Example: `AI couple photo: couple walking hand in hand through a yellow mustard field at golden hour, white kurta and cream linen shirt`
- Every image is AI-generated. The card's existing **"AI-generated"** badge must stay visible.

---

## 9. Google policy & long-term safety checklist (must pass before publish)

These rules protect the page from future core and spam updates. Treat every one as a hard rule.

**Content honesty (Helpful Content / people-first)**
- [ ] The prompt count in the title, H1, subhead and intro equals the real number of prompts on the page.
- [ ] Every prompt shows the image that the prompt (or the generator in the same style) actually produced. No reused or unrelated images.
- [ ] No fake claims such as "tested 500 times", "used by 1 million couples" or fake ratings. The "How We Made These Examples" text matches what was really done.
- [ ] `updatedDate` changes only when content is really updated (new prompts or fixes), never just to look fresh.
- [ ] The real author name and bio are on the page (see EXECUTION step 1).

**Spam policies**
- [ ] No keyword stuffing. Supporting keywords appear naturally (each at most 1–2 times). No hidden text, no keyword lists in the footer.
- [ ] No doorway pages. Do **not** create separate thin pages for every keyword variant ("gemini couple prompt", "couple prompt gemini", …); they all live on this one page.
- [ ] Structured data matches visible content exactly: FAQ answers are the same text as on the page, and ItemList items are the visible prompts. No `Review` or `AggregateRating` markup. No `HowTo` markup (Google has retired it).

**AI images & people**
- [ ] Only fictional AI-generated people are used. No real person, no celebrity, no look-alikes of famous people, no photos taken from the internet.
- [ ] All people look clearly adult (25+). No minors in any image.
- [ ] No sexual or suggestive content. Kisses are on the cheek or forehead only, and clothing is modest and normal for a family audience. This keeps the page safe for AdSense too.
- [ ] No religious deities, temples' real names or sacred symbols used as decoration. Cultural outfits are fine.
- [ ] Every image keeps the visible "AI-generated" label, and the AI disclosure line under the byline stays.

**Brand / IP**
- [ ] No trademarks or brands in prompts or images: no car brands, phone brands, film or game titles, or studio names. Use generic words like "off-road SUV", "smartphone", "3D animated movie style", "anime style".
- [ ] No readable logos or signboards in images. Regenerate if they appear.

**AdSense**
- [ ] At most 4 in-article ads, with none next to Copy buttons, inside the generator, above the H1 or in the hero.
- [ ] Ads are labelled "Advertisement" (the existing AdSlot does this).

**Technical SEO**
- [ ] Canonical = `https://photopromptideas.com/couple-photo-prompts/`. `index,follow`, `max-image-preview:large`.
- [ ] The page is in `sitemap-index.xml`, and its images are in `/image-sitemap.xml`.
- [ ] One H1. H2s follow the order above. Every prompt title is an H3.
- [ ] LCP < 2.5s on mobile, CLS < 0.1, INP < 200ms. Only the hero is eager; all 74 cards lazy-load.
- [ ] All prompt text is in the HTML at build time, not loaded by JavaScript, so Google can read it. A collapsed `<details>` is fine.
- [ ] The generator works without breaking the page if JS is off: it shows a default prompt.
- [ ] Links to Gemini and ChatGPT use `rel="nofollow noopener"` and open in a new tab. Internal links have descriptive anchor text.

---

## 10. Refresh plan (after publish)
- **Every month:** replace 2–6 prompts in "Trending" with new styles. Add the new images, update `updatedDate`, and keep the count honest.
- **Seasonal:** for Valentine's (Feb), Karwa Chauth (Oct/Nov) and wedding season (Nov–Feb), add 3–5 festival couple prompts, or link to their own posts once they exist.
- **After 4–6 weeks:** check Google Search Console queries for this URL. If many queries are about ChatGPT, plan a separate "couple prompt chatgpt" post and link to it from §"Couple Prompts for ChatGPT".
