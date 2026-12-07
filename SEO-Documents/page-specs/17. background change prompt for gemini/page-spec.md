# PAGE SPEC — Background Change Prompts (group A46)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 30 prompts, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **A46** (7 keywords, topic volume 6,440)
>
> **Rule #1:** do not invent numbers, tests or claims.

---

## 0. Why this page is built this way (read once)

**A medium SERP with strong tool pages on top. We win as the clearest dedicated page with real before/after proof.**

**Difficulty:**
- SBMM "Moderate", KD 27, avg DR 59.2.
- 4 of 10 weak (Instagram, YouTube, saascrmreview.com at 11 months, geminiguru.in at DR 0).
- Verdict: **Medium–High**; #4–#7 is realistic.

**Demand (topic 6,440/mo India):**

| Keyword | Volume |
|---|--:|
| background prompt | 1,900 |
| gemini background change prompt | 1,300 |
| background change prompt for gemini (main, KD 12) | 880 |
| background light effect prompt / background light prompt (Spike) | 590 each |
| background prompt for gemini | 590 |
| chatgpt background change prompt | 590 |

**The AI Overview gives us the recipe:**
> *"The best Gemini background change prompts explicitly **lock your subject in place first**, **describe the new scene clearly**, and **match the lighting** so the edit looks natural. Copy-Paste Prompts: Clean Studio / Resume, Modern Office / LinkedIn, Golden Hour / Outdoor..."*

So:
- every prompt starts with a lock line;
- every prompt names the scene and the light direction;
- the page opens with those three rules;
- our first three sections are Studio, Professional and Outdoor.

**PAA:**
- "How do I change the background in Gemini AI?"
- "What is the best AI prompt for changing backgrounds?"
- "How to write a good prompt for Gemini?"
- "What is the trending prompt for Gemini?" — we **don't** answer this one. We have no data on what's trending, and "trending" is a banned claim.

**PASF:** "free", "best", "photo background change prompt", "for ChatGPT", "background prompt generator", "background prompt text", "**aesthetic**".

**What ranks:**

| # | Site | DR | What it has | Its weak spot |
|--:|---|--:|---|---|
| 2 | media.io | 75 | 20+ prompts with samples | Tool funnel, sale banners |
| 3 | pixelbin.io | 62 | **100+ prompts**, how-to-write section, 4,184 words, no ads | Strong. Generic, no Indian scenes, no before/after on every prompt |
| 4 | saascrmreview.com | 44 | 45 photo-editing prompts | 403 wall, off-topic domain, 11 months old |
| 5 | imagine.art | 74 | 100 photo-editing prompts | Broad editing, not background-only |
| 6 | gemini.google | 84 | Official product page | Not a prompt list |
| 7 | godofprompt.ai | 56 | 34 photo prompts | Broad; slow |
| 9 | geminiguru.in | 0 | 10 prompts | 403 wall |
| 10 | offshoreclipping.com | 38 | 70+ editing prompts, "I Tested" | Broad editing |

**Our edge comes from 8 things:**
1. **Background-only:** 30 prompts, all for changing the background, nothing else.
2. **A before/after on every card.** The same person in the same pose, with a messy real-life background swapped for a new one. That's the proof the lock works.
3. **Light matching written into every prompt** (direction, warmth, softness), which the AIO says is the key.
4. **Indian scenes:** Jaipur, Udaipur, Kerala backwaters, Marine Drive, tea gardens, Diwali, a wedding mandap.
5. **A "background light effect" section** for the spiking keyword: neon rim light, fairy-light bokeh, window light rays, a glowing ring.
6. **A paste-in scene list** (20 one-line backgrounds for the template). It meets the "background prompt text / generator" intent honestly, without a fake tool.
7. A fix table for the 6 ways background swaps go wrong (cut-out look, halo edges, wrong light, missing shadow, hair edges, face change).
8. Honest limits: not for passport or ID photos, and no fake travel or location claims.

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Where it goes |
|---|---|--:|--:|---|
| **MAIN** | background change prompt for gemini | 880 | 12 | seoTitle, H1, first sentence, meta, H2 "How to Change a Photo Background in Gemini", FAQ #1 |
| Supporting | gemini background change prompt | 1,300 | 20 | Intro, KeyTakeaways line, FAQ #2 |
| Supporting | background prompt / background prompt for gemini | 1,900 / 590 | 13–21 | H2 "Background Ideas You Can Paste into Any Prompt", H2 "How to Write a Good Background Prompt" |
| Supporting | background light effect prompt / background light prompt | 590 / 590 | 14–15 | H2 "Background Light Effect Prompts", FAQ #5 |
| Supporting | chatgpt background change prompt | 590 | 28 | H2 "Using These as ChatGPT Background Change Prompts", FAQ #3 |
| PASF | aesthetic · free · best | — | — | H2 "Aesthetic & Dreamy Backgrounds", FAQ #4 ("best"), intro ("free") |
| PAA | How do I change the background in Gemini? / Best AI prompt for backgrounds? / How to write a good prompt for Gemini? | — | — | FAQ #1, #4, #6 |

**Do NOT target:**
- "trending prompt for gemini" (PAA): no data, banned word.
- Background *removal* to transparent PNG: a different task. One FAQ line says Gemini and ChatGPT aren't the right tools for transparent cut-outs.
- Video background change.

---

## 2. URL, meta, frontmatter

```yaml
title: "30 Background Change Prompts for Gemini & ChatGPT (Copy-Paste)"   # H1, 62 chars
seoTitle: "Background Change Prompt for Gemini: 30 Copy-Paste Ideas"     # <title>, 56 chars
subhead: "30 free prompts · studio, office, outdoor, Indian places, light effects and festive scenes · a before/after with each · your face and pose stay the same"
aiNote: "All sample photos are AI-generated fictional people. Each 'before' and 'after' shows the same AI-made person; the 'after' is the AI's result from the prompt shown."
faqTitle: "Background Change Prompt FAQs"
description: "30 background change prompts for Gemini & ChatGPT with before/after samples: studio, office, beach, Jaipur, neon light effects and Diwali. Face stays the same."
slug: "background-change-prompts"      # URL: https://photopromptideas.com/background-change-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "editing"
occasions: []
countries: ["in", "global"]
keywordIds: ["A46"]
mainKeyword: "background change prompt for gemini"
supportingKeywords:
  - "gemini background change prompt"
  - "background prompt"
  - "background light effect prompt"
  - "chatgpt background change prompt"
  - "background prompt for gemini"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./background-change-prompt-hero.jpg"
  alt: "The same AI-made woman in three backgrounds: a plain white studio, rainy monsoon greenery and a wedding mandap with marigolds"
ogImage: "./background-change-prompt-hero.jpg"
featured: false
trending: false
draft: true
```

**Notes:**
- `description` = 159 characters. Re-count if edited (120–160).
- **Count rule:** "30" appears only if 30 prompts with accepted images are published.

**Hero:**
- `background-change-prompt-hero.jpg`, 1200×630, a triptych of three **afters** made from the **same before photo**: cards #1, #17 and #27.
- Built with `make-collage.mjs` from the raw after images, not the side composites.
- No text.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
How to read the samples (1 line)
KeyTakeaways: "3 Rules for a Background Change That Looks Real"     (H2)
Photo checklist "Which photo works best?"
Jump-to chips
[Ad 1]
H2 Clean Studio Backgrounds (5)                             section: studio
H2 Office & LinkedIn Backgrounds (4)                        section: office
H2 Blurred & Bokeh Backgrounds (3)                          section: blur
[Ad 2]
H2 Outdoor & Nature Backgrounds (5)                         section: outdoor
H2 Indian City & Travel Backgrounds (4)                     section: india
H2 Background Light Effect Prompts (4)                      section: light
[Ad 3]
H2 Festive & Wedding Backgrounds (3)                        section: festive
H2 Aesthetic & Dreamy Backgrounds (2)                       section: aesthetic
H2 Background Ideas You Can Paste into Any Prompt (table of 20)
H2 How to Write a Good Background Prompt (formula + copy boxes)
[Ad 4]
H2 How to Change a Photo Background in Gemini (steps)
H2 Using These as ChatGPT Background Change Prompts
H2 Cut-Out Look or Wrong Light? Fixes That Work (table)
H2 When Not to Change a Background
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (title "Background Change Prompt FAQs")
Author box · Share bar · Related posts
```

**G6:** 17 H2s. "background change prompt(s)" is in 1 (ChatGPT), "background prompt" in 2 (paste-in, how-to-write), "background light effect prompt" in 1 = 4 of 17 (24%). Don't add more.

---

## 4. Copy above the prompts

### Intro (~120 words)
> These **background change prompts for Gemini** swap the background behind you while keeping your face, pose, clothes and hair exactly the same. There are 30 on this page: clean studio walls for a resume, office and LinkedIn backgrounds, soft bokeh, beaches and mountains, Indian places like Jaipur and the Kerala backwaters, neon and fairy-light effects, Diwali and wedding scenes, and a few dreamy ones. Every card shows a before/after: the same person, the same pose, a new background. Each prompt also tells the AI where the light should come from, which is what makes a background change look real instead of cut out. They're free to copy and work in ChatGPT too.

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Copy a prompt.** Tap *Copy prompt* under the background you like.
2. **Upload one photo of yourself.** Any background, even a messy room.
3. **Paste and send.** Check the edges around your hair and shoulders. If something looks off, use the fix table.

Tip line: `Tip: pick a background whose light matches your photo. A photo taken in shade looks most natural on a cloudy or soft-light background.`

### How to read the samples
`In every sample, the left photo is the original and the right photo is the AI's result with the prompt on that card.`

### KeyTakeaways (title "3 Rules for a Background Change That Looks Real")
- **Lock yourself first:** "Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same."
- **Describe the new scene clearly:** the place, the time of day and how far away things are.
- **Match the light:** say where the light comes from and how warm it is, so the light on you fits the scene.

Line: `Every gemini background change prompt on this page follows these three rules.`

### Photo checklist (`Checklist`, title "Which photo works best?")
- You're in focus and well lit. The AI keeps your lighting, so dark photos stay dark.
- Your whole outline is visible: hair, shoulders, arms. Things cut off by the frame stay cut off.
- Simple poses work best. Hands in front of busy backgrounds are hard to edge cleanly.
- Hair against a plain area gives cleaner edges than hair against leaves or wires.
- A half-body or full-body photo suits outdoor scenes; a head-and-shoulders photo suits studio and office.

### Jump-to chips (`ChipNav`)
`Studio · Office · Bokeh · Outdoor · Indian Places · Light Effects · Festive · Aesthetic · Paste-In Ideas · Write Your Own · Fixes · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

| Token | Expand to (exactly) | Words |
|---|---|--:|
| `[LOCKB]` | `Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same.` | 17 |
| `[NEGB]` | `Avoid: changed face or body, cut-out look, mismatched light, halo edges, extra people, text, fake letters.` | 16 |

- **No "Aspect ratio" line.** A background change must keep the user's own framing. The card's `aspect: "1:1"` describes our side-by-side sample only.
- **G5 rule:** the first 8 words after the lock and the last 8 words before the avoid line must not repeat in more than 3 prompts. The prompts below follow it.

---

## 6. The 30 prompts

**Card format:**
- `title`, `id`, `section`
- `uploads: 1`
- `aspect: "1:1"` (the sample is a 1080×1080 side-by-side before/after)
- `model`: the real tool used
- `spec`: **new background · light**
- `prompt` (expanded)
- `tip`: starts with "Best for:"
- `src`, `alt`

---

### 6.1 `studio`: H2 "Clean Studio Backgrounds"
Intro: `For resumes, profiles and clean DPs.`

**1. Plain White Studio Wall**: `plain-white-studio` · gemini
Spec: `Seamless white backdrop · soft, even front light`
> [LOCKB] Replace the background with a clean, seamless white studio backdrop, evenly lit with no texture or corners showing. Add a very soft, natural shadow behind me so I don't look pasted on, and keep the light on my face soft and even. [NEGB]

Tip: `Best for: resumes and job portals. Not for passports: see "When not to change a background".`

**2. Soft Grey Portrait Studio**: `soft-grey-portrait-studio` · gemini
Spec: `Mid-grey backdrop with a gentle glow · soft light from the left`
> [LOCKB] Put me in front of a mid-grey portrait studio backdrop with a gentle lighter glow behind my head and darker edges, like a professional headshot session. The light falls softly from the left to match the light already on my face. [NEGB]

Tip: `Best for: LinkedIn and company profiles.`

**3. Deep Blue Gradient Backdrop**: `deep-blue-gradient-backdrop` · chatgpt
Spec: `Navy-to-blue gradient · cool, even light`
> [LOCKB] Swap the background for a smooth gradient from deep navy at the edges to a lighter blue behind me, like a corporate photo studio. Cool, even lighting that blends naturally around my outline and hair. [NEGB]

Tip: `Best for: ID-style office cards (not government IDs) and team pages.`

**4. Pastel Colour Wall**: `pastel-colour-wall` · gemini
Spec: `Pastel peach painted wall · soft daylight`
> [LOCKB] Change the background to a smooth painted wall in soft pastel peach, lit by soft daylight from a window on one side, with a faint natural shadow of me on the wall. Fresh, bright and simple. [NEGB]

Tip: `Best for: Instagram. Write "mint", "lilac" or "butter yellow" for another colour.`

**5. Black Backdrop, Dramatic Light**: `black-backdrop-dramatic` · gemini
Spec: `Pure black backdrop · one side light, subtle rim`
> [LOCKB] Place me against a pure black studio backdrop with a single soft light from the side that matches my photo, and a subtle rim of light separating my hair and shoulders from the darkness. Moody and premium. [NEGB]

Tip: `Best for: a bold DP. Works best if your photo already has light from one side.`

---

### 6.2 `office`: H2 "Office & LinkedIn Backgrounds"
Intro: `Look like you're at work without going to the office.`

**6. Modern Office, Softly Blurred**: `modern-office-blurred` · chatgpt
Spec: `Glass-walled office, soft blur · bright, cool daylight`
> [LOCKB] Set me in a modern office with glass walls, desks and green plants softly blurred behind me, as if shot with a portrait lens. Bright, cool daylight from large windows that matches the light on my face. No readable screens or signs. [NEGB]

Tip: `Best for: LinkedIn profile photos.`

**7. Bookshelf Behind Me**: `bookshelf-behind-me` · gemini
Spec: `Wooden bookshelf, slight blur · warm lamp light`
> [LOCKB] Put a tall wooden bookshelf full of books behind me, slightly out of focus, with a warm desk lamp glowing to one side. Warm, calm indoor light on me that fits the room. No readable book titles. [NEGB]

Tip: `Best for: teachers, writers and consultants.`

**8. City Skyline Window**: `city-skyline-window` · gemini
Spec: `High-rise window, city view · daylight from behind, soft fill on face`
> [LOCKB] Place me in front of a floor-to-ceiling window in a high-rise office, with a city skyline in soft focus outside. Daylight comes from behind and to the side, and my face keeps soft, even light so it isn't dark. [NEGB]

Tip: `Best for: founders and sales profiles.`

**9. Clean Home-Office Wall for Video Calls**: `home-office-video-call-wall` · gemini
Spec: `Plain wall, plant, small shelf · soft window light`
> [LOCKB] Replace the background with a tidy home-office corner: a plain off-white wall, a small floating shelf with two plants and a ceramic vase, and soft window light from the front-left. Neat and uncluttered. [NEGB]

Tip: `Best for: a profile photo for remote work, or a video-call background image.`

---

### 6.3 `blur`: H2 "Blurred & Bokeh Backgrounds"
Intro: `Keep the background real but softer, or swap it for dreamy blur.`

**10. Blur My Own Background (Portrait Mode)**: `blur-my-own-background` · gemini
Spec: `Original background, strongly blurred · original light`
> [LOCKB] Keep my original background but blur it strongly and smoothly, as if the photo was taken with a portrait lens at a wide aperture, with a natural falloff around my outline and hair. Keep all the original colours and light. [NEGB]

Tip: `Best for: hiding a messy room while keeping the photo real.`

**11. Garden Bokeh**: `garden-bokeh` · gemini
Spec: `Green garden, round bokeh · soft afternoon light`
> [LOCKB] Change the background to a green garden in deep soft focus, with round bokeh from sunlight through the leaves. Soft afternoon light falls on me from the side, warm and natural. [NEGB]

Tip: `Best for: a fresh, natural DP.`

**12. City Lights Bokeh at Night**: `city-lights-bokeh-night` · chatgpt
Spec: `Night street, big colourful bokeh · warm street light on face`
> [LOCKB] Put me on a city street at night with big, soft circles of colourful bokeh from street lights and car lights behind me. A warm street light lights my face from the front-right, with a slight cool fill on the other side. [NEGB]

Tip: `Best for: night-out photos. Works best if your photo isn't in bright daylight.`

---

### 6.4 `outdoor`: H2 "Outdoor & Nature Backgrounds"
Intro: `Beaches, mountains and fields. Match the time of day to the light in your photo.`

**13. Beach at Sunset**: `beach-at-sunset` · gemini
Spec: `Sandy beach, sea, orange sky · warm backlight, soft front fill`
> [LOCKB] Replace the background with a quiet sandy beach at sunset, gentle waves and an orange-pink sky. Warm sunlight comes from behind me as a soft rim on my hair and shoulders, with gentle fill on my face. [NEGB]

Tip: `Best for: holiday-style posts. Not for pretending you travelled somewhere.`

**14. Himalayan Mountain View**: `himalayan-mountain-view` · gemini
Spec: `Snow peaks, pine valley · bright, crisp daylight`
> [LOCKB] Set me on a hillside viewpoint with snow-capped Himalayan peaks and a pine valley far behind me. Bright, crisp mountain daylight from the side, a clear blue sky, and a sense of distance in the soft haze. [NEGB]

Tip: `Best for: travel DPs.`

**15. Golden Field at Golden Hour**: `golden-field-golden-hour` · chatgpt
Spec: `Wheat field, low sun · warm golden side light`
> [LOCKB] Put me in a wide golden wheat field at golden hour, the low sun to one side lighting me with warm golden light and long soft shadows. The field fades into a soft-focus horizon. [NEGB]

Tip: `Best for: an aesthetic outdoor portrait.`

**16. Tea Garden Hills**: `tea-garden-hills` · gemini
Spec: `Rolling tea estate, light mist · soft overcast light`
> [LOCKB] Change the background to rolling green tea-garden hills with neat rows of tea bushes and light morning mist, like the hills of Munnar or Darjeeling. Soft overcast light that matches a calm, cool morning. [NEGB]

Tip: `Best for: a calm, green DP.`

**17. Rainy Monsoon Greenery**: `rainy-monsoon-greenery` · gemini
Spec: `Lush wet greenery, light rain · soft grey daylight`
> [LOCKB] Place me in front of lush monsoon greenery with wet leaves, a light drizzle in the air and a soft grey sky. Diffused daylight with no harsh shadows, and a fresh, cool mood. I stay dry and unchanged. [NEGB]

Tip: `Best for: monsoon posts.`

---

### 6.5 `india`: H2 "Indian City & Travel Backgrounds"
Intro: `Famous-looking Indian places. Use them for fun posts, not to claim you were there.`

**18. Jaipur Pink City Street**: `jaipur-pink-city-street` · gemini
Spec: `Pink sandstone facades, arched windows · warm morning light`
> [LOCKB] Set me in a street in Jaipur's old pink city, with pink sandstone buildings, arched windows and carved balconies behind me. Warm morning sunlight from the side. No readable shop signs, and the street quiet. [NEGB]

Tip: `Best for: a Rajasthan-style travel DP.`

**19. Udaipur Lake Palace View**: `udaipur-lake-palace-view` · gemini
Spec: `Lake, white palaces, hills · soft evening light`
> [LOCKB] Put me on a lakeside terrace in Udaipur with calm water, white palaces and the Aravalli hills behind me in the evening. Soft golden evening light from the side, reflections on the lake, a peaceful mood. [NEGB]

Tip: `Best for: couple or solo travel-style posts.`

**20. Kerala Backwaters with a Houseboat**: `kerala-backwaters-houseboat` · chatgpt
Spec: `Palm-lined backwaters, houseboat · soft tropical daylight`
> [LOCKB] Change the background to the Kerala backwaters: still green water, coconut palms along the banks and a traditional houseboat in the distance. Soft, humid tropical daylight that matches the light on me. [NEGB]

Tip: `Best for: a calm holiday-style DP.`

**21. Marine Drive at Night**: `marine-drive-night` · gemini
Spec: `Sea promenade, curved city lights · cool night with warm street light`
> [LOCKB] Place me on Mumbai's Marine Drive at night, the curved line of glowing street lights and buildings along the sea behind me, softly out of focus. A warm street light on my face, the cool blue night around. [NEGB]

Tip: `Best for: a city-night DP.`

---

### 6.6 `light`: H2 "Background Light Effect Prompts"
Intro: `Background light prompts add glow behind you. The light on your face should match the colour of the effect.`

**22. Pink and Blue Neon Rim Light**: `pink-blue-neon-rim` · chatgpt
Spec: `Dark wall with neon glow · pink and blue rim light on edges`
> [LOCKB] Replace the background with a dark wall glowing with soft pink and blue neon light, and add a matching pink rim on one side of my hair and shoulders and a blue rim on the other. My face stays clearly visible. No neon words or signs. [NEGB]

Tip: `Best for: a bold Instagram DP.`

**23. Warm Fairy-Light Bokeh**: `warm-fairy-light-bokeh` · gemini
Spec: `Strings of fairy lights, soft bokeh · warm glow on face`
> [LOCKB] Put strings of warm fairy lights behind me, blurred into soft golden bokeh circles, with a dark cosy room around them. Add a gentle warm glow on my face from the lights so I fit the scene. [NEGB]

Tip: `Best for: Diwali, Christmas or birthday DPs.`

**24. Light Rays Through a Window**: `light-rays-through-window` · gemini
Spec: `Dim room, visible sun rays · soft beam on one side of face`
> [LOCKB] Change the background to a dim room with visible rays of sunlight streaming through a window behind me, dust glowing in the beams. Let a soft beam of the same light touch one side of my face and hair. [NEGB]

Tip: `Best for: a dreamy, cinematic look.`

**25. Glowing Ring Light Behind Me**: `glowing-ring-behind` · gemini
Spec: `Large glowing circle behind head · soft white rim on hair`
> [LOCKB] Place a large glowing white ring of light behind my head and shoulders, set against a dark grey wall, like a modern studio setup. A soft white rim of light on my hair and shoulders, my face evenly lit. [NEGB]

Tip: `Best for: creators and YouTubers. Write "warm orange ring" for a softer mood.`

---

### 6.7 `festive`: H2 "Festive & Wedding Backgrounds"
Intro: `Look festive without redecorating. Best with a festive outfit already in your photo.`

**26. Diwali Diyas and Lights**: `diwali-diyas-lights` · gemini
Spec: `Diyas, rangoli, string lights · warm golden glow`
> [LOCKB] Change the background to a Diwali evening at home: rows of lit diyas, a colourful rangoli on the floor and warm string lights on the wall, softly blurred. Warm golden light on me that matches the diyas. [NEGB]

Tip: `Best for: Diwali posts.`

**27. Wedding Mandap with Marigolds**: `wedding-mandap-marigolds` · gemini
Spec: `Marigold mandap, drapes · warm festive light`
> [LOCKB] Place me in front of a wedding mandap decorated with marigold garlands, red and gold drapes and soft hanging lights, gently blurred. Warm festive light from the front that fits an evening wedding. [NEGB]

Tip: `Best for: wedding-guest photos taken at home.`

**28. Birthday Balloons and Lights**: `birthday-balloons-lights` · chatgpt
Spec: `Pastel balloons, soft lights · bright, cheerful light`
> [LOCKB] Swap the background for a birthday corner with pastel balloons, paper streamers and small warm lights, softly blurred. Bright, cheerful indoor light on me. No banners, numbers or letters. [NEGB]

Tip: `Best for: birthday posts. The AI is told not to add text, so add your own caption later.`

---

### 6.8 `aesthetic`: H2 "Aesthetic & Dreamy Backgrounds"
Intro: `For people searching a background change prompt for Gemini aesthetic edits.`

**29. Pastel Cloud Sky**: `pastel-cloud-sky` · gemini
Spec: `Soft pink and lilac clouds · soft, diffused light`
> [LOCKB] Put me in front of a dreamy sky of soft pink, peach and lilac clouds, with a light haze. Soft, diffused light on me with no harsh shadows, so I blend into the pastel mood. [NEGB]

Tip: `Best for: an aesthetic DP.`

**30. Starry Night Sky**: `starry-night-sky` · gemini
Spec: `Milky Way over dark hills · cool moonlight on face`
> [LOCKB] Change the background to a clear starry night with the Milky Way above dark hills. A cool, soft moonlight on my face and shoulders that fits the night scene, with no extra light sources. [NEGB]

Tip: `Best for: a calm night DP. Works best with a photo that isn't in bright sun.`

---

## 7. Copy below the prompts

### H2 "Background Ideas You Can Paste into Any Prompt"
Intro: `Use this template, and replace the scene and light with any line below:`

Template box (`CopyButton`, label "Background template"):
`Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same. Replace the background with [scene]. [light]. Avoid: changed face or body, cut-out look, mismatched light, halo edges, extra people, text, fake letters.`

> Note: `[scene]` and `[light]` are placeholders for the reader. The token guard in `check-content.mjs` only looks for `[LOCK…]`/`[NEG…]`, so they pass. Keep them lowercase.

| Scene | Light to write |
|---|---|
| a sunflower field | warm afternoon sun from the side |
| a quiet library with tall shelves | soft warm lamp light |
| a rooftop terrace with city views at dusk | soft blue-hour light |
| a pine forest path | cool dappled light through trees |
| a white marble corridor | bright, even daylight |
| a cherry-blossom street | soft pink-tinted daylight |
| a snowy hill station street | bright, cool overcast light |
| a modern café with plants | warm window light |
| a desert dune at sunset | warm low sun from behind |
| a waterfall in a green valley | soft misty daylight |
| a cricket stadium at night | bright floodlights from above |
| a train station platform | soft morning light |
| a lotus pond | gentle morning sun |
| an art gallery with white walls | soft gallery spotlights |
| a heritage fort wall | warm golden-hour side light |
| a lavender field | soft evening light |
| a coastal cliff above the sea | bright, windy daylight |
| a hotel lobby with chandeliers | warm, glowing indoor light |
| a bamboo forest | soft green filtered light |
| a rainy city window | cool, soft grey light |

### H2 "How to Write a Good Background Prompt"
`Five parts, in this order:`

| # | Part | Example |
|--:|---|---|
| 1 | Lock line | *Change only the background. Keep me, my face, pose, clothes…* |
| 2 | The new scene | *a quiet sandy beach at sunset, gentle waves* |
| 3 | Distance and blur | *softly out of focus*, *far behind me* |
| 4 | Light that matches | *warm sunlight from behind, gentle fill on my face* |
| 5 | Avoid line | *Avoid: cut-out look, mismatched light, halo edges…* |

Copy boxes (`CopyButton`) with the constants: **Lock line** (`LOCKB`), **Avoid line** (`NEGB`).

Line: `The light line matters most. If your photo was taken indoors under soft light, a midday beach will always look pasted on.`

### H2 "How to Change a Photo Background in Gemini"
1. Open **gemini.google.com** or the Gemini app.
2. Tap **+** and upload your photo.
3. Paste a background change prompt and send it.
4. Zoom in on your hair and shoulders. Check that the edges are clean.
5. If it looks cut out, reply: `Blend me into the scene: match the light and add a soft natural shadow.`

Note line: `Gemini's image model is often called "Nano Banana". Every background prompt for Gemini on this page works with it.`

### H2 "Using These as ChatGPT Background Change Prompts"
> Every prompt here also works in ChatGPT. ChatGPT redraws the whole image, so check your face and clothes closely: small details can shift. Free accounts have a daily image limit.

Line: `Good starting points for ChatGPT: #3, #6, #12, #15, #20, #22 and #28.`
- The `#n` links go to the card anchors.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.**

### H2 "Cut-Out Look or Wrong Light? Fixes That Work"
| Problem | Reply with this |
|---|---|
| Looks cut out and pasted on | `Blend me into the scene: match the light direction and colour, and add a soft natural shadow.` |
| White or dark halo around me | `Clean the edges around my hair and shoulders. Remove the halo.` |
| Light on me doesn't match | `Change the background light to come from the same side as the light on my face.` |
| Hair edges look chopped | `Keep my natural hair edges with fine strands, blended into the new background.` |
| My face or clothes changed | `Keep me exactly as in my original photo. Change only the background.` |
| Text or signs appeared | `Remove all text, signs and letters from the background.` |
| I look too sharp for a blurry background | `Make the background softer and keep only me in sharp focus.` |

### H2 "When Not to Change a Background"
- `Passport, visa and government ID photos: most photo rules need a real photo on a real plain background, not one changed by software.` (Link to `/passport-size-photo-prompt/` **only if it is live and indexable**.)
- `Don't use a travel background to claim you were somewhere you weren't, for example on dating profiles or in business listings.`
- `Don't put a real person into a place or event to mislead others.`

### H2 "Use Your Photos Safely"
- `Only upload your own photo, or one you have permission to use.`
- `Don't upload children's photos to AI tools.`
- Privacy links (Gemini Apps Privacy Hub, OpenAI privacy), `rel="nofollow noopener"`.

### FAQs (7)
1. **How do I change the background in Gemini AI?**
   Open Gemini, tap +, upload your photo and paste a background change prompt that starts with "Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same." Then describe the new scene and where the light comes from.
2. **Is there a free Gemini background change prompt?**
   Yes, every prompt on this page is free to copy. Gemini and ChatGPT let you make some images for free, with daily limits that can change.
3. **Do these prompts work as ChatGPT background change prompts?**
   Yes. Upload your photo in ChatGPT and paste the same prompt. ChatGPT redraws the whole picture, so check that your face and clothes stayed the same.
4. **What is the best AI prompt for changing backgrounds?**
   The one that does three things: locks you in place first, describes the new scene clearly, and matches the light to your photo. Pick the scene you want from this page; each prompt already follows these rules.
5. **What is a background light effect prompt?**
   It adds a glow behind you, such as neon light, fairy-light bokeh, sun rays or a glowing ring, and puts a matching rim of light on your hair and shoulders. Prompts #22 to #25 do this.
6. **How do I write a good background prompt for Gemini?**
   Use five parts: a lock line, the new scene, how blurred or far away it is, light that matches your photo, and an avoid line. The template and the 20 paste-in scene ideas on this page make it quick.
7. **Can Gemini remove the background and make it transparent?**
   Not reliably. Gemini and ChatGPT replace backgrounds with new scenes; for a transparent PNG cut-out, use a dedicated background-removal tool.

### H2 "How We Made These Examples"
> We wrote every prompt on this page for this site. For each sample, we started with a photo of a **fictional AI-generated person** in an ordinary, messy setting (a bedroom, a kitchen, an office cubicle, a street). We ran the exact prompt shown on that photo and show the result next to the original. The images were made with <tool name(s)> in <month year>. Your results will vary from run to run, but the background and light should match the card.

### Related posts block
Only live, indexable posts:
- `passport-size-photo-prompt` (`16.`)
- `4k-photo-prompts` (`12.`), when live
- `aesthetic-photo-prompts` (`10.`), when live

---

## 8. Images (summary)

- **30 side-by-side images + 1 hero.**
  - Each card: 1080×1080, made by `scripts/make-before-after.mjs --layout=side` (two 520×650 panels, 16 px gap, light-grey canvas). Left = before, right = after.
- **Filenames:** `background-change-prompt-{id}.jpg`.
- **Alt text** (8–25 words, unique):
  - Pattern: `Before and after: {who} in {old background}, then the same pose in front of {new background}`
  - Example: `Before and after: a man in a cluttered office cubicle, then the same pose by a city skyline window`
- No text, signs or labels in any image.
- IPTC tag on every image. "AI-generated" badge on every card.

---

## 9. Policy checklist for THIS page

- [ ] Count = 30 = gallery items with images.
- [ ] Every after is the real output of the exact prompt shown, run on the before shown.
- [ ] Face, pose, clothes, hair and skin tone are identical between before and after. No skin lightening, no slimming.
- [ ] No readable signs, shop names, screens or book titles in any after.
- [ ] Indian places are shown respectfully. No religious sites used as party or fashion backdrops.
- [ ] Copy says not to use travel backgrounds to deceive; passport/ID warning present.
- [ ] All people are fictional adults (25+).
- [ ] No claim words ("trending", "viral", "tested", "verified", "100%"). The "trending prompt" PAA is not answered.
- [ ] G5 shingle scan OK. G6: 4 of 17 H2s carry the keyword phrases.
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to a noindex hub.

---

## 10. Refresh plan

- **After 4–6 weeks:** read the Search Console queries.
  - If "light effect" queries keep spiking, add 2 light-effect prompts with samples.
  - If "aesthetic" queries lead, grow that section from 2 to 4.
- **Before Diwali and the wedding season:** re-check #26–#27.
- Regenerate only the samples that no longer match their prompts (Gate 2).
- Log every change in `CHANGELOG.md`.
