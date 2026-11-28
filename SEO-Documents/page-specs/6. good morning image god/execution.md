# EXECUTION PLAN — Build the "Good Morning God Images" HUB (post #6)

**To:** Antigravity (Gemini), working as a senior Astro developer, SEO expert and visual designer.
**Image generation:** Gemini Hydrogen makes the **art only**. The text is added by `scripts/compose-wishes.mjs`.

**Read these first, fully:**
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` §3
2. `page-spec.md` (this folder): **the source of truth**
3. `SEO-Documents/page-specs/4. shiv good morning images/execution.md`: the shared wishes components (gallery sections, share, `WishList`, composer, guard). **Reuse them.**
4. The published Shiv post (`src/content/posts/shiv-good-morning-images/`): to avoid duplicate art and to link to it

**Working rules:** as before. Run `npm run check` and `npm run build` after each phase, commit after each phase, never fake anything.
**Timing:** week 3, at least 3 days after the Bengali post (or after Shiv, if Bengali is delayed). **The Shiv post must already be live**, because the Monday section links to it.

---

## Phase 0 — Prerequisites

1. The Shiv post is published, and its shared components work.
2. Run `git status` (clean), then `npm run check` and `npm run build`.

---

## Phase 1 — Ask Kishan (one message)

> ASK KISHAN:
> 1. **Hindi proofreader:** can the same person who checked the Shiv page check these 143 lines (108 images + 35 quotes)? I'll send the review sheet and a contact sheet.
> 2. **Deity check:** can someone with good knowledge of Hindu iconography look at the contact sheet? Each image must clearly show the right deity (Vishnu, Shani Dev, Santoshi Maa and Saraswati are the easiest to get wrong).
> 3. **Go-live date:** week 3. Preview first?

---

## Phase 2 — Code changes

### 2.1 New component `src/components/content/TodaySpecial.astro`
- **Props:** `days: { key: 'monday' | … | 'sunday'; label: string; deity: string; href: string }[]` (7 items, in Monday→Sunday order).
- **Server HTML (works without JS):** an `<h2>` or `<h3>` "Today Special Good Morning God Images" (the heading level depends on its place in the layout; use H3 inside the intro area), the text "Pick today's day:", and a row of 7 chips (`<a href="#…">Monday · Shiv</a>` …). Reuse the `ChipNav` styles.
- **Inline script (< 1.5 KB):**
  - Compute `new Date().getDay()` in the visitor's local time.
  - Add a "Today" badge to the matching chip and move it to the first position (using CSS `order`, not by moving DOM nodes, to avoid layout shift).
  - Fill a reserved line: `Today is {Day}: see {deity} good morning images →` linking to that section.
  - **Reserve the line's height in CSS** (a fixed min-height), so the text appearing does not cause CLS.
- No cookies, no storage, no tracking.

### 2.2 WishList with H3 groups
The Shiv `WishList` already supports titled groups. Use 2 groups (Hindi, English).

### 2.3 Anchor ids
Day H2s contain "(Somvar)" and similar, which makes long auto-slugs. Use explicit ids if MDX supports them (`## … {#monday}`). Otherwise read the generated ids and use those in the chips and in `TodaySpecial`. The `href`s must work.

Run `npm run check` and `npm run build`. Commit `feat(wishes): TodaySpecial weekday box`.

---

## Phase 3 — Images

### 3.1 Generate the 108 art pieces (Gemini Hydrogen)
Art prompt template:

> {Scene from page-spec §6}. Soft painterly devotional digital art, warm morning light, clean composition, respectful traditional Hindu iconography: {the deity's line from the page-spec §5 iconography table}. Calm, kind, divine expression. Leave the {top or bottom} third calm and empty for text. No text, no letters, no watermark, no logo, no other religions' symbols. {1:1 square / 9:16 vertical}.

**Special rules:**
- **#45–#48 (Sai Baba):** **no human figure or face at all.** Only padukas, a dhuni, a lamp, a white cloth and flowers. If a figure appears, regenerate.
- **#74 and #79:** hands only / a small silhouette, no face.
- **Monday #1–#12:** must look clearly **different** from the Shiv page's 100 images, with different compositions and settings. Compare them with the Shiv contact sheet before accepting.
- **Shani Dev #61, #63, #65, #72:** calm and dignified, never scary.
- **Durga #55, #56, #99, #104:** calm protective face. The weapons are traditional, but there is no blood and no demon scene.

Save each one to `assets-src/wishes/good-morning-god-images/art/{id}.png`.

**Art QA (regenerate up to 4 times):**
- correct iconography
- the deity matches the row
- two hands where expected (Vishnu: four arms)
- no fake letters
- no real temple
- a calm text area

### 3.2 Compose
1. Write `assets-src/wishes/good-morning-god-images/manifest.json` with all 108 rows (exact text, `lang`, `place`).
   - Vary the fonts by day, so each day looks distinct:

     | Font | Days / sections |
     |---|---|
     | Yatra One | Mon, Tue |
     | Tiro Devanagari Hindi | Wed, Thu, Fri |
     | Kalam Bold | Sat, Sun |
     | Noto Sans Devanagari Bold | More Gods |
     | Poppins SemiBold | English lines |
2. Run `node scripts/compose-wishes.mjs …/manifest.json --prefix god-good-morning`.
3. **Composite QA:**
   - The text equals the spec, letter by letter.
   - It is readable at 360 px.
   - It does not cover the deity's face.
   - The mantras and the Hanuman Chalisa line (#22) are exact.
4. Run `--contact-sheet` and `--review-md`, and send them to the proofreader and the deity checker (Phase 1). Apply the fixes to the manifest, the spec and the post, then recompose.

### 3.3 Hero
1200×630 collage of the **text-free art** of #25, #73 and #49. Save as `src/content/posts/good-morning-god-images/god-good-morning-hero.jpg`.

### 3.4 Alt text, IPTC, dedupe
- Write alt text after viewing each image (page-spec §5 pattern). **It must name the deity.**
- Run the IPTC script.
- Run the hash check: no reuse from Shiv or any other post.

Commit `feat(post): god good morning hub — images`.

---

## Phase 4 — Write the post

### 4.1 `src/content/posts/good-morning-god-images/index.mdx`
- **Frontmatter:** page-spec §2 with `draft: true`.
  - 108 `gallery` items. `section` values: `monday` … `sunday`, `krishna`, `ram`, `devi`, `saraswati`.
- **FAQs:** the 7 from page-spec §7, word for word.

### 4.2 Body

```mdx
import ChipNav from '@components/content/ChipNav.astro';
import TodaySpecial from '@components/content/TodaySpecial.astro';
import ImageGallery from '@components/content/ImageGallery.astro';
import WishList from '@components/content/WishList.astro';
import HowToSteps from '@components/content/HowToSteps.astro';
import AdSlot from '@components/ads/AdSlot.astro';

{intro}

<TodaySpecial days={[{key:'monday',label:'Monday',deity:'Shiv',href:'#monday'}, …]} />

### Which god on which day?
{table + muted line}

<ChipNav items={[...]} />

## Monday (Somvar) Good Morning God Images: Lord Shiva
{intro, with a link to /shiv-good-morning-images/}
<ImageGallery items={frontmatter.gallery} slug={frontmatter.slug} section="monday" />
… the other days, then:

## More Good Morning God Images
{intro}
### Radha-Krishna Good Morning Images
<ImageGallery … section="krishna" />
… ram, devi, saraswati …

## Good Morning God Quotes in Hindi & English
<WishList idPrefix="god-wish" groups={[{title:'In Hindi',lang:'hi',items:[...20]},{title:'In English',lang:'en',items:[...15]}]} />
…
```

**Notes:**
- **Ads:** 3, at the page-spec §3 places.
- **Internal links:**
  - `/shiv-good-morning-images/` (Monday intro)
  - `/sunday-good-morning-images-with-quotes/` (Sunday intro), **only if published**. If the Sunday post isn't live yet, leave the link out and add it when it is.
  - `/wishes-images/good-morning/`
  - run `check-links`
- **After this post is live:** add a link to it from the Shiv post's related area, or from one sentence in the Shiv intro ("See good morning images for every god, day by day"). This is a real content edit, so update the Shiv post's `updatedDate`.

Commit `feat(post): god good morning hub — content`.

---

## Phase 5 — QA (paste the results in the report)

**Content & build**
- [ ] `npm run check` and `npm run build`: 0 errors and 0 warnings.
- [ ] 108 images = the title count. Each day has 12; More Gods has 8 / 6 / 6 / 4.
- [ ] Manual deity pass: open the contact sheet and confirm that the deity = the title = the alt text = the section for all 108. List any fixes.
- [ ] Sai images #45–#48 contain no face or figure.
- [ ] The Today box:
  - With JS off: 7 chips, all linking correctly.
  - With JS on: today's chip is badged and first, and the "Today is…" line links correctly.
  - CLS = 0 from the box. Test by faking the date for 2 different days in devtools.
- [ ] Share, Download (`god-good-morning-{id}.jpg`) and Copy work (as in the Shiv QA).
- [ ] The WishList shows 35 lines with Copy and WhatsApp.

**SEO**
- [ ] `<title>` = seoTitle. Description = spec. Canonical = `https://photopromptideas.com/good-morning-god-images/`.
- [ ] One H1. Day H2s in order. More Gods uses H3s.
- [ ] JSON-LD valid. FAQ = visible.
- [ ] All 108 images are in the image sitemap. All text is in the raw HTML.

**Performance:** 108 images make this the heaviest page.
- Lighthouse mobile ≥ 90 / 100 / 95 / 95.
- LCP < 2.5 s, CLS < 0.1.
- First load < 600 KB, and every gallery image lazy-loads.
- Note the total weight after a full scroll.
- If Performance < 90, consider showing the "More Gods" sections collapsed in `<details>` (the HTML is still crawlable). Tell Kishan before doing it.

**Policy:** go through page-spec §9 and GOOGLE-SAFE-RULES §3 and §6.

---

## Phase 6 — Publish

1. After QA and Kishan's go:
   - Set `draft: false` and `publishDate` = today.
   - Run `npm run build` and commit `feat(post): publish good morning god images hub`.
2. Add the hub link to the Shiv post (see 4.2) and rebuild.
3. ASK KISHAN to deploy and request indexing for both URLs (the hub, and Shiv because it was updated).
4. **Suggest:** 7 Pinterest boards or sections, one per weekday, with 3–4 pins each. Pinterest holds 4 of the top 5 slots.

---

## Final report to Kishan

- The `TodaySpecial` component, and how CLS was avoided.
- The proofreader's and deity checker's fixes.
- Lighthouse, page weight and validator results.
- Screenshots: the Today box (JS on and off), a day section, More Gods, the WishList, mobile and desktop.
