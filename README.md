# PhotoPromptIdeas.com (Astro Static Website)

Static editorial and visual gallery foundation for **PhotoPromptIdeas.com**, built with **Astro**, **Tailwind CSS v4**, **MDX**, **Pagefind**, and **Sharp**, designed for deployment on **Cloudflare Pages**.

## Local Setup

```bash
cd photopromptideas-web
npm install
npm run placeholders   # generates demo placeholder images & brand icons
npm run dev            # starts local dev server (includes draft posts)
```

## Available Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Astro dev server (`draft: true` posts are visible in dev) |
| `npm run check` | Run `astro check` (TypeScript) and `scripts/check-content.mjs` |
| `npm run build` | Validate content, build static `dist/`, and index with Pagefind |
| `npm run preview` | Preview the built `dist/` folder locally |
| `node scripts/check-links.mjs` | Verify zero broken internal links inside `dist/` |
| `npm run placeholders` | Regenerate demo images and brand icons via Sharp |

To test a production build **with drafts included** (for Lighthouse or sitemap QA):

```powershell
$env:INCLUDE_DRAFTS="true"; npm run build
```

## How to Add a New Post

1. Create a folder under `src/content/posts/<your-slug>/` with `index.mdx` and co-located images (prefer 4:5 portrait `1080x1350` for galleries/prompts and `1200x630` for hero/OG).
2. Use descriptive filenames (e.g. `couple-photo-prompt-rain-01.jpg`).
3. Fill out the frontmatter schema defined in `src/content.config.ts`:
   - `title`: 20–70 characters
   - `description`: 120–160 characters
   - `slug`: lowercase letters, numbers, hyphens only (flat URL `/{slug}/`)
   - `type`: `prompts` | `wishes` | `ideas` | `guide`
   - `pillar` & `category`: must match `src/data/taxonomy.ts`
   - `occasions`: array of valid occasion slugs from `src/data/taxonomy.ts`
   - `hasDevanagari: true`: set whenever the post includes Hindi/Marathi text (`lang="hi"` / `lang="mr"`) so Devanagari fonts load on that page only.
4. Set `draft: false` when ready to publish. Drafts are automatically excluded from production builds, RSS, sitemaps, search, and related posts.
5. Run `npm run check` to verify frontmatter, unique `alt` texts, and slug safety.

## Cloudflare Pages Deployment

- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:**
  - `NODE_VERSION`: `22` (or current Node LTS)
  - `PUBLIC_SITE_URL`: `https://photopromptideas.com`
  - `PUBLIC_ADSENSE_CLIENT`: leave empty until Google AdSense approval
  - `PUBLIC_GSC_VERIFICATION`: optional (DNS TXT verification in Cloudflare is preferred)

### Domain Redirects & Consent
- Configure domain-level redirects (`www.photopromptideas.com` → `photopromptideas.com`, `kkcgyan.in` → `photopromptideas.com`) in Cloudflare Dashboard → Redirect Rules / Bulk Redirects.
- For EEA/UK/Swiss ad consent later, enable Google's **Privacy & messaging** CMP directly inside the AdSense dashboard.
- Toggle **Cloudflare Web Analytics** in the Cloudflare Pages dashboard (no script needed in code).

## 20,000-File Limit & Cloudflare R2 Migration Plan

Cloudflare Pages free tier allows **20,000 files per deployment**. To stay well under this limit:
- `src/lib/images.ts` generates **only** 480w WebP, 960w WebP, and one 1080w JPG per gallery image (~3 files per image, no AVIF multiplication).
- `scripts/check-content.mjs` prints the projected `dist/` file count and warns above **15,000 files**.
- When the site approaches that threshold, upload optimized image assets to **Cloudflare R2** (served via `img.photopromptideas.com`) and update `src/lib/images.ts` as the single source of truth for image URLs.

## Running Lighthouse

```powershell
$env:INCLUDE_DRAFTS="true"; npm run build
npx astro preview --port 4321
# In a separate terminal:
npx lighthouse http://localhost:4321/ --preset=mobile --view
```
