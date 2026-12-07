# PAGE SPEC — Friends Prompts for Gemini (group A18)

> **For:** the coding agent (Antigravity / Claude Code / Codex). This file says **what** the page contains: every heading, every line of copy, all 30 prompts, the captions, the FAQs, the image briefs, and the SEO and policy rules.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`, `04_PUBLISH_GATE.md`, `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **A18** (7 keywords, topic volume 9,610)
>
> **Rule #1:** do not invent numbers, tests or claims.

---

## 0. Why this page is built this way (read once)

**A medium SERP. Searchers think in "how many friends, girls or boys", so the page is organised that way.**

**Difficulty:**
- SBMM "Moderate", KD 27, avg DR 65.2.
- 4 of 10 weak (Instagram, Pinterest, Reddit, anupsagar.co.in at DR 9 and 8 months).
- Verdict: **Medium–High**. #2–#4 are strong; #4–#7 is realistic.

**Demand (topic 9,610/mo India):**

| Keyword | Volume | Note |
|---|--:|---|
| friendship prompts | 3,600 | KD 30 |
| friends prompt for gemini (main) | 1,600 | KD 13 |
| friends prompt | 1,300 | Spike |
| best friend prompt / best friend prompt chatgpt | 1,000 each | |
| friendship prompt | 720 | Spike, peaks around Friendship Day (August) |
| friendship prompt for chatgpt | 390 | |

**SERP features:**
- AI Overview (cites media.io).
- **An image block on page 1**, so sample images and alts matter.
- PASF. No PAA beyond the keyword itself.

**PASF (all 10 are about group size and gender):**
- "**2** friends prompt for Gemini **girl** / **boy** / AI"
- "**3** friends prompt for Gemini girl / AI"
- "**4** friends prompt for Gemini girl / **boy**"
- "friends prompt for Gemini **boys**"
- "friends prompt for Gemini **Instagram**"

**What ranks:**

| # | Site | DR | What it has | Its weak spot |
|--:|---|--:|---|---|
| 2 | media.io | 75 | 25 prompts, a sample each, 2,919 words | Tool upsell; not organised by group size |
| 3 | entri.app | 53 | 40+ prompts, how-to section | **Text only, no samples** |
| 4 | lightxeditor.com | 60 | 30 Friendship Day prompts, Indian context, 5,913 words | Seasonal (Friendship Day) |
| 6 | anupsagar.co.in | 9 | — | 403 wall |
| 7 | seaart.ai | 71 | 36 prompts with samples, FAQ, "two friends" how-to, updated 3 Dec 2026 | Strong. Generic looks, no upload guidance per card |
| 8 | promptden.com | 27 | Thin tag page | 271 words |

**Our edge comes from 8 things:**
1. **Sections by group size and gender**, exactly as people search: 2 girls, 2 boys, a guy and a girl, 3 friends, 4+ friends, plus occasions.
2. **Upload guidance on every card:** a "2 photos" badge (separate selfies) or a "1 photo" badge (one group photo), with the matching lock line.
3. **A "just friends" avoid line** on duo prompts, so best-friend photos don't come out looking like couple photos. That's a common complaint and nobody handles it.
4. A sample image per card, with Indian friends and Indian settings: chai tapri, gully cricket, a highway dhaba, a hostel, sangeet, Holi, a college farewell.
5. **8 original captions** (4 English, 4 Hindi) for the Instagram post.
6. A **pose ideas** list that keeps group photos natural.
7. A **consent section**: ask your friends before uploading their faces. It's real-world advice no competitor gives.
8. Evergreen, not just Friendship Day. The occasions section covers it without making the page seasonal.

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Where it goes |
|---|---|--:|--:|---|
| **MAIN** | friends prompt for gemini | 1,600 | 13 | seoTitle, H1, first sentence, meta, H2 "3 Friends Prompts for Gemini", H2 "How to Use Friends Prompts in Gemini", FAQ #1 |
| Supporting | friendship prompts / friendship prompt | 3,600 / 720 | 21–30 | Intro, H2 "Friendship Day, Farewell & Festival Prompts", FAQ #7 |
| Supporting | friends prompt | 1,300 | 23 | H2 "How to Write Your Own Friends Prompt" |
| Supporting | best friend prompt | 1,000 | 18 | H2 "Best Friend Prompts for 2 Girls", subhead |
| Supporting | best friend prompt chatgpt / friendship prompt for chatgpt | 1,000 / 390 | 20 | H2 "Best Friend Prompts for ChatGPT", FAQ #4 |
| PASF | 2 / 3 / 4 friends · girl / boy | — | — | Section H2s and intros ("2 friends prompt for Gemini girl" in the girls' intro, "boys" in the boys' H2, etc.) |
| PASF | Instagram | — | — | Captions H2 "Captions for Your Friends Photo on Instagram" |

**Do NOT target:**
- "friendship prompts" in the **creative-writing** sense (story prompts about friendship). If Search Console shows that intent, don't chase it on this page.
- Couple, sibling or family keywords. Those have their own posts (`couple-photo-prompts`, `11.` brother-sister).

---

## 2. URL, meta, frontmatter

```yaml
title: "30 Friends Prompts for Gemini: Best Friend Photos for 2, 3 & 4"    # H1, 62 chars
seoTitle: "Friends Prompt for Gemini: 30 Best Friend Photo Prompts"      # <title>, 55 chars
subhead: "30 free prompts for 2 girls, 2 boys, a guy and a girl, 3 friends and big groups · a sample photo with each · upload separate selfies or one group photo"
aiNote: "All example photos on this page are AI-generated from fictional adults. No real person's photo was used."
faqTitle: "Friends Prompt FAQs"
description: "Copy 30 friends prompts for Gemini & ChatGPT: best friend photos for 2 girls, 2 boys, 3 or 4 friends, college, trips and Holi. Samples and captions included."
slug: "friends-prompts"                # URL: https://photopromptideas.com/friends-prompts/
type: "prompts"
pillar: "ai-photo-prompts"
category: "friends"                    # NEW category; see execution Phase 2.1
occasions: []
countries: ["in", "global"]
keywordIds: ["A18"]
mainKeyword: "friends prompt for gemini"
supportingKeywords:
  - "friendship prompts"
  - "best friend prompt"
  - "best friend prompt chatgpt"
  - "friends prompt"
  - "friendship prompt for chatgpt"
hasDevanagari: true
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"
hero:
  src: "./friends-prompt-hero.jpg"
  alt: "Three AI photos of friends: two women on a rooftop at golden hour, two men playing gully cricket, a group jumping on a beach"
ogImage: "./friends-prompt-hero.jpg"
featured: false
trending: false
draft: true
```

**Notes:**
- `description` = 157 characters. Re-count if edited (120–160).
- **Count rule:** "30" appears only if 30 prompts with accepted images are published.
- `occasions: []`: don't tag Friendship Day as an occasion. The occasion hub would be thin and noindex, and the page is evergreen.

**Hero:** `friends-prompt-hero.jpg`, 1200×630, a triptych of the accepted #1, #8 and #25 (three 396×630 panels, 6 px gaps). No text.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~120 words)
Quick start (3 steps) + tip line
KeyTakeaways: "Two Photos or One Group Photo? Read This First"         (H2)
Photo checklist "Which photos work best?"
Jump-to chips
[Ad 1]
H2 Best Friend Prompts for 2 Girls (6)                        section: two-girls
H2 For 2 Boys: Road Trips, Cricket & Game Nights (6)          section: two-boys
[Ad 2]
H2 Guy & Girl Best Friends (Strictly Friends) (3)             section: mixed
H2 3 Friends Prompts for Gemini (5)                           section: three
H2 4 or More Friends: Group Photo Prompts (5)                 section: group
[Ad 3]
H2 Friendship Day, Farewell & Festival Prompts (5)            section: occasions
H2 Pose Ideas That Keep Friend Photos Natural
H2 Captions for Your Friends Photo on Instagram (WishList: 4 en + 4 hi)
H2 How to Write Your Own Friends Prompt (formula + copy boxes)
[Ad 4]
H2 How to Use Friends Prompts in Gemini (steps)
H2 Best Friend Prompts for ChatGPT
H2 Faces Swapped or Someone Missing? Fixes That Work (table)
H2 Ask Your Friends Before You Upload
H2 How We Made These Examples
FAQ (title "Friends Prompt FAQs")
Author box · Share bar · Related posts
```

**G6:** 16 H2s.
- "friends prompt(s)" is in 3: three, how-to-write, Gemini.
- "best friend prompt(s)" is in 2: girls, ChatGPT.
- That's 5 of 16 (31%). Don't add more.

---

## 4. Copy above the prompts

### Intro (~120 words)
> These **friends prompts for Gemini** turn your photos into best-friend pictures you'd actually post. There are 30, sorted the way you'd look for them: 2 girls, 2 boys, a guy and a girl who are just friends, 3 friends, and groups of 4 or more, plus friendship prompts for Friendship Day, college farewells, Holi and birthdays. Each card tells you what to upload: **two separate photos** (one of each friend) or **one group photo**. Every prompt keeps each friend's face in the right place, and the duo prompts tell the AI to keep it friendly, not romantic. Each card has a sample photo made with that prompt. Copy, upload, paste and share.

### Quick start (`HowToSteps`, tool="both", title "Quick start")
1. **Check the badge.** "2 photos" means one clear photo of each friend. "1 photo" means one photo with everyone in it.
2. **Upload in order.** For two photos, the first image becomes the friend on the left.
3. **Paste and send.** Check everyone's face, then share.

Tip line: `Tip: photos taken in similar light (both daylight or both indoors) blend best.`

### KeyTakeaways (title "Two Photos or One Group Photo? Read This First")
- **2 friends:** upload two separate, clear photos. Image 1 = left, image 2 = right.
- **3 or more friends:** upload one group photo where every face is visible and roughly the same size.
- **Just friends, not a couple:** the duo prompts include an avoid line for romantic poses.
- **Same light helps:** similar light in all photos makes the result look like one real photo.

Line: `Every card shows a "2 photos" or "1 photo" badge.`

### Photo checklist (`Checklist`, title "Which photos work best?")
- Each face is sharp, front-facing or slightly turned, with no sunglasses.
- For separate photos: similar framing (both head-and-shoulders or both half-body).
- For a group photo: nobody hidden behind someone else, and nobody at the very edge.
- No caps or masks covering the face.
- **Everyone in the photo is an adult and has agreed** to the photo being used.

### Jump-to chips (`ChipNav`)
`2 Girls · 2 Boys · Guy & Girl · 3 Friends · 4+ Friends · Occasions · Poses · Captions · Write Your Own · Fixes · FAQ`

---

## 5. Shared prompt text (EXPAND these tokens when writing frontmatter)

| Token | Expand to (exactly) | Words | Used on |
|---|---|--:|---|
| `[LOCK2P]` | `Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly.` | 18 | 2-photo cards |
| `[NEGNR]` | `Avoid: romantic or couple poses, changed or swapped faces, lighter skin, extra people, extra fingers, plastic skin, text.` | 18 | 2-photo cards |
| `[LOCKG]` | `Keep every person's face, age, skin tone and place exactly as in my group photo.` | 15 | 1-photo cards |
| `[NEGG]` | `Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.` | 16 | 1-photo cards |

- These are shared with the aesthetic (`10.`), sibling (`11.`) and oil (`15.`) posts. Don't change the wording.
- **G5 rule:** the first 8 words after a lock and the last 8 words before "Aspect ratio" must not repeat in more than 3 prompts. The prompts below follow it.

---

## 6. The 30 prompts

**Card format:**
- `title`, `id`, `section`
- `uploads`: 2 or 1, as marked
- `aspect`
- `model`: the real tool used
- `spec`: **who · setting · light**
- `prompt` (expanded)
- `tip`: starts with "Best for:"
- `src`, `alt`

---

### 6.1 `two-girls`: H2 "Best Friend Prompts for 2 Girls"
Intro: `The 2 friends prompt for Gemini girl searches ask for most: rooftops, chai, weddings, beaches and sleepovers. Upload one photo of each of you.`

**1. Matching Outfits on a City Rooftop**: `girls-matching-rooftop` · uploads 2 · 4:5 · gemini
Spec: `2 girls · rooftop at golden hour · warm sunlight`
> [LOCK2P] Two best friends in matching white shirts and blue jeans sit side by side on a rooftop ledge with a safe railing at golden hour, laughing at a shared joke, heads tilted towards each other. City skyline softly blurred behind, warm sunlight, candid 35mm look. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: an Instagram post with your best friend.`

**2. Chai Tapri on a Rainy Evening**: `girls-chai-tapri-rain` · uploads 2 · 4:5 · gemini
Spec: `2 girls · roadside chai stall in the monsoon · warm bulb light`
> [LOCK2P] Two friends in cotton kurtis stand at a roadside chai stall holding small glasses of cutting chai, one mid-story with her hands moving, the other laughing. Monsoon evening, wet road reflections, a warm bulb over the stall. Natural street-photo look, no readable signs. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: monsoon posts.`

**3. Wedding-Guest Sarees, Arm in Arm**: `girls-wedding-guest-sarees` · uploads 2 · 4:5 · gemini
Spec: `2 girls · decorated wedding venue · warm evening light`
> [LOCK2P] Two friends dressed as wedding guests in coordinated sarees, one emerald and one magenta, pose arm in arm at a decorated venue with marigold strings and soft fairy lights. Elegant smiles, warm evening light, sharp detail in the sarees and jewellery. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a cousin's or friend's wedding. Change the colours to your real sarees.`

**4. Photo-Booth Strip**: `girls-photo-booth-strip` · uploads 2 · 9:16 · chatgpt
Spec: `2 girls · four-frame booth strip · flash, red curtain`
> [LOCK2P] Create a vertical photo-booth strip with four frames of the two of us: silly faces, laughing, a peace-sign pose and a side hug. Same outfits in every frame, flash lighting, a plain red curtain behind, thin white borders between frames. Aspect ratio 9:16. [NEGNR]

Tip: `Best for: an Instagram story.`

**5. Barefoot Beach Walk in Goa**: `girls-goa-beach-walk` · uploads 2 · 4:5 · gemini
Spec: `2 girls · Goa beach at sunset · soft orange light`
> [LOCK2P] Two friends in flowy summer dresses walk barefoot along a Goa beach at sunset, holding their sandals, one looking back at the camera with a big smile. Soft orange sky, gentle waves, long shadows on wet sand, a carefree holiday mood. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: girls' trip memories.`

**6. Cosy Sleepover with Fairy Lights**: `girls-sleepover-fairy-lights` · uploads 2 · 4:5 · chatgpt
Spec: `2 girls · bed with cushions · warm fairy lights`
> [LOCK2P] Two friends in comfy pyjamas sit cross-legged on a bed surrounded by cushions and warm fairy lights, sharing a bowl of popcorn and laughing at a laptop screen we can't see. Soft warm indoor light and a cosy candid mood. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a soft, fun post.`

---

### 6.2 `two-boys`: H2 "For 2 Boys: Road Trips, Cricket & Game Nights"
Intro: `Friends prompts for Gemini boys: dhabas, gully cricket, street style and summits. Upload one photo of each of you.`

**7. Road-Trip Stop at a Dhaba**: `boys-dhaba-road-trip` · uploads 2 · 4:5 · gemini
Spec: `2 boys · highway dhaba · afternoon sun`
> [LOCK2P] Two friends sit on a charpai outside a highway dhaba with steel glasses of lassi, a dusty car parked behind them, both laughing loudly. Afternoon sun, rustic colours and a candid road-trip mood. No readable signs. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: road-trip posts.`

**8. Gully Cricket**: `boys-gully-cricket` · uploads 2 · 4:5 · gemini
Spec: `2 boys · narrow lane · late-afternoon light`
> [LOCK2P] Two friends play gully cricket in a narrow lane, one batting as a taped tennis ball flies, the other mid-celebration with arms raised. Old houses on both sides, late-afternoon light, motion and energy, real-photo look. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: cricket fans, and the hero image of your friendship.`

**9. Back to Back in All-Black Streetwear**: `boys-back-to-back-streetwear` · uploads 2 · 4:5 · chatgpt
Spec: `2 boys · empty street at night · teal-orange grade`
> [LOCK2P] Two friends in all-black streetwear stand back to back on an empty city street at night, arms crossed, cool serious expressions. Wet road reflecting the streetlights, a cinematic teal-orange grade and a low camera angle. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: an attitude-style DP for both of you.`

**10. Game Night on the Sofa**: `boys-game-night-sofa` · uploads 2 · 4:5 · gemini
Spec: `2 boys · living room · blue screen glow`
> [LOCK2P] Two friends sit on a sofa with game controllers, one leaning in with focus, the other throwing his head back in laughter after winning. The room glows blue from a screen we can't see, snacks on the table, candid fun. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: gamers.`

**11. College Canteen Samosa Break**: `boys-college-canteen` · uploads 2 · 4:5 · gemini
Spec: `2 boys · busy college canteen · warm window light`
> [LOCK2P] Two friends sit across a small canteen table with textbooks pushed aside, sharing samosas and chai, one pointing at the other while telling a story. A busy college canteen softly blurred behind, warm daylight from big windows. No readable posters. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: college memories.`

**12. Trek Summit at Sunrise**: `boys-trek-summit-sunrise` · uploads 2 · 4:5 · chatgpt
Spec: `2 boys · mountain summit · golden sunrise`
> [LOCK2P] Two friends with backpacks stand on a mountain summit at sunrise, arms raised in celebration, clouds spread out below them. Golden light on their faces, cold clear air, trekking clothes and an epic wide view. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: trekking buddies.`

---

### 6.3 `mixed`: H2 "Guy & Girl Best Friends (Strictly Friends)"
Intro: `For a guy and a girl who are just friends. These prompts use friendly poses and an avoid line for romantic ones.`

**13. Bookstore Best Friends**: `mixed-bookstore-friends` · uploads 2 · 4:5 · gemini
Spec: `Guy and girl · bookstore aisle · warm shelf lights`
> [LOCK2P] Two best friends, a guy and a girl, browse a cosy bookstore aisle, one holding up a book and pulling a funny face while the other laughs, standing a natural distance apart. Playful, friendly energy, warm shelf lighting, no readable titles. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: friends who love books.`

**14. Office Work Buddies High-Five**: `mixed-office-high-five` · uploads 2 · 4:5 · gemini
Spec: `Two colleagues · bright office · daylight`
> [LOCK2P] Two colleagues who are best friends high-five across their desks in a bright modern office, coffee mugs and laptops around them, both laughing. Daylight from large windows, a clean candid workplace photo, no readable screens. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: a farewell post for a work friend.`

**15. Singing Along at a Concert**: `mixed-concert-singalong` · uploads 2 · 4:5 · chatgpt
Spec: `Guy and girl · outdoor concert crowd · stage lights`
> [LOCK2P] Two friends, a guy and a girl, sing along at an outdoor concert with their arms in the air and glow bands on their wrists, stage lights flaring behind them. Joyful and energetic, side by side with no hugging, night colours, slight motion blur in the crowd. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: concert memories.`

---

### 6.4 `three`: H2 "3 Friends Prompts for Gemini"
Intro: `Upload one photo of the three of you. Every face should be clear. These cover the 3 friends prompt for Gemini girl and boy searches.`

**16. Three Friends on a Colourful Staircase**: `three-friends-colour-staircase` · uploads 1 · 4:5 · gemini
Spec: `3 friends · painted outdoor steps · bright afternoon`
> [LOCKG] Recreate us as three friends sitting on different steps of a colourful outdoor staircase, each in a relaxed pose: one laughing, one looking at the camera, one looking away. Bright afternoon light, painted walls, a playful street-photo style. Aspect ratio 4:5. [NEGG]

Tip: `Best for: any three friends.`

**17. Three Girls Dancing at a Sangeet**: `three-girls-sangeet-dance` · uploads 1 · 4:5 · gemini
Spec: `3 girls · sangeet night · warm festive lights`
> [LOCKG] Turn our photo into a sangeet night picture: the three of us in coordinated pastel lehengas dancing together, dupattas flying, string lights and marigolds behind. Warm festive light, joyful candid movement. Aspect ratio 4:5. [NEGG]

Tip: `Best for: wedding season.`

**18. Three Boys in an Open Jeep**: `three-boys-desert-jeep` · uploads 1 · 4:5 · chatgpt
Spec: `3 boys · Rajasthan desert road · bright sun`
> [LOCKG] Show the three of us in an open-top jeep on a desert road in Rajasthan, one driving and two standing up holding the roll bar, shouting with joy. Golden sand dunes, bright sun and dust rising behind the wheels. Aspect ratio 4:5. [NEGG]

Tip: `Best for: trip planning posts.`

**19. Instant-Photo Pinned to a Cork Board**: `three-friends-instant-photo` · uploads 1 · 1:1 · gemini
Spec: `3 friends · vintage instant photo · soft flash`
> [LOCKG] Make a vintage instant photo of the three of us squeezed together making funny faces, with a plain white instant-film border, slightly faded colours and soft flash, pinned to a cork board among a few other blurred photos. Aspect ratio 1:1. [NEGG]

Tip: `Best for: a nostalgic post. The border stays blank; add your caption in the app.`

**20. Hostel Room at Midnight**: `three-friends-hostel-bunks` · uploads 1 · 4:5 · gemini
Spec: `3 friends · hostel bunk beds · single desk lamp`
> [LOCKG] Recreate us as three hostel roommates on bunk beds late at night, one on the top bunk leaning over the edge, two below laughing, a single desk lamp glowing. Messy, warm, nostalgic college mood. Aspect ratio 4:5. [NEGG]

Tip: `Best for: hostel friends.`

---

### 6.5 `group`: H2 "4 or More Friends: Group Photo Prompts"
Intro: `For the 4 friends prompt for Gemini girl and boy searches, and bigger groups. Use one group photo where nobody is hidden.`

**21. Lake Jetty at Sunset**: `group-lake-jetty-sunset` · uploads 1 · 4:5 · gemini
Spec: `4+ friends · wooden jetty · sunset reflections`
> [LOCKG] Show all of us sitting in a row at the end of a wooden lake jetty, legs dangling over the water, seen from the side so every face is visible as we turn to laugh at each other. Mountains and the sunset reflected in the lake. Aspect ratio 4:5. [NEGG]

Tip: `Best for: a calm group memory.`

**22. Group Selfie at a Hill-Station Viewpoint**: `group-hill-station-selfie` · uploads 1 · 4:5 · gemini
Spec: `4+ friends · misty viewpoint · soft cool light`
> [LOCKG] Turn our photo into a wide group selfie at a misty hill-station viewpoint, one friend holding the phone at arm's length and everyone squeezed into the frame with big smiles. Pine trees and clouds behind, soft cool light. Aspect ratio 4:5. [NEGG]

Tip: `Best for: Manali, Ooty or Darjeeling trip posts.`

**23. Squad Film-Poster Line-Up**: `group-film-poster-lineup` · uploads 1 · 4:5 · chatgpt
Spec: `4+ friends · V-formation · dramatic backlight, smoke`
> [LOCKG] Make us look like the cast of an action-adventure film poster: all of us in a confident V-formation with the middle friend slightly forward, dramatic backlight and drifting smoke, a teal and orange colour grade. No title or text anywhere. Aspect ratio 4:5. [NEGG]

Tip: `Best for: a squad DP.`

**24. Picnic with Steel Tiffins**: `group-park-picnic-tiffins` · uploads 1 · 4:5 · gemini
Spec: `4+ friends · park picnic blanket · dappled sun`
> [LOCKG] Recreate our group having a picnic on a checked blanket in a green park, sharing food from steel tiffins, one friend playing a guitar and everyone mid-laugh. Dappled afternoon sunlight, a relaxed weekend mood. Aspect ratio 4:5. [NEGG]

Tip: `Best for: weekend plans.`

**25. Jumping Together on the Beach**: `group-beach-jump` · uploads 1 · 4:5 · gemini
Spec: `4+ friends · beach at sunset · freeze-frame`
> [LOCKG] Show all of us jumping high together on a beach at sunset, arms up, caught at the top of the jump with every face clear. Orange sky, wet sand reflections, sharp freeze-frame action. Aspect ratio 4:5. [NEGG]

Tip: `Best for: the group trip cover photo.`

---

### 6.6 `occasions`: H2 "Friendship Day, Farewell & Festival Prompts"
Intro: `Friendship prompts for the days you'll actually post: Friendship Day (first Sunday of August in India), farewells, Holi, birthdays and New Year.`

**26. Tying Friendship Bands**: `friendship-day-bands` · uploads 2 · 4:5 · gemini
Spec: `2 friends · college steps · soft morning light`
> [LOCK2P] Two friends tie colourful friendship bands on each other's wrists on Friendship Day, sitting on college steps, both smiling down at the bands. Soft morning light, bright cotton clothes, a warm and simple moment. Aspect ratio 4:5. [NEGNR]

Tip: `Best for: Friendship Day.`

**27. College Farewell on the Lawn**: `college-farewell-lawn` · uploads 1 · 4:5 · gemini
Spec: `Group · college lawn · evening light`
> [LOCKG] Turn our photo into a college farewell picture: the girls in sarees and the boys in suits or kurtas, standing together on the college lawn with arms around each other's shoulders. Evening light, a decorated stage softly blurred behind, happy emotional smiles. Aspect ratio 4:5. [NEGG]

Tip: `Best for: farewell day. Change the outfits to what your group wore.`

**28. Holi with Friends**: `holi-with-friends` · uploads 1 · 4:5 · gemini
Spec: `Group · colour powder cloud · bright sunlight`
> [LOCKG] Show our group playing Holi in white clothes covered in pink, green and yellow colour powder, a cloud of gulal in the air, everyone laughing. Bright sunlight, vivid colours, every face still clearly recognisable. Aspect ratio 4:5. [NEGG]

Tip: `Best for: Holi posts.`

**29. Birthday Surprise in the Dark**: `birthday-surprise-candles` · uploads 1 · 4:5 · chatgpt
Spec: `Group · dark room · candlelight`
> [LOCKG] Recreate us surprising one friend with a birthday cake full of lit candles in a dark room, the birthday friend's face glowing in shock and joy while the rest cheer around. Warm candlelight, a candid party moment, no writing on the cake. Aspect ratio 4:5. [NEGG]

Tip: `Best for: a friend's birthday post.`

**30. New Year's Eve Sparklers**: `new-year-sparklers-rooftop` · uploads 1 · 4:5 · gemini
Spec: `Group · rooftop at night · sparkler glow`
> [LOCKG] Show our group on a rooftop on New Year's Eve holding sparklers, fireworks bursting far away in the night sky, everyone cheering. Warm sparkler glow on our faces and festive night colours. Aspect ratio 4:5. [NEGG]

Tip: `Best for: New Year posts.`

---

## 7. Copy below the prompts

### H2 "Pose Ideas That Keep Friend Photos Natural"
Add any of these to a prompt:
- `walking side by side, mid-laugh`
- `sitting on steps at different heights`
- `back to back with arms crossed`
- `one friend telling a story, the others laughing`
- `everyone looking at one phone`
- `a group huddle seen from above`
- `jumping together, caught mid-air`
- `sharing food at a small table`

For duos, avoid writing: `holding hands`, `forehead touch`, `gazing at each other`, `back hug`. These make friends look like a couple.

### H2 "Captions for Your Friends Photo on Instagram"
Intro: `Original captions written for this page. Tap to copy.`

```
<WishList idPrefix="friends-caption" groups={[
  { title: 'English', lang: 'en', items: [...4] },
  { title: 'Hindi', lang: 'hi', items: [...4] },
]} />
```

English:
1. `Same jokes, ten years later, still funny.`
2. `Proof that growing up was optional for us.`
3. `Friends who became my favourite people.`
4. `Our unplanned plans are always the best plans.`

Hindi:
1. `दोस्ती में हिसाब नहीं, बस यादें होती हैं।`
2. `हर पागलपन में साथ, यही है हमारी दोस्ती।`
3. `चाय, बातें और तुम लोग, बस इतना काफ़ी है।`
4. `यार साथ हों तो हर सफ़र आसान लगता है।`

**Builder:**
- Search the whole site for each line (including the sibling post's captions) and replace any line that already exists (W3).
- The Hindi lines need a fluent proofread before approval.

### H2 "How to Write Your Own Friends Prompt"
`A friends prompt has 6 parts:`

| # | Part | Example |
|--:|---|---|
| 1 | Face lock | *Image 1 is the left person, image 2 the right…* or *Keep every person's face… as in my group photo.* |
| 2 | Who | *two best friends*, *the three of us* |
| 3 | What you're doing | *sharing chai at a roadside stall* |
| 4 | Where and when | *monsoon evening, wet road* |
| 5 | Light and look | *warm bulb light, candid street-photo look* |
| 6 | Avoid line | *Avoid: romantic or couple poses, changed or swapped faces…* |

Copy boxes (`CopyButton`) with the constants: **2-photo lock** (`LOCK2P`), **Group photo lock** (`LOCKG`), **Just-friends avoid line** (`NEGNR`), **Group avoid line** (`NEGG`).

### H2 "How to Use Friends Prompts in Gemini"
1. Open **gemini.google.com** or the Gemini app.
2. Tap **+** and upload the photos. For 2 friends: your friend on the left first, then the friend on the right. For groups: one group photo.
3. Paste the prompt and send it.
4. Check every face, and that nobody swapped places.
5. If someone looks different, reply with a fix from the table.

Note line: `Gemini's image model is often called "Nano Banana". Every friends prompt for Gemini here works with it.`

### H2 "Best Friend Prompts for ChatGPT"
> Every prompt on this page also works as a best friend prompt in ChatGPT. Upload the photos the same way and paste the prompt. ChatGPT may change faces a little more, especially in groups, so check each friend. Free accounts have a daily image limit.

Line: `Good starting points for ChatGPT: #4, #6, #9, #12, #15, #18, #23 and #29.`
- The `#n` links go to the card anchors.
- **After the images are made, this list must equal the cards whose `model` is `chatgpt`.**

### H2 "Faces Swapped or Someone Missing? Fixes That Work"
| Problem | Reply with this |
|---|---|
| Two friends swapped places | `Put the person from image 1 on the left and image 2 on the right.` |
| A face changed | `Keep every face exactly as in my photos.` |
| Someone is missing from the group | `Include every person from my group photo, in the same order.` |
| An extra person appeared | `Remove the extra person. Only the people from my photo.` |
| It looks like a couple photo | `Make it a friendly photo: stand side by side, no romantic pose.` |
| Faces look blended together | `Keep each person's face separate and exactly like their own photo.` |
| Text appeared on a cake or sign | `Remove all text and letters.` |

### H2 "Ask Your Friends Before You Upload"
- `Ask each friend before you upload their photo to an AI tool, and before you post the result.`
- `Don't upload photos of children, even in a group.`
- `Don't make a photo of friends doing something they didn't do, to embarrass them.`
- `If a friend asks you to take a picture down, take it down.`
- Privacy links (Gemini Apps Privacy Hub, OpenAI privacy), `rel="nofollow noopener"`.

### FAQs (7)
1. **What is a good friends prompt for Gemini?**
   A good one says what to upload, keeps every face in its place, and describes what you're doing, where and in what light. For 2 friends, start with "Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly." For groups, use one group photo and "Keep every person's face, age, skin tone and place exactly as in my group photo."
2. **How do I make a photo of 2 friends from separate photos?**
   Upload two clear photos, the left friend first, then paste any "2 photos" prompt from this page. The first line tells the AI which photo is which person. Photos in similar light blend best.
3. **Can I make a photo of 3 or 4 friends?**
   Yes. Upload one group photo where every face is visible, then use the 3-friend or group prompts. If you only have separate photos and your app lets you upload more than two, add a line like "Image 3 is the person in the middle" and check the faces carefully.
4. **Do these work as best friend prompts in ChatGPT?**
   Yes. Upload the same photos in ChatGPT and paste the prompt. Check every face afterwards: ChatGPT may change faces a little more than Gemini, especially in group photos.
5. **How do I stop the AI making two friends look like a couple?**
   Use the duo prompts on this page. Their last line says "Avoid: romantic or couple poses". Also avoid words like holding hands or back hug. If it still looks romantic, reply "Make it a friendly photo: stand side by side, no romantic pose."
6. **Do I need my friends' permission?**
   Yes. Ask each friend before uploading their photo to an AI tool and before posting the result. It's their face.
7. **Are these friendship prompts free?**
   Yes, every prompt and caption on this page is free to copy. Gemini and ChatGPT both let you make some images for free, with daily limits that can change.

### H2 "How We Made These Examples"
> We wrote every prompt and caption on this page for this site. Each example was made with AI using the exact prompt shown under it, starting from photos of **fictional AI-generated adults**: separate photos for the 2-friend cards, and one group photo for the others. No real person's photo was used. The images were made with <tool name(s)> in <month year>. Results change from run to run, so yours will look different, but the scene and light should match the card.

### Related posts block
Only live, indexable posts:
- `couple-photo-prompts`
- `brother-sister-prompts` (`11.`), when live
- `aesthetic-photo-prompts` (`10.`), when live

---

## 8. Images (summary)

- **30 gallery images + 1 hero.**
  - Sizes: 4:5 = 1080×1350; #4 9:16 = 1080×1920; #19 1:1 = 1080×1080.
- **Filenames:** `friends-prompt-{id}.jpg`.
- **Alt text** (8–25 words, unique):
  - Pattern: `{how many} friends {doing what} {where}, {light}`
  - Example: `Two women friends in matching white shirts laughing on a rooftop ledge at golden hour`
  - Example: `Group of friends jumping together on a beach at sunset, caught mid-air`
- No text in any image (cake, signs, posters, instant-film border).
- IPTC tag on every image. "AI-generated" badge on every card.

---

## 9. Policy checklist for THIS page

- [ ] Count = 30 = gallery items with images.
- [ ] Every sample was made with the exact prompt shown, from fictional adult stand-ins (25+). **No minors** in any group.
- [ ] Faces match their stand-ins and stay in the right positions. No skin lightening.
- [ ] **Duo cards read as friends, not couples** (check the pose list's "avoid" items).
- [ ] No body-shaming, mocking or embarrassing scenes.
- [ ] Captions are original (site-wide search done); Hindi proofread before approval.
- [ ] Consent section present.
- [ ] No claim words ("trending", "viral", "most copied", "tested", "100%").
- [ ] G5 shingle scan OK. G6: 5 of 16 H2s carry keyword phrases.
- [ ] FAQ schema = visible FAQs (7). No HowTo, Review or AggregateRating markup.
- [ ] No body link to the new `friends` hub (thin, noindex).

---

## 10. Refresh plan

- **Mid-July (before Friendship Day, first Sunday of August):** re-check the occasions section and add 2 Friendship Day prompts with samples if Search Console shows the queries. Log it.
- **After 4–6 weeks:** if "4 friends girl" or "boys" queries lead, add 2 cards to that section.
- If "friendship prompts" impressions come from writing-prompt searches, don't change this page to chase them.
- Regenerate only the samples that no longer match their prompts (Gate 2).
- Log every change in `CHANGELOG.md`.
