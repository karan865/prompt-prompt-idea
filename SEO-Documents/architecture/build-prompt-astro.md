# BUILD PROMPT: PhotoPromptIdeas.com (Astro + Cloudflare Pages)

---

## 👉 Pehle ye padho (Hinglish, sirf aapke liye)

**Ye file kya hai:** Antigravity (Gemini) ke liye website banane ka poora instruction set. Isme design system, tech stack, SEO, speed, folder structure aur testing sab kuch hai.

**Kaise use karna hai:**
1. Antigravity me workspace kholo (`d:\1_programmins\6. kkcgyan.com`). Ye file isi folder me hai.
2. Sabse strong model chuno jo aapke paas available ho. Design aur architecture ke liye bada model better result deta hai. Flash se bhi ban jayega, lekin har phase ke baad dhyan se check karna.
3. Agent ko ye message do:
   > Read the file `BUILD-PROMPT - PhotoPromptIdeas Website (Astro).md` completely. Then execute **Phase 1 only**. Stop after Phase 1 and show me what you did and how to run it.
4. Har phase ke baad `npm run dev` chala kar browser me dekho. Theek lage to bolo: *"Phase 1 approved. Now do Phase 2."*
5. Ek baar me saare phases mat karwana. Phase-by-phase karwane se galtiyan kam hoti hain.
6. Posts likhne ka kaam **agla step** hai (alag prompt). Abhi sirf setup + design + templates + SEO banana hai.

**Phases:** 1 Setup → 2 Design system + components → 3 Page templates → 4 SEO + performance → 5 QA + Cloudflare deploy

---
---

# THE PROMPT (give everything below to the agent)

## 0. Your role and the goal

You are acting as **three senior specialists at once**:
- **Senior Frontend Engineer** (Astro, TypeScript, Tailwind, Web Performance)
- **Senior Technical SEO Expert** (Google Search, Google Images, Discover, structured data)
- **Senior UI/UX Designer** (modern editorial + gallery design, accessibility)

**Goal:** Build the complete foundation of **PhotoPromptIdeas.com**: project setup, design system, reusable components, page templates, SEO and performance infrastructure, and Cloudflare Pages deployment config. Blog posts will be written in a later step. For now, build everything posts need, plus 3 draft demo posts so the design can be previewed.

**Quality bar:** The site must look **premium, modern and beautiful**, at the level of Unsplash × Linear × Pinterest. It must score **95+ on Lighthouse mobile Performance** and **100 on SEO**. When in doubt, choose: fewer JavaScript bytes, more semantic HTML, more whitespace, better typography.

**Working rules for you (the agent):**
- Work **phase by phase** (Section 17). At the end of each phase, stop and report: what you built, files changed, how to run it, and anything you could not do.
- Before writing code in Phase 1, write a short implementation plan and confirm the installed Astro version. **If an API in this document differs from the installed Astro/Tailwind version, follow the official docs of the installed version.** The code in this file is reference intent, not copy-paste law.
- Never add a backend, server functions, database or SSR adapter. The output must be 100% static files.
- After each phase, run `npm run build`. It must pass with no errors. Also run `npx astro check`, which must pass with no type errors.
- If you can open a browser, visually check every new page at **375px, 768px and 1280px** widths, in **light and dark mode**.

---

## 1. Project context

**Brand:** Photo Prompt Ideas · **Domain:** `https://photopromptideas.com` · **Language:** English (some Hindi text blocks)
**Audience:** India (largest traffic) + USA (highest ad value) + other English-speaking countries.
**Business model:** Google AdSense (later), Pinterest/Discover traffic, Phase 2 free browser tools.

**What the site is:** An **"Occasion Photo Hub"**. For every life occasion (birthday, couple & wedding, maternity & baby, family, good morning, festivals, Christmas, graduation), it offers **4 content pillars**:

| Pillar | Slug | What a page contains | Example |
|---|---|---|---|
| **AI Photo Prompts** | `ai-photo-prompts` | AI-generated sample images. Under each image: the exact prompt (copy button), "How to use in Gemini/ChatGPT" steps, variations, FAQ | "Gemini AI Couple Photo Prompts" |
| **Wishes Images** | `wishes-images` | Gallery of AI-made greeting images with download buttons; optional prompt to recreate | "Good Morning Images in Hindi" |
| **Photo Ideas** | `photo-ideas` | Pose / outfit / shoot ideas with AI concept images, numbered tips, checklists, FAQ | "Maternity Photo Shoot Ideas & Poses" |
| **Photo Guides** | `photo-guides` | Informational guides with tables and checklists | "US Passport Photo Requirements (2x2)" |
| *(Phase 2, not now)* Tools | `tools` | Browser-only image tools | Passport photo maker, image resizer |

**Important content facts the design must support:**
- Image-heavy pages: 10-20 images per post, mostly **portrait 4:5** (Pinterest-friendly). Some are 1:1 or 16:9.
- Every AI image is labeled **"AI-generated"**.
- Prompts are long text (50-150 words). They must be easy to read and **one-tap copy** on mobile.
- Users are mostly on **mobile (Android, mid-range phones, slow 4G in India)**. Speed matters more than effects.
- Some pages contain Hindi/Marathi text (Devanagari). Wrap them in `lang="hi"` / `lang="mr"`.

---

## 2. Hard constraints

1. **Static only.** Astro static output (`output: 'static'`), no adapter, no server endpoints at runtime (build-time endpoints like `sitemap` / `robots.txt` are fine).
2. **Hosting: Cloudflare Pages free plan.**
   - Max **20,000 files per deployment** and **25 MiB per file**. Design the image pipeline to stay well under this (Section 12.3).
   - 500 builds per month.
3. **No external runtime dependencies** for core UX: no Google Fonts CDN, no jQuery, no CSS frameworks from CDN, no icon fonts. Self-host everything. *(Only exceptions: AdSense script later, Cloudflare Web Analytics.)*
4. **No heavy UI kits** (no React, shadcn, Bootstrap, MUI, daisyUI). Hand-build components with Tailwind. Use small vanilla TypeScript for interactivity, loaded only on pages that need it.
5. **JavaScript budget:** ≤ 15 KB (gzipped) of first-party JS on a post page; 0 KB on pages without interactivity.
6. **Accessibility:** WCAG 2.2 AA.
7. **No hotlinked or copyrighted images.** Demo images are generated locally (Section 16).

---

## 3. Tech stack and packages

Use the **latest stable** versions at install time. Use Node.js LTS (the version the installed Astro requires).

```bash
# Create the project in a new folder next to this file
npm create astro@latest photopromptideas-web -- --template minimal --typescript strict --install --git
cd photopromptideas-web

# Official integrations (let the CLI configure them)
npx astro add tailwind
npx astro add mdx
npx astro add sitemap

# Styling + UI
npm i -D @tailwindcss/typography
npm i astro-icon @iconify-json/lucide

# Self-hosted fonts (variable where available)
npm i @fontsource-variable/inter @fontsource-variable/bricolage-grotesque @fontsource-variable/jetbrains-mono @fontsource/noto-sans-devanagari

# Feeds, search, utilities
npm i @astrojs/rss
npm i -D pagefind
npm i reading-time
```

**Why these choices:**
| Package | Purpose |
|---|---|
| Astro (static) | Pure HTML output, zero JS by default, built-in image optimization (`astro:assets` + sharp) |
| Tailwind CSS (v4 via `astro add`) | Design tokens in CSS `@theme`, tiny CSS output |
| `@tailwindcss/typography` | Beautiful long-form article text (`prose`) |
| `astro-icon` + Lucide | SVG icons inlined at build time (0 JS, no icon font) |
| Fontsource | Self-hosted fonts, no third-party requests |
| `@astrojs/mdx` | Posts can use components (PromptCard, Gallery, FAQ) |
| `@astrojs/sitemap` | XML sitemap with lastmod |
| `@astrojs/rss` | RSS feed (helps discovery and Pinterest/feeds) |
| Pagefind | Static full-text search, no backend |

Do not add other dependencies without a clear reason. If you add one, explain why in the phase report.

---

## 4. Folder structure

```
photopromptideas-web/
├── public/
│   ├── favicon.svg, favicon.ico, apple-touch-icon.png, site.webmanifest
│   ├── og-default.jpg               (1200x630, brand image)
│   ├── ads.txt                       (placeholder comment until AdSense approval)
│   ├── _headers                      (Cloudflare headers, Section 15)
│   └── _redirects                    (Cloudflare redirects, Section 15)
├── scripts/
│   ├── make-placeholders.mjs         (generates demo images with sharp)
│   └── check-content.mjs             (validates slugs, alt text, duplicates; runs before build)
├── src/
│   ├── assets/brand/                 (logo source files)
│   ├── components/
│   │   ├── layout/   Header.astro, Footer.astro, MobileNav.astro, SkipLink.astro, ThemeToggle.astro
│   │   ├── seo/      SEO.astro, JsonLd.astro, Breadcrumbs.astro
│   │   ├── ui/       Button.astro, Chip.astro, Badge.astro, Card.astro, SectionHeading.astro, Callout.astro, Toast.astro, Icon wrappers
│   │   ├── content/  PromptCard.astro, ImageGallery.astro, ImageCard.astro, Lightbox.astro, DownloadButton.astro,
│   │   │             CopyButton.astro, HowToSteps.astro, FAQ.astro, TOC.astro, Checklist.astro, ComparisonTable.astro,
│   │   │             PoseIdea.astro, KeyTakeaways.astro, AIDisclosure.astro, LastUpdated.astro, AuthorBox.astro, ShareBar.astro
│   │   ├── discovery/ PostCard.astro, PostGrid.astro, CategoryCard.astro, OccasionCard.astro, PillarCard.astro,
│   │   │              RelatedPosts.astro, TrendingRail.astro, SearchModal.astro
│   │   └── ads/      AdSlot.astro
│   ├── content/
│   │   └── posts/<slug>/index.mdx + images (one folder per post, images co-located)
│   ├── content.config.ts            (collections + Zod schemas)
│   ├── data/
│   │   ├── site.ts                  (name, url, socials, author defaults)
│   │   ├── taxonomy.ts              (pillars, categories, occasions)
│   │   └── authors.ts
│   ├── layouts/
│   │   ├── BaseLayout.astro         (html shell, SEO, fonts, theme script)
│   │   ├── PostLayout.astro         (article shell; variants per post type)
│   │   └── HubLayout.astro
│   ├── lib/                         (pure TS helpers: urls, seo, schema builders, images, related-posts)
│   ├── pages/
│   │   ├── index.astro
│   │   ├── [slug].astro             (all posts, flat URLs)
│   │   ├── [pillar]/index.astro     (pillar hubs)
│   │   ├── [pillar]/[category].astro (category hubs)
│   │   ├── occasions/index.astro, occasions/[occasion].astro
│   │   ├── authors/[author].astro
│   │   ├── about.astro, contact.astro, privacy-policy.astro, terms.astro, ai-disclosure.astro,
│   │   │   image-license.astro, editorial-policy.astro, disclaimer.astro
│   │   ├── search.astro             (noindex)
│   │   ├── styleguide.astro         (noindex, excluded from sitemap)
│   │   ├── 404.astro
│   │   ├── rss.xml.ts, robots.txt.ts, image-sitemap.xml.ts
│   ├── scripts/                     (tiny client TS: copy.ts, lightbox.ts, theme.ts, search.ts, share.ts, toc.ts)
│   └── styles/global.css            (Tailwind import + @theme tokens + base styles)
├── astro.config.mjs
└── README.md                        (how to run, add a post, deploy)
```

---

## 5. Configuration

### 5.1 `astro.config.mjs` (intent)
```js
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import tailwindcss from '@tailwindcss/vite'; // or whatever `astro add tailwind` configured

export default defineConfig({
  site: 'https://photopromptideas.com',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    mdx(),
    icon(),
    sitemap({
      filter: (page) => !/\/(search|styleguide)\//.test(page),
      // add lastmod from post updatedDate (use serialize())
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  image: { /* default sharp service; keep remote domains empty */ },
});
```

### 5.2 Scripts in `package.json`
```json
{
  "scripts": {
    "dev": "astro dev",
    "check": "astro check && node scripts/check-content.mjs",
    "build": "node scripts/check-content.mjs && astro build && pagefind --site dist",
    "preview": "astro preview",
    "placeholders": "node scripts/make-placeholders.mjs"
  }
}
```

### 5.3 Environment variables (`.env.example`)
```
PUBLIC_SITE_URL=https://photopromptideas.com
PUBLIC_ADSENSE_CLIENT=            # empty until approved, e.g. ca-pub-XXXXXXXX
PUBLIC_GSC_VERIFICATION=          # optional meta verification (DNS verification preferred)
```
All ad code must be completely absent from HTML when `PUBLIC_ADSENSE_CLIENT` is empty.

### 5.4 TypeScript
Strict mode. Path aliases: `@components/*`, `@layouts/*`, `@lib/*`, `@data/*`, `@styles/*`.

---

## 6. Content model

### 6.1 Taxonomy (`src/data/taxonomy.ts`)

Export typed arrays. Each item: `slug`, `name`, `shortName`, `description` (for hub meta + intro, 140-160 chars), `icon` (lucide name), `accent` (token name).

**Pillars:**
| slug | name | icon |
|---|---|---|
| `ai-photo-prompts` | AI Photo Prompts | `sparkles` |
| `wishes-images` | Wishes Images | `image` |
| `photo-ideas` | Photo Ideas | `camera` |
| `photo-guides` | Photo Guides | `book-open` |

**Categories (each belongs to one pillar):**
| pillar | category slugs |
|---|---|
| ai-photo-prompts | `couple`, `family`, `men`, `women`, `saree`, `birthday`, `wedding`, `festival`, `styles`, `editing`, `trending`, `chatgpt` |
| wishes-images | `good-morning`, `good-night`, `blessings`, `birthday-wishes`, `shayari`, `festival-wishes`, `holiday-wishes` |
| photo-ideas | `maternity`, `engagement`, `family-photos`, `senior-graduation`, `newborn-baby`, `poses`, `captions` |
| photo-guides | `passport-photos`, `print-sizes`, `frames` |

**Occasions (cross-pillar hubs):**
| slug | name | icon |
|---|---|---|
| `birthday` | Birthday | `cake` |
| `couple-love` | Couple & Love | `heart` |
| `wedding-engagement` | Wedding & Engagement | `gem` |
| `maternity-baby` | Maternity & Baby | `baby` |
| `family` | Family | `users` |
| `good-morning` | Good Morning & Daily Wishes | `sun` |
| `indian-festivals` | Indian Festivals | `flame` |
| `christmas-holidays` | Christmas & Holidays | `tree-pine` |
| `graduation-senior` | Graduation & Senior | `graduation-cap` |

### 6.2 Collection schema (`src/content.config.ts`)

Use the Content Layer API of the installed Astro version (`glob` loader, base `./src/content/posts`). Images are co-located in each post folder and typed with the `image()` schema helper, so they are optimized at build time.

```ts
// intent, adapt to installed Astro API
const post = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) => z.object({
    title: z.string().min(20).max(70),               // H1
    seoTitle: z.string().max(60).optional(),         // <title>, falls back to title
    description: z.string().min(120).max(160),       // meta description
    slug: z.string().regex(/^[a-z0-9-]+$/),          // flat URL: /{slug}/
    type: z.enum(['prompts', 'wishes', 'ideas', 'guide']),
    pillar: z.enum(['ai-photo-prompts', 'wishes-images', 'photo-ideas', 'photo-guides']),
    category: z.string(),                             // must exist in taxonomy for that pillar (validate)
    occasions: z.array(z.string()).default([]),       // must exist in taxonomy (validate)
    countries: z.array(z.enum(['in', 'us', 'global'])).default(['global']),
    keywordIds: z.array(z.string()).default([]),      // e.g. ["A09","UM01"] from keyword research files
    mainKeyword: z.string(),
    supportingKeywords: z.array(z.string()).default([]),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('team'),
    hero: z.object({ src: image(), alt: z.string().min(15) }),
    ogImage: image().optional(),                       // 1200x630 preferred
    gallery: z.array(z.object({
      src: image(),
      alt: z.string().min(15),                          // descriptive, no keyword stuffing
      title: z.string().optional(),
      prompt: z.string().optional(),                    // exact prompt used
      model: z.enum(['gemini', 'chatgpt', 'other']).optional(),
      downloadable: z.boolean().default(true),
      lang: z.string().optional(),                      // 'hi' if image text is Hindi
    })).default([]),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    featured: z.boolean().default(false),
    trending: z.boolean().default(false),
    draft: z.boolean().default(false),
    noindex: z.boolean().default(false),
  }),
});
```

**`scripts/check-content.mjs` must fail the build if:**
- two posts share a `slug`, or a slug collides with a reserved route (`about`, `contact`, `search`, `occasions`, pillar slugs, etc.)
- `category` / `occasions` are not in the taxonomy
- any gallery image is missing `alt`, or an alt is duplicated within a post
- `description` length is outside 120-160 characters
- more than 24 gallery images in one post (performance + file-count guard)

Drafts (`draft: true`) render in `astro dev` but are excluded from production builds, sitemaps, RSS, search and related posts.

---

## 7. URL structure and routing

| Page | URL | Notes |
|---|---|---|
| Home | `/` | |
| Post | `/{slug}/` | **Flat, short, keyword URLs** (e.g. `/couple-photo-prompts/`). Recategorizing never breaks URLs. |
| Pillar hub | `/{pillar}/` | e.g. `/ai-photo-prompts/` |
| Category hub | `/{pillar}/{category}/` | e.g. `/ai-photo-prompts/couple/` |
| Occasions index | `/occasions/` | |
| Occasion hub | `/occasions/{occasion}/` | Posts from all pillars for that occasion, grouped by pillar |
| Author | `/authors/{author}/` | E-E-A-T |
| Static pages | `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/ai-disclosure/`, `/image-license/`, `/editorial-policy/`, `/disclaimer/` | |
| Search | `/search/` | `noindex, follow` |
| Feeds | `/rss.xml`, `/sitemap-index.xml`, `/image-sitemap.xml`, `/robots.txt` | |

Rules:
- Always trailing slash. Lowercase. Hyphens. No dates in URLs.
- Hubs with **fewer than 3 published posts** render but get `noindex, follow` and are excluded from the sitemap (avoid thin pages). Show them in navigation only when they have ≥ 1 post.
- Every post links to its category hub, pillar hub and each occasion hub (breadcrumbs + chips).

---

## 8. Design system

### 8.1 Design direction
**Mood words:** warm, creative, festive-but-clean, trustworthy, airy, premium.
**References:** Unsplash (gallery), Linear / Vercel (polish, typography, subtle gradients), Pinterest (discovery, portrait cards), Notion (reading comfort).
**Signature elements:**
1. A **"Sunrise" gradient** (iris → orchid → marigold) used sparingly: logo mark, hero headline highlight, primary CTA hover glow, "Trending" badge. Never as large background floods.
2. **Portrait image cards (4:5)** with large rounded corners and a soft hover lift.
3. **Prompt cards** that feel like a premium "recipe card": image on top, prompt in a calm monospace block, one big **Copy** button.
4. Generous whitespace, strong typographic hierarchy, very few borders.

### 8.2 Color tokens (define in `@theme` + CSS variables; dark mode via `.dark` class on `<html>`)

**Light:**
| Token | Value | Use |
|---|---|---|
| `--bg` | `#FBFAF8` | page background (warm off-white) |
| `--surface` | `#FFFFFF` | cards |
| `--surface-2` | `#F4F2EE` | prompt block, subtle sections |
| `--border` | `#E7E3DC` | hairlines |
| `--text` | `#17151F` | body text |
| `--text-muted` | `#5E5A6B` | meta text (check AA on bg) |
| `brand-50…900` | `#F3F1FF #E8E4FF #D2CBFF #B3A8FF #8F7CFF #6E56F8 #5B3FE6 #4B31C4 #3D299E #2F2278` | Iris (primary) |
| `accent-400/500/600` | `#FFB547 #F59E0B #D97706` | Marigold (festive accent, badges) |
| `rose-500` | `#F43F5E` | hearts, "Popular" |
| `success-600` | `#16A34A` | "Copied!" state |
| `--gradient-sunrise` | `linear-gradient(135deg, #6E56F8 0%, #C845E8 50%, #FF8A3D 100%)` | signature |

**Dark:**
| Token | Value |
|---|---|
| `--bg` | `#0C0B12` |
| `--surface` | `#15131D` |
| `--surface-2` | `#1D1A28` |
| `--border` | `#2A2638` |
| `--text` | `#EEECF5` |
| `--text-muted` | `#A6A1B8` |
| links / primary | `brand-400` (`#8F7CFF`) |

Rules: primary button = `brand-600` background + white text (verify ≥ 4.5:1). Link color in light mode = `brand-700`. Check every text/background pair for WCAG AA. Images never get dimmed overlays except on hover for action buttons.

### 8.3 Typography
| Role | Font | Weights | Notes |
|---|---|---|---|
| Display / headings | **Bricolage Grotesque Variable** | 600-800 | letter-spacing `-0.02em`, line-height 1.05-1.15 |
| Body / UI | **Inter Variable** | 400, 500, 600 | line-height 1.65 for prose, 1.4 for UI |
| Prompt text | **JetBrains Mono Variable** | 400 | 15px mobile / 15.5px desktop, line-height 1.7 |
| Devanagari | **Noto Sans Devanagari** | 400, 600 | load **only** on pages whose frontmatter or blocks use `lang="hi"`/`"mr"` |

Fluid scale with `clamp()`:
- `h1`: `clamp(2.1rem, 1.5rem + 3vw, 3.75rem)`
- `h2`: `clamp(1.6rem, 1.3rem + 1.5vw, 2.4rem)`
- `h3`: `clamp(1.25rem, 1.15rem + .6vw, 1.5rem)`
- body: `1.0625rem` (17px), small: `0.875rem`

Font loading: import only needed weights/subsets (latin; devanagari only where needed). `font-display: swap`. Preload only the Inter variable latin file and the Bricolage latin file (one `<link rel="preload">` each). Use `size-adjust`/fallback metrics (e.g. a metric-matched `Arial` fallback) to minimize CLS.

### 8.4 Spacing, radius, elevation, motion
- 4px grid. Section vertical padding: 64px mobile, 96px desktop. Content max-widths: prose `68ch`, wide `1200px`, full gallery `1320px`.
- Radius: `sm 10px`, `md 14px`, `lg 20px`, `xl 28px`, buttons/chips `9999px`.
- Shadows (light): `0 1px 2px rgb(23 21 31 / .06), 0 8px 24px -12px rgb(23 21 31 / .18)`; hover: stronger + `translateY(-2px)`. In dark mode use borders + subtle inner glow instead of heavy shadows.
- Motion: 150-220ms `cubic-bezier(.2,.8,.2,1)`. Respect `prefers-reduced-motion: reduce` (disable transforms, keep opacity).
- Native cross-document view transitions with CSS only: `@view-transition { navigation: auto; }` (0 JS; browsers without support just navigate normally). Do **not** add Astro's client router.

### 8.5 Iconography and imagery
- Lucide icons via `astro-icon`, 1.75px stroke, 18-20px in UI.
- Images: rounded `lg`/`xl`, aspect boxes reserved to prevent CLS, `object-fit: cover`. Small "AI-generated" pill on images (top-left, blurred translucent background).
- Logo: create an SVG mark (a rounded aperture/lens shape with a small 4-point sparkle, filled with the Sunrise gradient) + wordmark "Photo Prompt Ideas" in Bricolage 700. Provide light and dark versions, and `favicon.svg` (mark only).

### 8.6 Voice
Friendly, clear, helpful. Short sentences. UI copy examples: "Copy prompt", "Copied!", "Download HD", "Open Gemini", "Try this variation", "Updated Nov 2026".

---

## 9. Components (build all, document them on `/styleguide/`)

Every component: typed `Props` interface, semantic HTML, keyboard accessible, works in light/dark, no layout shift.

**Layout**
- **Header**: sticky, 64px, translucent `--bg` at 80% + `backdrop-filter: blur(12px)`, hairline bottom border after scroll (pure CSS: use a sentinel + `animation-timeline` if supported, otherwise always on). Left logo; center nav: AI Prompts, Wishes Images, Photo Ideas, Photo Guides, Occasions (dropdown with icons: built with `<details>` or popover API, no framework). Right: Search button (shows `⌘K` / `Ctrl K` hint on desktop), ThemeToggle.
- **MobileNav**: hamburger opens a full-height sheet (`<dialog>`), large tap targets (≥ 48px), pillar links with icons, occasions grid, legal links at bottom.
- **Footer**: brand + one-line mission, 4 link columns (Pillars, Occasions, Company, Legal), social links (Pinterest, Instagram, YouTube placeholders), note: "All images on this site are AI-generated by our team." Copyright year auto.
- **SkipLink**, **ThemeToggle** (inline head script reads `localStorage.theme` or `prefers-color-scheme` before paint → no flash; toggle has `aria-pressed`).

**Discovery**
- **PostCard**: 4:5 image, category chip, title (2-line clamp), meta row ("12 prompts · Updated Nov 2026"), optional "Trending" gradient badge. Whole card clickable with a single `<a>`; hover lift.
- **PostGrid**: responsive grid 1 / 2 / 3 / 4 columns.
- **PillarCard**, **CategoryCard**, **OccasionCard** (icon in a soft tinted circle + name + post count).
- **TrendingRail**: horizontal scroll with CSS scroll-snap, visible scrollbar hidden, arrow buttons only on desktop (tiny JS optional). No carousel libraries.
- **RelatedPosts**: 3-6 posts by shared occasion → category → pillar, excluding current; computed at build time.
- **SearchModal**: `<dialog>` with input; loads Pagefind JS/CSS **only when opened** (dynamic import). Keyboard: `/` and `Ctrl/⌘+K` to open, `Esc` to close. Results styled to match the design system.

**Content (used inside MDX)**
- **PromptCard**: image (4:5, clickable → Lightbox), title, prompt text in `--surface-2` monospace block (max 8 lines collapsed with "Show full prompt" toggle on mobile using `<details>`), buttons: **Copy prompt** (primary), **Download** (secondary), small links "Open Gemini" (`https://gemini.google.com/app`) and "Open ChatGPT" (`https://chatgpt.com/`), `rel="nofollow noopener"` `target="_blank"`. Optional "Tip" line and "Works with: Gemini · ChatGPT" chips.
- **CopyButton**: uses `navigator.clipboard.writeText` with a textarea fallback. State morphs to ✓ "Copied!" for 2s + polite `aria-live` announcement + small Toast. Uses **one delegated script** (`src/scripts/copy.ts`, < 2 KB) included only when the page has copy buttons.
- **ImageGallery**: masonry via CSS columns (`columns-2 md:columns-3 lg:columns-4`, `break-inside-avoid`), each **ImageCard** with title, AI badge, Download button, optional "Copy text" (for wishes with quotes) and "Get prompt" (scrolls/opens the prompt). Lazy loaded except the first 2 images.
- **Lightbox**: native `<dialog>`, shows large image + title + prompt + copy/download, arrow keys for next/prev, swipe on mobile (pointer events, small script), `Esc` closes, focus trapped, returns focus on close.
- **DownloadButton**: `<a href="{1080px JPG}" download="{slug}-{n}.jpg">`. Label "Download HD". Track nothing (no analytics events needed now).
- **HowToSteps**: numbered steps with icons (e.g. Upload photo → Paste prompt → Generate → Save).
- **FAQ**: `<details>/<summary>` accordion, first item open, outputs FAQPage JSON-LD via a prop.
- **TOC**: built from H2/H3 headings at build time; sticky in desktop sidebar; on mobile a collapsible "On this page". Active section highlight via IntersectionObserver (tiny, optional).
- **KeyTakeaways**, **Callout** (info/tip/warning), **Checklist** (for guides), **ComparisonTable** (responsive: stacks on mobile), **PoseIdea** (image + pose name + 2-3 bullet tips, for Photo Ideas posts).
- **AIDisclosure**: small inline note + link to `/ai-disclosure/`.
- **LastUpdated**: "Updated {date}" using `<time datetime>`.
- **AuthorBox**: avatar, name, short bio, link to author page.
- **ShareBar**: Web Share API button (mobile) + fallback links: WhatsApp (`https://wa.me/?text=`), Pinterest (`https://pinterest.com/pin/create/button/?url=&media=&description=`), Facebook, X, Copy link. Plain links, no third-party scripts.
- **AdSlot**: renders nothing unless `PUBLIC_ADSENSE_CLIENT` is set. When set, renders a container with a **reserved min-height** per placement (`in-article: 280px mobile / 250px desktop`, `sidebar: 600px`) and a "Advertisement" label. Placements: after intro, after every ~6 prompt cards, end of article, desktop sidebar. Never inside the hero or above the H1.

---

## 10. Page templates

### 10.1 Home `/`
```
[Header]
HERO (left text, right image collage on desktop; stacked on mobile)
  Eyebrow chip: "New prompts every week"
  H1: "AI Photo Prompts, Wishes Images & Photo Ideas for Every Occasion"
      ("Every Occasion" in Sunrise gradient text)
  Sub: one sentence value prop
  Search bar (opens SearchModal) + trending chips (Couple prompts, Good morning Hindi, Maternity poses, Passport photo)
  Collage: 5 overlapping rounded portrait images with gentle float (disabled on reduced motion)
TRENDING THIS WEEK  → TrendingRail of PostCards (trending: true)
BROWSE BY OCCASION  → OccasionCard grid (9)
FOUR PILLARS        → PillarCard x4 with short description + post count
LATEST POSTS        → PostGrid (8)
HOW IT WORKS        → 3 steps: Pick an idea → Copy the prompt → Create your photo
FAQ (4-5 Qs)        → FAQ component (FAQPage schema)
[Footer]
```
LCP element = hero image or H1. Preload the LCP image only if it is an image.

### 10.2 Pillar hub `/{pillar}/` and category hub `/{pillar}/{category}/`
Header band: breadcrumb, H1 ("AI Photo Prompts", "Couple AI Photo Prompts"), 2-3 sentence intro (from taxonomy description, expandable with a longer MDX intro later), category chips row (scrollable), PostGrid, optional "Popular occasions" row, FAQ (optional), CollectionPage + ItemList schema.

### 10.3 Occasion hub `/occasions/{occasion}/`
Hero band tinted with occasion accent + icon. Sections per pillar: "AI prompts for {occasion}", "{occasion} wishes images", "{occasion} photo ideas", "Guides". Hide empty sections.

### 10.4 Post template (`PostLayout`, variants by `type`)
Common skeleton:
```
Breadcrumbs (Home › Pillar › Category)
Chips: occasions · country tags ("Popular in India", "Popular in USA" if set)
H1
Meta row: Updated date · reading time · AIDisclosure badge · (prompts) "Tested on Gemini & ChatGPT"
Intro (2-3 sentences, answer-first)
Hero image (eager, fetchpriority=high, max-image-preview friendly ≥1200px source)
[desktop: 2-column layout → main (max ~760px) + sticky sidebar (TOC, AdSlot)]
Main content (MDX)
FAQ
AuthorBox · ShareBar
RelatedPosts
```
Variants:
- **prompts**: grid of PromptCards (1 col mobile, 2 col desktop), HowToSteps block near the top ("How to use these prompts in Gemini"), "Variations" section, tips.
- **wishes**: ImageGallery front and center (download-first UX), short intro, optional "Make your own with AI" PromptCard, language-specific blocks with `lang`.
- **ideas**: numbered PoseIdea sections, outfit/color tips, Checklist, optional prompts to recreate with AI.
- **guide**: KeyTakeaways box at top, ComparisonTable/Checklist, official-source Callouts, no gallery requirement.

### 10.5 Static pages
About (mission, how images are made, team/E-E-A-T), Contact (email link, no form; optional link to a Google Form later), Privacy Policy (cookies, AdSense, analytics, children), Terms, AI Disclosure (how AI images are created, labeled, limits), Image License (what users may do with downloaded images), Editorial Policy (how prompts are tested, update frequency), Disclaimer. Write sensible placeholder legal text and mark clearly **"Review before launch"** in an HTML comment.

### 10.6 Other pages
- **404**: friendly illustration (SVG), search box, links to pillars and trending posts.
- **/search/**: full-page Pagefind UI; `noindex, follow`.
- **/styleguide/**: color tokens, type scale, every component in all states (light + dark). `noindex`, excluded from sitemap and nav.

---

## 11. SEO implementation (must-have checklist)

### 11.1 Head tags (`SEO.astro`, used by every page)
- `<title>`: post → `seoTitle ?? title`; append ` | Photo Prompt Ideas` only if total ≤ 60 chars. Hubs: `{Name} | Photo Prompt Ideas`.
- `<meta name="description">` (unique per page).
- `<link rel="canonical">` absolute, trailing slash, no query strings.
- `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">` (noindex variants where specified). **`max-image-preview:large` is required for Google Discover.**
- Open Graph: `og:type` (website/article), `og:title`, `og:description`, `og:url`, `og:image` (1200x630 JPG generated from `ogImage ?? hero`), `og:image:width/height/alt`, `og:site_name`, `og:locale=en_US`; article: `article:published_time`, `article:modified_time`, `article:section`.
- Twitter: `summary_large_image`.
- `<html lang="en">`; `theme-color` for light/dark; manifest; favicons.
- Optional GSC meta from env.
- Do **not** add `hreflang` (single English site).

### 11.2 Structured data (JSON-LD via `JsonLd.astro`, built in `src/lib/schema.ts`)
| Page | Schema |
|---|---|
| All pages | `Organization` (name, url, logo, sameAs) + `WebSite` with `SearchAction` → `/search/?q={search_term_string}` (home only for WebSite) |
| All non-home pages | `BreadcrumbList` |
| Posts | `BlogPosting` (headline, description, image [hero + first gallery images], datePublished, dateModified, author `Person`/`Organization` with url, publisher with logo, mainEntityOfPage, articleSection, inLanguage) |
| Posts with gallery | `ImageObject` for each gallery image: `contentUrl`, `name`, `caption`/`description` (alt), `creator` (Organization), `creditText`, `copyrightNotice`, **`license` → `/image-license/`, `acquireLicensePage` → `/image-license/`** (enables the Google Images "Licensable" badge) |
| Posts/hubs with FAQs | `FAQPage` |
| Hubs | `CollectionPage` + `ItemList` (post URLs in order) |
| Author page | `ProfilePage` + `Person` |

Validate all JSON-LD output is valid JSON (unit-check in `check-content.mjs` or a build test). Do not mark up content that is not visible on the page.

### 11.3 Sitemaps, robots, feeds
- `@astrojs/sitemap` with `lastmod` = `updatedDate ?? publishDate`; exclude drafts, noindex pages, `/search/`, `/styleguide/`, thin hubs (< 3 posts).
- **`/image-sitemap.xml`** (custom endpoint): every published post URL with `<image:image><image:loc>` for its hero + gallery images (absolute URLs to the generated files, via `getImage()`).
- **`/robots.txt`** (endpoint): `User-agent: *` / `Allow: /` / `Disallow: /search/` + `Sitemap:` lines for `sitemap-index.xml` and `image-sitemap.xml`.
- **`/rss.xml`**: latest 50 posts with title, description, link, pubDate, and enclosure/media for the hero image.

### 11.4 On-page rules baked into templates
- Exactly one H1 per page. H2/H3 hierarchy, no skipped levels.
- Main keyword appears in title, H1, first 100 words, one H2, image alt of the hero (naturally). The template does not stuff keywords.
- Answer-first intro paragraph (good for featured snippets and AI Overviews).
- Visible "Updated" date that matches `dateModified`.
- Descriptive image filenames are kept from source (authors name files like `couple-photo-prompt-rain-01.jpg`). The build output keeps the original name stem where the image service allows.
- Internal links: breadcrumbs, chips, RelatedPosts, hub grids, and in-content links. No orphan pages (check: every published post is linked from at least one hub).
- External links to AI tools: `rel="nofollow noopener"`.

### 11.5 Image SEO
- `alt` is required by schema. `width`/`height` are always set (Astro does this).
- First 1-2 images per page: `loading="eager"`; hero: `fetchpriority="high"`. Everything else: `loading="lazy"` + `decoding="async"`.
- Each gallery image also has a visible title or caption near it (helps Google Images understand context).

---

## 12. Performance implementation

### 12.1 Targets
Lighthouse (mobile, simulated slow 4G): **Performance ≥ 95, SEO 100, Accessibility ≥ 95, Best Practices 100** (before ads).
Core Web Vitals: **LCP < 2.0s**, **CLS < 0.05**, **INP < 200ms**. HTML for a post page < 60 KB (gzipped). Total CSS < 25 KB (gzipped).

### 12.2 Techniques (all required)
- Zero JS by default. Client scripts are tiny vanilla TS modules, included per page only when that page uses the feature (copy, lightbox, search, share, TOC highlight, theme).
- Search (Pagefind) loads on demand only.
- `build.inlineStylesheets: 'auto'` for small critical CSS. No unused CSS (Tailwind v4 tree-shakes by usage).
- Fonts self-hosted, subset, preloaded (2 files max), metric-matched fallbacks.
- Prefetch on hover for internal links (Astro prefetch, `hover` strategy).
- No third-party scripts except optional AdSense (later) and Cloudflare Web Analytics (enabled from the Cloudflare dashboard, no code needed).
- All images processed at build time with `astro:assets` (`<Image>` / `<Picture>`), correct `sizes` attribute for each layout.
- Avoid layout shift: fixed aspect ratios for all media, reserved ad slots, font fallbacks.

### 12.3 Image pipeline and the 20,000-file limit
Per gallery image, generate **only**:
- WebP at widths **480** and **960** (`srcset`), and
- one **1080px JPG** for the Download button (WhatsApp/Instagram friendly).

That is ~3 files per image. **Do not generate AVIF by default** (it would multiply the file count). Hero/OG: one 1200x630 JPG. Keep `check-content.mjs` printing the projected file count of `dist/` and **warn above 15,000 files**. Document in README: when the site approaches the limit, move images to **Cloudflare R2** (served from `img.photopromptideas.com`); keep the `src/lib/images.ts` helper the single place that decides image URLs so this migration is easy later.

---

## 13. Accessibility
- Color contrast AA everywhere (test light + dark).
- Visible focus rings (`2px brand-500` + offset) on all interactive elements.
- Skip link, landmarks (`header`, `nav`, `main`, `aside`, `footer`).
- All icon-only buttons have `aria-label`. Dialogs have labels and manage focus. Copy feedback announced via `aria-live="polite"`.
- Tap targets ≥ 44x44px. Text resizes to 200% without breaking.
- `prefers-reduced-motion` respected.

---

## 14. Ads, analytics, consent (prepare now, activate later)
- **AdSense:** all ad code is gated by `PUBLIC_ADSENSE_CLIENT`. When set: add the async AdSense script once in `<head>`, and render `AdSlot`s. `public/ads.txt` contains a placeholder line comment until the publisher ID is known.
- **Consent:** for EEA/UK/Swiss visitors, AdSense requires a Google-certified CMP. Plan to use Google's own **Privacy & messaging** consent message from the AdSense dashboard (no code in this repo). Mention this in README.
- **Analytics:** Cloudflare Web Analytics (toggle in Cloudflare Pages dashboard). No Google Analytics for now.
- **Search Console:** verify via DNS TXT record in Cloudflare (preferred). Submit `sitemap-index.xml` and `image-sitemap.xml`.

---

## 15. Cloudflare Pages deployment

**Build settings:** Framework preset *Astro* (or none) · Build command `npm run build` · Output directory `dist` · Environment variable `NODE_VERSION` = the Node LTS version used locally.

**`public/_headers`:**
```
/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  X-Frame-Options: SAMEORIGIN
```
(Do not add a strict Content-Security-Policy yet; AdSense needs many domains. Revisit after ads go live.)

**`public/_redirects`:** keep for future slug changes (301s). Domain-level redirects (`www` → apex, `kkcgyan.in` → `photopromptideas.com`) are configured in the Cloudflare dashboard (Redirect Rules / Bulk Redirects). Document this in README.

**README must include:** local setup, how to add a post (folder + `index.mdx` + images), how drafts work, how to run Lighthouse, how to deploy, the 20k file-limit note, and the R2 migration plan.

---

## 16. Demo content (for design preview only)

1. `scripts/make-placeholders.mjs`: uses `sharp` to generate ~30 placeholder JPGs (sizes 1080x1350 for 4:5, plus a few 1200x630 and 1080x1080). Each has a soft gradient from the brand palette, a subtle noise texture and a centered label like "Couple · Rain · 01". Save them into the demo post folders.
2. Create **3 draft posts** (`draft: true`) that exercise every component:
   - `demo-couple-photo-prompts` (type `prompts`, pillar `ai-photo-prompts`, category `couple`, occasion `couple-love`): 8 PromptCards with realistic sample prompts, HowToSteps, FAQ (4).
   - `demo-good-morning-images-hindi` (type `wishes`, pillar `wishes-images`, category `good-morning`, occasion `good-morning`): gallery of 12 images, Hindi quote text in `lang="hi"` blocks, FAQ (3).
   - `demo-us-passport-photo-requirements` (type `guide`, pillar `photo-guides`, category `passport-photos`): KeyTakeaways, Checklist, ComparisonTable, Callouts, FAQ (4).
3. Mark 2 demo posts `trending: true` so the Home trending rail is populated in dev.

Real posts come in the next step. Do not invent statistics or claims in demo content. Keep it obviously demo where it matters.

---

## 17. Build phases and acceptance criteria

### Phase 1: Project setup
- Create the project, install packages (Section 3), configure Astro/Tailwind/MDX/sitemap/icons, TypeScript aliases, folder structure, `.env.example`, `.gitignore`, README skeleton.
- `global.css` with Tailwind import, typography plugin, all design tokens (light + dark), base styles, font imports.
- `BaseLayout` with SEO component skeleton, theme script, skip link.
- **Accept when:** `npm run dev` shows a styled blank home page in light/dark; `npm run build` passes.

### Phase 2: Design system and components
- Logo + favicon set. All components from Section 9. `/styleguide/` page showing everything.
- Placeholder generator + 3 demo draft posts (Section 16).
- **Accept when:** `/styleguide/` looks polished in light/dark at 375/768/1280 widths; copy, lightbox, theme toggle, mobile nav work with keyboard and touch.

### Phase 3: Page templates and routing
- Home, pillar hubs, category hubs, occasions index + hubs, post template with 4 variants, author page, static pages, 404, search page.
- Related posts, breadcrumbs, internal linking, hub thin-content rule.
- **Accept when:** every route renders with demo content in dev; no broken internal links (write a small link checker over `dist/` or use a script); navigation shows only hubs with posts.

### Phase 4: SEO and performance
- SEO head tags, all JSON-LD, sitemap with lastmod, image sitemap, robots, RSS, canonical rules, noindex rules, check-content script.
- Image pipeline per Section 12.3, font preloads, script splitting, Pagefind integration.
- **Accept when:** Lighthouse mobile on the demo prompt post and home: Perf ≥ 95, SEO 100, A11y ≥ 95, BP 100. JSON-LD validates in Google's Rich Results Test (paste HTML). Sitemaps list only indexable URLs (in a production build drafts are excluded; to test, temporarily build with drafts enabled via an env flag like `INCLUDE_DRAFTS=true`).

### Phase 5: QA and deployment
- `_headers`, `_redirects`, README complete. Cross-browser check (Chrome, Safari iOS, Firefox, Samsung Internet if possible).
- Final checklist (below) all green. Deploy instructions for Cloudflare Pages.
- **Accept when:** production build output is static, file count reported, and the final checklist passes.

### Final checklist (Definition of Done)
- [ ] `npm run build` and `npx astro check` pass with zero errors
- [ ] No JavaScript on pages that don't need it; post page first-party JS ≤ 15 KB gzipped
- [ ] Lighthouse mobile targets met (Section 12.1)
- [ ] Light and dark mode both polished; no flash of wrong theme
- [ ] Every image has alt, width/height, correct `sizes`; only hero is eager
- [ ] Canonical, OG, Twitter, robots meta correct on every page type
- [ ] JSON-LD valid on home, hub, post, author pages
- [ ] `sitemap-index.xml`, `image-sitemap.xml`, `robots.txt`, `rss.xml` correct
- [ ] Drafts excluded from production output everywhere
- [ ] Thin hubs noindexed and excluded from sitemap
- [ ] Keyboard-only navigation works (menu, search, lightbox, FAQ, copy)
- [ ] 404 page works on Cloudflare Pages (`404.html` in `dist`)
- [ ] File count printed; well under 20,000
- [ ] README explains adding posts, deploying, and R2 migration

---

## 18. Do NOT
- Do not add a backend, SSR adapter, serverless functions or a database.
- Do not use React/Vue/Svelte, UI kits, carousel/lightbox libraries, jQuery, icon fonts, or Google Fonts CDN.
- Do not use Astro's client-side router (ClientRouter); use CSS cross-document view transitions only.
- Do not hotlink external images or use copyrighted images.
- Do not add infinite scroll (bad for SEO and ads); use simple grids, and pagination later if a hub exceeds 24 posts.
- Do not put ads above the H1 or inside the hero, and do not insert ad code when no AdSense ID is configured.
- Do not add `hreflang`, country subfolders, or auto-translation.
- Do not create tag pages or archive pages beyond the hubs defined here (avoid thin/duplicate pages).
- Do not write real blog posts yet (only the 3 drafts).

---

## Appendix A: Example post frontmatter (reference for the next step)

```mdx
---
title: "Gemini AI Couple Photo Prompts (Copy & Paste) for Stunning Pics"
seoTitle: "Gemini AI Couple Photo Prompts (Copy & Paste)"
description: "Copy-paste Gemini AI couple photo prompts with sample images: romantic, retro, rain and wedding styles. Tested prompts plus simple steps to use them."
slug: "couple-photo-prompts"
type: "prompts"
pillar: "ai-photo-prompts"
category: "couple"
occasions: ["couple-love", "wedding-engagement"]
countries: ["in", "global"]
keywordIds: ["A09", "UM01"]
mainKeyword: "couple prompt"
supportingKeywords: ["couple prompt for gemini ai", "couple photo prompt", "gemini couple prompt"]
publishDate: 2026-12-01
updatedDate: 2026-12-01
hero:
  src: "./couple-photo-prompts-hero.jpg"
  alt: "Couple in a rainy street at night, AI-generated with a Gemini prompt"
gallery:
  - src: "./couple-photo-prompt-rain-01.jpg"
    alt: "Couple sharing an umbrella in neon-lit rain, cinematic AI photo"
    title: "Rainy Night Romance"
    prompt: "Create a cinematic photo of the couple in the uploaded image sharing a transparent umbrella..."
    model: "gemini"
faqs:
  - q: "Which app should I use for these couple prompts?"
    a: "Gemini and ChatGPT both work. Upload a clear photo of both people, paste the prompt and generate."
---

import PromptCard from '@components/content/PromptCard.astro';
import HowToSteps from '@components/content/HowToSteps.astro';

Answer-first intro paragraph...

<HowToSteps tool="gemini" />

## Romantic couple prompts
<PromptCard index={0} />
```

(The exact MDX/component API is up to you; keep it simple for content writers: frontmatter holds images + prompts, components render them by index or automatically.)

## Appendix B: Planned first real posts (do NOT write now, just make sure routes/categories support them)

| Slug | Type | Pillar / Category | Keyword IDs |
|---|---|---|---|
| `couple-photo-prompts` | prompts | ai-photo-prompts / couple | A09, UM01 |
| `good-morning-images-in-hindi` | wishes | wishes-images / good-morning | B13 |
| `pregnancy-photo-shoot-ideas` | ideas | photo-ideas / maternity | C1, UC01 |
| `us-passport-photo-requirements` | guide | photo-guides / passport-photos | UD01 |
| `christmas-family-photo-ideas` | ideas | photo-ideas / family-photos | UC13 |
