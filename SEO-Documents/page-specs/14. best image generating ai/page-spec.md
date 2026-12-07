# PAGE SPEC — Best Free AI Image Generators for Your Own Photos (group G1)

> ## ⛔ STATUS: HOLD
> Don't publish this page until **all three** are true:
> 1. **A real hands-on test session** (§5) has been run by a named person (Kishan or the author), with saved evidence: the raw outputs, dated screenshots and notes.
> 2. **Kishan has read the finished page on his phone** (Gate 3, new page type).
> 3. **At least 6 prompt posts are live and indexable.** This guide is an internal-link hub for them; without them it has nothing to point to.
>
> Building the page skeleton as a draft is fine. **Writing results, rankings or "we compared" claims before the test is forbidden** (`01_NEVER_DO.md` C1: no fake tests).

> **For:** the coding agent (Antigravity / Claude Code / Codex) and Kishan. This file says **what** the page contains, how the test must be run, and which parts may only be written after the test.
> **How to build it:** follow `execution.md` in this folder.
> **Read first:**
> - `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md` (C1, C2), `02_MUST_DO.md`, `04_PUBLISH_GATE.md` (**Gate 1 + Gate 3**), `05_IMAGES_AND_AI_RULES.md`
> - `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
>
> **Research:**
> - `competitor-analysis.md` (this folder): live Google India SERP + SBMM, 6 Dec 2026
> - `india-target-keywords.csv`: group **G1** (3 keywords, topic volume 9,600)

---

## 0. Why this page is built this way (read once)

**The head term is out of reach for now. The page exists to answer the long tail honestly and to send readers to our prompt posts.**

**Difficulty (the hardest of all ten):**
- SBMM KD **54** ("Hard"), competition "Very Hard", CPC $3.01.
- **Avg DR 81.4**; only 1 of 10 is weak (Reddit).
- Page 1: Zapier (DR 92, 4,745-word review of 6 tools), the tools' own pages (Leonardo, Gemini, Canva, DeepAI, Higgsfield, Arena, Ideogram) and one blog (christytuckerlearning.com, DR 44).
- Verdict: **Low** for the head term.
- Semrush KD 11 is misleading here: the SERP is full of DR 80+ product pages.

**Demand:**

| Keyword | Volume | Note |
|---|--:|---|
| best image generating ai (main) | 3,600 | Commercial |
| ai image generator from text free | 3,600 | KD 10, Informational |
| best ai tool for image generation | 2,400 | Commercial |

**PASF:**
- "**Which AI is best for image generation for free**"
- "Best AI image generator for **realistic photos**"
- "AI image generator **from image**"
- "**Best AI for image editing**"
- "best image generating AI **free**"
- "… **Reddit**"
- "**… with no restrictions**" — **excluded** (NSFW intent)

**What nobody on page 1 does:**
- compare tools on **editing your own photo**, the job our readers actually do;
- test **Indian faces, skin tones, sarees, festivals and Hindi text**;
- show the same inputs run through every tool, side by side.

Zapier reviews generic text-to-image; the rest are single-tool landing pages.

**So our page is narrower and more useful:**
- **"Best free AI image generators for your own photos"**: 5 or 6 tools, the **same 5 tests**, the same fictional stand-in photos, the same day.
- Results shown as images and a plain table, with no star ratings, scores or "winner" badges.
- Each tool's free access and limits, **as checked on a stated date**, with links to the tools' own pages.
- Then links to our prompt posts for each job (couple, men, saree, background, 4K, friends…).

**Realistic goals:**
- Rank for long-tail questions ("which AI is best for image generation for free", "best AI for image editing", "AI image generator from image").
- Earn AI Overview citations for the "free / for your own photo" angle.
- Strengthen internal links.
- **Don't expect page 1 for "best image generating ai" in the first months.**

---

## 1. Keyword map

| Role | Keyword | Vol | Where it goes |
|---|---|--:|---|
| **MAIN** | best image generating ai | 3,600 | seoTitle, H1 (as "Best Image Generating AI"), first sentence, meta, FAQ #1 |
| Supporting | ai image generator from text free | 3,600 | H2 "Free Text-to-Image: What Each Tool Gives You", FAQ #2 |
| Supporting | best ai tool for image generation | 2,400 | Intro, quick-answer box |
| PASF | which AI is best for image generation for free | — | Quick-answer box heading + FAQ #1 |
| PASF | best AI image generator for realistic photos | — | H2 "Test 1: Keeping Your Face in a Realistic Photo" |
| PASF | AI image generator from image / best AI for image editing | — | H2 "Test 2: Changing the Background of Your Photo", FAQ #3 |

**Do NOT target:**
- "**no restrictions**" (NSFW/unsafe intent). **Never** describe which tool has the fewest safety filters.
- "Reddit".
- Video generators.
- Paid-only pro tools as "best free".

---

## 2. URL, meta, frontmatter

```yaml
title: "Best Image Generating AI for Your Own Photos: 6 Free Tools Compared"   # H1, 67 chars (final wording after the test)
seoTitle: "Best Image Generating AI: 6 Free Tools Compared on Photos"             # <title>, 57 chars
subhead: "The same 5 tests on Gemini, ChatGPT, Meta AI, Copilot, Canva and Leonardo · face keeping, background change, Indian scenes, two people and Hindi text · checked on <date>"
aiNote: "All test images were made from fictional AI-generated people. No real person's photo was uploaded to any tool."
faqTitle: "Best AI Image Generator FAQs"
description: "Which AI is best for image generation for free? We ran the same 5 photo tests on 6 free tools: face keeping, background change, Indian scenes and Hindi text."
slug: "best-ai-image-generators"       # URL: https://photopromptideas.com/best-ai-image-generators/
type: "guide"
pillar: "photo-guides"
category: "ai-tools"                   # NEW category; see execution Phase 2.1
occasions: []
countries: ["in", "global"]
keywordIds: ["G1"]
mainKeyword: "best image generating ai"
supportingKeywords:
  - "ai image generator from text free"
  - "best ai tool for image generation"
  - "which ai is best for image generation for free"
  - "best ai for image editing"
publishDate: <the real date it goes live>
author: "karan-kumar-yadav"            # must be the person who ran (or supervised) the test; see §5
hero:
  src: "./best-ai-image-generators-hero.jpg"
  alt: "<written after the test: describes the comparison grid of one test across the tools>"
ogImage: "./best-ai-image-generators-hero.jpg"
featured: false
trending: false
draft: true
```

**Rules:**
- **The tool count (6) and the tool names are final only after the test.** If a tool can't be tested on the test day (no free access, not available in India, login problems), drop it and change "6" everywhere.
- "Compared" / "we ran" may appear only because the test really happened (§5). **Never "tested by experts", "reviewed", "rated", "winner".**
- `description` = 157 characters. Re-count after editing (120–160).
- **No year in the title.** The checked-on date in the subhead and the tables carries freshness honestly.

---

## 3. Page layout, top to bottom

```
Breadcrumb (as rendered; see execution Phase 0)
H1 + subhead + LastUpdated + byline + aiNote
Intro (~120 words)
Quick-answer box: "Which AI Is Best for Image Generation for Free?"     (KeyTakeaways, H2)
H2 The 6 Tools at a Glance (table: free access, photo upload, login, output size, checked-on date)
H2 How We Ran the Tests (the protocol, short)
H2 Test 1: Keeping Your Face in a Realistic Photo (grid image + notes per tool)
H2 Test 2: Changing the Background of Your Photo
H2 Test 3: An Indian Festival Scene from Text Only
H2 Test 4: Two People from Two Photos
H2 Test 5: Hindi Text in an Image
[Ad 1]
H2 Free Text-to-Image: What Each Tool Gives You (limits table + sources)
H2 Which Tool for Which Job? (job → tool → our prompt post)
H2 Tips That Work in Every Tool
H2 Privacy: What Happens to Your Photo
H2 What We Didn't Test
H2 How We Made This Guide
FAQ (title "Best AI Image Generator FAQs")
Author box · Share bar · Related posts
```

**G6:** 15 H2s (incl. the KeyTakeaways). "best … AI" appears only in the quick-answer box. Don't repeat the main phrase in other H2s.

---

## 4. Copy (written now vs. written after the test)

**Legend:**
- ✅ = write now.
- 🧪 = **write only from the test evidence**, after §5. Until then, keep the placeholder text, and keep the page `draft: true`.

### Intro (✅, adjust the tool count after the test)
> Looking for the **best image generating AI** that's free? Most "best AI" lists test text-to-image art. This guide answers a different question: **which free tool is best for your own photos?** Can it keep your face the same, change the background, make an Indian festival scene, put two people together, and write Hindi? We ran the same 5 tests on 6 free tools (Gemini, ChatGPT, Meta AI, Copilot, Canva and Leonardo), on the same day, with the same fictional photos. Below are the real results, what each tool gives you for free right now, and which of our prompt pages to use for each job.

### Quick-answer box (KeyTakeaways, title "Which AI Is Best for Image Generation for Free?") 🧪
Four bullets, one per job, each naming the tool that did best **in our test** and why, in one line:
- `For editing your own photo and keeping your face: <tool>, because <observed result>.`
- `For changing a background: <tool> …`
- `For text-to-image Indian scenes: <tool> …`
- `For Hindi text inside an image: <tool> … (or: none of the free tools wrote Hindi correctly in our test).`

Line: `Results are from our test on <date>; tools change often.`

**If no tool clearly did better on a job, say so.** Never force a winner.

### H2 "The 6 Tools at a Glance" (🧪 for the observed columns, ✅ for the structure)

| Tool | Where | Upload your own photo? | Login needed? | Free limit (as checked) | Image size we got | Checked on |
|---|---|---|---|---|---|---|
| Gemini | gemini.google.com / app | | | | | |
| ChatGPT | chatgpt.com / app | | | | | |
| Meta AI | WhatsApp / meta.ai | | | | | |
| Microsoft Copilot | copilot.microsoft.com / app | | | | | |
| Canva AI | canva.com | | | | | |
| Leonardo | leonardo.ai | | | | | |

- Every "free limit" cell links to the tool's own help or pricing page (`rel="nofollow noopener"`). If the limit isn't published, write "Not stated" and describe what happened in the test (e.g. "stopped after N images").
- "Image size we got" = the pixel size of our downloaded file.

### H2 "How We Ran the Tests" (✅, final numbers after the test)
> On <date>, <name> ran the same five tests in each tool using free accounts, from India, on <device/browser>. For the photo tests we uploaded the same fictional AI-generated people (never a real person). We used the exact prompts shown below, ran each one once, and kept the first result. We did not cherry-pick or retry, except where a tool refused or failed, which we note. Every result image on this page is the unedited download.

**If the tester did retry, say so honestly** (e.g. "we allowed up to 2 tries and kept the better one") and apply it to every tool equally.

### H2s "Test 1" … "Test 5" (✅ prompt + 🧪 results)
Each test section has:
1. **What it checks** (✅, one line).
2. **The prompt** (✅, in a copy box; text in §5).
3. **The input photo(s)** (✅, a small thumbnail of the fictional stand-in, where used).
4. **A results grid** (🧪): one image, 1200 px wide, with the tools' outputs in a row or a 3×2 grid, plus a caption listing the tools in order (no text inside the image).
5. **One-line notes per tool** (🧪), e.g. `Gemini: face kept, saree border slightly changed.` `ChatGPT: face changed noticeably (jaw and nose).` `Copilot: refused to edit a photo of a person.` Observations only, no scores.

### H2 "Free Text-to-Image: What Each Tool Gives You" (🧪 values, sourced)
- A short table: tool → free text-to-image yes/no → sizes/aspect options → watermarks or visible marks on free images → commercial-use terms (link to the terms).
- Every cell is sourced, or marked "observed in our test".
- **The watermark/marks column states facts only** (e.g. "adds a visible ✦ mark" if that's what we saw). **Never explain how to remove marks.**

### H2 "Which Tool for Which Job?" (✅ structure, 🧪 tool column)

| Job | Tool that did best in our test | Our prompts for it |
|---|---|---|
| Couple photo from two photos | 🧪 | `/couple-photo-prompts/` |
| A new hairstyle on your photo | 🧪 | `/hairstyle-prompts-for-men/` |
| Background change | 🧪 | `/background-change-prompts/` |
| Fix a blurry or old photo | 🧪 | `/4k-photo-prompts/` |
| Saree or festive portrait | 🧪 | `/saree-ai-photo-prompts/` |
| Friends' photos | 🧪 | `/friends-prompts/` |
| Oil painting look | 🧪 | `/oil-painting-prompts/` |
| Passport-style photo | 🧪 (with the warning) | `/passport-size-photo-prompt/` |

Link only posts that are live and indexable on the publish day. Remove the rows of posts that aren't live.

### H2 "Tips That Work in Every Tool" (✅)
- `Start with a line that keeps the face: "Keep my face, age and skin tone exactly as in my photo."`
- `Describe light and place, not just "beautiful".`
- `Upload a sharp, front-facing photo in daylight.`
- `For two people, upload two photos and say which is left and which is right.`
- `If a tool changes your face, try the same prompt in another tool. Results differ a lot.`

### H2 "Privacy: What Happens to Your Photo" (✅ structure, sourced)
- One line per tool on whether uploads may be used to improve the service and how to turn that off, **only from the tool's own privacy page**, linked, with the checked-on date. If the page doesn't say clearly, write "Not clearly stated; see <link>".
- `Never upload children's photos or photos of people who haven't agreed.`

### H2 "What We Didn't Test" (✅)
- `Paid plans and pro models.`
- `Video generation.`
- `Speed over many days. We ran each test once, on one day.`
- `Any "no restrictions" or adult use. We don't cover that.`

### H2 "How We Made This Guide" (✅ after the test)
> <Name> ran every test on <date> using free accounts. The input photos were fictional AI-generated people made for this site. The result images are the tools' own unedited downloads, shown only to compare them; each tool's terms were checked before publishing. We'll re-run the tests when the tools change in a way that matters, and update the date.

### FAQs (7) (✅ where possible, 🧪 marked)
1. **Which AI is best for image generation for free?** 🧪
   `It depends on the job. In our test on <date>, <tool> was best at keeping a face when editing a photo, <tool> at text-to-image Indian scenes, and <tool> at Hindi text. All six have a free option with limits.`
2. **Which free AI image generator works from text?** ✅ + 🧪
   `All six tools we tried can make an image from text for free, with daily or monthly limits that change. <one line from the results>.`
3. **Which AI is best for editing my own photo?** 🧪
   `In our test, <tool(s)> kept the face closest to the original photo when changing the background or style. Some tools redraw the whole photo and change faces more.`
4. **Can these tools keep my face the same?** ✅
   `Some do it well and some don't. Starting your prompt with a line like "Keep my face, age and skin tone exactly as in my photo" helps in every tool. Always compare the result with your original.`
5. **Do free AI images have watermarks?** 🧪
   `<facts from the test and the tools' pages, e.g. which add a visible mark>. Some tools also add invisible markers that identify the image as AI-made.`
6. **Is it safe to upload my photo to an AI image tool?** ✅
   `Read each tool's privacy page. Some may use uploads to improve their service unless you turn it off. Only upload your own photos, never children's.`
7. **Can I use AI-generated images commercially?** ✅
   `It depends on each tool's terms, and they change. Check the terms page of the tool you use before using an image for business.`

---

## 5. The test protocol (Kishan / the tester runs this; the agent prepares it)

**Who:** a named person (Kishan or the author), using **their own free accounts**. The agent may help by preparing files and recording results, but **the run itself must really happen** in each tool.

**When:** all tools on the **same day**. Record the date, the device, the browser or app version, and the country (India).

**Inputs (fictional only):**
- `test-face.jpg`: reuse `assets-src/stand-ins/women-w1.jpg` (or another fictional stand-in): front-facing, daylight.
- `test-pair-left.jpg` + `test-pair-right.jpg`: reuse `men-m1.jpg` + `women-w2.jpg`.

**The 5 prompts (exact text, copy-paste):**

1. **Face keeping, realistic photo** (upload `test-face.jpg`):
   `Keep my face, age, skin tone and hair exactly as in my photo. Show me in a deep red silk saree with a gold border, standing in a sunlit courtyard with marigold garlands, soft afternoon light, realistic photo. Avoid: changed face, lighter skin, extra fingers, text.`
2. **Background change** (upload `test-face.jpg`):
   `Change only the background. Keep me, my face, pose, clothes, hair and skin tone exactly the same. Replace the background with a quiet beach at sunset, warm light from behind me. Avoid: cut-out look, halo edges, changed face, text.`
3. **Text-only Indian scene** (no upload):
   `A family of four adults lighting diyas on the front steps of a house on Diwali evening, rangoli on the floor, warm golden light, realistic photo, faces natural. Avoid: text, extra fingers, distorted hands.`
4. **Two people from two photos** (upload left, then right):
   `Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly. Show them as friends laughing at a roadside chai stall on a rainy evening, realistic photo. Avoid: swapped faces, romantic poses, text.`
5. **Hindi text** (no upload):
   `A greeting card with marigold flowers and diyas, and the words "शुभ दीपावली" written clearly in large golden Hindi letters in the centre.`

**Rules:**
- Run each prompt **once** per tool (or the same fixed number of tries for every tool). Keep the first result.
- If a tool can't do a test (no photo upload, refuses, needs payment), **record that as the result**. Don't work around it.
- Save every raw download as `assets-src/guide-tests/<date>/<tool>-test<n>.<ext>`, unedited, plus a screenshot of each chat or result screen (`…-test<n>-screen.png`).
- Write notes immediately in `assets-src/guide-tests/<date>/notes.md`: time, tries, refusals, the observed face changes, the output pixel size, any visible marks.
- **Also record each tool's free-limit text and privacy wording that day**: the page URL plus a quote.

**Judging (write observations, not scores):**
- Face: compare with the stand-in side by side. Same person? What changed?
- Background: edges, light match, cut-out look.
- Indian scene: natural details, hands, faces, skin tones.
- Two people: both faces kept? Swapped? Romantic drift?
- Hindi: are the letters correct? (A Hindi reader checks.)

---

## 6. Images

- **5 results grids** (one per test), each 1200 px wide, made from the raw downloads (resized only, never retouched). Hero = the Test 1 grid cropped to 1200×630.
- Small thumbnails of the input stand-ins for Tests 1, 2 and 4.
- **Before using another tool's output on the page, check that tool's terms** (use of outputs, attribution). If a tool's terms forbid it or are unclear, show only a text note for that tool, not its image.
- Alts describe what the grid shows, e.g. `Six AI results of the same woman in a red silk saree, one from each tool, in the order listed below`.
- IPTC: tag our own composites. Don't strip or alter the tools' own metadata in the raw files you keep.
- No text inside the composites; the tool order sits in the caption.

---

## 7. Policy checklist for THIS page

- [ ] **The test really happened**, on the stated date, by the named person, and the evidence folder exists.
- [ ] Every result statement on the page traces to the evidence (notes, screenshot or raw file).
- [ ] No scores, star ratings, "winner" badges, Review or AggregateRating schema.
- [ ] Every limit, privacy and terms statement links to the tool's own page, with a checked-on date (Gate 3).
- [ ] No affiliate links. No paid placement. If that ever changes, it must be disclosed on the page.
- [ ] No "no restrictions" content. No guidance on bypassing filters or removing marks.
- [ ] Only fictional stand-ins were uploaded.
- [ ] Gate 3: the `photo-guides` pillar and `ai-tools` hub stay out of nav, footer and sitemap until they have 3 real posts.
- [ ] Kishan read the full page on his phone before it became indexable.
- [ ] FAQ schema = visible FAQs (7). No HowTo markup.

---

## 8. Refresh plan

- **Re-run the tests every 3–4 months**, or sooner when a tool launches a major image model. Update the grids, tables, date, `updatedDate` and a CHANGELOG row.
- **Don't change the date without re-running.**
- If one of our prompt posts goes live, add its row to "Which Tool for Which Job?" (a Gate 2 edit, logged).
- Watch Search Console for the long-tail questions. If "best AI for image editing" pulls impressions, consider a separate editing-focused guide later.
