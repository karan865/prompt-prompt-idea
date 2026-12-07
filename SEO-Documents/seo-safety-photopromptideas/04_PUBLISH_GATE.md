# 04 — Publish gate (run it before every publish, edit, new page type, ad change or noindex removal)

> **Rule:** nothing goes live, or into Google, until every box in the matching checklist is ✅ **with evidence**: command output, a screenshot, or a file and line. "I think it's fine" is not evidence.
>
> **Seedhi baat:** har naya post, bada edit, ya noindex hataane se pehle ye list ek-ek karke tick karo. Ek bhi ❌ ho to post live nahi hoga. Rukna nuksaan nahi hai, galat cheez live karna nuksaan hai.

---

## Gate 1 — New post (prompt or wishes)

### Cadence

- [ ] It's been ≥ 3 days since the last new post, and this is at most the 2nd new post this week.
- [ ] Until end of January 2027: after this post, indexable wishes posts ≤ indexable prompt posts.
- [ ] No Google core update is rolling out right now (check https://status.search.google.com). If one is, wait until it completes.

### Intent and uniqueness

- [ ] The post serves a search intent that **no existing page** serves. Check the hubs and posts, and avoid per-day, per-language or per-year variants (NEVER A1).
- [ ] The page-spec folder exists: `SEO-Documents/page-specs/<slug>/` with `page-spec.md`.

### Content honesty

- [ ] The count in the title, H1, subhead, intro and meta equals the items on the page.
- [ ] No claim on the page that can't be proven: "tested", "trending", "most copied", "every week", "HD 4K", "verified", "official".
- [ ] No "coming soon", "being added", "draft" or "TODO" wording.
- [ ] "How we made these" names the real tool(s) and month, and says what was done.
- [ ] The byline is the real author.

### AI text review

- [ ] Every AI-drafted block (intro, FAQ, quotes, wishes, captions, alt text, meta) has been read by a human.
- [ ] A row in `REVIEW_LOG.md` is set to `approved` **by that human**.
- [ ] Hindi: proofread by a fluent person. Bengali: approved by a native reviewer (hard stop).
- [ ] Famous quotes are real, exact and attributed.

### Structure

- [ ] One H1. The main phrase appears in about 1 in 3 H2s at most, and the other H2s are natural.
- [ ] No 25+-word block repeated more than 3× on the page: no per-card prompt dumps (MUST G5, W6).
- [ ] FAQs (≤ about 7) are real questions with true answers, and the FAQ schema (if any) equals the visible text.
- [ ] Internal links only point to live, indexable pages.

### Images (full rules: `05_IMAGES_AND_AI_RULES.md`)

- [ ] Every image was checked by eye on a contact sheet:
  - it matches its title, alt and quote;
  - correct iconography;
  - no seam or border;
  - no garbled text;
  - no extra limbs;
  - no real person.
- [ ] Filenames are descriptive and match the content. Alt text is descriptive and not stuffed.
- [ ] Perceptual near-duplicate check against all existing images: no near-copies.
- [ ] IPTC tag embedded: `node scripts/tag-ai-images.mjs <files>`.

### Build and checks (paste the output)

- [ ] `npm run build`: 0 errors (includes `check-content` pre- and post-build).
- [ ] `node scripts/check-links.mjs`: 0 broken links.
- [ ] `node scripts/verify-post-html.mjs <slug>`: the counts match.
- [ ] The post is in `dist/sitemap-0.xml` and its images are in `dist/image-sitemap.xml`. Or it is not in them, if it's meant to be noindex.

### Mobile check (real phone or devtools, 390 px wide)

- [ ] No horizontal scroll. Buttons ≥ 44 px. Copy, Download and Share all work.
- [ ] The first screen shows the H1 and real content, with no ad or overlay.

### After deploy

- [ ] Add a row to `CHANGELOG.md`.
- [ ] Search Console → URL Inspection → Test live URL. If OK → Request indexing.

## Gate 2 — Editing a live post

- [ ] The edit fixes or improves something real. It is not a date bump or a cosmetic rewrite for "freshness" (NEVER C3).
- [ ] If the content changed substantially, set `updatedDate` to today. If not, leave it.
- [ ] If counts changed, the title, H1, subhead and meta still match.
- [ ] Changed text was re-reviewed (Gate 1, "AI text review").
- [ ] Changed images went through Gate 1, "Images".
- [ ] Build and checks are green.
- [ ] `CHANGELOG.md` row added: what changed and why.
- [ ] **Not during a core-update rollout**, unless it fixes an error.

## Gate 3 — First post of a new page type (Photo Ideas, Photo Guides, a new wishes format, etc.)

- [ ] The type has its own page-spec, with a clear reason why visitors need it.
- [ ] The first post passes Gate 1 **and** the owner reads it fully on a phone before it is indexable.
- [ ] Its pillar hub stays out of nav, footer and sitemap until it has 3 real posts (`isThinHub`), and then gets a real intro (MUST H3).
- [ ] For guides with facts (passport sizes, print sizes): every number has an official source link and a "checked on" date on the page.

## Gate 4 — Removing a `noindex` (e.g. Bengali, or a hub)

- [ ] Every gate in `02_MUST_DO.md` §A for that page type passes, with evidence.
- [ ] **Bengali page specifically:**
  - native Bengali reviewer approved all 160 lines and the Tagore lines (`REVIEW_LOG.md`);
  - indexable wishes posts ≤ indexable prompt posts after the change (§3.7, until end of January 2027);
  - if both are true: remove `noindex` and its comment lines, then set `updatedDate`.
- [ ] Owner explicitly approved the change.
- [ ] `CHANGELOG.md` row added. Request indexing after deploy.

## Gate 5 — Enabling ads (AdSense or any network)

- [ ] The site has ≥ about 10 strong indexable posts, and Search Console shows stable indexing for ≥ 4 weeks.
- [ ] **Placement:**
  - manual placements only through `AdSlot`;
  - **Auto ads off**, or at least vignette, anchor and side-rail formats off.
- [ ] **Limits:**
  - ≤ 4 in-article ads on prompt posts and ≤ 3 on wishes posts;
  - none above the H1 or in the first screen;
  - none between an image and its Download or Copy button.
- [ ] Every slot reserves its height, so there is no CLS. Measure CLS < 0.1 with PageSpeed Insights after enabling.
- [ ] Phone test with ads on:
  - no redirects;
  - the back button works normally (NEVER D4: back-button hijacking can come from ad code);
  - no popups or overlays.
- [ ] `ads.txt` has the real publisher line.
- [ ] The privacy policy mentions ads and cookies.
- [ ] **Rollback rule:** if impressions or CWV drop in the 2 weeks after enabling ads, turn them off first and investigate later.

## Gate 6 — Any other change Google will see

This covers redirects, robots, sitemap, templates, structured data, nav or footer links, and Cloudflare security settings.

- [ ] Test on the built site (`dist/`) and on the live URL with `curl -I` and Search Console's live test.
- [ ] Robots, canonical and sitemap are unchanged for indexable pages, unless that is the intent.
- [ ] **Cloudflare security change** (Bot Fight Mode, WAF, AI-crawler settings):
  - afterwards, Search Console → URL Inspection → Test live URL must return the page (no 403 or challenge);
  - re-check Crawl stats after 48 h.
- [ ] `CHANGELOG.md` row added.
