# Antigravity prompts — week of 7–13 Dec 2026

There are four prompts. Paste them into Antigravity **one at a time, in order**. Each one starts in a fresh chat and works on its own.

| Prompt | When | What it does |
|---|---|---|
| A | Now | Writes the code and text for both posts (no images yet), as drafts |
| B | After Flow is done and the images are in `flow-output/` | Places the images, runs QA, sets alts and IPTC |
| C | Tuesday 8 Dec | Publishes the aesthetic post |
| D | Friday 11 Dec | Publishes the passport post |

---

## Prompt A — Build both posts (text + code, drafts)

```text
You are working in the Astro repo at d:\1_programmins\6. MrMatch-SEO (site: photopromptideas.com).

TASK: Build two new posts as DRAFTS (draft: true). Do NOT generate any images. Kishan will make the images in Google Flow, and a later prompt will place them.

Read these first, in full, and follow them exactly:
1. AGENTS.md
2. SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md, 02_MUST_DO.md, 04_PUBLISH_GATE.md, 05_IMAGES_AND_AI_RULES.md
3. Post 1: SEO-Documents/page-specs/10. aesthetic prompt/page-spec.md and execution.md
4. Post 2: SEO-Documents/page-specs/16. prompt for passport size photo/page-spec.md and execution.md

From each execution.md, do these phases:
- Phase 0: pre-flight. STOP and report if any line fails.
- Phase 2: code changes. This includes:
  - prompt-snippets.ts;
  - scripts/shingle-scan.mjs;
  - scripts/make-before-after.mjs;
  - --dir/--out arguments for scripts/make-collage.mjs. With no arguments it must still build the couple hero byte-identical, so check it with a hash.
- Phase 4: write index.mdx for both posts, with all frontmatter, copy, FAQs and gallery cards from the page-spec. Expand every token to its full text.

Skip Phase 1 for now and put its questions in your final report instead. Skip Phase 3 (images) entirely.

IMAGE PLACEHOLDERS: every gallery card still needs `src`, and the build must pass. Point each card's src at the filename the spec gives (aesthetic-prompt-{id}.jpg, passport-photo-prompt-{id}.jpg). Create temporary plain grey placeholder JPGs of the right size (1080x1350 for 4:5, 1080x1080 for 1:1) with sharp, plus a grey 1200x630 hero. Write each alt as "PLACEHOLDER" for now. Keep draft: true, so nothing goes live.

For each card's `model`, put "gemini" for now; Prompt B will correct it.

Hard rules:
- Copy the prompt text exactly from the spec. Don't rewrite prompts or invent new ones.
- No claim words: "HD 4K", "tested", "trending", "100% accurate", "official".
- The passport post must never imply that a photo is accepted by any government. Keep the "Checked on <date>" rules section. Do the Phase 4B fact check against the sources in the spec. If a fact on the live source differs from the spec, STOP and report it. Don't guess.
- Don't publish, deploy, push or change draft to false.

Then run Phase 5 QA from both execution.md files (except the image checks):
- npm run build
- node scripts/check-content.mjs
- node scripts/shingle-scan.mjs on both posts, which must show 0 repeated 25-word blocks
- title, seoTitle and description lengths

Commit to a new branch called posts/week-2026-12-07 with clear messages. End each commit message with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

FINAL REPORT, short, in Hinglish:
- what you built;
- the QA results;
- Kishan's Phase 1 questions from both execution.md files, as one list;
- anything that blocked you.
```

---

## Prompt B — Place the Flow images (after Kishan finishes Flow)

```text
You are working in d:\1_programmins\6. MrMatch-SEO on branch posts/week-2026-12-07. Prompt A has already built two DRAFT posts with flat grey placeholder images (each a slightly different grey) and alts that start with "PLACEHOLDER - waiting for Flow image #N (<id>)":
- src/content/posts/aesthetic-photo-prompts/
- src/content/posts/passport-size-photo-prompt/

Kishan generated the real images in Google Flow. They are in:
- flow-output/stand-ins/ (women-w1/2/3, men-m5, passport-before-shadow/tilt/yellow/selfie)
- flow-output/aesthetic-photo-prompts/ (01-<id>.png … 48-<id>.png)
- flow-output/passport-size-photo-prompt/ (01-<id>.png … 20-<id>.png)
- flow-output/MODELS.txt (which tool made which images)
The filename after the number is the card id. The full prompt for every image is in SEO-Documents/page-specs/WEEK-2026-12-07/01-flow-image-prompts.md.

Read first:
- SEO-Documents/seo-safety-photopromptideas/05_IMAGES_AND_AI_RULES.md
- Phase 3 of SEO-Documents/page-specs/10. aesthetic prompt/execution.md
- Phase 3 of SEO-Documents/page-specs/16. prompt for passport size photo/execution.md
Follow those Phase 3 steps, except "generate": the images already exist.

STEPS
1. Inventory. List every expected file: 48 + 20 + 8 stand-ins/befores. Report any that are missing or misnamed. If something is missing, keep its placeholder and keep going.
2. Stand-ins. Copy the new stand-ins and befores into assets-src/stand-ins/. NEVER put them in src/ or public/.
3. Look at every image yourself, one by one, next to its prompt. Reject any image where:
   - the face doesn't match its stand-in, or the skin is lighter or plastic;
   - there is readable text, a logo or a brand;
   - there are extra fingers or extra people;
   - the person doesn't look clearly 25+, or the pose or clothes are suggestive;
   - there is a border or seam;
   - the image doesn't match the prompt or the card's spec line.
   For passport images, also reject anything that looks like an ID card or document (frames, numbers, stamps).
   Make a list of rejected files with the reason. Don't fix them by editing pixels. Kishan will regenerate them.
4. Convert and size the accepted images with sharp to JPG at quality ~90:
   - 4:5 → 1080x1350;
   - 1:1 → 1080x1080 (aesthetic cards whose aspect is 1:1, and passport #16).
   Use a centre crop. If the face would get cut off, use a smart crop on attention instead.
   Save them over the placeholders with the exact spec filenames.
5. Passport #18–#20: save the raw results to assets-src/passport/after-{id}.jpg, then build the composites with scripts/make-before-after.mjs --layout=side, as in execution.md 3.3. Put no text on them.
6. Heroes: use make-collage.mjs with the new arguments.
   - aesthetic: from #1, #16 and #11, saved as aesthetic-prompt-hero.jpg;
   - passport: from #2, #6 and #3, saved as passport-photo-prompt-hero.jpg.
   Both are 1200x630 and have no text.
7. Set each card's `model` from MODELS.txt. Never guess it.
8. Alt text: look at each image and write a unique 8–25 word alt that describes what is visible, using the page-spec §8 pattern. Replace every alt that contains "PLACEHOLDER" (grep the mdx afterwards: 0 matches). Check that the hero alts in the spec still match the hero images.
9. QA:
   - Make a contact sheet for each post with the slot number and title, saved to assets-src/qa/.
   - Run a dHash near-duplicate check against every image already on the site, and replace any near-copies.
   - Confirm that no grey placeholder is left. If one is, list it.
   - Run node scripts/shingle-scan.mjs on both slugs after an INCLUDE_DRAFTS=true build. It must print OK.
10. IPTC: run node scripts/tag-ai-images.mjs on both post folders after everything is final.
11. Write a log to SEO-Documents/pending-tasks/<slug>.md for each post, with the tool, the month and the method.
12. Run npm run build and node scripts/check-content.mjs. Both must pass.
13. Commit the work. Don't publish, push or set draft: false.

FINAL REPORT, in Hinglish:
- the accepted count per post;
- the REJECTED list (filename, reason, a one-line hint for the fix) so Kishan can regenerate those images in Flow;
- the contact sheet paths;
- the QA results.
If Kishan regenerates images, he will put the new files in flow-output/ again and re-run this prompt. Then process only the changed files.
```

---

## Prompt C — Publish the aesthetic post (Tuesday 8 Dec)

```text
Repo d:\1_programmins\6. MrMatch-SEO, branch posts/week-2026-12-07.

Publish ONLY src/content/posts/aesthetic-photo-prompts. Follow Phase 6 of "SEO-Documents/page-specs/10. aesthetic prompt/execution.md" and 04_PUBLISH_GATE.md.

Before anything else, check these. STOP if any one fails:
1. https://status.search.google.com: no core update is rolling out right now. The December 2026 core update was preannounced. If it has started, STOP and tell Kishan to wait until one week after it completes.
2. REVIEW_LOG has a row for this post with "approved" written by Kishan. Never write "approved" yourself.
3. grep "PLACEHOLDER" in the post's index.mdx gives 0 matches, no grey placeholder JPG is left, and npm run build, node scripts/check-content.mjs and node scripts/shingle-scan.mjs <slug> all pass.
5. Kishan has answered the open P0 question (08_FIX_PLAN.md: hindi-*, trust-*, author-karan, hubs-intros pending). If he said "fix P0 first" and they are still pending, STOP.
4. No other post was published in the last 3 days, and no more than 1 so far this week.

Then:
- set draft: false and publishDate to today's real date;
- add a CHANGELOG row;
- commit and merge to main the way earlier posts were deployed. If you're unsure how, ask Kishan.

The passport post must stay draft: true.

After the deploy, open the live URL on a 390px mobile viewport. Check the images, the FAQs and the "AI-generated" badges. Report back in Hinglish.
```

---

## Prompt D — Publish the passport post (Friday 11 Dec, or later)

```text
Same as the aesthetic publish, but for src/content/posts/passport-size-photo-prompt, following Phase 6 of "SEO-Documents/page-specs/16. prompt for passport size photo/execution.md".

Run the same 5 STOP checks, plus:
- At least 3 full days have passed since the aesthetic post went live.
- Phase 4B fact check: re-check the passport rules TODAY against https://www.passportindia.gov.in/psp/FaqServicesAvailable (the old AppOnlineProject/online/faqServicesAvailable URL is dead), the Advisory and Minors PDFs, gov.uk/photos-for-passports, and travel.state.gov. travel.state.gov blocks CLI requests (Cloudflare 403), so ask Kishan to open it in his browser and confirm the 2x2 in / 1–1 3/8 in head / no digital alteration lines if you can't. Update the "Checked on <date>" date. If any rule changed, STOP and report.
- The PAN (Form No. 93, 4.5 × 3.5 cm) row stays only if Kishan said yes to it. Otherwise remove that row before publishing.

Then set draft: false and publishDate to today, add the CHANGELOG row, deploy, check on mobile, and report back in Hinglish.
```
