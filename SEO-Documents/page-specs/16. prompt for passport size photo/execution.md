# EXECUTION PLAN — Build the "Passport Size Photo Prompts" post (A02)

**To:** the coding agent (Antigravity / Claude Code / Codex), working as a senior Astro developer, SEO specialist and visual QA reviewer.
**Image generation:** use the image model available to you (e.g. the Gemini image model in Antigravity). Log the tool and month in `SEO-Documents/pending-tasks/passport-size-photo-prompt.md`.

**This page is special:** it states rules about passports and government documents. A wrong rule here hurts real people and the site's trust. So:
- every rule comes from a government page that **you open yourself on publish day** (Phase 4B);
- the page never suggests an AI photo for a passport or visa.

**Read these first, fully:**
1. `SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md`, `02_MUST_DO.md`
2. `SEO-Documents/seo-safety-photopromptideas/04_PUBLISH_GATE.md`: Gate 1, plus the **fact rule in Gate 3** ("every number has an official source link and a 'checked on' date").
3. `SEO-Documents/seo-safety-photopromptideas/05_IMAGES_AND_AI_RULES.md`
4. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
5. `page-spec.md` (this folder): **the source of truth.**
6. `competitor-analysis.md` (this folder)
7. Code:
   - `src/content.config.ts`
   - `src/components/content/PromptCard.astro`, `PromptGrid.astro`, `KeyTakeaways.astro`, `Checklist.astro`, `HowToSteps.astro`, `ChipNav.astro`, `CopyButton.astro`
   - `src/data/prompt-snippets.ts`
   - `scripts/check-content.mjs`, `verify-post-html.mjs`, `tag-ai-images.mjs`, `make-collage.mjs`, `check-links.mjs`
   - Reference post: `src/content/posts/saree-ai-photo-prompts/index.mdx`

**Working rules**
- Phases in order.
- After each phase run:
  ```
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs passport-size-photo-prompt
  ```
  (The last one only once the post exists.)
- No new runtime dependencies. `sharp` and `exiftool-vendored` are already in the project.
- **ASK KISHAN** when a step says so. Never guess a rule, a size or a date.
- **Never write `approved` in `REVIEW_LOG.md`.**
- Never write "official", "compliant", "accepted", "guaranteed", "approved", "100%", "tested", "trending" or "editorial team" on the page.
- Commit after each phase.

---

## Phase 0 — Pre-flight (STOP if any line fails)

1. `git status` is clean, or ASK KISHAN.
2. **Cadence:**
   - The last new post went live ≥ 3 days ago, and this is at most the 2nd new post this week (check `CHANGELOG.md` and `git log`).
   - If the aesthetic post (`10.`) just went live, this one waits 3 days. Building as a draft is fine.
3. **Core update:** check https://status.search.google.com. If a core update (e.g. the preannounced December 2026 one) is rolling out, keep `draft: true` until it completes.
4. **Site P0 items** (`08_FIX_PLAN.md` P0-4, P0-5, P0-6): note any that are still open and tell Kishan in Phase 1.
5. **Hubs:**
   - Category `editing` has fewer than 3 posts, so `/ai-photo-prompts/editing/` is noindex. Don't link to it from the body.
   - If the breadcrumb links to it, report it (site fix P1-2).
6. **Uniqueness:**
   - No existing post targets "passport size photo prompt". Check `src/content/posts/`.
   - `demo-us-passport-photo-requirements` is a **draft guide** about US rules. Keep it a draft and don't link to it.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Publish timing:** live after QA, or after you check a preview on your phone? Recommended: preview first. The rules table needs a fresh check on the publish day itself.
> 2. **Author:** confirm `karan-kumar-yadav` (REVIEW_LOG row `author-karan` is still pending).
> 3. **Review:** who will read the rules table, FAQs, prompts and alts, and mark the `prompts-passport` row in `REVIEW_LOG.md` as `approved`? Because this page states government rules, please read the rules table **against the linked pages** yourself.
> 4. **PAN row:** the spec says the PAN forms and photo size changed from 1 April 2026. If you know the current PAN photo size from the Protean or UTIITSL site, tell me. If we can't confirm it, I'll delete that row.
> 5. **Gemini screenshots (optional):** 4 phone screenshots (upload button, prompt pasted, result, download), with a non-personal photo or a blurred face. Without them, the steps go live without screenshots.
> 6. (Only if Phase 0 found open P0 items) The site P0 items X, Y are still open. Publish this post anyway, or wait?

Continue with Phases 2–4 while waiting.

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add these 2 exports **exactly**, if they don't exist yet:

```ts
export const LOCKP =
  'Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me.';

export const NEGP =
  'Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.';
```

The token guard in `scripts/check-content.mjs` already catches `[LOCKP]` / `[NEGP]`. Don't change it.

### 2.2 `scripts/shingle-scan.mjs`
- If it doesn't exist yet, create it from the code block in `SEO-Documents/page-specs/10. aesthetic prompt/execution.md`, Phase 2.2.
- It fails when a 25-word block repeats more than 3 times on a built page (G5 / planned C2).

### 2.3 `scripts/make-before-after.mjs` (new; the 4K and background-change posts reuse it)

```js
// Usage: node scripts/make-before-after.mjs <before.jpg> <after.jpg> <out.jpg> [--layout=side|split]
// side  (default): 1080×1080 light-grey canvas, two 4:5 panels (520×650), 16 px gap, centred.
// split: 1080×1350; left half from <before>, right half from <after>, 4 px white divider.
//        Use split only when both images have the same framing (e.g. enhance/restore).
// No text or labels are drawn. Explain left/right in the page copy and the alt text.
import sharp from 'sharp';

const [before, after, out, ...flags] = process.argv.slice(2);
if (!before || !after || !out) {
  console.error('usage: node scripts/make-before-after.mjs <before> <after> <out> [--layout=side|split]');
  process.exit(2);
}
const layout = (flags.find((f) => f.startsWith('--layout=')) ?? '--layout=side').split('=')[1];
const bg = { r: 237, g: 237, b: 237 };

if (layout === 'side') {
  const W = 1080, H = 1080, pw = 520, ph = 650, gap = 16;
  const left = Math.round((W - (pw * 2 + gap)) / 2);
  const top = Math.round((H - ph) / 2);
  const [a, b] = await Promise.all(
    [before, after].map((f) => sharp(f).resize(pw, ph, { fit: 'cover', position: 'centre' }).toBuffer()),
  );
  await sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([{ input: a, left, top }, { input: b, left: left + pw + gap, top }])
    .jpeg({ quality: 90 })
    .toFile(out);
} else if (layout === 'split') {
  const W = 1080, H = 1350, half = W / 2;
  const a = await sharp(before).resize(W, H, { fit: 'cover', position: 'centre' })
    .extract({ left: 0, top: 0, width: half, height: H }).toBuffer();
  const b = await sharp(after).resize(W, H, { fit: 'cover', position: 'centre' })
    .extract({ left: half, top: 0, width: half, height: H }).toBuffer();
  const line = await sharp({ create: { width: 4, height: H, channels: 3, background: { r: 255, g: 255, b: 255 } } })
    .png().toBuffer();
  await sharp({ create: { width: W, height: H, channels: 3, background: bg } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: half, top: 0 }, { input: line, left: half - 2, top: 0 }])
    .jpeg({ quality: 90 })
    .toFile(out);
} else {
  console.error(`unknown layout: ${layout}`);
  process.exit(2);
}
console.log('wrote', out);
```

Composites are re-encoded, so **run the IPTC tag script after making them** (Phase 3.6).

### 2.4 No new components
Reuse `PromptCard`, `PromptGrid`, `KeyTakeaways`, `Checklist`, `HowToSteps`, `ChipNav`, `CopyButton`, `FAQ`.

Build, then commit `feat(post): passport prompts — snippets + before/after script`.

---

## Phase 3 — Images

### 3.1 Stand-ins (never published)
- **Reuse** from `assets-src/stand-ins/`: `men-m1.jpg` … `men-m4.jpg`, and `women-w1.jpg` … `women-w3.jpg` if an earlier post created them. If the W files are missing, create them with the briefs in `10. aesthetic prompt/execution.md` Phase 3.1.
- **Create** if missing:
  - **M5** `men-m5.jpg`: Sikh man, early 30s, neatly tied navy turban, full beard, plain grey tee, front-facing, neutral background, 1080×1350. Respectful and natural. Not a celebrity look-alike.
  - **Starting photos for the fix prompts:** make them from the stand-ins, with the problem visible:
    - `passport-before-shadow.jpg`: W2 standing close to a white wall, a dark shadow behind her head, slightly uneven light.
    - `passport-before-tilt.jpg`: M1 selfie with the head tilted about 10°, plain background.
    - `passport-before-yellow.jpg`: W3 indoors at night under a warm yellow bulb, a harsh shadow on one side of her face.
- **Selfie start photo for #7:** `passport-before-selfie.jpg`. W3 at arm's length in a room, phone slightly below eye level, a casual top.
- Every person is a fictional adult (25+).

**Mapping:**

| # | Starting photo |
|---|---|
| 1, 9, 19 | M1 (#19 from `passport-before-tilt.jpg`) |
| 2, 11 | M2 |
| 3 | M5 |
| 4, 12, 14 | W2 |
| 5, 15 | M3 |
| 6, 13, 16 | W1 |
| 7 | `passport-before-selfie.jpg` |
| 8, 17 | M4 |
| 10 | W3 |
| 18 | `passport-before-shadow.jpg` |
| 20 | `passport-before-yellow.jpg` |

### 3.2 Generate the 20 results
For each prompt in page-spec §6:
1. Expand the tokens and give the image model the starting photo + the prompt, as a user would.
2. Output: 4:5 → 1080×1350, except #16 → 1080×1080.
3. Save #1–#17 as `src/content/posts/passport-size-photo-prompt/passport-photo-prompt-{id}.jpg`.
4. For #18–#20, save the raw result as `assets-src/passport/after-{id}.jpg` (not published) and build the composite in 3.3.

**QA each result. Regenerate (max 4 tries) if any check fails:**
- The face clearly matches the starting photo: same features, same skin tone (**not lighter**), no smoothing or beauty filter.
- Plain background in the colour the prompt asks for. No texture, objects or shadow, except where the prompt keeps the background.
- Head and shoulders, face centred, head level, eyes open and visible.
- Expression as the prompt says (neutral, or a closed-mouth smile for #4, #15 and #17).
- Clothes as the prompt says, with no logos. Turban or headscarf neat and unchanged (#3).
- **No borders, frames, text, numbers, stamps or anything that looks like an ID card or document.**
- One person only. Natural shoulders. No extra hands in the frame.

If a prompt still fails after 4 tries:
- rewrite it slightly in **both** the spec and the post, keeping its opening and ending unique;
- note it in the report.

Set each card's `model` to the tool that made the accepted image.

**Plan B (only if reference-image editing is unavailable):** this page **must not** use Plan B for #18–#20, because a fix can't be shown without a starting photo. If you can't edit images:
- drop #18–#20;
- set the count to 17 everywhere;
- for #1–#17, generate from the prompt alone, with "a fictional Indian adult" instead of the lock sentence;
- update "How We Made These Examples";
- tell Kishan.

### 3.3 Before/after composites (#18–#20)
```
node scripts/make-before-after.mjs assets-src/stand-ins/passport-before-shadow.jpg assets-src/passport/after-remove-shadow-behind-head.jpg src/content/posts/passport-size-photo-prompt/passport-photo-prompt-remove-shadow-behind-head.jpg --layout=side
```
Do the same for `straighten-tilted-head` and `correct-yellow-indoor-light`. **No text on the composites.**

### 3.4 Hero
- A 1200×630 triptych of the accepted #2, #6 and #8: three 396×630 panels, 6 px gaps, the same look as `scripts/make-collage.mjs`.
- That script is hard-coded to the couple post. Use the argument version from `10. aesthetic prompt/execution.md` Phase 3.3 if it exists. Otherwise add the arguments now (the couple output must stay identical).
- Save it as `passport-photo-prompt-hero.jpg`. No text.

### 3.5 Contact sheet, near-duplicates, alts
- **Contact sheet:**
  - all 20 images with slot number and title;
  - check every title, spec line and alt against the image;
  - check for seams, borders, garbled text and skin-tone shifts;
  - save it as `assets-src/qa/passport-contact-sheet.jpg`.
- **dHash:** compare every new image with every image on the site. Replace near-copies.
- **Alt:** write each alt after looking at the image (page-spec §8 pattern, 8–25 words, unique). The composites say "Before and after: …".

### 3.6 IPTC
Run `node scripts/tag-ai-images.mjs src/content/posts/passport-size-photo-prompt/` **after** the composites and the hero are final.

### 3.7 Log
Write the tool, the month and the method (stand-ins + starting photos) into `SEO-Documents/pending-tasks/passport-size-photo-prompt.md`.

Commit `feat(post): passport prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/passport-size-photo-prompt/index.mdx`
- **Frontmatter:** exactly page-spec §2, `draft: true`, plus the 20 `gallery` items in §6 order. Fields:
  - `id`, `section`, `uploads: 1`, `aspect`, `model`
  - `title`, `spec`, `prompt` (expanded), `tip`
  - `src`, `alt`
- **FAQs:** the 7 from page-spec §7 in `faqs:`. FAQ #4's wording depends on Phase 4B.

### 4.2 Body
Follow page-spec §3, §4 and §7. Imports: `ChipNav`, `PromptGrid`, `HowToSteps`, `Checklist`, `KeyTakeaways`, `AdSlot`.
- `KeyTakeaways` goes **right after the intro**, before Quick start.
- The rules table is a Markdown table. The "Source" cells are links to the exact pages you checked, with `rel="nofollow noopener"` and `target="_blank"`.
- The size table is a Markdown table.
- "What a Passport-Style Photo Needs" uses `Checklist`.
- **Chip hrefs:** build once and copy the real H2 ids from `dist/passport-size-photo-prompt/index.html`.
- **ChatGPT line:** the `#n` links must equal the cards whose `model` is `chatgpt`.
- **Internal links:** only live, indexable pages (today `/ai-photo-prompts-for-men/`). No link to the draft US guide or to noindex hubs.

### 4.3 Review log row
Add a row to `REVIEW_LOG.md`:

`| prompts-passport | src/content/posts/passport-size-photo-prompt/index.mdx | 20 prompts + rules table + FAQs + alts | en | | | pending | Check every rules-table row against its linked government page; proofread prompts |`

Commit `feat(post): passport prompts — content (draft)`.

---

## Phase 4B — Fact check (on the build day, and again on the publish day)

Open each source yourself. Copy the facts **only** from the page. Record what you saw in `SEO-Documents/pending-tasks/passport-size-photo-prompt.md`: URL, date, the exact sentence.

| Row | Open | Confirm |
|---|---|---|
| India PSK (age 4+) | https://www.passportindia.gov.in/psp/FaqServicesAvailable and https://www.passportindia.gov.in/AppOnlineProject/pdf/Advisory.pdf | Photos are captured at the PSK/POPSK/PO for applicants above 4. The advisory says a photograph is not required |
| India under 4 | Same FAQ | Minors below 4 carry a passport size photograph |
| India abroad | One Indian mission's passport/photo page (e.g. a mission in the US or UK) | Their size, background and "not altered by software" wording. Link the page you used |
| USA | travel.state.gov → Passports → Passport Photos | 2 × 2 in; head 1–1⅜ in; no changes with software, apps, filters or AI; no glasses |
| UK | https://www.gov.uk/photos-for-passports | 45 × 35 mm printed; digital ≥ 600 × 750 px; unedited / unaltered by computer software |
| PAN | Protean (NSDL) and UTIITSL PAN pages | The current form and the photo size. **If not confirmed: delete the row** |
| FAQ #4 "3.5 × 4.5 cm" | The Passport Seva application instruction booklet (passportindia.gov.in/pdf/ApplicationformInstructionBooklet-V3.0.pdf) or another Indian government form | Keep the sentence only if a government page uses this size. Otherwise use the fallback wording in page-spec §7 |

Then:
- put the date in the H2 ("Checked on 12 Dec 2026", for example) and under the table;
- make FAQ #2 and #4 match the table.

**On publish day, repeat this phase.** If anything changed, update it. If nothing changed, keep the build-day date only if it is the same day. Otherwise change it to the publish date, because you re-checked.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run build` 0 errors and 0 count warnings · `check-links` 0 broken · `verify-post-html` counts match · `shingle-scan` OK.
- [ ] 20 cards, numbered 1–20. Each has: image, title, badges, spec line, full prompt, a "Best for:" tip, Copy and Download.
- [ ] #18–#20 show before/after composites with no text on the image.
- [ ] The count in the title, seoTitle and subhead = 20 = gallery items with an image.
- [ ] Copy works on 5 random cards and gives the full expanded prompt.
- [ ] Every chip and every `#n` link lands correctly.
- [ ] A search of the built HTML finds **none** of: `[LOCK`, `[NEG`, "official", "compliant", "accepted", "guaranteed", "100%", "tested", "trending", "editorial team", "watermark".

**Facts**
- [ ] Every rules-table row has a working government link and a checked-on date.
- [ ] Phase 4B notes exist with the URL, date and sentence for each row.
- [ ] FAQ #2 and #4 match the table.

**SEO (built HTML)**
- [ ] `<title>` = seoTitle. Meta description = spec (150 characters). Canonical = `https://photopromptideas.com/passport-size-photo-prompt/`. `max-image-preview:large` is set.
- [ ] One H1. The H2 order matches page-spec §3 (17 H2s incl. KeyTakeaways). At most 5 carry the passport-photo-prompt phrase.
- [ ] JSON-LD validates: BlogPosting, BreadcrumbList, ItemList (20), ImageObject, FAQPage (7). **No HowTo, Review or AggregateRating.**

**Images**
- [ ] The contact sheet was reviewed with 0 mismatches and no skin-tone shift.
- [ ] dHash is clean. IPTC is present on 3 sampled files, including a composite.

**Performance & UX:** Lighthouse mobile Performance ≥ 90, SEO 100, Accessibility ≥ 95, Best Practices ≥ 95. LCP < 2.5 s, CLS < 0.1. At 390 px: no horizontal scroll, tables scroll inside their box, tap targets ≥ 44 px.

**Policy:** go through page-spec §9 and Gate 1 line by line.

---

## Phase 6 — Publish (only after Kishan says go)

1. Re-run the Phase 0 cadence and core-update checks.
2. **Re-run Phase 4B today.**
3. `REVIEW_LOG.md` row `prompts-passport` must be `approved` by the human. If it isn't, stop.
4. Set `draft: false` and `publishDate` = today. Build. Confirm that the URL is in `dist/sitemap-0.xml`, the 21 images are in `dist/image-sitemap.xml`, and the post is in `rss.xml`.
5. Commit `feat(post): publish passport size photo prompts`.
6. Add a `CHANGELOG.md` row: date, commit, "New post: Passport Size Photo Prompts (20 prompts, 21 images, rules table checked <date>)", "1 post", "A02".
7. ASK KISHAN to deploy and, in Search Console, **Test live URL** → **Request indexing** for `https://photopromptideas.com/passport-size-photo-prompt/`.
8. Set a reminder in `SEO-Documents/pending-tasks/passport-size-photo-prompt.md`: re-check the rules table in 3 months (page-spec §10).
9. The next new post goes live ≥ 3 days later.

---

## Final report to Kishan

- Phase 0 and Phase 1 results.
- Code: the snippets, `make-before-after.mjs`, the shingle scan, any `make-collage.mjs` change (and proof the couple hero is unchanged).
- The image method, the tool and month, and every rewritten prompt with its reason.
- **The fact-check notes:** each row, URL, date and the sentence you saw. Say which rows you deleted and why.
- QA outputs: build, links, verify, shingle, Lighthouse, schema validator.
- The contact sheet path.
- Open items:
  - `REVIEW_LOG` approval
  - screenshots
  - deploy
  - Test live URL and Request indexing
  - the 3-month re-check reminder
