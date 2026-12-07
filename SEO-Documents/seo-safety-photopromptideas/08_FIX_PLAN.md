# 08 — Fix plan (ordered), with acceptance criteria

> **Seedhi baat:**
> - **P0** = is hafte, aur December core update shuru hone se pehle.
> - **P1** = agle 2 hafte.
> - **P2** = jab time mile.
> - 👤 wale kaam sirf tum kar sakte ho, kyunki unme asli naam, email, Hindi proofread aur Cloudflare login chahiye.
> - 🤖 wale kaam koi bhi coding agent (Antigravity/Claude/Codex) kar sakta hai. File ke end me "Paste-ready prompt" wala section copy karke do.

Every task refers to a finding in `03_AUDIT_2026-12-03.md` (F-number). After each 🤖 task:

- run `npm run build`, `node scripts/check-links.mjs` and `node scripts/verify-post-html.mjs <slug>` for each changed post;
- add a `CHANGELOG.md` row.

---

## P0 — this week (before the December 2026 core update starts)

### P0-1 👤 Make the contact email work (F4)

1. Cloudflare → photopromptideas.com → **Email → Email Routing** → enable it.
2. Create the route `hello@photopromptideas.com` → your real inbox. Cloudflare adds the MX and SPF records.
3. Send a test mail from another account.

**Done when:**

- `nslookup -type=mx photopromptideas.com` shows Cloudflare MX records;
- the test mail arrived;
- a row is logged in `REVIEW_LOG.md`.

### P0-2 👤 Hindi proofreading of Shiv, God and Sunday (F5)

1. Read the `review.md` files (paths in audit F5) next to the live pages.
2. Mark spelling, grammar and naturalness problems, and anything that could hurt religious sentiment.
3. Send the corrections to the agent, and set the 3 `REVIEW_LOG.md` rows to `approved` with your name and the date.

**If this can't be done within about 7 days:** ask the agent to put `noindex: true` back on the pages that are not reviewed.

**Done when:** the rows are `approved` by you, and the corrections are deployed.

### P0-3 👤 Cloudflare checks (F15, F16, NEVER D9)

1. SSL/TLS → Edge Certificates → **Always Use HTTPS: On**. Then `curl -I http://photopromptideas.com/` must show `301`.
2. Security → Bots / AI Crawl Control:
   - make sure verified Googlebot is never blocked or challenged (Bot Fight Mode off or a verified-bots skip rule; the AI "Training" block off);
   - Security → Events, filtered by Googlebot: no blocks.
3. `curl -I https://<project>.pages.dev/`: if it returns 200 without `x-robots-tag: noindex`, ask the agent for a redirect or header for that host.
4. Search Console → URL Inspection → Test live URL on the homepage and 2 posts: they must be available.

**Done when:** all 4 checks pass, with screenshots in `REVIEW_LOG.md` notes.

### P0-4 👤 then 🤖 Honest About, Editorial policy, AI disclosure and author (F2, F3, F9, F17 text)

**👤 Owner writes 5–10 lines of facts** (Hinglish is fine):

- who runs the site: real name(s), role, short background, city (optional);
- why the site exists;
- which AI tools made the images, and in which months;
- who writes the prompts, quotes and wishes, and who checks Hindi and Bengali;
- is "Karan Kumar Yadav" a real person who agreed to be the byline, and is the author photo real?

**🤖 Agent then:**

1. Rewrites `src/pages/about.astro`:
   - only the owner's facts;
   - describes only sections that exist;
   - no team unless it is real.
2. Rewrites `src/pages/editorial-policy.astro` following `02_MUST_DO.md` §B4:
   - prompt testing;
   - image generation and the QA steps from `05` §6;
   - quotes;
   - language review;
   - AI use;
   - corrections with a dated log (first entry: 3 Dec 2026 image QA).
3. `src/pages/ai-disclosure.astro`: reword "structured ImageObject metadata on every image" to what is true (visible badge + IPTC).
4. `src/data/authors.ts`:
   - delete the `team` persona, or rewrite it truthfully;
   - set `defaultAuthor` to the real author.
5. `src/data/site.ts`: change `aiNote` so it doesn't say "editorial team" unless a team exists.
6. Update "Last reviewed" to the real date.

**Done when:**

- the owner reads all 4 pages on a phone and approves them in `REVIEW_LOG.md`;
- `grep -ri "editorial team" dist/` returns nothing (unless a real team exists).

### P0-5 🤖 Remove the per-card prompt dump from wishes pages (F1)

1. In `src/components/content/ImageCard.astro`, stop rendering the `item.prompt` `<details>` block on wishes cards. Keep the data in frontmatter if wanted.
2. In each wishes post's "How we made these images" section, add:
   - one short paragraph naming the tool(s) and month;
   - **the shared style template once** (the common suffix, in a code block);
   - **2–3 full example prompts**, taken from real cards.
   Don't add filler.
3. Remove any prompt text that contradicts the page ("Leave … empty for blessing text").
4. Rebuild.

**Done when:**

- in each wishes page's `dist` HTML, no 25-word sequence repeats more than 3 times (use the content scan from `08` P2-3, or a manual check);
- main text drops by about 55–65%, and the HTML weight by at least 25%;
- the Copy, Download and Share buttons still work;
- `verify-post-html.mjs` counts still match.

### P0-6 🤖 Fix duplicate and thin hubs (F6)

1. Make `/occasions/good-morning/` noindex (keep `/wishes-images/good-morning/`), or give it a clearly different purpose and list.
2. Make `/occasions/wedding-engagement/` noindex until a post that is mainly about weddings exists. Review the occasion tags on the Men, Saree and Couple posts.
3. Give each remaining indexable hub ≥ about 150 words of unique, useful intro (`/ai-photo-prompts/`, `/wishes-images/`, `/wishes-images/good-morning/`): what's inside, how to choose, how to use. The owner reviews it.
4. Add a hub rule in code: a hub is indexable only if it has ≥ 3 indexable posts **and** a non-empty `intro` field of ≥ 150 words. **Never lower the 3-post threshold.**

**Done when:**

- no two indexable hubs list the same set of posts;
- every indexable hub has a reviewed intro;
- the sitemap is updated.

## P1 — next 2 weeks

### P1-1 🤖 Homepage and site meta honesty (F7, F8)

- Remove or replace: "New prompts & wishes every week" (unless the owner commits to it), "Trending This Week – Most copied…", the "Trending" badge on every card, the chips for content that doesn't exist (Maternity, Passport), "0 posts" pillars, and "tested photography checklists".
- Fix the "&amp;amp;" bug.
- Home `<title>`, meta description, `SITE.tagline`, `SITE.mission` and the search placeholder and tips must describe only what exists.

**Done when:** a phone review of the homepage finds no claim that can't be backed.

### P1-2 🤖 Stop linking to empty and noindex hubs (F10)

- Footer, header, mobile nav, the homepage occasion grid and `/occasions/` link only to indexable hubs.
- Don't generate routes for hubs with 0 posts (`getStaticPaths` filter), or keep them noindex and **unlinked**.

**Done when:** the link scan shows 0 links from indexable pages to noindex hubs. `/search/` is the only allowed exception, as a UI link.

### P1-3 🤖 + 👤 Natural headings (F11)

- Keep the main phrase in about 1 in 3 H2s per post. Rename the others naturally.
- Update the ChipNav `href` anchors and any internal `#anchors`.

**Done when:** the owner approves the new H2 list for the Men, Shiv, God and Bengali posts.

### P1-4 🤖 + 👤 Trending labels (F12)

- Either rename the sections to "Popular styles" (no month), or the owner confirms that the prompts were refreshed this month. Then update the month and log it in `CHANGELOG.md`.
- Add one honest line on how "trending" is chosen.

### P1-5 🤖 Rename wishes image files to match their content (F13)

- For every wishes image whose filename doesn't describe its current title, rename it to a short slug of the title.
- Update `src` in frontmatter.
- Keep `id`s unless they are clearly wrong and not linked externally.
- Do all of it in one deploy, with a `CHANGELOG.md` row.

**Done when:**

- build, links and image sitemap are OK;
- spot-check 20 random images: the filename matches the image.

### P1-6 🤖 Page weight (F14)

- Render repeated card icons through one SVG sprite (`<symbol>` + `<use>`), not inline copies.
- 👤 Run PageSpeed Insights (mobile) on `/couple-photo-prompts/` and `/good-morning-god-images/` before and after. Record the results in `07_MONITORING` §5.

**Done when:** wishes HTML is < 600 KB, and mobile LCP < 2.5 s, INP < 200 ms, CLS < 0.1.

### P1-7 🤖 Remove the future promise on Couple (F23)

- Delete "More real-life couple pose ideas are coming soon…", and the link to the empty Photo Ideas pillar.

## P2 — when convenient

### P2-1 🤖 ImageObject `contentUrl` (F17)

- Make `contentUrl` equal the URL used in the card's `<img src>` (or drop ImageObject and rely on IPTC).
- Validate with the Rich Results Test.

### P2-2 🤖 Structured data and robots tidy-up (F18, F19, F20)

- Remove `potentialAction`/`SearchAction` from the WebSite node.
- FAQPage: keep it only where it equals the visible FAQ, or remove it everywhere (no rich result since 7 May 2026).
- `robots.txt`: remove `Disallow: /search/` (keep the page `noindex`).

### P2-3 🤖 New automated checks (post-build, in `scripts/check-content.mjs --post-build`, or a new `scripts/seo-guard.mjs`)

| ID | Check | Level |
|---|---|---|
| C1 | Unfinished wording in the `<main>` of indexable pages: "coming soon", "being added", "draft", "TODO", "No published guides" | ERROR |
| C2 | A 25-word shingle repeated more than 3× within one indexable page | ERROR |
| C3 | Claims lint in titles, meta and main text: "most copied", "trending this week", "every week", "verified", "official", "100%", "4K", "editorial team" (each allowed only via an explicit allow-list entry with a reason) | ERROR |
| C4 | Links from any indexable page to a noindex page (allow-list: `/search/`) | ERROR |
| C5 | More than 40% of a post's H2s contain its main keyword phrase | WARN |
| C6 | Two indexable hubs with > 70% overlap in listed posts | ERROR |
| C7 | An indexable hub whose intro is < 150 words | ERROR |
| C8 | An indexable wishes page with no `approved` language-review row in `REVIEW_LOG.md` (parse the table) | ERROR |

Add tests with small fixture HTML files. **Never lower the thresholds to make pages pass.**

### P2-4 🤖 Lightbox empty `src` (F24)

- Remove `src=""`, and set it only when the lightbox opens.

### P2-5 👤 Decisions

- **Gemini ✦ visible mark (F21):**
  - keep it and mention it in "How we made"; and/or
  - hide it on future images via the official setting.
  - Never use removers.
- **Copyright wording on AI images (F26):** "usage terms" vs "© / commercial licensing".
- **Lock-line repetition on prompt pages (F22):** keep it as is, or show it once and have Copy append it (with an honest note).

### P2-6 🤖 Update `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`

1. §2.9: "FAQ rich results were removed from Google Search on 7 May 2026. FAQs are for readers only. Never add FAQ markup or FAQs for the SERP."
2. §3.2: "Quotes are shown as copyable text under each image. If text is ever put on images, it is typeset by us."
3. §5: note the 29 Nov 2026 burst (6 posts on one day) as a breach not to repeat.
4. At the top: "Also read `SEO-Documents/seo-safety-photopromptideas/` (3 Dec 2026). Where they differ, that folder wins."

---

## Paste-ready prompt for a coding agent

```text
You are hardening photopromptideas.com (Astro 7, Cloudflare Pages) against Google penalties and
core-update losses. The owner's other site lost ~99% of impressions; this one must not.
Project root: d:\1_programmins\6. MrMatch-SEO

READ FULLY, IN THIS ORDER, BEFORE ANY CODE:
1. SEO-Documents/seo-safety-photopromptideas/README.md
2. SEO-Documents/seo-safety-photopromptideas/01_NEVER_DO.md   ← hard rules
3. SEO-Documents/seo-safety-photopromptideas/02_MUST_DO.md
4. SEO-Documents/seo-safety-photopromptideas/03_AUDIT_2026-12-03.md  ← what is wrong today
5. SEO-Documents/seo-safety-photopromptideas/05_IMAGES_AND_AI_RULES.md
6. SEO-Documents/seo-safety-photopromptideas/08_FIX_PLAN.md
7. SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md

Then do ONLY the 🤖 tasks I name in this message (e.g. "P0-5 and P0-6"), in order, one commit each.
Skip 👤 tasks; if a 🤖 task needs owner facts (P0-4), stop and ask me for them.

ABSOLUTE RULES:
- Never invent facts, people, teams, reviewers, emails, dates, counts or "tested/trending" claims.
- Never write "approved" in REVIEW_LOG.md — only the human reviewer does that.
- Never remove a noindex unless every gate in 02_MUST_DO.md §A passes AND I asked.
- Never lower a threshold (isThinHub = 3 posts, count checks) or work around a check; improve the
  page or keep it noindex.
- Never pad pages to a word count, never append shared sentences to many pages.
- Same HTML for every visitor; no hidden keyword text; no history/popup tricks.
- Don't push, deploy or contact Google. I review and push myself.

AFTER EACH TASK run:
  npm run build
  node scripts/check-links.mjs
  node scripts/verify-post-html.mjs <slug>   (each changed post)
All must pass with 0 errors. Add a row to SEO-Documents/seo-safety-photopromptideas/CHANGELOG.md.

FINAL REPORT (then STOP):
1. Each task: what changed (files), before → after numbers (words, HTML KB, indexable URLs, hubs).
2. The acceptance criteria from 08_FIX_PLAN.md, each with evidence (command output).
3. Anything you could not do and why. Never tick a box without evidence.
```
