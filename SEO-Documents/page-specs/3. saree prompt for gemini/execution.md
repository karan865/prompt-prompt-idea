# EXECUTION PLAN — Build the "Saree AI Photo Prompts" post (post #3)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** Gemini Hydrogen, as on the couple and men posts.

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`
2. `page-spec.md` (this folder): **the source of truth**
3. `SEO-Documents/page-specs/2. prompt for men/execution.md`: this post reuses its Phase 2 work (`LOCKW`, `NEG1`, `NEG1T` and the stricter content guard)
4. `src/content/posts/couple-photo-prompts/index.mdx` and the men post: copy their structure

**Working rules:** the same as the men post.
- Run `npm run check` and `npm run build` after each phase.
- No fake screenshots, tests or claims.
- ASK KISHAN when a step says so.
- Commit after each phase.

**Timing:** go live **at least 3 days after** the men post (GOOGLE-SAFE-RULES §5).

---

## Phase 0 — Check prerequisites

1. **The men post must be done first.** `src/data/prompt-snippets.ts` must already have `LOCKW`, `NEG1` and `NEG1T`, and `scripts/check-content.mjs` must have the extended token guard and the duplicate-image hash check. If not, do men `execution.md` Phase 0 and Phase 2 first.
2. Run `git status`, `npm run check` and `npm run build`. Everything must pass.
3. Ignore `related keywords/3. saree prompt for gemini.csv`. It is a copy of the men CSV. The page-spec keyword map is correct.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Regional check:** is there someone (family or friend) who can look at the 6 regional and 2 festival sample images (#10–#15, #31–#32) and confirm that the drapes look right?
>    - Bengali Atpoure
>    - Nauvari kashta
>    - Gujarati seedha pallu
>    - Kerala kasavu
>    - Pochampally
>    - Sambalpuri
>
>    If yes, I'll keep the sentence "Regional drapes were checked…" on the page. If not, I'll remove it.
> 2. **Gemini screenshots (optional):** the same 4 as for the men post. You can reuse those.
> 3. **Go-live date:** at least 3 days after the men post. Preview first?

---

## Phase 2 — Code changes (small)

### 2.1 `src/data/prompt-snippets.ts`
Add:
```ts
export const SKIN = 'Natural skin texture with visible pores, no beauty filter.';
```
In `scripts/check-content.mjs`, extend the token regexes so `[SKIN]` is caught too:
```js
const UNEXPANDED_TOKEN_RE = /\[(LOCK\w*|NEG\w*|SKIN)\]|\{LOCK\w*\}/;
const UNEXPANDED_MDX_RE = /\[(LOCK\w*|NEG\w*|SKIN)\]/;
```

### 2.2 Spec line on prompt cards
1. `src/content.config.ts`: add to the gallery item object:
   ```ts
   spec: z.string().max(220).optional(),
   ```
2. `src/components/content/PromptCard.astro`: add `spec?: string` to `PromptGalleryItem` and Props, and resolve it like `tip`.
   - When present, render it **directly under the H3 title** as `<p class="text-sm text-[var(--text-muted)]">` with the label `Saree:`.
   - Keep it visible text in the HTML, not a tooltip.
   - Other posts, which have no `spec`, must look exactly as before.
3. Do not add the spec to any schema. It is visible text only.

Run `npm run check` and `npm run build`. Check that the couple and men pages look unchanged. Commit `feat(prompts): optional spec line on prompt cards`.

---

## Phase 3 — Images with Gemini Hydrogen

### 3.1 Create 4 fictional female stand-ins (reference photos)
Plain, front-facing, well-lit, waist-up, in a simple kurta or top (not a saree), neutral background, 1080×1350. All clearly adult (25+), none resembling a celebrity or real person. **Vary skin tone, age and body type:**
- **W1:** North Indian, late 20s, long straight hair, slim build.
- **W2:** South Indian, early 30s, darker skin tone, curly hair in a braid, average build.
- **W3:** East Indian, late 30s, shoulder-length wavy hair, **fuller figure**.
- **W4:** West Indian, mid 30s, short bob haircut, average build.

Save them to `assets-src/stand-ins/women-w1.jpg` … `women-w4.jpg`. **Never publish them.**

**Mapping** (match the regional looks to a fitting stand-in, but keep all 4 in use):
- **W1:** #1–4, #16–18, #27–30
- **W2:** #5, #6, #10, #14, #19–22, #37
- **W3:** #7, #9, #11, #15, #23–26, #31–32, #38
- **W4:** #8, #12, #13, #33–36, #39–40

### 3.2 Generate the 40 examples
For each prompt in page-spec §6:
1. Use the **expanded** prompt (`[LOCKW]`, `[SKIN]`, `[NEG1]`, `[NEG1T]` replaced).
2. Give Gemini Hydrogen the mapped stand-in **plus** the prompt.
3. Size: 4:5 → 1080×1350, 9:16 → 1080×1920. Save as JPG q≈90 to `src/content/posts/saree-ai-photo-prompts/saree-prompt-{id}.jpg`.
4. **QA each image. Regenerate (max 4 tries) if any check fails:**
   - The face matches the stand-in. Skin tone is **not** lightened and the body is **not** slimmed (check W3 especially).
   - The saree matches the **spec line**: fabric look, colour, border, **drape type and pallu side**. For the Bengali and Gujarati prompts, the pallu is over the **right** shoulder. For Nivi it is over the **left**.
   - One person, with two natural hands of five fingers each.
   - Modest: no backless or deep-neck blouse, no see-through styling, no suggestive pose.
   - No idol face, deity figure or temple name (#32 pandal: decor, lights and drums only).
   - No brand, logo or readable sign. Text appears only in #38 ("SAREE" and the sample name "Ananya"), spelled correctly.
5. If a prompt keeps failing after 4 tries, adjust it in **both** the spec and the post, and note it in the report.

**Plan B (no reference-image editing):** replace the LOCKW sentence with "a fictional Indian woman in her early 30s". Update "How We Made These Examples" to match, and tell Kishan.

### 3.3 Hero
A 1200×630 collage of #5, #10 and #24 (`scripts/make-collage.mjs`), with no text. Save as `saree-prompt-hero.jpg`.

### 3.4 Alt text
Write it after viewing each image, using the pattern in page-spec §8.

### 3.5 Regional review
Send Kishan's reviewer (Phase 1) images #10–#15 and #31–#32. Fix whatever they flag.
- If nobody reviews them: remove the sentence "Regional drapes were checked…" from "How We Made These Examples".

### 3.6 AI metadata + duplicate check
- Run the IPTC tagging script if it exists (see men execution 3.5).
- Run the hash check: no image may be reused from another post.

Commit `feat(post): saree prompts — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/saree-ai-photo-prompts/index.mdx`
- **Frontmatter:** page-spec §2 with `draft: true`.
  - 40 `gallery` items in §6 order. Fields: `id`, `section`, `uploads: 1`, `aspect`, `model`, `title`, `spec`, `prompt` (expanded), `tip`, `src`, `alt`.
- **FAQs:** the 8 from §7, word for word, in `faqs:` (not also in the body).

### 4.2 Body
Use the same pattern as the men post, with the layout in page-spec §3:

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import PromptGrid from '@components/content/PromptGrid.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import Checklist from '@components/content/Checklist.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import { LOCKW, NEG1 } from '@data/prompt-snippets';
```

- The `chatgpt` section starts with the intro paragraph (with the `#n` picks line), **then** `<PromptGrid section="chatgpt" ads={false} />`.
- Swap table and formula table: normal Markdown tables. Add the 2 `CopyButton` boxes with `LOCKW` and `NEG1`.
- Fix table: "Reply with this" cells in inline code.
- Chip hrefs = the real H2 ids from the built HTML.
- If the publish month is not December 2026, change the month in the trending H2 to the real month.
- **Internal links:**
  - `/ai-photo-prompts/saree/`
  - `/couple-photo-prompts/`
  - `/ai-photo-prompts-for-men/` (if published)
  - nothing unpublished; run `check-links`
- **External links:** Gemini, ChatGPT, Gemini Apps Privacy Hub, OpenAI privacy. All `nofollow noopener`, new tab.

Commit `feat(post): saree prompts — content`.

---

## Phase 5 — QA (paste the results in the report)

**Build & content**
- [ ] `npm run check` and `npm run build`: 0 errors, 0 count warnings, and the token guard passes (no `[LOCKW]`, `[SKIN]` or `[NEG1]` in `dist/`).
- [ ] 40 cards numbered 1–40. Each has an image, title, **spec line**, badges, full prompt, tip, Copy and Download.
- [ ] Count in the title, seoTitle, subhead and intro = 40 = gallery items with images.
- [ ] The spec line shows only on saree cards. The couple and men pages are unchanged (compare screenshots).
- [ ] Copy works on 5 random cards (full text). Every chip and `#n` link lands correctly.
- [ ] A text search of `dist/saree-ai-photo-prompts/index.html` finds none of: "slim body", "fair skin", "auraprompt", "watermark" inside prompts (only in avoid lines), or `--ar`.

**SEO**
- [ ] `<title>` = seoTitle. Meta description = spec (120–160 characters). Canonical = `https://photopromptideas.com/saree-ai-photo-prompts/`. `max-image-preview:large`.
- [ ] One H1. H2 order = page-spec §3. Prompt titles are H3.
- [ ] JSON-LD valid: BlogPosting, BreadcrumbList, ItemList (40), ImageObject, FAQPage (text = visible).
- [ ] Images are in `/image-sitemap.xml`. The page is in the sitemap and RSS.
- [ ] All prompt text is in the raw HTML.

**Performance & UX:** the same targets as the men post (Lighthouse mobile ≥ 90 / 100 / 95 / 95, LCP < 2.5 s, CLS < 0.1, first load < 600 KB, 360 px OK, dark mode OK).

**Policy:** go through page-spec §9 and GOOGLE-SAFE-RULES §6 line by line.

---

## Phase 6 — Publish

1. After QA passes and Kishan says go (≥ 3 days after the men post):
   - Set `draft: false` and `publishDate` = today.
   - Run `npm run build` and commit `feat(post): publish saree prompts`.
2. ASK KISHAN to deploy and request indexing for `https://photopromptideas.com/saree-ai-photo-prompts/`.

---

## Final report to Kishan

- The code changes (`SKIN`, the spec line) and any packages added.
- The image method, regenerated or rewritten prompts with reasons, and the regional review result.
- Lighthouse and validator results.
- Open items, plus screenshots (mobile and desktop): top, one regional card showing its spec line, the swap table, the fix table.
