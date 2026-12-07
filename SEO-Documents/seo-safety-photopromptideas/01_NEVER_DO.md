# 01 — NEVER DO (these can wipe out rankings or impressions)

Every rule below comes from Google's own documentation, or from what sites that dropped in the 2025–2026 core and spam updates had in common. **It applies to every post, image, hub, component, script and future feature.** Any person or AI agent working on this repo reads this file first.

> **Seedhi baat:** Google ko lagna chahiye ki har page kisi asli insaan ki madad ke liye bana hai: koi prompt chahiye, koi good morning image bhejni hai. Search engine ko phansane ke liye nahi. Neeche wali har cheez Google ki nazar me "phansana" hai, ya aisa dikhta hai.

**How to read each rule:**

- **Rule**: what we never do.
- *Google*: what Google says (source code S1–S22 at the end).
- *On our site*: where this applies on photopromptideas.com, including what already went wrong.

---

## A. Content made at scale (the biggest risk for an AI-image site)

**A1. No batches of near-identical pages.** No sets of pages where only the day, festival, deity, language, city or style name changes and the rest is the same template. Examples:

- "Monday Good Morning Images", "Tuesday Good Morning Images" and so on, as separate pages;
- "Good Morning Images in Marathi / Gujarati / Tamil" made from one template;
- "Diwali wishes 2027" next to "Diwali wishes 2026".

- *Google:* "Scaled content abuse": many pages "generated for the primary purpose of manipulating search rankings and not helping users", **"no matter how it's created"** (S1). Raters give the Lowest rating when the main content is auto- or AI-generated with little added value (S20).
- *Nov 2026 losers:* sites with thousands of programmatic or "commodity" pages and AI text lost 60–80% overnight (S15).
- *On our site:* the God hub already covers every weekday, so per-day pages would be doorways. **One page per real search intent** (GOOGLE-SAFE-RULES §2.4).

**A2. No doorway or duplicate hubs.** Never have two hubs that list the same posts for the same intent.

- *Google:* "Doorway abuse" includes "substantially similar pages" built to rank for similar queries (S1). The "Thin content with little or no added value" manual action includes doorway pages (S6).
- *On our site:* today `/occasions/good-morning/` and `/wishes-images/good-morning/` list **the same 3 posts** with about 100 words each. `/ai-photo-prompts/` and `/occasions/wedding-engagement/` also list the same 3 prompt posts. See audit F6.

**A3. No thin page in the index.** No indexable page that is mostly a heading, a card list, a "coming soon" note or an empty state.

- *Google:* content that leaves people "feeling like they need to search again" is a warning sign (S2).
- *On our site:*
  - keep `isThinHub` (fewer than 3 posts → noindex) and never lower its threshold;
  - a hub with 3 posts is still thin if it has only a one-line intro (audit F6);
  - never show "0 posts" pillars or "No published guides yet" on indexable pages.

**A4. No repeated boilerplate blocks inside a page.** No block of the same wording (style suffixes, lock lines, disclaimers, FAQ-style fluff, "how we made" text) repeated under every card.

- *Nov 2026:* sites with "fluff content at the bottom" or stacked AI FAQ blocks lost up to 80% visibility (S15).
- *On our site:* every wishes card today carries the full AI image prompt in a collapsed `<details>`. These prompts are built from only 3–21 shared style suffixes, repeated 60–108 times per page: **58–65% of each wishes page's text**. "Lord Shiva" appears 186 times on the Shiv page. This is the #1 content fix (audit F1).

**A5. No unreviewed AI text.** No AI-written intro, FAQ, quote, wish, caption, alt text, title or meta description goes live without a human reading it for facts, tone and language.

- *Google:* generative AI used "without manual oversight or curation represents little to no effort". Fact-check everything, metadata included (S2, S3).
- *On our site:*
  - quotes, wishes, FAQs and intros were drafted with AI agents (Antigravity/Claude);
  - each page's review goes in `REVIEW_LOG.md` before the page is indexable;
  - **an AI agent must never mark a row `approved`.**

**A6. No machine-translated pages, and no unreviewed regional language.**

- *Google:* translating content at scale without added value is a scaled-content example (S1).
- *On our site:*
  - Hindi lines are proofread by a fluent person;
  - Bengali lines are approved by a native Bengali reviewer (hard stop);
  - never auto-translate a wishes page into another language to get a "new" page.

**A7. No copied, scraped or "reworded" content.** Never take any of these from Pinterest, ShareChat, Instagram reels, prompt marketplaces, competitor sites or WhatsApp forwards:

- quotes, shayari or wishes;
- prompts;
- images;
- a "synonym-swapped" version of any of the above.

- *Google:* "Scraping", including content "lightly modified" with synonyms. Sites that "embed or compile others' … image" content without added value (S1).
- *On our site:* a famous quote (e.g. Tagore) is allowed only if it is real, exact and attributed (GOOGLE-SAFE-RULES §2.3).

**A8. No writing to a word count, and no padding to pass a checker.**

- *Google:* "Are you writing to a particular word count…? (No, we don't [have one].)" (S2).
- *On our site:* never add filler paragraphs, extra FAQs or repeated sentences to make a page "longer". Never append the same sentence to many descriptions or alts to pass `check-content.mjs`.

**A9. No content outside our niche just for traffic.** Our niche is:

- AI photo prompts;
- original greeting and wishes images;
- photo ideas and practical photo guides (only once they exist).

- *Google:* "Did you decide to enter some niche topic area without any real expertise, but instead mainly because you thought you'd get search traffic?" Also "writing about things simply because they seem trending" (S2).
- *On our site:* no celebrity news, no viral-trend pages unrelated to photo prompts or greetings, no "sarkari" or exam content.

**A10. No publishing bursts.**

- *Google:* "Are you producing lots of content on many different topics in hopes that some of it might perform well?" (S2).
- *On our site:*
  - at most **2 new posts per week**, never 2 on the same day (GOOGLE-SAFE-RULES §5);
  - in the first 2 months (until end of January 2027), never more wishes pages than prompt pages (§3.7).
  - **Breach already happened:** 6 posts went live on 29 Nov 2026. Don't repeat it.

## B. Images (our core asset — details in `05_IMAGES_AND_AI_RULES.md`)

**B1. Never use one image (or a near-copy) on two pages.**
- *On our site:* `check-content.mjs` blocks identical files. Near-copies must be checked by eye or perceptual hash. On 3 Dec 2026, 502 images had 0 near-duplicates.

**B2. Never let the AI model write text inside an image.**
- *Why:* AI models garble Hindi and Bengali, and fake text looks low-effort.
- If text ever goes on an image, it is typeset by us (GOOGLE-SAFE-RULES §3.2).
- Never claim "quote on every image" when the quote is HTML under the image.

**B3. Never show Google a different image from the one users see.**
- *Google:* "Cloaked images" manual action: images "may display differently in Google's search results than when viewed on your site". This includes images obscured by an overlay (S6).
- *On our site:* the `<img>`, the lightbox, the "Download HD" file and any `ImageObject.contentUrl` must all be the same artwork. No crawler-only images, and no overlays hiding the image.

**B4. Never stuff or mismatch alt text and filenames.**
- *Google:* alt stuffed with keywords "may cause your site to be seen as spam" (S4). The hidden-text/keyword-stuffing manual action covers alt text (S6).
- *On our site:*
  - alt text describes what is visible, written after looking at the image;
  - no "good morning images HD free download" alts;
  - filenames describe the content. After the 3 Dec remap, many wishes filenames no longer match their image (audit F13).

**B5. Never remove or hide AI provenance.**
- Keep the IPTC `DigitalSourceType = trainedAlgorithmicMedia` tag, the visible "AI-generated" badge and the `aiNote`.
- Never use third-party "watermark / SynthID remover" tools.
- Never call AI images "photos of real people" or "real temple photos".
- *Google:* disclose how automation was used where people would ask "How was this created?" (S2). IPTC DigitalSourceType is the supported label (S3, S5).

**B6. Never generate any of these:**
- real people, celebrities or look-alikes;
- minors in romantic or couple contexts;
- sexual or suggestive content;
- weapons, smoking or alcohol;
- police or army uniforms;
- brand logos;
- the Indian flag used against the Flag Code;
- disrespectful or wrong deity depictions (extra limbs, wrong mount, angry forms on greeting cards).
- *On our site:* GOOGLE-SAFE-RULES §2.14 and the iconography rules in `05_IMAGES_AND_AI_RULES.md`.

**B7. Never inflate image counts.**
- No "999+", and no "100 HD images" with fewer than 100 real, live images.
- *Google:* titles must not exaggerate (S2).
- *On our site:* `check-content.mjs` now fails an indexable wishes page whose title claims more images than it renders (built HTML is checked since 3 Dec 2026).

**B8. No clickbait titles, thumbnails or og:images.**
- *Google:* Discover penalises misleading or exaggerated titles and images. The February 2026 Discover core update reduced "sensational content and clickbait" (S9).

## C. Trust and honesty

**C1. No false or unverifiable claims, anywhere.** That includes titles, metas, About, the homepage, badges and alt text. Forbidden unless proven and true:
- "tested by our team" (unless it was);
- "most copied";
- "trending this week";
- "new every week";
- "verified";
- "official";
- "100% accurate";
- "works every time";
- "HD 4K";
- "checked by a native speaker" (before it happened).
- *Google:* trust is the most important part of E-E-A-T; easily verified errors hurt (S2).
- *On our site:* the homepage and About page currently make several such claims (audit F2, F7).

**C2. No fake authors, teams or credentials.**
- No invented "editorial team of prompt designers and photography researchers", AI headshots or made-up names.
- *Google:* "Fabricating creator profiles (such as by using AI-generated headshots, made-up names, or false credentials…) is a form of deception" (S2).
- *On our site:* the About page and the `team` author persona describe a team that does not exist (audit F2, F9).

**C3. No fake freshness.** Never change any of these unless the content really changed:
- `updatedDate`;
- "Updated Dec 2026" badges;
- "Trending (Month Year)" headings;
- sitemap `lastmod`.
- *Google:* "changing the date of pages to make them seem fresh when the content has not substantially changed" is a warning sign (S2).

**C4. No promises of future content on live pages.**
- No "coming soon", "being added gradually" or "more next week".
- Publish what exists. Raise the count later.

**C5. No broken trust basics.**
- The contact email must actually receive mail. Today it doesn't: no MX record (audit F4).
- The About page must name a real person who runs the site.

**C6. No look-alike or impersonation.**
- Never imply that we are Google, Gemini, OpenAI or a temple, or that we are "official".
- Keep the "not affiliated with Google/OpenAI" disclaimer.
- *Google:* "Scam and fraud", impersonation (S1).

## D. Technical manipulation and technical accidents

**D1. No cloaking.** Same HTML for Googlebot and for users. No user-agent or IP checks, and no SEO-only content (S1).

**D2. No hidden text for SEO.**
- Accordions, tabs and `<details>` for real UX are fine (S1).
- Using `<details>` to hide keyword-heavy text that nobody needs is not fine (see A4).

**D3. No sneaky redirects.**
- No redirects based on device, referrer or user agent (S1).
- Ad and monetisation scripts can cause "sneaky mobile redirects" without our knowledge (S6). Test on a real phone after adding any third-party script.

**D4. No back-button hijacking.**
- Never insert or replace history entries so users can't go back.
- *Google:* an explicit "malicious practices" violation since 13 Apr 2026, enforced from 15 Jun 2026. Google warns it can come from "included libraries or advertising platform" code (S1, S12).
- *On our site:* today only `search.astro` uses `history.replaceState`, to keep the query in the URL. That is fine. Re-check after adding any ad or analytics script.

**D5. No intrusive interstitials.**
- No full-screen popups, app-install walls or "join our WhatsApp channel" overlays.
- No vignette or full-page ad formats on landing.
- *Google:* S10.
- *On our site:* nothing opens automatically today. Keep it that way.

**D6. No structured-data tricks.**
- No `Review` or `AggregateRating` without real reviews.
- No `HowTo` markup.
- No markup describing things that aren't visible.
- No `FAQPage` added just for the SERP. The FAQ rich result **was removed from Google Search on 7 May 2026** (S8).
- *Google:* misleading structured data gets a manual action (S6, S7).

**D7. No link schemes.**
- No buying, selling or exchanging links; no PBNs.
- No directory or bookmark spam; no keyword-anchored guest posts.
- No paid "backlink packages".
- **No sitewide header or footer links between the owner's sites** (photopromptideas.com, kkctools.com, kkcgyan, mrmatch.com).
- Never require a backlink as the price of downloading an image.
- If we ever offer an embed or hotlink credit, it is `rel="nofollow"` with the plain brand name as the anchor.
- *Google:* S1, link spam, which includes "widely distributed links in the footers or templates of various sites" and "keyword-rich … links embedded in widgets".
- *On our site:* no cross-site links exist today ✅.

**D8. No junk in the index.**
- No indexable `/search/`, tag pages, empty hubs, preview deployments, `http://` or `*.pages.dev` duplicates.
- No noindex URL in the sitemap.

**D9. Never accidentally block Googlebot.** Cloudflare can return 403s to Googlebot without any visible sign on the site. The settings to check:
- Bot Fight Mode;
- Super Bot Fight Mode;
- the AI-crawler "Training" block;
- WAF rules.
- Reports say Cloudflare changed its AI-bot defaults on 15 Sep 2026 and blocked multi-purpose crawlers, Googlebot included, for some customers (S18).
- Also watch for `robots.txt` mistakes and stray `noindex` tags.
- See `07_MONITORING_AND_DROP_RESPONSE.md` §2 for the check.

**D10. No automated Google queries.** No rank-tracking scrapers ("machine-generated traffic", S1). Use Search Console.

**D11. No copyrighted material.** None of these:
- film stills;
- Pinterest images;
- copyrighted artwork or characters;
- brand logos;
- song lyrics;
- copyrighted modern shayari or poems.
- *Google:* a high volume of valid copyright removals can demote **the whole site** (S1).

**D12. No escaping problems with a new domain, subdomain or folder.**
- *Google:* "policy circumvention" (S1).
- *Nov 2026:* a site that changed domain to escape an old drop surged and then "came crashing down" (S15).

**D13. No panic changes.** Don't do any of these during or right after a core update:
- mass-delete pages;
- change URLs;
- rewrite every title;
- buy links.
- *Google:* wait until the rollout ends plus a full week, then assess. Deleting is a "last resort" (S13).

## E. Monetisation (when ads or affiliate links come)

**E1. Ads never crowd the content.**
- At most 4 in-article ads on prompt posts and 3 on wishes posts.
- No ad above the H1 or in the first screen.
- No ad between an image and its Download or Copy button.
- No sticky ad covering more than about 15% of a phone screen.
- No vignette or interstitial formats.
- *Nov 2026:* an ad-heavy site lost about 60% after adding aggressive ad formats, and recovered only after removing them (S15).

**E2. Never let an ad script do these:**
- redirect users (D3);
- manipulate history (D4);
- inject popups (D5);
- shift the layout (CLS).

Test every ad configuration on a real phone before going live.

**E3. Affiliate links are always marked:**
- `rel="sponsored"`;
- a visible disclosure;
- original value around them.
- No thin affiliate pages (S1, "Thin affiliation").

---

## Sources

Google (primary):

- **S1** Spam policies for Google web search — https://developers.google.com/search/docs/essentials/spam-policies
- **S2** Creating helpful, reliable, people-first content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- **S3** Guidance on using generative AI content — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- **S4** Google Images SEO best practices — https://developers.google.com/search/docs/appearance/google-images
- **S5** Image license metadata (IPTC DigitalSourceType, Licensable badge) — https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata
- **S6** Manual actions report (types incl. "Cloaked images", "Thin content", "Structured data issue", "Back button hijacking") — https://support.google.com/webmasters/answer/9044175
- **S7** Structured data general guidelines — https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- **S8** Latest Search documentation updates. FAQ rich result deprecated 2026-05-08: "will no longer appear in Google Search starting May 7, 2026"; documentation removed 2026-06-15. Spam policies clarified to cover generative AI responses 2026-05-15 — https://developers.google.com/search/updates
- **S9** Google Discover guidance — https://developers.google.com/search/docs/appearance/google-discover · February 2026 Discover core update — https://developers.google.com/search/blog/2026/02/discover-core-update
- **S10** Avoid intrusive interstitials and dialogs — https://developers.google.com/search/docs/appearance/avoid-intrusive-interstitials
- **S11** Image sitemaps (only `image:loc` is supported; caption, title, license and geo_location were removed) — https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps
- **S12** Back button hijacking spam policy (announced 13 Apr 2026, enforced 15 Jun 2026) — https://developers.google.com/search/blog/2026/04/back-button-hijacking
- **S13** Google core updates guidance — https://developers.google.com/search/updates/core-updates
- **S14** Google Search Status Dashboard, ranking incident history — https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history

Analysis (third-party; observed patterns, not Google statements):

- **S15** GSQi (Glenn Gabe), November 2026 core update case studies — https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- **S16** Rank Math, November 2026 core update winners and losers — https://rankmath.com/google-update/november-2026-core-update/
- **S17** Search Engine Journal, December 2026 core update preannounced — https://www.searchenginejournal.com/google-december-2026-core-update/598760/
- **S18** Search Engine Journal, Cloudflare AI-bot blocking preventing Googlebot from indexing — https://www.searchenginejournal.com/report-that-cloudflare-ai-bot-blocking-prevents-googlebot-from-indexing-sites/584673/
- **S19** Cloudflare Pages preview deployments (previews carry `X-Robots-Tag: noindex`) — https://developers.cloudflare.com/pages/configuration/preview-deployments/
- **S20** Search Engine Land, quality raters now assess whether content is AI-generated (Jan 2025 rater guidelines) — https://searchengineland.com/google-quality-raters-content-ai-generated-454161
- **S21** Search Engine Journal, helpfulness signals: mainly page-level, some site-wide — https://searchenginejournal.com/google-helpfulness-signal-changes/516718
- **S22** Gemini visible-watermark toggle (hides the sparkle only; SynthID stays) — https://tbreak.com/google-gemini-ai-watermark-optional/
