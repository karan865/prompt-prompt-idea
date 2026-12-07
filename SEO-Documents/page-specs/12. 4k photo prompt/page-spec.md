# PAGE SPEC — 4K Photo Prompts: Blur to Clear (group A45)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 20 prompts, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md` (**C1: never claim "HD 4K"**), `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (Gate 3 for facts), `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **A45** (16 keywords, topic volume 10,370)
>
> **Rule #1:** do not invent numbers, tests or claims. **This page is about "4K" but must never claim our images are 4K.**

---

## 0. Why this page is built this way (read once)

**An easy SERP. The edge is honesty plus real before/after samples.**

**Difficulty:**
- SBMM KD 22, competition "Very Low", avg DR 45.4.
- 5 of 10 results are weak, and 3 of the top 5 (Instagram, hixa.in DR 0, Pinterest).
- The verdict says **High** chance.
- **Caveat:** hixa.in redirects to hixaai.com, with 124 prompts and 4,252 words. It's stronger than its DR suggests. We beat it on clarity and honesty, not on count.

**Demand (topic 10,370/mo India):**

| Keyword | Volume |
|---|--:|
| gemini prompts to make image high-quality | 1,300 |
| 8k photo editing prompt | 1,000 |
| 4k photo prompt (main, KD 9) | 720 |
| 4k prompt / 4k prompt for gemini / hd photo prompt / photo clear prompt | 720 each |
| photo enhance(r) prompt (incl. for gemini) / hd prompt | 590 each |
| blur photo to clear photo prompt / convert image to 4k resolution prompt / 4k quality prompt / photo enhance prompt | 480 each |

**SERP features:** AI Overview (cites Instagram ×2, kling.ai), **PAA (5 questions)** and PASF. No image pack on the main SERP.

**The PAA tells us what confuses people:**
- "How do I make my photos look 4K?"
- "**Can ChatGPT create 4K images?**"
- "What is the best 4K prompt for Gemini AI?"
- "How to make a 4K photo prompt?"

**Nobody in the top 10 answers honestly that a prompt can't change the pixel count your plan allows.** We do, with a dated resolution table and sources.

**What ranks:**

| # | Site | DR | What it has | Its weak spot |
|--:|---|--:|---|---|
| 1 | picxstudio.com | 40 | **1** prompt + sample | Generating costs credits; 377 words |
| 3 | media.io | 75 | Before/after samples, face lock | A tool funnel with trial upsells |
| 4 | hixa.in → hixaai.com | 0 | **124 prompts**, a sample each, FAQ schema | Redirecting domain; generic; claims |
| 6 | chatgptprompt.in | 5 | "**10 Tested**" prompts, 3,664 words | Only 10; "tested" claim |
| 7 | promptsmint.com | 4 | 1 prompt, 121 words | Thin; React error |
| 8 | insmind.com | 61 | Input/output table | Ads; tool-led |
| 9 | promptden.com | 27 | 2 items | Very thin |
| 10 | editingbyvikas.com | — | 20+ prompts | Spammy casino links in the sidebar |

**Our edge comes from 8 things:**
1. 20 prompts, each for **one real problem**: blur, motion blur, low light, grain, old faded prints, scratches, WhatsApp compression, small photos.
2. **A before/after split image on every card.** The "before" is a damaged photo; the "after" is what the prompt produced.
3. **An honest "Can AI really make a photo 4K?" box**, plus a dated table of what Gemini and ChatGPT actually output, with sources.
4. A face-keep line on every prompt (people searching "photo clear prompt" mostly have photos of people).
5. **Old photo restore and colourise** prompts with an honest note that colourised colours are guesses.
6. A **"When not to use AI enhancement"** section: passports, IDs, evidence. It links to our passport post.
7. Copy written for Gemini first (the bigger keywords say "gemini"), ChatGPT second.
8. A fast, clean page with no sidebar spam and no tool upsell.

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Where it goes |
|---|---|--:|--:|---|
| **MAIN** | 4k photo prompt | 720 | 9 | seoTitle, H1, first sentence, meta, H2 "Simple 4K Photo Prompts for Gemini & ChatGPT", H2 "How to Write Your Own 4K Photo Prompt", FAQ #1 |
| Supporting | gemini prompts to make image high-quality / 4k prompt for gemini / photo enhance prompt for gemini | 1,300 / 720 / 590 | 10–25 | H2 "How to Use a 4K Prompt in Gemini", FAQ #4, card #18 |
| Supporting | 8k photo editing prompt | 1,000 | 22 | Card #20 + FAQ #6 (honest: "8K" is a style word) |
| Supporting | blur photo to clear photo prompt / blur image to clear image prompt / photo clear prompt | 480 / 390 / 720 | 17–23 | H2 "Blurry to Clear Photo Prompts", intro |
| Supporting | hd photo prompt / hd prompt / 4k quality prompt / 4k prompt | 720 / 590 / 480 / 720 | 7–25 | Intro, subhead, natural use |
| Supporting | photo enhancer prompt / photo enhance prompt | 590 / 480 | 18–20 | Intro, card #15 tip |
| Supporting | convert image to 4k resolution prompt / chatgpt 4k images prompt | 480 / 390 | 13–14 | H2 "Real Resolution: What Gemini and ChatGPT Give You", FAQ #3, card #19 |
| PAA | the 5 questions | — | — | FAQ #1–#4 (+ the KeyTakeaways box) |

**Do NOT target:**
- `kling` / video upscaling (the AIO cites kling.ai): this page is about photos.
- Product names of upscaler apps: we don't review tools here.

**C1 rule (important):**
- "4K", "8K" and "HD" may appear **only** as the name of what people search for or type into a prompt.
- **Never** say or imply that our sample images, or the reader's results, **are** 4K.
- No "HD 4K" badge, no "4K images" alt text.

---

## 2. URL, meta, frontmatter

```yaml
title: "4K Photo Prompts: 20 Blur-to-Clear Prompts for Gemini & ChatGPT"     # H1, 63 chars
seoTitle: "4K Photo Prompt: 20 Gemini Prompts to Make Photos Clear"           # <title>, 55 chars
subhead: "20 free prompts for blurry, dark, grainy, old and WhatsApp photos · a before/after sample with each · plus an honest look at real resolution"
aiNote: "Sample photos are AI-generated fictional people. Each 'before' was damaged on purpose, and each 'after' is the AI's result from the prompt shown."
faqTitle: "4K Photo Prompt FAQs"
description: "Copy 20 4K photo prompts for Gemini & ChatGPT to fix blurry, dark, old and WhatsApp photos. Before/after samples and an honest guide to real resolution."
slug: "4k-photo-prompts"               # URL: https://photopromptideas.com/4k-photo-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "editing"
occasions: []
countries: ["in", "global"]
keywordIds: ["A45"]
mainKeyword: "4k photo prompt"
supportingKeywords:
  - "gemini prompts to make image high-quality"
  - "8k photo editing prompt"
  - "blur photo to clear photo prompt"
  - "photo enhance prompt for gemini"
  - "hd photo prompt"
  - "convert image to 4k resolution prompt"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./4k-photo-prompt-hero.jpg"
  alt: "Three before-and-after splits: a blurry selfie made sharp, a faded old print restored and a compressed photo cleaned"
ogImage: "./4k-photo-prompt-hero.jpg"
featured: false
trending: false
draft: true
```

**Notes:**
- `description` = 152 characters. Re-count if edited (120–160).
- **Count rule:** "20" appears only if 20 prompts with accepted images are published.
- If the site's claims lint (fix plan C3) is live and flags "4K", add an allow-list entry for this post with the reason: `keyword name; page states the images are not 4K`. Never silence the lint globally.

**Hero:** `4k-photo-prompt-hero.jpg`, 1200×630, a triptych of the accepted split images #1, #8 and #12. Each panel's centre crop must show the before/after divider. No text.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
How to read the samples (1 line)
KeyTakeaways: "Can AI Really Make a Photo 4K?"                          (H2)
Photo checklist "Before you start"
Jump-to chips
[Ad 1]
H2 Blurry to Clear Photo Prompts (4)                          section: blur
H2 Low-Light & Grainy Photo Fixes (3)                         section: low-light
H2 Old Photo Restore Prompts (4)                              section: old
[Ad 2]
H2 WhatsApp & Low-Resolution Photo Fixes (3)                  section: low-res
H2 Sharper Portrait Detail Prompts (3)                        section: portrait
H2 Simple 4K Photo Prompts for Gemini & ChatGPT (3)           section: simple
[Ad 3]
H2 Real Resolution: What Gemini and ChatGPT Give You (table + sources)
H2 How to Write Your Own 4K Photo Prompt (formula + copy boxes)
H2 How to Use a 4K Prompt in Gemini (steps)
H2 Using These Prompts in ChatGPT
H2 Looks Fake or Over-Sharpened? Fixes That Work (table)
H2 When Not to Use AI Enhancement
H2 Use Your Photos Safely
H2 How We Made These Examples
FAQ (title "4K Photo Prompt FAQs")
Author box · Share bar · Related posts
```

**G6:** 15 H2s. "4K photo prompt" is in 2 (simple, how-to-write), and "4K prompt" in 1 more (Gemini) = 3 of 15 (20%). Don't add more.

---

## 4. Copy above the prompts

### Intro (~120 words)
> A **4K photo prompt** asks Gemini or ChatGPT to make a blurry, dark, grainy or old photo look clear and detailed, without changing the people in it. This page has 20, each for a real problem: a blurry selfie, a shaky photo, a dark room, a grainy night shot, a faded family print, scratches, a WhatsApp-compressed picture or a tiny old DP. Every card shows a before/after sample. One honest note first: a prompt makes a photo **look** sharper, but the number of pixels depends on your tool and plan. The table further down shows what each tool actually gives you. Upload your photo, copy a prompt, paste and compare.

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Pick the prompt for your problem.** Blur, low light, old print or compression.
2. **Upload the photo you want to fix.** Use the original file, not a screenshot, if you have it.
3. **Paste and send.** Then compare the faces carefully with your original.

Tip line: `Tip: fix one problem per prompt. For a dark AND blurry photo, run the low-light prompt first, then the blur prompt on the result.`

### How to read the samples
`In every sample, the left half is the damaged "before" photo and the right half is the AI's "after" result.`

### KeyTakeaways (title "Can AI Really Make a Photo 4K?")
- **It can make a photo look sharper and cleaner.** It rebuilds detail it predicts, like hair, eyes and fabric.
- **It can't always give you 4K pixels.** The output size depends on the tool and your plan (see the resolution table). Writing "4K" in a prompt doesn't change that.
- **Rebuilt detail is a guess.** Small things like text, jewellery patterns and background faces can come out different from the real ones.
- **Always compare faces** with the original before you share or print.

### Photo checklist (`Checklist`, title "Before you start")
- Use the original photo file if you have it. Screenshots and forwarded copies lose detail.
- Keep a copy of the original. Never overwrite it.
- Faces should be at least partly visible. AI can't recover a face it can't see.
- For old prints, scan or photograph them flat in daylight, without glare.
- One problem per prompt works better than "fix everything".

### Jump-to chips (`ChipNav`)
`Blur · Low Light · Old Photos · WhatsApp & Small · Portrait Detail · Simple · Real Resolution · Write Your Own · Fixes · When Not To · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

| Token | Expand to (exactly) | Words |
|---|---|--:|
| `[LOCKE]` | `Keep the same people, faces, expressions, pose, clothes and background; do not add or remove anything.` | 16 |
| `[NEGE]` | `Avoid: changed faces, plastic skin, invented details, new objects or text, cartoon look, oversharpened halos.` | 15 |

- **No "Aspect ratio" line on this page.** Enhancement must keep the user's own framing; asking for 4:5 would crop their photo. The card's `aspect: "4:5"` describes our sample image only.
- **G5 rule:** the first 8 words after the lock and the last 8 words before the avoid line must not repeat in more than 3 prompts. The prompts below follow it.

---

## 6. The 20 prompts

**Card format:**
- `title`, `id`, `section`
- `uploads: 1`
- `aspect: "4:5"` (the sample is a 1080×1350 left/right split)
- `model`: the real tool used
- `spec`: **problem → fix · what it rebuilds**
- `prompt` (expanded)
- `tip`: starts with "Best for:"
- `src`, `alt`

---

### 6.1 `blur`: H2 "Blurry to Clear Photo Prompts"
Intro: `Blur photo to clear photo prompts for the most common problem. Pick the one that matches why your photo is blurry.`

**1. Blurry Selfie to Sharp Photo**: `blurry-selfie-to-sharp` · gemini
Spec: `Soft, blurry selfie → sharp · eyes, lashes, hair strands, skin texture`
> [LOCKE] Sharpen this blurry selfie into a clear, high-resolution photo: recover crisp detail in the eyes, eyelashes, hair strands and fabric, with natural skin texture and real pores. Remove the softness without inventing new features, and keep the colours true to the original. [NEGE]

Tip: `Best for: front-camera selfies taken in a hurry.`

**2. Out-of-Focus Portrait Fix**: `out-of-focus-portrait-fix` · gemini
Spec: `Missed focus → face sharp, background stays soft · eyebrows, hair, jawline`
> [LOCKE] This portrait is out of focus. Refocus it so the face is sharp from the eyes to the jawline while the background keeps its natural soft blur, as if shot with a good portrait lens. Fine detail in the eyebrows and hair, honest skin texture, no smoothing. [NEGE]

Tip: `Best for: when the camera focused on the background instead of you.`

**3. Motion Blur from a Shaky Hand**: `motion-blur-shaky-hand-fix` · chatgpt
Spec: `Doubled, smeared edges → steady outlines · faces, clothes`
> [LOCKE] Remove the motion blur from this photo taken with a shaky hand: straighten the doubled edges, make outlines clean and steady, and restore sharp detail on faces and clothes. The light, colours and mood stay exactly as they were. [NEGE]

Tip: `Best for: photos taken while walking or in a moving car. Very strong blur can't be fully fixed.`

**4. Blurry Group Photo, Every Face Clear**: `blurry-group-photo-clear` · gemini
Spec: `Soft group shot → every face sharp · people at the back and edges`
> [LOCKE] Make every face in this blurry group photo clear and sharp, including the people at the back and at the edges, each one still looking exactly like themselves. Even detail across the whole frame, natural colours and a real-photo look. [NEGE]

Tip: `Best for: family functions. Check each face afterwards: small faces are the easiest to get wrong.`

---

### 6.2 `low-light`: H2 "Low-Light & Grainy Photo Fixes"
Intro: `Dark rooms, night parties and photos against the sun.`

**5. Grainy Night Photo, Cleaned Up**: `grainy-night-photo-clean` · gemini
Spec: `Heavy grain, colour speckles → clean night photo · faces, light edges`
> [LOCKE] Clean up the heavy grain and colour speckles in this night photo while keeping it looking like night: smooth dark areas, clear faces, crisp edges around the lights, and the warm glow of the scene preserved. Do not brighten it into daytime. [NEGE]

Tip: `Best for: Diwali, wedding and party photos taken at night.`

**6. Dark Indoor Photo, Brightened Naturally**: `dark-indoor-photo-brighten` · chatgpt
Spec: `Dark, yellow cast → natural brightness, neutral white · shadow detail`
> [LOCKE] Brighten this dark indoor photo naturally, as if a soft light had been switched on: lift the shadows on the faces, keep the true skin tones, correct the yellow-orange cast to a neutral white, and bring back detail in dark clothes and hair. [NEGE]

Tip: `Best for: photos under a tube light or a single bulb.`

**7. Backlit Face Rescue**: `backlit-face-rescue` · gemini
Spec: `Dark face, bright sky → balanced exposure · face detail, sky colour`
> [LOCKE] The face in this photo is dark because the sun is behind it. Balance the exposure so the face is clearly lit and detailed while the bright sky keeps its colour instead of turning white. Natural contrast, true skin tone, a gentle real-photo look. [NEGE]

Tip: `Best for: beach, hill-station and sunset photos.`

---

### 6.3 `old`: H2 "Old Photo Restore Prompts"
Intro: `For scanned family prints. Keep the original: restored detail is the AI's best guess, not a recovered memory.`

**8. Faded Colour Print Restored**: `faded-colour-print-restore` · gemini
Spec: `Red-orange fade, dust → believable original colours · faces, film grain kept`
> [LOCKE] Restore this faded old colour print: bring back believable original colours, remove the red-orange fade, clear dust and spots, and sharpen the faces slightly. Keep the vintage film character and grain so it looks like a well-kept print, not a new digital photo. [NEGE]

Tip: `Best for: 1980s and 1990s family album prints.`

**9. Scratches and Creases Repaired**: `scratches-creases-repair` · gemini
Spec: `Scratches, cracks, torn corners → repaired · black-and-white tones kept`
> [LOCKE] Repair the scratches, cracks, creases and torn corners in this old black-and-white photo. Fill the damaged areas so they match the surrounding detail, rebuild missing edges cleanly, and keep the original black-and-white tones and film grain. [NEGE]

Tip: `Best for: folded or torn prints. If a crack runs through a face, check that face very carefully.`

**10. Old Black-and-White Photo Colourised**: `old-bw-photo-colourised` · chatgpt
Spec: `Black and white → natural period colours · Indian skin tones, muted clothes`
> [LOCKE] Colourise this old black-and-white photo with natural, period-correct colours: realistic Indian skin tones, muted clothing colours of the era and soft natural light. Every face and detail stays exactly as it is, with a slight film grain left so it still feels old. [NEGE]

Tip: `Best for: grandparents' photos. The colours are the AI's guess. If you know a real colour (a saree, a uniform), add it to the prompt.`

**11. Old Studio Portrait Restored**: `old-studio-portrait-restore` · gemini
Spec: `Yellowing, stains, uneven exposure → clean classic portrait · faces, saree border, buttons`
> [LOCKE] Restore this old studio portrait from a family album: remove the yellowing and stains, recover detail in the faces, the saree border and the coat buttons, even out the uneven exposure, and keep the classic studio look with its painted backdrop. [NEGE]

Tip: `Best for: formal studio photos from the 1950s to 1970s.`

---

### 6.4 `low-res`: H2 "WhatsApp & Low-Resolution Photo Fixes"
Intro: `Photos that lost quality after being forwarded, screenshotted or saved small.`

**12. WhatsApp-Compressed Photo Fixed**: `whatsapp-compressed-photo-fix` · gemini
Spec: `Blocky artefacts, banding → smooth gradients · faces, fabric`
> [LOCKE] This photo was compressed by a messaging app. Remove the blocky JPEG artefacts and colour banding, restore smooth gradients in the sky and on skin, and bring back fine detail in faces and fabric. [NEGE]

Tip: `Best for: forwarded photos. Ask the sender for the original "as document" if you can.`

**13. Small Low-Resolution Photo Enlarged**: `small-low-res-enlarged` · chatgpt
Spec: `Tiny, pixelated → larger, sharp · faces, hair, textures`
> [LOCKE] Upscale this small low-resolution photo to the highest resolution you can produce, rebuilding sharp, believable detail in faces, hair and textures instead of just stretching the pixels. Clean edges, no jagged lines. [NEGE]

Tip: `Best for: old DPs and thumbnails. The output size is limited by your tool (see the resolution table).`

**14. Screenshot of a Photo, Restored**: `screenshot-photo-restored` · gemini
Spec: `Soft, washed-out screenshot → camera-photo look · contrast, colour, no moiré`
> [LOCKE] I only have a screenshot of this photo, so it is soft and slightly washed out. Restore it to look like the original camera photo: crisp detail, correct contrast and colour, smooth skin gradients, and no screen pattern or moiré. [NEGE]

Tip: `Best for: photos saved from social media.`

---

### 6.5 `portrait`: H2 "Sharper Portrait Detail Prompts"
Intro: `The photo is fine, but you want more detail. These add clarity without the plastic look.`

**15. Natural Skin Detail, Not Plastic**: `natural-skin-detail-hd` · gemini
Spec: `Soft portrait → crisp natural detail · pores, fine hair, eyelashes`
> [LOCKE] Enhance this portrait to high-definition detail with real skin texture: visible pores, fine facial hair, a natural shine and individual eyelashes, without smoothing or beauty filters. Clean, honest, magazine-quality sharpness. [NEGE]

Tip: `Best for: when other photo enhancer prompts made your skin look plastic.`

**16. Phone Photo to DSLR Look**: `phone-photo-dslr-look` · chatgpt
Spec: `Flat phone photo → full-frame look · tones, background blur, eye focus`
> [LOCKE] Make this phone photo look like it was taken on a full-frame camera with an 85mm lens: richer tones, smooth natural background blur, sharp focus on the eyes, accurate colours and wider dynamic range, with nothing in the scene changed. [NEGE]

Tip: `Best for: profile photos and DPs.`

**17. Wedding Photo Detail Boost**: `wedding-photo-detail-boost` · gemini
Spec: `Soft, orange-lit wedding photo → crisp detail · embroidery, jewellery, true skin`
> [LOCKE] Boost the detail in this wedding photo: crisp embroidery and zari work on the outfits, sharp jewellery, clear flowers and clean, natural faces. Balance the warm stage light so skin looks true, not orange. [NEGE]

Tip: `Best for: phone photos from the stage or mandap. Jewellery patterns may come out slightly different, so check them.`

---

### 6.6 `simple`: H2 "Simple 4K Photo Prompts for Gemini & ChatGPT"
Intro: `Short prompts for a quick try. They still keep the face line.`

**18. One-Line 4K Prompt for Gemini**: `one-line-4k-gemini` · gemini
Spec: `Any photo → sharper, cleaner · general detail`
> [LOCKE] Enhance this photo to 4K quality: sharp, clean, detailed and natural. [NEGE]

Tip: `Best for: a quick first try in Gemini.`

**19. ChatGPT High-Resolution Prompt**: `chatgpt-high-resolution` · chatgpt
Spec: `Any photo → highest resolution the tool allows · detail, colour`
> [LOCKE] Recreate this exact photo at the highest resolution you can, with crisp detail, accurate colours and natural texture, changing nothing else. [NEGE]

Tip: `Best for: ChatGPT. It redraws the photo, so check faces closely.`

**20. 8K Photo Editing Prompt**: `8k-photo-editing` · gemini
Spec: `Any photo → ultra-detailed look · eyes, hair, fabric, shadows`
> [LOCKE] Edit this photo to an ultra-detailed 8K-style finish: maximum sharpness in the eyes, hair and fabric, clean shadows, rich but natural colours and true skin tones. [NEGE]

Tip: `Best for: people searching for an "8K" prompt. "8K" here is a style word: the file you download won't be 8K.`

---

## 7. Copy below the prompts

### H2 "Real Resolution: What Gemini and ChatGPT Give You"
Intro: `This is what "convert image to 4K resolution" really means in each tool. Checked on <date>.`

| Tool | Image sizes it outputs | Can it give true 4K? |
|---|---|---|
| Gemini app (free) | Around 1,024 px on the long side (standard image model) | No |
| Gemini with the Pro image model ("Nano Banana Pro") | 1K, 2K or 4K options, depending on plan and where you use it | Yes, where 4K output is offered |
| ChatGPT | 1024×1024, 1024×1536 or 1536×1024 | No. The largest side is 1,536 px. |

Under the table:
- `4K means about 3840×2160 pixels (8.3 million). A 1,536-pixel image has about a quarter of that width.`
- `If you need true 4K pixels for a print, use a dedicated upscaling app after the AI fix, and check faces again.`
- Sources: Google's Gemini image-generation docs and OpenAI's image-generation docs, `rel="nofollow noopener"`.

**Builder (Gate 3):**
- **Re-check every cell on the build day and again on the publish day.** Write the real date in the intro line.
- These values were correct when this spec was written (December 2026), but plans change.
- If a source no longer says it, **delete or correct the row**. Never guess.
- Don't name a specific upscaler app.

### H2 "How to Write Your Own 4K Photo Prompt"
`A good 4K photo prompt has 5 parts:`

| # | Part | Example |
|--:|---|---|
| 1 | Keep line | *Keep the same people, faces, expressions, pose, clothes and background…* |
| 2 | The problem | *This photo is blurry from a shaky hand.* |
| 3 | The fix | *Remove the motion blur and straighten doubled edges.* |
| 4 | What detail to rebuild | *eyes, hair strands, fabric* |
| 5 | Avoid line | *Avoid: changed faces, plastic skin, invented details…* |

Copy boxes (`CopyButton`) with the constants: **Keep line** (`LOCKE`), **Avoid line** (`NEGE`).

Line: `Naming the problem works better than "make it 4K". The AI knows what to fix.`

### H2 "How to Use a 4K Prompt in Gemini"
1. Open **gemini.google.com** or the Gemini app.
2. Tap **+** and upload the photo.
3. Paste the prompt and send it.
4. Download the result and compare the faces with your original.
5. If you have access to the Pro image model, choose the higher resolution option if it's offered.

Note line: `Gemini's image model is often called "Nano Banana". These photo enhance prompts for Gemini work with it.`

### H2 "Using These Prompts in ChatGPT"
> Every prompt here works in ChatGPT too. ChatGPT redraws the whole image rather than editing pixels, so faces and small details can shift more. Compare carefully. Its images are at most 1,536 pixels on the long side, so "4K" in a ChatGPT prompt means a sharper look, not a 4K file.

Line: `Good starting points for ChatGPT: #3, #6, #10, #13, #16 and #19.`
- The `#n` links go to the card anchors.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.**

### H2 "Looks Fake or Over-Sharpened? Fixes That Work"
| Problem | Reply with this |
|---|---|
| A face changed | `Keep every face exactly as in my original photo. Only improve sharpness and clarity.` |
| Skin looks plastic | `Keep real skin texture with pores. Remove the smoothing.` |
| White halos around edges | `Reduce the sharpening and remove the bright halos around edges.` |
| New objects or text appeared | `Remove anything that was not in my original photo.` |
| Colours look too strong | `Make the colours more natural and closer to my original.` |
| Old photo looks too modern | `Keep the old film look and grain. Only repair the damage.` |
| Night photo turned into day | `Keep it a night photo. Only reduce the grain.` |

### H2 "When Not to Use AI Enhancement"
- `Passport, visa and ID photos: many government photo rules don't allow photos changed by software. Use a real photo. See our passport size photo prompt guide for what AI can and can't do there.` (Link to `/passport-size-photo-prompt/` **only if it is live and indexable**; otherwise drop the last sentence.)
- `Evidence: insurance claims, police reports and legal documents need the original photo.`
- `News or public posts about real events: don't present an AI-restored image as the original.`
- `Old family photos: restore a copy and keep the original scan. Tell family members it's AI-restored.`

### H2 "Use Your Photos Safely"
- `Only upload photos you own or have permission to use.`
- `Don't upload children's photos to AI tools.`
- `Don't use enhancement to identify strangers in blurry photos.`
- Privacy links (Gemini Apps Privacy Hub, OpenAI privacy), `rel="nofollow noopener"`.

### FAQs (7)
1. **How do I make a 4K photo prompt?**
   Start with a line that keeps the people the same, then name the problem (blur, grain, fading), say what to fix, list the detail to rebuild (eyes, hair, fabric) and end with an avoid line. Naming the problem works better than just writing "make it 4K".
2. **How do I make my photos look 4K?**
   Use the prompt that matches your photo's problem on this page, upload the original file (not a screenshot), and fix one problem at a time. For a true 4K file, you also need a tool that outputs 4K or a separate upscaling app.
3. **Can ChatGPT create 4K images?**
   Not as a file. When we checked, ChatGPT's images were at most 1,536 pixels on the long side. A 4K prompt in ChatGPT makes a photo look sharper and cleaner, but the download isn't 4K.
4. **What is the best 4K prompt for Gemini AI?**
   The one that matches your problem. For a blurry selfie, use #1. For a dark photo, #6. For an old print, #8. For a quick try, #18 is one line. If your plan offers the Pro image model with a higher resolution option, choose it.
5. **Will a 4K photo prompt change my face?**
   It can, because the AI rebuilds detail it can't see. Every prompt here starts with a line that keeps faces the same, but always compare the result with your original, especially small faces in group photos.
6. **Is an 8K photo editing prompt better than 4K?**
   No. "8K" and "4K" in a prompt are style words for "very detailed". They don't change the pixel size of the file. Choose the prompt for your photo's problem instead.
7. **Can I use an AI-enhanced photo for a passport or ID?**
   Usually not. Many government photo rules don't allow photos changed by software. Use a real, unedited photo, taken in good light.

**Answer rule:** FAQ #3 and the resolution table must say the same thing after the builder's Gate 3 check.

### H2 "How We Made These Examples"
> We wrote every prompt on this page for this site. For each sample, we started with a photo of **fictional AI-generated people**, then **damaged it on purpose** (blur, noise, darkness, compression, or an old-print look) to make the "before". We ran the exact prompt shown on that damaged photo and show the AI's result as the "after". The images were made with <tool name(s)> in <month year>. The samples on this page are resized to 1080×1350 for speed: they are not 4K files.

### Related posts block
Only live, indexable posts:
- `passport-size-photo-prompt` (`16.`)
- background change prompts (`17.`), when live
- `ai-photo-prompts-for-men`

---

## 8. Images (summary)

- **20 split images + 1 hero.**
  - Each card: 1080×1350, a left/right split made by `scripts/make-before-after.mjs --layout=split`. Left = before, right = after.
- **Filenames:** `4k-photo-prompt-{id}.jpg`.
- **Alt text** (8–25 words, unique; says "before and after", never "4K"):
  - Pattern: `Before and after: {problem} on {who/what}, {fix result}`
  - Example: `Before and after: a blurry selfie of a young woman, made sharp with clear eyes and hair`
  - Example: `Before and after: a faded old family print, restored with natural colours and film grain kept`
- No text, labels or "Before/After" words inside the images.
- IPTC tag on every image. "AI-generated" badge on every card.

---

## 9. Policy checklist for THIS page

- [ ] Count = 20 = gallery items with images.
- [ ] **No claim that any image is 4K, 8K or HD.** "4K" appears only as a search term or prompt word.
- [ ] Every "after" is the real output of the exact prompt shown, run on the "before" shown. Never the clean original.
- [ ] Faces in every "after" match the clean source photo (identity check). No skin lightening.
- [ ] The resolution table has sources and a checked-on date (Gate 3).
- [ ] The colourise card and FAQ say the colours are guesses.
- [ ] "When not to use" covers passports/IDs, and the passport link is live or dropped.
- [ ] All people are fictional adults (25+). "Old photo" samples are AI-made, not real family photos.
- [ ] No upscaler app or product names. No claim words ("tested", "trending", "viral", "verified", "100%", "HD 4K").
- [ ] G5 shingle scan OK. G6: "4K photo prompt"/"4K prompt" in 3 of 15 H2s.
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to a noindex hub (`editing` is thin until 3 posts are live).

---

## 10. Refresh plan

- **Every 3 months, or when Google or OpenAI announce image changes:** re-check the resolution table, update the checked-on date, and log it in the CHANGELOG. This is a real content change, so `updatedDate` may change.
- **After 4–6 weeks:** read the Search Console queries.
  - If "old photo restore" queries grow, add 2 restore prompts with samples. A separate restore post could follow later.
  - If "8K" queries lead, keep the honest FAQ. Don't change the page to promise 8K.
- Regenerate only the samples that no longer match their prompts (Gate 2).
