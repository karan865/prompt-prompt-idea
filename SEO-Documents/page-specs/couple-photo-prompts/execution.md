# EXECUTION PLAN — Build the "Couple Photo Prompts" post

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** use **Gemini Hydrogen** (your image model) for every image on this page.

**Read these first, fully:**
1. `couple-photo-prompts - PAGE SPEC.md` (same folder). It defines all page content, the 74 prompts and the policy rules. **It is the source of truth.**
2. `d:\1_programmins\6. kkcgyan.com\BUILD-PROMPT - PhotoPromptIdeas Website (Astro).md`: the site's design system and rules.
3. The project at `d:\1_programmins\6. kkcgyan.com\photopromptideas-web`. Look especially at:
   - `src/content.config.ts`
   - `src/components/content/PromptCard.astro` and `PromptGrid.astro`
   - `src/layouts/PostLayout.astro`
   - `src/lib/schema.ts`
   - `src/content/posts/demo-couple-photo-prompts/index.mdx`

**Working rules**
- Work in the order below. After each phase, run `npm run check` and `npm run build`, and fix every error before moving on.
- **Install packages yourself** if you need them (`npm i -D <pkg>`). List every new package and the reason in your final report. Prefer zero new runtime dependencies: the generator must be plain TypeScript/vanilla JS.
- **Stop and ask Kishan** (the site owner) whenever a step says **ASK KISHAN**, or when you are blocked by something only a human can do (accounts, real name or photo, screenshots from his phone, deciding a business question). Do not guess and do not fake it.
- Don't break existing pages or demo drafts. Keep the design tokens and components consistent with the BUILD-PROMPT.
- Commit after each phase with a clear message, for example `feat(post): couple photo prompts — schema + components`.

---

## Phase 0 — Setup check (no code changes)
1. Run `git status`. The working tree should be clean. If it isn't, ASK KISHAN before continuing.
2. Run `npm install`, `npm run check` and `npm run build`. Everything must pass as it does today.
3. Confirm that Gemini Hydrogen can produce 1080×1350 and 1080×1920 images and accepts a reference image for editing. If it can't take a reference image, use **Plan B** in Phase 3.

---

## Phase 1 — Things to ask Kishan first (send one message with all of these)
> ASK KISHAN:
> 1. **Author:** your real name (or pen name), a 2–3 line bio about your experience with AI photo prompts, a square photo (min 400×400), and optional social profile links. This goes in `src/data/authors.ts` and the author box. Google rewards a real, visible author.
> 2. **Gemini screenshots (optional but recommended):** 4 phone screenshots of you using Gemini:
>    - (a) the upload button
>    - (b) photo attached with the prompt pasted
>    - (c) the generated result
>    - (d) the download option
>
>    Blur your own face or use a non-personal photo. If you skip this, I'll publish the steps without screenshots. I will not fake them.
> 3. **"pothu tamil couple prompt" (3.6K searches):** do you know what this trend is? If yes, I'll add a prompt for it. If not, I'll leave it out.
> 4. **Publish date:** should the post go live as soon as it's built, or do you want to review it on a preview URL first? (Recommended: review first.)

Continue with Phases 2–3 while waiting. Use author `team` temporarily, but **do not publish (draft: false) until the author is real.**

---

## Phase 2 — Code changes

### 2.1 Content schema: `src/content.config.ts`
Add these **optional** fields to each `gallery` item. Existing posts must keep working.
```ts
id: z.string().regex(/^[a-z0-9-]+$/).optional(),      // anchor id, e.g. "golden-hour-mustard-field"
section: z.string().optional(),                         // e.g. "romantic"
uploads: z.union([z.literal(1), z.literal(2)]).optional(),
aspect: z.enum(['4:5', '9:16', '1:1']).optional(),
```

### 2.2 `PromptCard.astro`
- Card `id`: use `item.id` when present. Keep `prompt-{n}` as a fallback. The global number `#{n}` stays visible in the H3.
- Add a badge row under the title:
  - `📷 1 photo` / `📷 2 photos` (from `uploads`)
  - `4:5` / `9:16` (from `aspect`)
  - A "Best in Gemini" / "Best in ChatGPT" chip (from `model`, so it doesn't contradict the existing "Works with: Gemini · ChatGPT" label).
  - Use existing `Badge` styles.
- When `aspect === '9:16'`, the image box uses `aspect-[9/16]` (with a max height on desktop so the grid stays tidy) instead of `aspect-[4/5]`.
- Keep the visible "AI-generated" badge, the Copy button, the Download button and the Gemini/ChatGPT links (already `nofollow noopener`).
- **Accessibility:** the Copy button has an `aria-label` that includes the prompt title. The toast announces "Copied" via `aria-live`. Check the existing `copy.ts`.

### 2.3 `PromptGrid.astro`
- Add a `section?: string` prop. When it is set, render only the gallery items with that `section`, but keep their **global** index so the numbers run 1–74 across the page.
- Ad slots: remove the automatic "ad every 6 cards" behaviour **for this post** by adding a prop `ads={false}`. Ads on this page are placed manually in the MDX (max 4, see PAGE SPEC §3).

### 2.4 New component: `src/components/content/ChipNav.astro`
- A horizontal scrollable row of anchor chips, `<nav aria-label="Jump to section">`.
- Props: `items: {label, href}[]`.
- Mobile: horizontal scroll with snap, no wrapping, 44px tap targets. Desktop: wraps.
- Not sticky (keeps CLS and annoyance low).

### 2.5 New component: `src/components/content/PromptGenerator.astro` (the "Couple Prompt Generator")
- Markup is server-rendered: a `<form>` with 7 `<select>` fields (Photos, Style, Outfits, Place, Pose, Light, Size) using the **exact options in PAGE SPEC §6.2**, plus an output `<textarea readonly>` and a **Copy prompt** button (reuse `CopyButton` / `copy.ts`).
- **No JS fallback:** the textarea is pre-filled at build time with the prompt for the default selections. Labels are visible `<label>` elements, not placeholders only.
- JS: a small inline `<script>` (target < 3 KB minified) that rebuilds the prompt on `change` using the template in PAGE SPEC §6.2.
  - Use LOCK or LOCK2 depending on "Photos".
  - Use the special line for the 3D cartoon and watercolour styles.
  - Add NEG at the end.
- Store the LOCK, LOCK2 and NEG strings in **one shared file** (`src/data/prompt-snippets.ts`). Use that file for the generator **and** for the "Face-lock line" / "Avoid line" copy boxes in §7 of the spec, so the text is identical everywhere.
- Section wrapper: `id="generator"`, `aria-labelledby` on the H2. Style it with the brand card look from the BUILD-PROMPT. Don't make it full-bleed.
- No ad inside or directly touching this component.

### 2.6 Schema: `src/lib/schema.ts` + `PostLayout.astro`
- Add `buildPromptItemListSchema(post)`: an `ItemList` of all gallery items. Each `ListItem` has `position`, `name` (title), `url` (`{postUrl}#{id}`) and `image` (absolute 960 WebP URL).
  - Output it only for `type === 'prompts'` posts with ≥ 3 items.
- Keep the existing `BlogPosting`, `BreadcrumbList`, `ImageObject` (first 12 images) and `FAQPage` output.
- Do **not** add `HowTo`, `Review`, `AggregateRating` or `VideoObject` markup.
- `BlogPosting.dateModified` = `updatedDate ?? publishDate`.

### 2.7 Token guard: `scripts/check-content.mjs`
- Fail the build if any post file or `dist/**/*.html` contains `[LOCK`, `[NEG` or `{LOCK`. This means a token was not expanded.
- Fail if a prompts post has two gallery items with the same `id`.
- Warn if a prompts post's title contains a number ("70+") larger than its gallery length.

### 2.8 Author: `src/data/authors.ts`
- Once Kishan replies, add his author entry (`id` = his slug), with the photo in `src/assets/authors/`.
- The author page at `/authors/{id}/` must show his name, bio, photo and links (`ProfilePage` schema already exists).

Run `npm run check` and `npm run build`, then commit.

---

## Phase 3 — Images with Gemini Hydrogen

### 3.1 Create 4 fictional "stand-in couples" (reference photos)
These play the part of a user's uploaded photo, so the examples show a real "edit with face-lock" result **without using any real person**.

Generate each as a plain, front-facing, well-lit **reference photo** of two clearly adult (late 20s to 30s) fictional Indian people standing side by side, casual clothes, neutral background, 1080×1350:
- **Couple A:** North Indian; she has long straight hair, he has short hair and a light beard.
- **Couple B:** South Indian; she has curly hair in a braid, he is clean-shaven.
- **Couple C:** she has a shoulder-length bob, he wears glasses.
- **Couple D:** a slightly older married couple (late 30s), both with warm smiles.

Save them in `photopromptideas-web/assets-src/stand-ins/` as `couple-a.jpg` … `couple-d.jpg`. Never publish these files on the site; keep them only as source material. Make sure no stand-in resembles a celebrity or a known person.

**Mapping:**
- Couple A: prompts 1–20
- Couple B: prompts 21–34
- Couple C: prompts 35–58
- Couple D: prompts 59–71
- Two-photo prompts 72–74: crop Couple A into two single-person photos (left person, right person) and use them as image 1 and image 2.

### 3.2 Generate the 74 example images
For each prompt in PAGE SPEC §6:
1. Take the **expanded** prompt (LOCK, LOCK2 and NEG replaced with their full text).
2. Give Gemini Hydrogen the mapped stand-in reference photo (or the two crops for #72–74) **plus** the prompt, exactly as a user would.
3. Size: 4:5 → 1080×1350, 9:16 → 1080×1920. Save as high-quality JPG (q≈90) to `src/content/posts/couple-photo-prompts/couple-prompt-{id}.jpg`.
4. **QA each image before accepting it.** Regenerate (max 4 tries) if any of these fail:
   - Both faces look like the stand-in reference. This is the whole point of the page.
   - Exactly two people. Natural hands, no extra fingers or limbs.
   - Clearly adult, modest clothing, no suggestive pose.
   - No readable logos, brand names, signboards or watermarks.
   - Text appears **only** in prompts #3 (date stamp) and #59–62, and must be spelled correctly. Leave placeholders like `[Name 1]` filled with sample names "Aarav & Meera", year "2026", date "12.02.2020" and message "Forever us".
   - Matches the prompt (outfit, place, light, pose). If the image doesn't match, the prompt or the image is wrong. Fix one so they agree.
5. If a prompt keeps failing after 4 tries, **rewrite the prompt slightly in the spec and the post** (keep it clean and copy-ready) and note the change in your report. Do not publish an image that doesn't match its prompt.

**Plan B (no reference-image support):** generate each example from the prompt alone, with the LOCK sentence removed and replaced by "a fictional Indian couple in their late 20s". Then change the "How We Made These Examples" text to say examples were generated from the prompt text with fictional people. Tell Kishan you used Plan B.

### 3.3 Hero image
Make a 1200×630 collage of 3 accepted examples: #7 Golden Hour Mustard Field, #21 Red Saree Haveli and #41 90s Bollywood. Use sharp, not AI, so they look identical to the real results. No text on it. Save it as `couple-photo-prompts-hero.jpg`. Write a small script `scripts/make-collage.mjs` if needed.

### 3.4 Alt text
After each image is accepted, **look at it** and write the alt text using the pattern in PAGE SPEC §8. It must describe what is really in the image.

### 3.5 Metadata (recommended, optional)
If easy, mark the downloadable JPGs as AI-generated using IPTC `DigitalSourceType = trainedAlgorithmicMedia`, via `exiftool-vendored` (dev dependency) in a script `scripts/tag-ai-images.mjs` that runs on `src/content/posts/couple-photo-prompts/*.jpg`. Skip this if it complicates the build, and say so in the report. The visible "AI-generated" badge is required either way.

### 3.6 File-count check
74 images × ~3 output files ≈ 222 files. Confirm `check-content` reports the projected `dist/` file count, well under the 20k Cloudflare limit.

Commit with `feat(post): couple photo prompts — images`.

---

## Phase 4 — Write the post

### 4.1 Create `src/content/posts/couple-photo-prompts/index.mdx`
- **Frontmatter:** exactly as in PAGE SPEC §2. Add all 74 `gallery` items in PAGE SPEC §6 order, with these fields: `id`, `title`, `section`, `uploads`, `aspect`, `model`, `prompt` (expanded), `tip`, `src`, `alt`.
- **FAQs:** the 8 FAQs from PAGE SPEC §7, word for word, in `faqs:`.
  - `PostLayout.astro` already renders `data.faqs` with the FAQ component and its schema. **Do not** also write the FAQ in the MDX body; it would be duplicated.
  - Because the layout places the FAQ after the body, end the MDX body with "How We Made These Examples". The FAQ then follows automatically. That order is fine.
  - Make sure the FAQ heading the layout renders reads "Couple Prompt FAQs". Add a `faqTitle` frontmatter field, or a prop, if needed.
- `draft: true` until Phase 6 is done.

### 4.2 Body (MDX)
Follow the layout in PAGE SPEC §3 and the copy in §4 and §7 exactly. Skeleton:
```mdx
import ChipNav from '@components/content/ChipNav.astro';
import PromptGrid from '@components/content/PromptGrid.astro';
import PromptGenerator from '@components/content/PromptGenerator.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import CopyButton from '@components/content/CopyButton.astro';
import AdSlot from '@components/ads/AdSlot.astro';
import Callout from '@components/ui/Callout.astro';
import { LOCK, NEG } from '@data/prompt-snippets';

{intro paragraph — PAGE SPEC §4}

<HowToSteps tool="both" steps={[...3 steps from §4...]} />
<p>Tip line…</p>

<ChipNav items={[{label:'Trending',href:'#trending-couple-prompts'}, …]} />

<AdSlot placement="in-article" />

## Trending Couple Prompts (November 2026)
{section intro}
<PromptGrid section="trending" ads={false} />

## Free Couple Prompt Generator
{intro}
<PromptGenerator />

<AdSlot placement="in-article" />

## Romantic Couple AI Prompts
…and so on for every section…
```
- H2 ids must match the chip hrefs. Check the auto-generated slug ids from the headings and use those.
- Place the 4 `AdSlot`s exactly where PAGE SPEC §3 says.
- **Fix table:** a normal Markdown table. Put the "Reply with this" cells in inline code so users can copy them. A copy button per row is a nice-to-have.
- **Internal links:**
  - `/ai-photo-prompts/couple/` (category hub)
  - `/occasions/couple-love/`
  - `/photo-ideas/`
  - **Only** published posts. Run `scripts/check-links.mjs` and fix every broken link.
- **External links:** Gemini, ChatGPT, Google Gemini Apps Privacy Hub, OpenAI privacy. All `rel="nofollow noopener"` with `target="_blank"`.
- **"Updated" label:** the visible "Updated <date>" uses the existing `LastUpdated` component.
- **"How We Made These Examples":** fill in the real month and year, and the method actually used (reference stand-ins or Plan B).

### 4.3 Demo post
Delete the old `demo-couple-photo-prompts` draft folder, so there are no two couple pages and no duplicate images. Check that nothing links to it, then confirm the build.

Commit with `feat(post): couple photo prompts — content`.

---

## Phase 5 — QA (all must pass; paste the results in your report)

**Build & content**
- [ ] `npm run check` and `npm run build`: 0 errors. The token guard passes (no `[LOCK]`/`[NEG]` anywhere).
- [ ] 74 cards render, numbered 1–74. Every card has an image, title, badges, full prompt, tip, Copy and Download.
- [ ] The count in the title/H1/subhead/intro equals the number of gallery items.
- [ ] Every Copy button copies the **full** prompt (test 5 random cards and the generator).
- [ ] The generator changes the output for every select, switches LOCK/LOCK2 for 1 vs 2 photos, and shows the default prompt with JS disabled.
- [ ] All chips jump to the right section. All "#n" links in the ChatGPT section land on the right card.

**SEO (view the built HTML)**
- [ ] `<title>` = seoTitle. Meta description = spec text (120–160 characters). Canonical is absolute with a trailing slash. `robots` includes `max-image-preview:large`.
- [ ] Exactly one H1. The H2 order matches PAGE SPEC §3. Prompt titles are H3.
- [ ] JSON-LD validates (paste it into https://validator.schema.org): BlogPosting, BreadcrumbList, ItemList (74), ImageObject, FAQPage. FAQ text equals the visible text.
- [ ] `/image-sitemap.xml` lists the hero and gallery images for `/couple-photo-prompts/`. The URL is in the sitemap. RSS includes the post.
- [ ] OG/Twitter tags use the hero (1200×630).
- [ ] All prompt text is present in the raw HTML (`curl` the built page and grep for 3 random prompt sentences).

**Performance & UX** (Lighthouse mobile on `astro preview`, as done before)
- [ ] Performance ≥ 90, SEO = 100, Accessibility ≥ 95, Best Practices ≥ 95.
- [ ] LCP < 2.5 s, CLS < 0.1. Only the hero is eager; all cards are `loading="lazy"` with width and height set.
- [ ] Total transferred on first load (before scrolling) < 600 KB.
- [ ] No horizontal scroll at 360 px width. Tap targets ≥ 44 px. Dark mode looks right.

**Policy** (PAGE SPEC §9): go through every checkbox and confirm it.

---

## Phase 6 — Publish
1. Only after Phase 5 passes **and** the real author is set: set `draft: false` and `publishDate` = today.
2. Run `npm run build` one last time and commit with `feat(post): publish couple photo prompts`.
3. ASK KISHAN to:
   - push and deploy to Cloudflare Pages, or deploy yourself if he has given you access
   - submit `https://photopromptideas.com/couple-photo-prompts/` in **Google Search Console → URL Inspection → Request indexing**
   - submit `sitemap-index.xml` and `image-sitemap.xml` in Search Console, if not already done

---

## Final report to Kishan (write this when done)
- What was built (components, schema changes) and every new npm package with its reason
- The image method used (stand-ins or Plan B) and any prompts you rewrote, with a reason
- Lighthouse scores (mobile) and the validator results
- Any open items still needing Kishan (author, screenshots, pothu prompt, deploy)
- Screenshots of the page: top, a prompt card, the generator, the fix table (mobile and desktop)
