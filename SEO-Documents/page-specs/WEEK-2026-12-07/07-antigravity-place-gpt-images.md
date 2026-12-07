# Antigravity prompt: ChatGPT card + hero images lagao

Paste this into Antigravity as it is:

```text
Repo d:\1_programmins\6. MrMatch-SEO, branch posts/week-2026-12-07.

CONTEXT
Post cards (home page "Trending This Week", hubs and related posts) are 4:5, but they used the 1200x630 hero triptych, so they looked cropped and pixelated. The schema now has an optional `card: { src, alt }` field (src/content.config.ts). PostCard.astro uses card first and falls back to hero. check-content.mjs checks the card alt and hashes the card image.

Kishan made 11 images in ChatGPT. They are in:
  Bulk-generated-images/home page images and new posts hero images/
The files have random names. Claude has already looked at every one and mapped it below. Use this mapping; do not guess.

| File | Size | Goes to | Save as (in src/content/posts/<slug>/) |
|---|---|---|---|
| 6aa198f4-c4e4-4395-9be3-6a1e557a4550.png | 1024x1536 | ai-photo-prompts-for-men CARD (man in green kurta and cream Nehru jacket on diya-lit steps) | ai-photo-prompts-for-men-card.jpg |
| 2cd8aaac-d3b8-48da-89c1-5b91d8db9e23.png | 1024x1536 | couple-photo-prompts CARD (couple in red saree and ivory sherwani under a marigold mandap) | couple-photo-prompts-card.jpg |
| 69a4ea49-9d14-43aa-9c65-c98877aaec07.png | 1024x1536 | saree-ai-photo-prompts CARD (woman in magenta Kanjeevaram saree in a stone temple corridor) | saree-ai-photo-prompts-card.jpg |
| ee09664a-f478-4a7c-a1f7-cc7e056ffcec.png | 1024x1536 | shiv-good-morning-images CARD (Lord Shiva meditating on Kailash at sunrise) | shiv-good-morning-images-card.jpg |
| 896c197f-86dd-4991-a8dc-6d2d53893b47.png | 1024x1536 | good-morning-god-images CARD (Lord Ganesha on a pink lotus with modaks and his mouse) | good-morning-god-images-card.jpg |
| 190f40c7-6ece-4915-85cd-b06b672e16bd.png | 1024x1536 | sunday-good-morning-images-with-quotes CARD (kulhad chai, aloo parathas and a sleeping cat by a sunny window) | sunday-good-morning-images-with-quotes-card.jpg |
| 66d0289d-6cd2-45a2-b0e7-c65179094e29.png | 1024x1536 | good-night-images-in-bengali CARD (woman in a red-and-white saree at a window under a full moon, lantern beside her) | good-night-images-in-bengali-card.jpg |
| efc33687-9fe0-40a1-b726-c5f14a1d2bda.png | 1024x1536 | aesthetic-photo-prompts CARD (woman in a pink floral saree by a lake at sunset, bougainvillea above) | aesthetic-photo-prompts-card.jpg |
| ec9c5ea3-21a7-469b-b9e5-d6658634f45f.png | 1122x1402 | passport-size-photo-prompt CARD (passport-style photo of a woman in a maroon kurti on white) | passport-size-photo-prompt-card.jpg |
| 342e3d67-7412-4596-96d8-77af587d6dd5.png | 1536x1024 | aesthetic-photo-prompts HERO (three panels of a woman in pastel sarees among flowers) | aesthetic-prompt-hero.jpg (REPLACE) |
| cef8fcda-119d-4b73-8b23-dcd20cea306c.png | 1536x1024 | passport-size-photo-prompt HERO (same woman: white background then light blue background) | passport-photo-prompt-hero.jpg (REPLACE) |

STEPS
1. Open each file and confirm it matches the description in the table. If one doesn't, STOP and report it.
   Reject (do not place, and report) any image with readable text, letters, logos, a watermark, wrong fingers, anyone who looks under 25, a broken or disrespectful depiction of a deity, or (passport) anything that looks like an ID document.
   The small arrow between the two passport-hero panels is OK.
2. CARDS (9): crop to exactly 4:5 with sharp. The 1024x1536 images need a height crop only: keep the full width. Choose the crop position so the whole head (or the deity, or the main subject) stays inside, with a little space above. Then resize to 1080x1350 and save as JPG quality 90 with the names above.
   ec9c5ea3 is already close to 4:5: crop slightly and resize to 1080x1350.
3. In each post's index.mdx, add a `card:` block directly after the `hero:` block (same indentation style as hero):
   card:
     src: "./<slug>-card.jpg"
     alt: "<8–25 words describing what is visible>"
   Write each alt after looking at the image. Alts must be unique and different from that post's hero alt. No "HD", "best", "free" or keyword lists.
4. HEROES (2): crop to 1200x630.
   - aesthetic (342e3d67, three panels): scale to 1200 wide (giving 1200x800), then crop the height to 630. Never cut a panel off the side. Pick the vertical offset so that all three faces and heads are fully inside; check the result by eye.
   - passport (cef8fcda, two panels): same method, scale to 1200 wide, then crop the height to 630, keeping both panels and both heads fully inside.
   Save over aesthetic-prompt-hero.jpg and passport-photo-prompt-hero.jpg. The ogImage already points to these files.
   Update both hero alts to describe the new images, for example:
   - aesthetic: "Three aesthetic AI photos of a woman in pastel floral sarees among pink flowers at sunset"
   - passport: "AI passport-style photo of a woman shown on a plain white background and again on light blue"
   Write the final alts after looking at the cropped images.
5. In "How We Made These Examples" of aesthetic-photo-prompts and passport-size-photo-prompt, add one sentence at the end of the paragraph: "The header and card images were made with ChatGPT." Keep the rest of the paragraph unchanged and true.
6. Run node scripts/tag-ai-images.mjs on all 11 new or changed JPGs.
7. Run a dHash check of the 11 new images against all site images. Report any close pairs (distance <= 8).
8. Run node scripts/check-content.mjs and INCLUDE_DRAFTS=true npm run build. Both must pass.
   Then start the dev server (astro dev --background), open http://localhost:4321/ and confirm the "Trending This Week" cards now show the new 4:5 images sharply. Also open both new posts and check the new hero at desktop width and at 390px mobile width.
9. Add one row to SEO-Documents/seo-safety-photopromptideas/CHANGELOG.md:
   "4:5 card images (ChatGPT) for 7 live posts + cards and new heroes for 2 draft posts; cards no longer crop the 1200x630 hero". Mark it "pending deploy".
10. Don't deploy, push, or change any draft status. Don't touch the old raw files in Bulk-generated-images.
11. Commit with a clear message ending with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

FINAL REPORT in Hinglish:
- what was placed where;
- any rejects;
- dHash, check-content and build results;
- a one-line confirmation that the home page cards look sharp.
```
