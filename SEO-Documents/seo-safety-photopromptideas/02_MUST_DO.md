# 02 — MUST DO (what every indexable page, image and feature needs)

> **Seedhi baat:** Google me sirf wahi page jaaye jo apne aap me visitor ka kaam poora kar de: prompt copy karke photo bana le, ya image download karke bhej de. Saath me saaf likha ho ki site kaun chalata hai, images kaise bani, aur galti ho to kahan batayein.

Sources S1–S22 are listed in `01_NEVER_DO.md`.

---

## A. Gates: a page may be indexable only if ALL of its gates pass

If any gate fails, the page gets three things:

- `noindex` in frontmatter (posts) or the hub logic;
- no entry in the sitemap (automatic for noindex);
- no link from nav, footer or hubs.

This is not a penalty. It is how we keep the site's average quality high (S21: weak pages can weigh down the rest of the site).

### A1. Every page type

| # | Gate | How it is checked |
|---|---|---|
| G1 | **One clear purpose** that matches a real search intent, and no other indexable page serves the same intent | Owner review + hub list in `03_AUDIT` |
| G2 | **Honest promise.** Title, H1, subhead, meta description and badges promise only what the page delivers (counts, "HD", "with quotes", "trending", "updated") | `check-content.mjs` counts + `04_PUBLISH_GATE.md` claims check |
| G3 | **No unfinished wording:** no "coming soon", "being added", "0 posts", "No published guides yet", "draft" or "TODO" in the main content | Manual + (future) automated check, see `08_FIX_PLAN.md` P2-3 |
| G4 | **Human-reviewed text.** Every AI-drafted text block on the page is logged as reviewed in `REVIEW_LOG.md` | `REVIEW_LOG.md` row = `approved`, written by the human reviewer only |
| G5 | **No repeated block** of 25+ words that appears more than 3 times on the page (style suffixes, disclaimers, CTA paragraphs) | Content scan (see `08_FIX_PLAN.md` P2-3) |
| G6 | **No keyword pattern in headings.** The main keyword phrase appears in at most about 1 in 3 H2s; the other H2s describe their section naturally | Manual review |

### A2. Prompt post (e.g. `/ai-photo-prompts-for-men/`)

| # | Gate |
|---|---|
| P1 | Every prompt shows **the image that prompt actually produced**, made with a fictional adult stand-in face |
| P2 | Every prompt is unique on the site, proofread, and has no Midjourney flags, placeholders, body-change instructions ("slim", "fair") or real names |
| P3 | The page contains how-to steps for Gemini **and** ChatGPT, a "what to do if the face changes" fix table, a safety note and a true "How we made these examples" section (tool, month, method) |
| P4 | "Trending" sections are labelled with a month **only** if their prompts were really refreshed that month, and the refresh is logged in `CHANGELOG.md` |

### A3. Wishes / greeting-image post (e.g. `/shiv-good-morning-images/`)

| # | Gate |
|---|---|
| W1 | **Every promised image is live** (the count in the title equals the rendered images; `check-content.mjs` checks the built HTML) |
| W2 | Every image is original, used on one page only, and matches its title and alt (checked by eye on a contact sheet) |
| W3 | Every image has **one unique quote or wish** shown under it as copyable text. No quote repeats on the page or anywhere on the site |
| W4 | Hindi lines are proofread by a fluent person, and Bengali lines by a native Bengali reviewer. Both are logged in `REVIEW_LOG.md` |
| W5 | The page has real, specific information (for example why Monday is Shiva's day), a copyable-text section, a how-to-share section and at most about 7 real FAQs |
| W6 | **No per-card AI prompt dump.** If prompts are shown, they appear once in "How we made these images": the shared style template once plus 2–3 full example prompts (audit F1) |
| W7 | Deity images follow correct iconography; symbolic-only deities stay symbolic (see `05_IMAGES_AND_AI_RULES.md` §3) |
| W8 | In the first 2 months (until end of January 2027), the number of indexable wishes pages is ≤ the number of indexable prompt pages |

### A4. Hub pages (pillar, category, occasion)

| # | Gate |
|---|---|
| H1 | At least 3 indexable posts (`isThinHub`). **Never lower this threshold** |
| H2 | It does not list the same set of posts as another indexable hub. If two hubs overlap by more than 70%, one of them is noindexed or they are merged |
| H3 | It has **at least about 150 words of unique, useful intro or guidance** (how to choose, what's inside each collection), not just one sentence plus cards |
| H4 | The hub's description matches what's in it. For example, a "Wedding & Engagement" hub needs posts that are mainly about weddings |

### A5. Trust pages (About, Contact, Editorial policy, AI disclosure, Image license, author pages)

| # | Gate |
|---|---|
| T1 | Every sentence is true **today** |
| T2 | No feature, guide or team is described if it doesn't exist |
| T3 | Contact methods work (send a test email every month) |

## B. Who / How / Why: trust signals (E-E-A-T, S2)

Google asks three questions about every site: **who** made the content, **how** it was made, and **why** (S2). Our answers must be visible and true.

1. **About page (`/about/`):**
   - the real person or people who run the site: full name, role, short real background, city or country (optional) and why the site exists;
   - a link to the author page(s) and to Contact;
   - **no invented team.** If it's one person, say so. Google values honesty over size.
2. **Author page (`/authors/karan-kumar-yadav/`):**
   - a real photo (not AI-generated) and a real bio;
   - links to real profiles;
   - a list of the posts they made.
   - The byline on every post links here.
3. **Contact page:** a working email (domain mail via Cloudflare Email Routing or similar). Reply within a few days.
4. **Editorial policy (`/editorial-policy/`)** describes what really happens:
   - how prompts are written and tested (tool, stand-in faces, what "tested" means);
   - how wishes images are made: which AI image tools, the month, and that each image is checked by eye for iconography and quality;
   - who writes the quotes and wishes, and how Hindi and Bengali are reviewed;
   - how AI is used, and that a human reviews everything before publishing;
   - how to report an error, and a short dated corrections log.
5. **AI disclosure (`/ai-disclosure/`):**
   - all images are AI-generated with fictional people;
   - IPTC tags are embedded in the files;
   - the visible badge.
   - Describe it accurately. For example, don't claim "structured ImageObject metadata on every image" unless it's true.
6. **Per-page disclosure:** the `aiNote` line plus the "How we made these" section. Both must describe that page truthfully (tool, month, method).
7. **No-affiliation line:** "Not affiliated with Google, OpenAI or any AI tool" stays on the disclaimer page and in the prompt how-to sections.

## C. Images: the short version (full rules in `05_IMAGES_AND_AI_RULES.md`)

1. Original, unique on the whole site, used on one page only.
2. The image matches its title, alt and quote. Check every image by eye.
3. IPTC `DigitalSourceType = trainedAlgorithmicMedia` is embedded (`node scripts/tag-ai-images.mjs <files>`), and the visible "AI-generated" badge is shown.
4. Descriptive filename and alt text that match the content. No keyword lists.
5. The same image goes to users, Googlebot, the lightbox and the download.
6. Gallery images are 1080 px or larger on the short side. Heroes are 1200×630 or larger, with `max-image-preview:large` (already set).
7. Lazy-loaded, with width and height set. Only the hero is eager.

## D. Technical signals

1. **One URL per page.**
   - Self-canonical, `https://photopromptideas.com/…/` with a trailing slash.
   - `www` → apex 301 ✅.
   - **`http://` → `https://` must 301.** Today it returns 200 (audit F15).
2. **Sitemaps:**
   - only indexable canonical URLs;
   - `<lastmod>` = the real `updatedDate` (current behaviour ✅);
   - the image sitemap uses only `image:loc` (S11).
3. **Robots:**
   - never block a page that carries `noindex`, because Google must be able to see the noindex;
   - never block CSS, JS or images;
   - `/search/` is currently both noindex and robots-blocked (audit F20).
4. **Googlebot access:**
   - Cloudflare Bot Fight Mode, Super Bot Fight Mode, the AI-crawler blocks and WAF rules must never return 403 or a challenge to verified Googlebot (S18);
   - check monthly in Search Console → Settings → Crawl stats → "By response".
5. **No duplicate hosts:**
   - Cloudflare preview deployments already send `X-Robots-Tag: noindex` (S19);
   - the production `*.pages.dev` address must redirect to the custom domain, or at least carry noindex (audit F16).
6. **Structured data:**
   - only types that describe visible content: Organization, WebSite, BreadcrumbList, BlogPosting, Person, ItemList, ImageObject, CollectionPage, ProfilePage;
   - `FAQPage` brings no rich result since 7 May 2026 (S8). Keep it only if it equals the visible FAQ, or remove it (audit F18);
   - never use `Review`, `AggregateRating` or `HowTo`.
7. **Image license metadata:** `ImageObject.contentUrl` must be the same URL that the page's `<img src>` (or srcset) serves, or Google can't match it (S5; audit F17).
8. **Page experience:**
   - LCP < 2.5 s, INP < 200 ms, CLS < 0.1 on mobile, measured with PageSpeed Insights on the live URL;
   - keep wishes-page HTML lean (target < 600 KB; it is about 1.2 MB today, audit F14);
   - no layout shift from ads or fonts.
9. **Internal links:**
   - nav, footer and hubs link only to indexable pages with real content;
   - descriptive anchors, not keyword-stuffed;
   - no sitewide links to empty or noindex hubs (audit F10).
10. **Outbound links:** `rel="nofollow noopener"` on tool links (current ✅). `rel="sponsored"` on any paid or affiliate link.

## E. Growth rules

1. **Cadence:** at most 2 new posts a week, never 2 on one day. Each post passes `04_PUBLISH_GATE.md`.
2. **Mix:** in the first 2 months (until end of January 2027), indexable wishes pages ≤ indexable prompt pages.
3. **One new page type at a time.** Photo Ideas and Photo Guides are new types. The first post of a new type is reviewed against this file before it is indexable, and its pillar stays hidden from nav until it has 3 real posts.
4. **No bulk edits** across many pages in one deploy (titles, descriptions, dates, images) unless they fix a real problem. Every SEO-relevant deploy gets a row in `CHANGELOG.md`.
5. **Freeze during core updates.** No big changes while a core update is rolling out (status dashboard S14). Measure only one full week after it completes (S13). **A December 2026 core update is preannounced and has not started yet** (S17).
6. **Never lower a gate** (thin-hub threshold, count checks, placeholder check) to get more pages indexed. Improve the pages instead.
7. **Search Console is the source of truth:** weekly for the first 8 weeks, then monthly (`07_MONITORING_AND_DROP_RESPONSE.md`).

## F. For every AI agent working on this repo

**Before any task:**

- read `01_NEVER_DO.md`, this file, and the relevant post's `page-spec.md`;
- read `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`.

**After any task, run:**

```
npm run build          # runs check-content (pre + post-build), astro build, pagefind
node scripts/check-links.mjs
node scripts/verify-post-html.mjs <slug>   # for each post you touched
```

All must pass with 0 errors.

**Never:**

- write `approved` in `REVIEW_LOG.md`, because that row is human evidence;
- invent facts, people, dates, reviewers, counts or "tested" claims;
- remove a `noindex` unless every gate in §A passes **and** the owner asked;
- lower a threshold or work around a check.

If a rule blocks the task, **stop and ask the owner.**

**After the task:**

- add a row to `CHANGELOG.md` if Google will see the change;
- report exactly what changed and what was not done.
