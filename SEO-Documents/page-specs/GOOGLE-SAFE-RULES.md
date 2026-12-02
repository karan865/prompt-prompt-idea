# GOOGLE-SAFE PUBLISHING RULES — PhotoPromptIdeas.com

> **For:** Antigravity (Gemini) and Kishan. **Read this file before building ANY post** in `SEO-Documents/page-specs/`. Every `page-spec.md` and `execution.md` in the post folders assumes these rules.
> **Project root:** `d:\1_programmins\6. MrMatch-SEO` (Astro 7). The design system lives in `SEO-Documents/architecture/build-prompt-astro.md`.
> **Written:** 29 Nov 2026.

---

## 0. Why this file exists

- **Kishan's other site (kkctools.com) recently lost about 90% of its impressions** (800–900 a day down to under 100 in 2–3 days).
- **The cause is not yet known.** Possible causes are a core update, a spam update, a manual action or a technical problem (see §7).
- **This domain is brand new (DA 1).** A new domain has no trust buffer, so one bad pattern can sink the whole site.

**Google's recent changes (for context):**
- **November 2026 core update:** rolled out about 10–24 Nov 2026. Its goal is "to better surface relevant, satisfying content".
- **August and September 2026 spam updates:** both targeted **scaled content**, including AI or programmatic pages published in bulk without added value.
- **Since May 2026:** Google's spam policies officially also apply to AI Overviews and AI Mode.

**Google's own position:** using AI is **not** a violation. A violation is **many pages made mainly to rank, with little value for users, however they were made**. So we can use AI, but every page must be clearly useful, original and honest.

**Official references (read once):**
- Spam policies: https://developers.google.com/search/docs/essentials/spam-policies
- Helpful, people-first content: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Generative AI content guidance: https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google Images best practices: https://developers.google.com/search/docs/appearance/google-images
- Structured data policies: https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Core updates: https://developers.google.com/search/updates/core-updates · Status dashboard: https://status.search.google.com

---

## 1. Site-level fixes — do these BEFORE the next post goes live

These are found in the current repo and are real risks on a new domain.

| # | Problem | Fix |
|--:|---|---|
| 1 | `src/content/posts/demo-good-morning-images-hindi/` is **live and indexable** (`draft: false`). Its title is "Good Morning Images in Hindi (Demo Draft Preview)" and its body starts "[Draft Demo Post]". | Set `draft: true` **or** delete the folder. The B13 Hindi pillar will replace it later. |
| 2 | `src/content/posts/demo-us-passport-photo-requirements/` is live with the title "… (Demo Draft)". | Set `draft: true` or delete it. Publish it again only as a finished guide. |
| 3 | The `couple-photo-prompts` `aiNote` shows "(Draft preview: 27 of 74 sample photos generated so far…)" on a published page. | Finish the missing images **or** remove the "Draft preview" sentence. Keep only the AI-disclosure sentence. A live page must never say "draft". |
| 4 | The author `team` bio says "Our editorial team tests every AI prompt… verifies photography size standards". | Keep it only if it is true. Otherwise rewrite it to describe what the team really does. |
| 5 | Cross-site links. | **Do not** add sitewide (header/footer/sidebar) links between photopromptideas.com, kkctools.com and mrmatch.com, and do not exchange links between them. Each site must stand on its own. If one is ever linked, use a single, relevant, in-content link only. |
| 6 | Thin hubs. | Already handled: category, occasion and pillar hubs with fewer than 3 posts are `noindex` (`isThinHub`). **Keep this.** Do not lower the threshold. |

After the fixes, run `npm run build` and confirm that the demo URLs are gone from `dist/sitemap-*.xml` and `/image-sitemap.xml`.

---

## 1A. Incremental Image Rollout Policy (Owner Override — 29 Nov 2026)

Because AI image generation credits are limited, Kishan approved an **incremental image rollout** rule:
- A post may be published (`draft: false`) once its **1200×630 Hero image**, complete text content (every prompt / quote / wish / FAQ / table), and valid internal links are in place.
- Missing gallery card images (`src`/`alt`) produce **warnings** in `scripts/check-content.mjs` while `hero.src`, `hero.alt`, unique quotes/ids, zero unexpanded tokens, and unique image hashes remain **hard errors**.
- Live copy must stay **100% honest**: never falsely claim `"a sample photo with every prompt"` or `"checked by a native speaker"` before those images or reviews are actually completed. Note clearly that sample/artwork cards are added gradually.
- **Wishes pages are different (added 29 Nov 2026):** on a wishes page the image *is* the item, so a title like "100 HD images · free download" with "Artwork coming soon" cards misleads searchers. Wishes pages stay live for direct visitors but carry `noindex: true` until every promised image is live. **Status 3 Dec 2026:** Shiv, God hub and Sunday are complete and indexable; Bengali is complete but stays noindex (reviewer hard stop + §3.7 pace cap). `check-content.mjs` now fails the build if an indexable wishes page shows fewer images than its title claims.
- **When a wishes page's images are done:** remove its `noindex: true` line, set `updatedDate`, run `npm run build`, deploy, then in Search Console use URL Inspection → Request indexing. The page and its hubs (`/wishes-images/`, `/wishes-images/good-morning/`, `/occasions/good-morning/`) return to the sitemap automatically once 3+ indexable posts exist.
- Bengali page also needs the native-reviewer sign-off (hard stop) before its `noindex` is removed.

---

## 2. The 14 hard rules for every post

1. **Complete answer.** A visitor must get what they came for without going back to Google: the prompt or image, how to use it, what to do if it fails.
2. **Honest numbers.** The count in the title, H1, subhead and intro **equals** the items actually on the page. No "100+" with 10 items. If fewer items are ready, publish the real number and raise it later. `check-content.mjs` warns about this; treat the warning as an error.
3. **Original everything.** All images, prompts, wishes, quotes and shayari are created fresh for this site.
   - **Never** copy text from competitors, Pinterest, ShareChat or other sites, not even "with small changes".
   - A famous quote (e.g. Tagore) is allowed **only** if it is real, quoted exactly and attributed with its source.
4. **One page per intent.** Never make separate thin pages for keyword variants ("shiv good morning image", "good morning shiva images"…). They all live on one page.
   - No per-image or per-prompt URLs.
   - No tag pages full of thin lists.
5. **Natural keywords.** Use the main keyword in the title, H1 area, first sentence, one H2 and the meta description. Supporting keywords appear naturally, each **at most 1–2 times**.
   - **No** "Target keywords" blocks, no keyword lists, no hidden text, no keyword-stuffed alt text.
6. **AI is disclosed.**
   - The visible "AI-generated" badge stays on every AI image.
   - The page's `aiNote` line explains it.
   - Downloadable JPGs carry IPTC `DigitalSourceType = trainedAlgorithmicMedia` where possible.
7. **Real people only in bylines; fictional people only in images.**
   - The author is a real person (currently `karan-kumar-yadav`), with a real bio.
   - Images never show real people, celebrities or look-alikes.
   - All people shown are clearly adults (25+).
8. **True "How we made this".** Describe only what was really done (tool, month, method). No "tested 500 times", no fake ratings, no fake user counts.
9. **Structured data = visible content.** FAQ schema text equals the visible FAQ, and the ItemList equals the visible items.
   - Never use `HowTo`, `Review` or `AggregateRating` markup.
   - `FAQPage` markup is allowed, but expect no FAQ rich result (Google limits those).
10. **Honest dates.** `updatedDate` changes only when content really changes (new images or prompts, real fixes). Never bump it just to look fresh.
11. **Light ads, content first.**
    - At most 4 in-article ads per post (3 on wishes pages).
    - No ad above the H1, inside the first screen of content, between an image and its Download button, or next to a Copy button.
    - The existing `AdSlot` labels ads.
12. **Fast and stable.** Mobile LCP < 2.5 s, CLS < 0.1, INP < 200 ms. Only the hero loads eagerly; every gallery image lazy-loads with width and height set.
13. **Internal links only to published pages.** Run `scripts/check-links.mjs`. A link to a page that doesn't exist yet stays out until that page is live.
14. **Respectful and safe content.**
    - No sexual or suggestive content, no smoking, alcohol or weapons, no brands or logos, no uniforms that impersonate police or army.
    - Deity images follow correct iconography and are shown with respect.
    - The Indian flag follows the Flag Code: never worn below the waist, never on the ground, never torn.

---

## 3. Extra rules for WISHES / GREETING-IMAGE pages (B01, B06, B08, B18)

**Industry observation:** many Indian wishes, shayari and status sites lost most of their traffic in the 2023–2024 helpful-content and core updates. They followed one pattern:
- mass-produced reused images
- "999+" titles with 30 images
- almost no useful text
- heavy ads

Our competitor analyses found exactly this pattern on today's top pages. **We must not look like them.**

1. **Every image is original** (made by us), unique on the whole site (**never the same image file on two pages**), and has **one unique line of text**. No caption appears twice on a page.
2. **The text on images is typeset by us**, never written by the AI image model, which garbles Hindi and Bengali. Use the composer script in `4. shiv good morning images/execution.md` §3.
3. **Correct language.** Hindi and Bengali text is proofread by a fluent person before publishing, and spellings follow each page-spec.
4. **Useful text, not filler.** Each wishes page has:
   - a short intro with real information (e.g. why Monday is Shiva's day)
   - a copyable-text section
   - a how-to-share section
   - a FAQ
5. **No inflated counts, no "HD 1080p download" stuffing, no "for WhatsApp" repeated in every heading.**
6. **Ads: at most 3 per page.**
7. **Publishing pace for wishes pages:** in the first 2 months, **never publish more wishes pages than prompt pages**.
8. **A small, subtle site mark is allowed** on our own greeting images: `photopromptideas.com`, at most 3% of the image width, bottom-right, 60% opacity. It is never placed on prompt example images, because users recreate those.

---

## 4. Extra rules for PROMPT pages (A37, A35, …)

1. Every prompt shows the image it actually produced, made with a fictional stand-in face (see each post's `execution.md`).
2. **Prompts are proofread.**
   - No typos, no Midjourney flags (`--ar`, `--v`), no placeholders left in.
   - No brand or site watermark instructions, no personal names, no number plates.
3. **No body-image instructions** ("slim body", "fair skin", "make me thinner"). The lock lines say the opposite: keep body shape and skin tone.
4. **No deity look-alike edits of real people** (e.g. "make me look like Krishna"). Cultural outfits are fine.
5. Section H2s use real search phrases, but each H2 contains real content (3–6 prompts), never a heading with nothing under it.

---

## 5. Publishing cadence (first 8 weeks)

**Rule:** at most **2 new posts per week**, each one fully QA'd. Never publish several posts on the same day.

| Week (from Kishan's go-ahead) | Post | Folder |
|---|---|---|
| 0 | Site-level fixes (§1) + couple post fix | — |
| 1 (day 1) | AI Photo Prompts for Men | `2. prompt for men` |
| 1 (day 4) | Saree Prompts for Gemini | `3. saree prompt for gemini` |
| 2 (day 1) | Shiv Good Morning Images | `4. shiv good morning images` (also builds the shared wishes components) |
| 2 (day 4) | Good Night Images in Bengali | `5. good night image in bengali` (needs the Bengali reviewer first) |
| 3 (day 1) | Good Morning God Images (hub) | `6. good morning image god` |
| 3 (day 4) | Sunday Good Morning Images with Quotes | `7. sunday good morning images with quotes` |
| 4 | No new post: QA, Search Console review, couple post refresh | — |

- If a post's images or reviewer are not ready, **skip its slot**. Do not publish a half-finished page.
- After each publish:
  1. Request indexing in Search Console (URL Inspection).
  2. Check that the page is in `sitemap-index.xml` and `/image-sitemap.xml`.

---

## 6. Universal pre-publish checklist (paste the results in the report)

- [ ] `npm run check` and `npm run build` pass with 0 errors **and 0 count warnings**.
- [ ] Title, H1, subhead, intro and gallery length agree.
- [ ] No unexpanded tokens (`[LOCK…]`, `[NEG…]`, `{…}`) anywhere in `dist/`.
- [ ] Every image has descriptive alt text written after looking at the image, and a descriptive filename.
- [ ] No image is reused from another post (run the duplicate-hash check in the post's execution file).
- [ ] FAQ schema text equals the visible FAQ; validator.schema.org shows no errors.
- [ ] One H1; the H2 order matches the page-spec.
- [ ] Lighthouse mobile: Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] Ads: within the limits, none next to Copy/Download.
- [ ] All internal links point to published pages; external tool links use `rel="nofollow noopener"`.
- [ ] Hindi/Bengali text proofread by a fluent person (wishes pages).
- [ ] The author is real; "How we made these" is true.

---

## 7. Monitoring and what to do if traffic drops (this site, and kkctools.com)

**Weekly in Search Console:**
- Performance (clicks, impressions)
- Pages (indexing)
- **Manual actions**
- **Security issues**
- Core Web Vitals

**If impressions drop sharply:**
1. **Manual actions / Security issues:** if anything is listed, fix exactly what it says, then file a reconsideration request.
2. **Technical check:**
   - Is the site up?
   - Are `robots.txt` and `<meta name="robots">` correct (no accidental `noindex`)?
   - Did the canonical tags change?
   - Did a deploy break the pages, or did a CDN/firewall start blocking Googlebot? Use URL Inspection → "Test live URL".
3. **Dates:** compare the drop date with https://status.search.google.com.
   - A drop during a core update means a quality reassessment. Improve the pages that lost the most traffic and wait for the next core update.
   - A drop during a spam update means looking for scaled, thin or duplicate pages and removing or merging them.
4. **Do not** mass-delete pages, change URLs or buy links in a panic. Make a list of the affected pages first.
