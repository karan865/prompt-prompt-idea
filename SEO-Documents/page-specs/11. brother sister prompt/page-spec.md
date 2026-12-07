# PAGE SPEC — Brother Sister Prompts (groups A17 + A16)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 40 prompts, 12 captions, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **A17** (12 keywords) and group **A16** (Raksha Bandhan, 2 keywords). **A16 is merged into this page** as a section, so there is no separate Rakhi post.
>
> **Rule #1:** do not invent numbers, tests or claims.

---

## 0. Why this page is built this way (read once)

**The top 5 is completely weak, and Google shows an Images block.**
- SBMM KD 22/100, average DR 46.3. 8 of the 10 results are weak, and **5 of the top 5** are weak.
- Demand: 5.4K/mo in India (SBMM), Semrush 4,400, topic 13,630.
  - The trend is ▼ after the Raksha Bandhan and Bhai Dooj spikes (Semrush shows a single peak month).
  - So we publish now, to be established **before** the next Raksha Bandhan season.
- **SERP features:**
  - AI Overview (5 cited sources; the one we can see is promptsbyhk.com, DR 0);
  - organic results;
  - **an Images block**;
  - PAA (only the keyword itself);
  - "People also search for".

  The Images block means our filenames, alt texts and image sitemap matter here more than usual.

**What ranks:**

| # | Site | DR | What it has | Its weak spot |
|--:|---|--:|---|---|
| 1 | Pinterest | — | UGC | — |
| 2 | promptkhajana.in | 5 | "Akka-Thangachi" in the title | **403 "Checking your browser" wall** |
| 3 | promptable.space | 6 | — | **One prompt** on the whole page, 247 words |
| 4 | Instagram | — | UGC | — |
| 5 | promptsbyhk.com | 0 | 2,293 words, samples, face-lock | Newsletter popup + cookie banner + AdSense |
| 6 | entri.app | 53 | 40+ prompts | **No sample images**, 2 H1s, course promos |
| 7 | gadgetsnow (Times) | 92 | 12 Bhai Dooj prompts | **10 s+ load** under a huge ad stack |
| 8 | aitextgenerator.io | 7 | A generator tool | Not a copy-paste gallery |
| 10 | sushilprompt.com | 3 | 2,707 words, samples, face-lock | Sticky ads |

**Gaps nobody fills:**
- One page with **Rakhi + Bhai Dooj + everyday + funny + aesthetic + South Indian + brothers + sisters**.
- **Sample photos for every prompt.**
- A guide to **sibling poses that don't look like a couple photo**. This is the most common failure of AI sibling photos.
- **South Indian sibling looks** under their real names: Anna–Thangachi (Tamil, 1,600/mo), Akka–Thambi, Anna–Chelli (Telugu), Chettan–Aniyathi (Malayalam).
- An honest answer to the PASF "**brother and sister prompt for kids**": we don't make child photos. FAQ #5 explains why and what to do instead.
- Short **captions** for the PASF/long-tail quote searches ("brother sister bond quotes", "sibling quotes").

**Our edge comes from 9 things:**
1. 40 prompts on one page, all visible.
2. A sample photo made with each prompt (fictional adult siblings, 25+).
3. Raksha Bandhan and Bhai Dooj sections, plus South Indian sibling sections.
4. Two brothers, two sisters and three-sibling sections (`2 brothers photo prompt` 720, `brothers prompt` 1,000, `sister prompt` 880).
5. A "Sibling Poses That Never Look Like a Couple Photo" guide, and an avoid line that blocks romantic poses.
6. 12 original captions, English and Hindi, copyable.
7. A fix table for swapped faces and couple-looking results.
8. Fast: no 403 wall, no popups.
9. A real author and a true "How we made these".

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | brother sister prompt | 4,400 | 11 | 40% (seasonal) | seoTitle, H1, first sentence, meta, H2 "Simple Copy-Paste Brother Sister Prompts", H2 "How to Write Your Own Brother Sister Prompt" |
| Core | brother and sister prompt / prompt for brother and sister photo | 880 / 480 | 10 / 19 | 40% / 50% | Intro, alt pattern, FAQ #1 |
| Core | brother and sister prompt for gemini ai | 1,000 | 7 | 15% (spike) | Gemini H2 body, FAQ #1 |
| Core | brother and sister prompt for chatgpt | 880 | 23 | 59% | H2 "Brother and Sister Prompt for ChatGPT: What Changes", FAQ #3 |
| Section | anna thangachi prompt | 1,600 | 21 | 51% | H2 "Anna Thangachi & Akka Thambi Prompts (South Indian Looks)", FAQ #6 |
| Section | brothers prompt / brother prompt / brothers prompt for gemini / 2 brothers photo prompt | 1,000 / 720 / 480 / 720 | 16–27 | 25–55% | H2 "Two Brothers Photo Prompts" |
| Section | sister prompt / sisters prompt | 880 / 590 | 22 / 15 | 38% | H2 "Two Sisters Photo Prompts" |
| Section (A16, seasonal) | raksha bandhan prompt / rakshabandhan prompt | 1,300 / 480 | 10 / 14 | spike in Aug | H2 "Raksha Bandhan Prompts for Brother & Sister", FAQ #4 |
| PASF | brother and sister prompt for chatgpt aesthetic / …instagram aesthetic | — | — | — | H2 "Aesthetic Sibling Prompts for Instagram" |
| Long-tail | best brother and sister prompt for chatgpt funny | — | — | — | H2 "Funny Sibling Photo Prompts" |
| PASF | brother and sister ai prompt copy and paste | — | — | — | H2 "Simple Copy-Paste…", H1 |
| PASF | brother and sister prompt generator (+ "gemini prompt generator", "instagram") | — | — | — | The formula table in "How to Write Your Own…". Don't call it a generator |
| PASF / long-tail | brother support to sister quotes, sibling quotes, brother sister bond quotes | — | — | — | H2 "Short Captions for Your Brother-Sister Photo" |
| PASF | brother and sister prompt for kids | — | — | — | FAQ #5 only (honest "we don't", with the reason). **No kids' prompts** |

**Do NOT target:**
- Couple searches (couple post).
- `friends prompt` (`13.`).
- Father/mother/son/daughter prompts (A10–A13, future posts).
- Childhood-photo recreation (A19: involves children's photos, excluded).
- "how should a brother treat his sister" (off-topic).

---

## 2. URL, meta, frontmatter

```yaml
title: "40 Brother Sister Prompts for Gemini & ChatGPT (Rakhi, Bhai Dooj)"   # H1, 65 chars
seoTitle: "Brother Sister Prompt: 40 Gemini & ChatGPT Sibling Prompts"           # <title>, 58 chars
subhead: "40 free prompts · Raksha Bandhan, Bhai Dooj, funny, aesthetic, brothers and sisters · a sample photo with each"
aiNote: "All sample photos on this page are AI-generated with fictional adult siblings. No real person's photo was used."
faqTitle: "Brother Sister Prompt FAQs"
description: "Copy-paste brother sister prompts for Gemini & ChatGPT with a sample photo each: Raksha Bandhan, Bhai Dooj, funny, aesthetic, two brothers, two sisters."
slug: "brother-sister-prompts"            # URL: https://photopromptideas.com/brother-sister-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "family"
occasions: ["family", "indian-festivals"]
countries: ["in", "global"]
keywordIds: ["A17", "A16"]
mainKeyword: "brother sister prompt"
supportingKeywords:
  - "brother and sister prompt"
  - "brother and sister prompt for gemini ai"
  - "brother and sister prompt for chatgpt"
  - "anna thangachi prompt"
  - "brothers prompt"
  - "sister prompt"
  - "2 brothers photo prompt"
  - "raksha bandhan prompt"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hasDevanagari: true                    # the Hindi captions
hero:
  src: "./brother-sister-prompt-hero.jpg"
  alt: "Three AI sibling photos: a sister tying a rakhi on her brother's wrist, siblings at a Pongal kolam, two brothers in kurtas"
ogImage: "./brother-sister-prompt-hero.jpg"
featured: false
trending: false
draft: true
```

**Rules:**
- The `description` is 152 characters (max 160). Re-count it if you edit.
- **Count rule:** "40" appears in the title, seoTitle and subhead only if 40 prompts with accepted images are published.
- **Occasion tags:** P0-6 reviews occasion hubs. If `/occasions/family/` or `/occasions/indian-festivals/` is noindex when this post goes live, the tags are still fine. Just don't link to those hubs from the body.

**Hero:** `brother-sister-prompt-hero.jpg`, 1200×630, a triptych of the accepted #1, #23 and #28 (three 396×630 panels, 6 px gaps). No text.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0 on noindex hubs)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~125 words)
Quick start (3 steps) + tip line
Photo checklist "Which photos should you upload?" (5 bullets)
Jump-to chips
[Ad 1]
H2 Raksha Bandhan Prompts for Brother & Sister (6)                section: rakhi
H2 Bhai Dooj & Diwali Sibling Prompts (4)                          section: bhai-dooj
H2 Everyday Brother-Sister Photo Prompts (4)                       section: everyday
[Ad 2]
H2 Funny Sibling Photo Prompts (4)                                 section: funny
H2 Aesthetic Sibling Prompts for Instagram (4)                     section: aesthetic
H2 Anna Thangachi & Akka Thambi Prompts (South Indian Looks) (4)   section: south
[Ad 3]
H2 Two Brothers Photo Prompts (5)                                  section: brothers
H2 Two Sisters Photo Prompts (5)                                   section: sisters
H2 Three Siblings in One Photo (2)                                 section: three
H2 Simple Copy-Paste Brother Sister Prompts (2)                    section: simple
[Ad 4]
H2 Sibling Poses That Never Look Like a Couple Photo
H2 Short Captions for Your Brother-Sister Photo (WishList, 12 lines)
H2 How to Write Your Own Brother Sister Prompt (formula + copy boxes)
H2 How to Use These Prompts in Gemini (5 steps)
H2 Brother and Sister Prompt for ChatGPT: What Changes
H2 Faces Swapped or Looks Like a Couple? Fixes That Work (table)
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (title "Brother Sister Prompt FAQs")
Author box · Share bar · Related posts
```

**G6 check:** 18 H2s. The main phrase or a close variant is in 5 of them: Raksha Bandhan…Brother & Sister, Everyday Brother-Sister…, Simple Copy-Paste Brother Sister…, How to Write…Brother Sister…, Brother and Sister Prompt for ChatGPT. 5/18 = 28%.

**Ads:** max 4, at the marked places, rendering nothing until Gate 5.

---

## 4. Copy above the prompts

### Subhead
`40 free prompts · Raksha Bandhan, Bhai Dooj, funny, aesthetic, brothers and sisters · a sample photo with each`

### Intro (~125 words)
> These **brother sister prompts** turn two ordinary photos into a festive, funny or aesthetic sibling picture in Google Gemini or ChatGPT, with both faces kept as they are. Upload one clear photo of the brother and one of the sister, copy a prompt and paste it. There are 40 prompts on this page: Raksha Bandhan and Bhai Dooj, everyday and funny moments, soft Instagram looks, South Indian Anna–Thangachi and Akka–Thambi scenes, and prompts for two brothers, two sisters and three siblings. Every prompt shows the sample it made. Each one also tells the AI to avoid romantic or couple poses, the most common problem with AI sibling photos. Below the prompts you'll find a pose guide, captions in English and Hindi, and a fix table.

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Copy a prompt.** Tap *Copy prompt* under the sample you like.
2. **Upload two photos in order.** First the person who should stand on the **left**, then the person on the **right**.
3. **Paste and send.** If the faces swap or the pose looks like a couple, reply with a fix from the table further down.

Tip line: `Tip: if you only have one photo of both of you, see FAQ #2 for the line to use instead.`

### Photo checklist (`Checklist`, title "Which photos should you upload?")
- One clear photo of each sibling, face sharp and well lit.
- Both photos facing the camera or slightly turned, without sunglasses or filters.
- Recent photos, so the result looks like you both today.
- Only adults. Don't upload photos of children (see "Use Your Photos Safely").
- Upload the left person first and the right person second.

### Jump-to chips (`ChipNav`)
`Raksha Bandhan · Bhai Dooj · Everyday · Funny · Aesthetic · South Indian · Two Brothers · Two Sisters · Three Siblings · Simple · Poses · Captions · Fix · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

| Token | Expand to (exactly) | Words |
|---|---|--:|
| `[LOCK2P]` | `Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.` | 18 |
| `[LOCKG]` (one group photo) | `Keep every person's face, age, skin tone and place exactly as in my group photo.` | 15 |
| `[NEGNR]` (non-romantic pairs and groups) | `Avoid: romantic or couple poses, changed or swapped faces, lighter skin, extra people, extra fingers, plastic skin, text.` | 18 |

- `LOCK2P` is shared with the aesthetic post (`10.`). `LOCKG` and `NEGNR` are shared with the friends post (`13.`).
- **G5 rule:** the first 8 words after a lock and the last 8 words before "Aspect ratio" must not repeat in more than 3 prompts. The prompts below follow this.

---

## 6. The 40 prompts

**Card format:**
- `title`, `id`, `section`
- `uploads`: 2, or 1 for #37–#38
- `aspect`
- `model`: the real tool used
- `spec`: **outfits · setting · light**
- `prompt` (expanded)
- `tip`: starts with "Best for:"
- `src`, `alt`

Each section starts with its intro line, then `<PromptGrid section="…" ads={false} />`.

---

### 6.1 `rakhi`: H2 "Raksha Bandhan Prompts for Brother & Sister"
Intro: `Raksha Bandhan falls in August most years. These six prompts cover the rakhi, the tilak, the sweets, the gift and even a long-distance rakhi.`

**1. Tying the Rakhi at Home**: `tying-rakhi-at-home` · 4:5 · gemini
Spec: `Ivory kurta, pink salwar suit · living room with a puja thali · warm morning window light`
> [LOCK2P] Show the brother seated on the left holding out his wrist while his sister, on the right, ties a red and gold rakhi on it, both smiling. A decorated thali with a small diya, roli and sweets sits on a low table. He wears an ivory kurta, she wears a pink salwar suit. Warm morning window light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Raksha Bandhan post. Upload the brother's photo first.`

**2. A Laddoo After the Rakhi**: `rakhi-laddoo-sweet` · 4:5 · gemini
Spec: `Mustard kurta, teal suit · festive living room · soft daylight`
> [LOCK2P] Capture the sweet moment after the rakhi: the sister on the right feeds a laddoo to her brother on the left, who laughs with his mouth half open, the rakhi visible on his wrist. Mustard kurta for him, teal suit for her, marigold garlands in the background. Soft daylight, candid family-photo feel. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Instagram post. Write "kaju katli" instead of "laddoo" if you like.`

**3. The Gift Box Surprise**: `rakhi-gift-box-surprise` · 4:5 · chatgpt
Spec: `White kurta, yellow kurti · sofa at home · bright daylight`
> [LOCK2P] Picture the brother on the left handing a wrapped gift box to his sister on the right, who pretends to look unimpressed with raised eyebrows while trying not to laugh. Both sit on a sofa at home, a rakhi on his wrist. White kurta for him, yellow kurti for her. Bright daylight, playful mood. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a funny Rakhi story.`

**4. Tilak and Aarti Before the Rakhi**: `rakhi-tilak-aarti` · 4:5 · gemini
Spec: `Maroon kurta, peach anarkali · home puja corner · diya glow + window light`
> [LOCK2P] Show the sister on the right doing a small aarti with a thali and a lit diya, having just put a red tilak on her brother's forehead. He sits on the left with folded hands and a calm smile. Maroon kurta for him, peach anarkali for her, a simple home puja corner behind them. Warm diya glow mixed with window light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a traditional Rakhi photo.`

**5. Rakhi on the Terrace at Golden Hour**: `rakhi-terrace-golden-hour` · 4:5 · gemini
Spec: `Cream kurta, red suit · rooftop terrace · golden-hour backlight`
> [LOCK2P] Place the siblings on a rooftop terrace at golden hour, standing side by side. The brother on the left raises his wrist to show off a bright rakhi while his sister on the right laughs at him. Cream kurta for him, red suit with a light dupatta for her. Warm backlight, soft flare, city rooftops behind. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Rakhi DP or Instagram post.`

**6. Long-Distance Rakhi on a Video Call**: `long-distance-rakhi-video-call` · 4:5 · chatgpt
Spec: `Hoodie abroad, festive suit at home · split-screen phone call · cool room light + warm home light`
> [LOCK2P] Make a split-screen video-call image: on the left, the brother in a hoodie in a small room abroad, holding up his wrist with a rakhi that arrived by post; on the right, his sister at home holding the rakhi thali up to her phone, both smiling. Cool light on his side, warm festive light on hers. No app logos or readable text. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: when you can't be together on Rakhi.`

---

### 6.2 `bhai-dooj`: H2 "Bhai Dooj & Diwali Sibling Prompts"
Intro: `Bhai Dooj comes two days after Diwali. These four prompts cover the tilak, diyas, rangoli and a sparkler night.`

**7. Bhai Dooj Tilak on a Wooden Patla**: `bhai-dooj-tilak-patla` · 4:5 · gemini
Spec: `Silk kurta, Banarasi suit · decorated courtyard · warm evening diya light`
> [LOCK2P] Show the brother seated on a low decorated wooden patla on the left while his sister, on the right, applies a roli tilak on his forehead for Bhai Dooj, a thali with rice, diya and sweets in her other hand. Silk kurta for him, Banarasi suit for her. Rangoli on the floor, warm evening diya light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Bhai Dooj post.`

**8. Lighting Diyas on the Front Steps**: `lighting-diyas-front-steps` · 4:5 · gemini
Spec: `Kurta and lehenga-style skirt · front steps of a home · diya glow at dusk`
> [LOCK2P] Picture the siblings crouching on the front steps of their home at dusk, lighting a row of clay diyas together, faces lit by the small flames and both smiling. The brother on the left in a navy kurta, the sister on the right in a festive skirt and blouse. Fairy lights on the door behind them, rich warm tones. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Diwali post with your sibling.`

**9. Making Rangoli Together**: `making-rangoli-together` · 4:5 · gemini
Spec: `Casual kurtas · courtyard floor · soft afternoon light, top-down angle`
> [LOCK2P] Shoot from a slight top-down angle as the siblings kneel on a courtyard floor making a big colourful rangoli, laughing because his side is messier than hers. Brother on the left, sister on the right, both in casual kurtas with colour powder on their fingers. Soft afternoon light, bright rangoli colours. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a festive reel cover.`

**10. Sparkler Night on the Balcony**: `sparkler-night-balcony` · 4:5 · gemini
Spec: `Festive kurtas · home balcony at night · sparkler glow`
> [LOCK2P] Show the brother and sister on a home balcony at night, each holding a small sparkler safely at arm's length, writing loops of light in the air and laughing. Brother on the left, sister on the right, festive kurtas. Warm sparkler glow on their faces, soft bokeh of neighbourhood lights behind. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Diwali night post.`

---

### 6.3 `everyday`: H2 "Everyday Brother-Sister Photo Prompts"
Intro: `Not every sibling photo needs a festival. These are the small, everyday moments.`

**11. Chai and Gossip on the Balcony**: `chai-gossip-balcony` · 4:5 · gemini
Spec: `Casual tee and kurti · balcony with plants · soft morning light`
> [LOCK2P] Picture the siblings sitting on a balcony floor with cups of chai, the sister on the right telling a story with her hands while her brother on the left laughs. Casual tee for him, cotton kurti for her, potted plants around them. Soft morning light, relaxed and real. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: "sibling time" post.`

**12. Fixing His Collar Before an Interview**: `fixing-collar-before-interview` · 4:5 · gemini
Spec: `Formal shirt and blazer, casual top · home doorway · bright morning light`
> [LOCK2P] Show the sister on the right straightening her brother's shirt collar at the front door before his job interview, a proud big-sister smile on her face, while he rolls his eyes but grins. Formal shirt and blazer for him, casual top for her. Bright morning light, homely doorway. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a "proud sister" post.`

**13. Cooking Mom's Recipe Together**: `cooking-moms-recipe` · 4:5 · gemini
Spec: `Aprons over casual clothes · home kitchen · warm window light`
> [LOCK2P] Picture the siblings in a home kitchen trying to cook their mother's recipe, flour on the counter and a little on his cheek, the sister reading from a handwritten notebook with no readable words. Brother on the left, sister on the right, both laughing. Warm window light, steel utensils, homely mess. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Instagram post or a gift for your mother.`

**14. Graduation Day Side Hug**: `graduation-day-side-hug` · 4:5 · gemini
Spec: `Graduation gown, smart casual · university lawn · bright midday light`
> [LOCK2P] Show a proud side hug on graduation day: the sister on the right in a graduation gown and cap holding a rolled certificate, her brother on the left in smart casual clothes with an arm around her shoulder, both beaming at the camera. University lawn and old buildings blurred behind. Bright, happy light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: graduation post. Swap who wears the gown if the brother graduated.`

---

### 6.4 `funny`: H2 "Funny Sibling Photo Prompts"
Intro: `Every sibling has these moments. These are made to make your family group chat laugh.`

**15. Fighting Over the TV Remote**: `tv-remote-fight` · 4:5 · chatgpt
Spec: `Home clothes · living-room sofa · warm lamp light`
> [LOCK2P] Picture a funny scene on a living-room sofa: the brother on the left holding the TV remote high above his head while his sister on the right reaches for it with an outraged face, both clearly laughing underneath. Home clothes, cushions flying, warm lamp light. Comic, candid, family-photo look. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a funny story or a meme.`

**16. The Last Samosa Standoff**: `last-samosa-standoff` · 4:5 · gemini
Spec: `Casual clothes · dining table · bright daylight`
> [LOCK2P] Show the siblings at a dining table both reaching for the last samosa on a steel plate at the same moment, freezing mid-grab and glaring at each other with comic seriousness. Brother on the left, sister on the right, a cup of chai beside each. Bright daylight, crisp detail on the samosa. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: the family group chat.`

**17. Brother Carrying All the Shopping Bags**: `brother-carrying-shopping-bags` · 4:5 · gemini
Spec: `Casual street clothes · busy market lane · bright afternoon light`
> [LOCK2P] Picture the brother on the left loaded with ten shopping bags on both arms, looking exhausted, while his sister on the right walks ahead happily holding just one small bag and an ice cream. A colourful market lane behind them with no readable signs. Bright afternoon light, comic mood. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a "festival shopping" story.`

**18. Road Trip Map Argument**: `road-trip-map-argument` · 4:5 · chatgpt
Spec: `Travel clothes · front seats of an unbranded car · daylight through windscreen`
> [LOCK2P] Show the siblings in the front seats of a parked, unbranded car on a highway shoulder, arguing over a big paper map: the brother on the left points one way, the sister on the right points the other, both laughing. Travel clothes, sunglasses pushed up on their heads, daylight through the windscreen. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: road-trip post. Who drives is up to you.`

---

### 6.5 `aesthetic`: H2 "Aesthetic Sibling Prompts for Instagram"
Intro: `Soft light, film colours and calm poses. For 48 more aesthetic looks for one person, see our aesthetic photo prompts post.` (Link it **only** once `aesthetic-photo-prompts` is live; until then, drop the second sentence.)

**19. Back to Back in a Golden Field**: `back-to-back-golden-field` · 4:5 · gemini
Spec: `Denim and white tees · wild grass field · golden-hour backlight, film grain`
> [LOCK2P] Picture the siblings standing back to back in a wild grass field at golden hour, arms crossed, both smirking at the camera like a team. Brother on the left, sister on the right, matching denim jackets over white tees. Warm backlight, soft flare, 35mm film grain. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Instagram post. Back to back with crossed arms reads as "siblings", never "couple".`

**20. Film Photo on a Rooftop**: `film-photo-rooftop-siblings` · 4:5 · chatgpt
Spec: `Oversized shirts · rooftop with water tanks · late-afternoon sun, faded film colours`
> [LOCK2P] Make a 35mm film photo of the siblings sitting on a rooftop ledge with a small gap between them, legs dangling, the sister on the right laughing at something her brother on the left just said. Oversized pastel shirts, old water tanks and city roofs behind, late-afternoon sun. Faded film colours and soft grain. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a soft-feed Instagram post.`

**21. Old Photo Album on the Floor**: `old-photo-album-floor` · 4:5 · gemini
Spec: `Cosy home clothes · living-room floor · warm lamp light`
> [LOCK2P] Show the siblings sitting cross-legged on a living-room floor, turning the pages of an old family photo album, the sister on the right pointing at a picture while her brother on the left laughs. The album photos are tiny and blurred, with no visible faces. Warm lamp light, nostalgic mood. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a throwback post without using childhood photos.`

**22. Matching Denim Street Portrait**: `matching-denim-street-portrait` · 4:5 · gemini
Spec: `Denim shirts, black jeans · quiet street with old walls · overcast soft light`
> [LOCK2P] Create a street-style portrait of the brother (left) and sister (right) in matching denim shirts and black jeans, leaning on an old painted wall with a small gap between them, both with confident half-smiles. Quiet lane, overcast soft light, muted colours, 50mm lens. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Instagram post or a joint DP.`

---

### 6.6 `south`: H2 "Anna Thangachi & Akka Thambi Prompts (South Indian Looks)"
Intro: `Anna–Thangachi (elder brother and younger sister) and Akka–Thambi (elder sister and younger brother) are the Tamil words for siblings. Telugu speakers say Anna–Chelli, and Malayalam speakers say Chettan–Aniyathi. These four use South Indian festivals and outfits.`

**23. Pongal Pot and Kolam (Anna–Thangachi)**: `pongal-kolam-anna-thangachi` · 4:5 · gemini
Spec: `Veshti and shirt, half-saree · courtyard with kolam · bright morning sun`
> [LOCK2P] Picture an Anna–Thangachi Pongal morning: the elder brother on the left in a white veshti and shirt, his younger sister on the right in a colourful half-saree, both smiling beside a clay pot boiling over with pongal. A white kolam on the ground, sugarcane stalks leaning on the wall, bright morning sun. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Pongal post. Upload the brother's photo first.`

**24. Karthigai Deepam Lamps (Akka–Thambi)**: `karthigai-deepam-akka-thambi` · 4:5 · gemini
Spec: `Silk saree, veshti · doorstep with rows of lamps · lamplight at dusk`
> [LOCK2P] Show an Akka–Thambi moment at Karthigai Deepam: the elder sister on the left in a silk saree and the younger brother on the right in a veshti, lighting rows of small clay lamps along their doorstep at dusk. Warm lamplight on their faces, a kolam on the floor, peaceful smiles. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Karthigai Deepam post.`

**25. Sankranti Kites on the Terrace (Anna–Chelli)**: `sankranti-kites-anna-chelli` · 4:5 · gemini
Spec: `Kurta, pattu langa · terrace with kites · clear winter sky`
> [LOCK2P] Picture an Anna–Chelli Sankranti on a terrace: the brother on the left holding a kite spool, his sister on the right in a pattu langa pointing at their kite high in a clear blue sky, both cheering. Colourful kites in the sky, a few rangoli colours on the terrace floor, crisp winter light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Sankranti post.`

**26. Onam Pookalam (Chettan–Aniyathi)**: `onam-pookalam-chettan-aniyathi` · 4:5 · gemini
Spec: `Mundu and shirt, kasavu set-saree · courtyard with pookalam · soft morning light`
> [LOCK2P] Show a Chettan–Aniyathi Onam morning: the elder brother on the left in a white mundu and shirt and his younger sister on the right in a cream-and-gold kasavu set-saree, kneeling to finish a round flower pookalam together. Marigold and chrysanthemum petals, a brass lamp, soft morning light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Onam post.`

---

### 6.7 `brothers`: H2 "Two Brothers Photo Prompts"
Intro: `For two brothers: cricket, weddings, the gym and late-night food. Upload the elder brother's photo first if you want him on the left.`

**27. Brothers at the Cricket Nets**: `brothers-cricket-nets` · 4:5 · gemini
Spec: `Plain white cricket clothes · practice nets · evening light`
> [LOCK2P] Picture two brothers at cricket practice nets in the evening: the one on the left in plain white cricket clothes leaning on his bat, the one on the right holding a ball and pretending to sledge him, both grinning. No team logos. Warm evening light, floodlights just switching on. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a brothers' Instagram post.`

**28. Matching Kurtas at a Wedding**: `brothers-matching-kurtas-wedding` · 4:5 · gemini
Spec: `Matching bottle-green kurtas · wedding venue with lights · warm evening glow`
> [LOCK2P] Show two brothers at a family wedding in matching bottle-green silk kurtas with ivory pyjamas, standing side by side with arms around each other's shoulders, laughing at the camera. Warm fairy lights and marigold decor softly blurred behind. Evening glow, festive and proud. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: wedding-season post.`

**29. Elder Brother's Arm Around the Younger**: `elder-brother-arm-around` · 4:5 · gemini
Spec: `Jackets and tees · city street at dusk · cool blue hour light`
> [LOCK2P] Create a street portrait of two brothers at blue hour, the elder on the left with an arm around the younger's shoulders, both looking into the camera with calm, confident expressions. Dark jackets over plain tees, city lights starting to glow behind them. 50mm lens, cinematic colours. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a joint DP.`

**30. Midnight Noodles in the Kitchen**: `brothers-midnight-noodles` · 4:5 · chatgpt
Spec: `T-shirts and shorts · home kitchen at night · single warm light`
> [LOCK2P] Picture two brothers in a dark home kitchen at midnight, cooking instant noodles in a small pan, one holding the pan and the other sneaking a bite straight from it with a fork, both trying not to laugh out loud. T-shirts, one warm light over the stove. Unbranded packets. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a funny brothers' story.`

**31. Brothers at the Gym**: `brothers-gym-spotting` · 4:5 · gemini
Spec: `Gym tees · gym with plain equipment · bright overhead light`
> [LOCK2P] Show two brothers in a gym, one spotting the other on a bench press, both in plain gym tees, the one on the bench grimacing and the spotter grinning. Plain equipment with no logos, bright overhead light, realistic body shapes as in their photos. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a fitness post. Keep "realistic body shapes" so the AI doesn't add muscles.`

---

### 6.8 `sisters`: H2 "Two Sisters Photo Prompts"
Intro: `For two sisters: getting ready, garba nights, swings, bangle shopping and braids.`

**32. Getting Ready Together**: `sisters-getting-ready` · 4:5 · gemini
Spec: `Festive suits · bedroom dressing mirror · soft daylight`
> [LOCK2P] Picture two sisters getting ready for a wedding in front of a dressing mirror, the one on the left helping the other put on a jhumka earring while both laugh. Festive suits in coral and mint, makeup and bangles on the dresser. Soft daylight, real and warm. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a wedding-season story.`

**33. Garba Night in Bandhani**: `sisters-bandhani-garba` · 4:5 · gemini
Spec: `Bandhani chaniya cholis · garba ground with lights · festive night lights`
> [LOCK2P] Show two sisters mid-garba at a Navratri night, twirling in red and yellow bandhani chaniya cholis with mirror work, holding hands only as part of the dance step and laughing. Strings of lights and a crowd softly blurred far behind. Festive colours, slight motion. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Navratri post.`

**34. Laughing on an Old Swing**: `sisters-laughing-swing` · 4:5 · gemini
Spec: `Cotton kurtis · courtyard swing · dappled afternoon shade`
> [LOCK2P] Picture two sisters sharing an old wooden jhoola in a courtyard, one pushing off with her feet and the other holding on and laughing, cotton kurtis in pastel blue and peach. Dappled afternoon shade from a mango tree, warm and nostalgic. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a soft Instagram post.`

**35. Bangle Market Shopping**: `sisters-bangle-market` · 4:5 · gemini
Spec: `Bright suits · glass-bangle shop · warm shop lights`
> [LOCK2P] Show two sisters at a glass-bangle shop in an old market, holding stacked bangles up to their wrists and comparing colours, both laughing. Rows of glittering bangles behind them, warm shop lights, no readable signs. Bright suits in magenta and orange. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a festival-shopping post.`

**36. Elder Sister Braiding Her Sister's Hair**: `sister-braiding-hair` · 4:5 · gemini
Spec: `Home clothes · window seat · soft morning light`
> [LOCK2P] Picture the elder sister on the left braiding her younger sister's hair at a window seat, both chatting and smiling, a few jasmine flowers on the sill. Simple home clothes, soft morning light, a calm and loving moment. Both faces clearly visible. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a "my first best friend" post.`

---

### 6.9 `three`: H2 "Three Siblings in One Photo"
Intro: `For three siblings, upload **one** clear photo of all three of you. The AI keeps everyone in the same order.`

Both use `uploads: 1`, `[LOCKG]` and `[NEGNR]`.

**37. Three Siblings on the Family Sofa**: `three-siblings-family-sofa` · 4:5 · gemini
Spec: `Matching festive kurtas · home sofa · warm evening light`
> [LOCKG] Show the three siblings squeezed together on the family sofa in matching festive kurtas, the one in the middle being playfully squashed by the other two, everyone laughing. Cushions, fairy lights and a framed painting behind. Warm evening light, natural family-photo feel. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a Diwali or Rakhi family post.`

**38. Three Siblings at a Hill Viewpoint**: `three-siblings-hill-viewpoint` · 4:5 · gemini
Spec: `Warm jackets · mountain viewpoint · clear morning light`
> [LOCKG] Place the three siblings at a mountain viewpoint railing in warm jackets, arms over each other's shoulders, smiling at the camera with green valleys and layered hills behind. Clear morning light, fresh air feel, everyone the same height as in my photo. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a family trip post.`

---

### 6.10 `simple`: H2 "Simple Copy-Paste Brother Sister Prompts"
Intro: `Short prompts that just work. Copy, upload two photos and paste.`

**39. Simple Studio Portrait**: `simple-studio-siblings` · 4:5 · gemini
Spec: `Your own clothes · plain grey studio · soft studio light`
> [LOCK2P] Put the brother and sister side by side in a clean studio portrait with a plain grey background, both smiling at the camera. Soft studio light. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a clean joint photo for any use.`

**40. Simple Festive Background**: `simple-festive-siblings` · 4:5 · gemini
Spec: `Your own clothes · festive lights and marigolds · warm light`
> [LOCK2P] Show us standing together, smiling, in front of warm festive lights and marigold garlands. Keep our own clothes. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: any festival, in one step.`

---

## 7. Copy below the prompts

### H2 "Sibling Poses That Never Look Like a Couple Photo"
Intro: `AI tools are trained on lots of couple photos, so a brother-sister photo can drift into a couple pose. These poses keep it clearly sibling:`

Two lists. Use the `Checklist` component for the first, and a plain list for the second.
- **Use:**
  - side by side with a small gap;
  - an arm around the shoulder;
  - back to back with arms crossed;
  - a high five;
  - laughing at the same phone;
  - teasing (holding something out of reach);
  - tying a rakhi or doing a tilak;
  - sitting on steps at different levels.
- **Avoid:**
  - holding hands while walking;
  - a back hug;
  - forehead touches;
  - cheek kisses;
  - slow dancing;
  - looking into each other's eyes;
  - candlelit dinners.

Line: `Every prompt on this page already ends with "Avoid: romantic or couple poses…". If you write your own, keep that line.`

### H2 "Short Captions for Your Brother-Sister Photo"
Intro: `Copy one for your post. We wrote these for this page.`

Use the existing `WishList` component, `idPrefix="sibling-caption"`, with 2 groups:

**English (`lang: en`):**
1. `Same parents, same jokes, very different excuses.`
2. `My first friend and my forever backup.`
3. `We fight over the remote and stand together on everything else.`
4. `Grew up teasing each other, grew into protecting each other.`
5. `Some bonds don't need a filter.`
6. `Proof that the best gifts come with arguments.`

**Hindi (`lang: hi`):**
1. `लड़ाई हमारी आदत है, साथ हमारी पहचान।`
2. `भाई है तो हर मुश्किल आसान लगती है।`
3. `बहन की हँसी, भाई की सबसे बड़ी कमाई।`
4. `राखी का धागा छोटा है, पर वादा बहुत बड़ा।`
5. `बचपन की शरारतें आज भी सबसे प्यारी यादें हैं।`
6. `दुनिया के लिए भाई-बहन, एक-दूसरे के लिए सबसे अच्छे दोस्त।`

**Hindi must be proofread by a fluent person before publishing** (REVIEW_LOG). The builder must also search the site (`src/content/posts/**`) for each line and replace any that already exists anywhere (W3: no repeated quotes on the site).

### H2 "How to Write Your Own Brother Sister Prompt"
`A good sibling prompt has 7 parts:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock (who is where) | *Image 1 is the left person, image 2 the right; keep both faces…* |
| 2 | Relationship and moment | *the sister ties a rakhi on her brother's wrist* |
| 3 | A sibling pose | *side by side, an arm around the shoulder* |
| 4 | Outfits | *ivory kurta and a pink salwar suit* |
| 5 | Place | *living room with a puja thali* |
| 6 | Light and size | *warm morning window light, aspect ratio 4:5* |
| 7 | Avoid line | *Avoid: romantic or couple poses, swapped faces…* |

Copy boxes (`CopyButton`), using the constants:
- **Two-photo face lock:** `LOCK2P`
- **One-photo face lock (both of you in one photo):** `Keep both faces, ages and skin tones exactly as in my photo of the two of us.` Plain text, not a token.
- **Avoid line:** `NEGNR`

### H2 "How to Use These Prompts in Gemini"
1. Open **gemini.google.com** or the Gemini app.
2. Tap **+** and upload the photo of the person who should be on the **left**.
3. Tap **+** again and upload the photo of the person on the **right**.
4. Paste the prompt and send it.
5. Download the result, or reply with a fix from the table below in the same chat.

Note line: `Gemini's image model is often called "Nano Banana". Every brother and sister prompt for Gemini AI on this page works with it.`

Screenshots only if Kishan provides them.

### H2 "Brother and Sister Prompt for ChatGPT: What Changes"
> Every prompt here also works in ChatGPT. Upload both photos in the same message (left person first), then paste the prompt. ChatGPT is good with funny, comic and split-screen scenes. It may change faces more than Gemini, so check both faces before you post. Free accounts have a daily image limit.

Line: `Good starting points for ChatGPT: #3, #6, #15, #18, #20 and #30.`
- The `#n` links go to the card anchors.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.**

### H2 "Faces Swapped or Looks Like a Couple? Fixes That Work"
| Problem | Reply with this |
|---|---|
| The faces are swapped | `Swap the faces back: image 1 is the person on the left, image 2 is the person on the right.` |
| It looks like a couple photo | `Make this clearly a brother and sister photo: stand side by side with a small gap, no romantic pose.` |
| One face doesn't look right | `Keep both faces exactly as in the uploaded photos: same eyes, nose, lips and skin tone.` |
| One person looks much older or younger | `Keep both people at their real ages from the photos.` |
| Skin looks lighter | `Keep both natural skin tones exactly as in the photos. No beauty filter.` |
| An extra person appeared | `Remove the extra person. Only the two of us.` |
| Strange hands around the rakhi | `Fix the hands: five natural fingers each, and the rakhi tied neatly on the wrist.` |
| Text or letters appeared | `Remove all text, letters and logos.` |

Muted line: `Even with a good prompt, AI can change small details. Check both faces before you share.`

### H2 "Use Your Photos Safely"
- `Only upload photos of people who agreed to it: ask your sibling first.`
- `Don't upload children's photos to AI tools. We don't share prompts for kids' photos.`
- `Don't create images that could embarrass or mislead people.`
- Privacy line with links to the Gemini Apps Privacy Hub and OpenAI's privacy page (`rel="nofollow noopener"`).

### FAQs (frontmatter `faqs:`, 7)
1. **What is the best brother sister prompt for Gemini?**
   Start with #1 (tying the rakhi at home) for Raksha Bandhan, or #19 (back to back in a golden field) for any day. Both keep your faces and avoid couple poses. Upload the left person's photo first, then the right person's, and paste the prompt.
2. **Can I use one photo of both of us instead of two?**
   Yes. Replace the first line of any prompt with: "Keep both faces, ages and skin tones exactly as in my photo of the two of us." Use a photo where both faces are clear and similar in size.
3. **Do these prompts work in ChatGPT?**
   Yes. Upload both photos in one message and paste the prompt. ChatGPT is good with funny and split-screen scenes, but check both faces before you post. If a face changes, try the same prompt in Gemini.
4. **Which prompt is best for Raksha Bandhan?**
   For the classic moment, use #1 (tying the rakhi). For a sweeter one, try #2 (the laddoo) or #4 (tilak and aarti). If you live apart, #6 makes a long-distance video-call rakhi.
5. **Is there a brother and sister prompt for kids?**
   We don't share prompts for children's photos. Uploading children's photos to AI tools puts their privacy at risk, and all our samples show adults only. For a photo of young siblings, a real photo from a family member or a studio is the safer choice.
6. **What is an Anna Thangachi prompt?**
   "Anna Thangachi" is Tamil for an elder brother and his younger sister. Our Anna–Thangachi and Akka–Thambi prompts (#23 to #26) use Pongal, Karthigai Deepam, Sankranti and Onam scenes with South Indian outfits.
7. **How do I stop the AI making us look like a couple?**
   Keep the avoid line at the end of each prompt and use sibling poses: side by side with a small gap, an arm around the shoulder, or back to back. If the result still looks romantic, reply: "Make this clearly a brother and sister photo, no romantic pose."

### H2 "How We Made These Examples"
> We wrote every prompt on this page for this site. Each sample was made with AI using the exact prompt shown under it. The "uploaded photos" were **fictional AI-generated adult siblings**, never real people. The images were made with <tool name(s)> in <month year>. AI results change from run to run, so your photo will look different, but the moment, outfits and setting should match.

- Fill in the real tool(s) and month.
- If Plan B was used, say so.
- No "editorial team", "tested" or "trending".

### Related posts block
Only live, indexable posts. Today: `couple-photo-prompts` (for couples), `ai-photo-prompts-for-men`, `saree-ai-photo-prompts`. Later, when live:
- aesthetic prompts (`10.`)
- friends prompts (`13.`)
- family photo prompts (A20)

---

## 8. Images (summary)

- **40 gallery images + 1 hero.** All 4:5 (1080×1350).
- **Filenames:** `brother-sister-prompt-{id}.jpg`.
- **Alt text** (8–25 words, unique, describes what is visible; the Images block makes this important):
  - Pattern: `{relationship} {doing what} {where}, {outfits or light}`
  - Example: `Sister tying a red and gold rakhi on her brother's wrist at home, puja thali on the table`
  - Example: `Two brothers in matching bottle-green kurtas laughing at a wedding with fairy lights behind`
- IPTC tag on every image. "AI-generated" badge on every card.

---

## 9. Policy checklist for THIS page

- [ ] Count = 40 = gallery items with images. 12 captions in the WishList.
- [ ] **Only fictional adults (25+) in every image.** Nobody looks like a teenager or a child, including the "younger" sibling.
- [ ] **No romantic or couple framing in any sample.** Check every image against the pose guide. Regenerate any that could be read as a couple.
- [ ] Rituals are shown respectfully: rakhi, tilak, aarti, Pongal, Karthigai Deepam, Sankranti, Onam, garba. No deity faces are needed. If a deity image appears in a background, it follows `05_IMAGES_AND_AI_RULES.md` §3, or it is removed.
- [ ] No brands (cars, noodles, phones, cricket kits), no readable text, no app logos in #6.
- [ ] Sparklers are held safely (#10). No firecrackers near faces.
- [ ] The gym sample keeps realistic bodies. No shirtless images.
- [ ] Hindi captions were proofread by a fluent person and are unique on the site.
- [ ] No claim words ("trending", "viral", "most copied", "tested", "editorial team"…).
- [ ] G5 shingle scan OK. G6: the main phrase is in at most 5 of 18 H2s.
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to noindex hubs. The aesthetic link appears only once that post is live.

---

## 10. Refresh plan

- **Before Raksha Bandhan (by mid-July):**
  - re-check #1–#6 in Gemini and ChatGPT;
  - regenerate a sample only if the tools now give clearly different results;
  - if Search Console shows "raksha bandhan prompt" queries, consider adding 2 prompts with samples to that section (count update).
- **Before Bhai Dooj and Diwali (October):** re-check #7–#10.
- **Before Pongal and Sankranti (early January):** re-check #23 and #25.
- **After 4–6 weeks:** if "2 brothers" or "sisters" queries lead, extend those sections first.
- **Never** add child photos, even if "for kids" queries grow.
- Log every change in `CHANGELOG.md`. No date bumps without a real change.
