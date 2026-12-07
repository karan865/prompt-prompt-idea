# 06 — Google updates 2025–2026, and how to check what happened to kkctools.com

> **Seedhi baat:**
> - Google saal me 3–4 bade "core update" aur kuch "spam update" chalata hai.
> - Core update koi saza nahi hai. Google poori web ko dobara tolta hai, aur jo sites kam helpful lagti hain wo neeche chali jaati hain.
> - Spam update un sites ko maarta hai jo policy todti hain, jaise bulk me bane kam-value pages.
> - kkctools.com ka drop kis wajah se hua, ye neeche ki checklist se pata chalega. **Sabse pehle Cloudflare check karo** (§3, step 2). Ye ek aisi technical galti hai jo 2–3 din me impressions khatam kar sakti hai, aur site par dikhti bhi nahi.

Sources S1–S22 are listed in `01_NEVER_DO.md`.

---

## 1. Timeline: Google ranking incidents, 2025–2026

The data is from the Google Search Status Dashboard (S14), read on 3 Dec 2026. End dates are the start date plus the listed duration (±1 day).

| Update | Start | End (approx.) | What analysts saw (third-party, S15–S17) |
|---|---|---|---|
| March 2025 core update | 13 Mar 2025 | 27 Mar 2025 | — |
| June 2025 core update | 30 Jun 2025 | 17 Jul 2025 | — |
| August 2025 spam update | 26 Aug 2025 | 22 Sep 2025 | Long (26 days) |
| December 2025 core update | 11 Dec 2025 | 29 Dec 2025 | An ad-heavy site lost about 60% after aggressive new ad formats (S15) |
| **February 2026 Discover core update** | 5 Feb 2026 | 27 Feb 2026 | The first Discover-only core update: more locally relevant content, **less clickbait and sensationalism**, large-image guidance (S9) |
| March 2026 spam update | 24 Mar 2026 | 25 Mar 2026 | Fastest spam rollout on record (19.5 h) |
| March 2026 core update | 27 Mar 2026 | 8 Apr 2026 | Templated and paraphrased content reported down |
| 13 Apr 2026: **back-button hijacking policy** announced | — | Enforced 15 Jun 2026 | Covers code from ad and third-party libraries (S12) |
| 7 May 2026: **FAQ rich result removed** from Search | — | Docs removed 15 Jun 2026 | FAQ markup no longer gives any SERP feature (S8) |
| 15 May 2026: spam policies clarified to cover attempts to manipulate **AI Overviews / AI Mode** | — | — | (S8) |
| May 2026 core update | 21 May 2026 | 2 Jun 2026 | — |
| June 2026 spam update | 24 Jun 2026 | 26 Jun 2026 | — |
| August 2026 spam update | 18 Aug 2026 | 21 Aug 2026 | Enforced scaled-content abuse harder, including bulk AI pages (no new policy) |
| Reported: **Cloudflare AI-bot default change** (not Google) | 15 Sep 2026 | — | Sites with the "Training" bot block reportedly started returning 403 to Googlebot, a sudden de-indexing risk (S18) |
| September 2026 spam update | 24 Sep 2026 | 8 Oct 2026 | — |
| **November 2026 core update** | 10 Nov 2026 | 24 Nov 2026 | Impact landed on 13–14 Nov. Losers: thousands of programmatic or commodity pages, sites with AI fluff or stacked AI FAQs at the bottom of pages (−60% to −80%), a site that changed domain to escape an old drop, finance/media/lead-gen sites. Winners: forums, official and primary sources, sites with genuine tools and original content (S15, S16) |
| **December 2026 core update** | Preannounced 24 Nov 2026 | **Not started** as of 3 Dec 2026 | It focuses on understanding longer and more complex questions and on personalised results. Google said it is "not imminent" (S17) |

**What this means for us right now:**

- **The December 2026 core update can start any day.** Fix the P0 items in `08_FIX_PLAN.md` **now**, before it starts.
- **No big changes during its rollout,** usually about 2 weeks.
- **Measure one full week after it completes** (S13).
- Core updates look at months of signals. A last-minute change won't flip a result (S15). Long-term quality is what counts.

## 2. Patterns behind 2025–2026 losses, and our exposure

| Pattern seen in losers | Our exposure | Where handled |
|---|---|---|
| Thousands of templated or programmatic pages | Low: 6 indexable posts. **Keep it that way** (no per-day or per-language variants) | NEVER A1, A10 |
| AI fluff and stacked FAQ blocks under the real content | **High on the wishes pages:** per-card prompt dumps are 58–65% of the text | Audit F1 |
| Fake or unclear authorship, no real "who" | **High:** invented team on About | Audit F2, F9 |
| Misleading titles or claims ("trending", "every week") | **Medium:** homepage and Trending labels | Audit F7, F12 |
| Aggressive ads hurting UX | None today (no ads) | `04_PUBLISH_GATE.md` Gate 5 |
| Domain change to escape a drop | Never do it | NEVER D12 |
| Technical block of Googlebot (Cloudflare) | Unknown: needs an owner check | `07_MONITORING` §2 |
| Clickbait in Discover | Low: keep titles honest | NEVER B8 |

## 3. How to find out why kkctools.com dropped (owner checklist)

Nobody has looked at kkctools.com's data in this project. The steps below find the cause. **Do them in order. Each takes 5–15 minutes in Search Console** (property: kkctools.com).

### Step 1 — Manual action or security issue?

- Search Console → **Security & Manual actions** → *Manual actions* and *Security issues*.
- If anything is listed, **that is the cause.** Fix exactly what it says on every affected page, then send a reconsideration request with the evidence (S6).

### Step 2 — Is Googlebot being blocked? (the most common "overnight" cause)

1. Search Console → **Settings → Crawl stats → Open report**:
   - "By response": a jump in **403**, 5xx or "other" errors around the drop date = blocked;
   - "Host status": any red marks for robots.txt fetch, DNS or server connectivity.
2. Search Console → **URL Inspection** → enter the homepage and a top page → **Test live URL**:
   - "URL is available to Google" = fine;
   - "Blocked", "403" or a challenge page in the screenshot = blocked.
3. If kkctools.com is on Cloudflare → dashboard → **Security → Bots**, and **AI Crawl Control / "Block AI bots"**:
   - Bot Fight Mode or Super Bot Fight Mode **on**?
   - "Block AI training crawlers" **on**? Reportedly, since 15 Sep 2026 this can block Googlebot too (S18).
   - **Security → Events**, filtered by user agent "Googlebot": any Blocked or Managed Challenge entries?
   - **WAF custom rules**, rate limiting, or "I'm Under Attack" mode?
4. Check `https://kkctools.com/robots.txt` (any `Disallow: /`?) and the page source of top pages (an accidental `noindex`? a changed `canonical`?).

**If blocked:** allow verified bots (turn off Bot Fight Mode, or add a skip rule for "Verified Bots"; turn off the Training block), then **Test live URL** again. Recovery usually starts within days to weeks.

### Step 3 — When exactly did it drop?

- Search Console → **Performance** → last 6 months → daily view. Find the first day of the drop.
- Compare it with the timeline in §1:

| Drop started | Likely cause |
|---|---|
| 13–14 Nov 2026 | November 2026 core update (site quality) |
| 18–21 Aug or 24 Sep – 8 Oct 2026 | Spam update: scaled, thin or AI pages |
| Around 15 Sep 2026, or on a day you changed Cloudflare settings | Technical block (Step 2) |
| The day of a deploy | Something in that deploy (`robots`, `noindex`, `canonical`, redirects, a broken build) |
| None of these | Check the page indexing report (Step 5) and any big site change |

### Step 4 — Which pages lost the most?

- Performance → **Compare** (2 weeks before vs 2 weeks after) → **Pages** tab → sort by click difference.
- Are the losers:
  - templated tool pages ("X to Y converter" × hundreds)?
  - AI-written articles?
  - pages with long AI intros or FAQs around a small tool?
  - near-duplicates of each other?

### Step 5 — Indexing report

- **Indexing → Pages**: did "Crawled – currently not indexed", "Duplicate, Google chose different canonical", "Blocked due to access forbidden (403)" or "Excluded by noindex" jump after the drop date?

### Step 6 — Content and UX check of the top-lost pages

- AI fluff or FAQ stacks? Copied or very similar text across pages?
- Thin tools that do exactly what 100 other sites do?
- Heavy ads above the tool, popups, back-button tricks (D4), slow pages (Core Web Vitals report)?
- Is there a real About and Contact page? Does anyone know who runs the site?

### Step 7 — Links

- Bought links, link exchanges, footer links to other owned sites (kkcgyan, photopromptideas, mrmatch), widget links?
- Remove sitewide cross-links (NEVER D7).

### Recovery approach

Google gives no recovery formula. This is the approach analysts recommend:

- **Technical block:** fix it → recovery within days to weeks.
- **Manual action:** fix it → reconsideration request → days to weeks.
- **Spam update:** remove or noindex the scaled or thin pages and keep the strong ones → recovery can take months.
- **Core update:**
  - improve **site-wide** quality: noindex or remove the weakest templated pages, rewrite the top pages with real value, cut AI fluff, fix UX;
  - expect results only around a later core update, often months (S13).
- **Never** move to a new domain to escape (S1, S15).

## 4. Lessons from kkctools.com applied to photopromptideas.com

| Lesson | Where in this folder |
|---|---|
| Don't publish many templated pages, and grow slowly | NEVER A1, A10; `04_PUBLISH_GATE.md` Gate 1 cadence |
| No AI fluff or prompt dumps; human review of AI text | NEVER A4, A5; audit F1, F5; `REVIEW_LOG.md` |
| Real who/how/why | MUST §B; audit F2–F4, F9 |
| Honest claims and dates | NEVER C1–C4; audit F7, F12 |
| No cross-site footer links between the owner's sites | NEVER D7 (current: none ✅) |
| Check that Googlebot isn't blocked by Cloudflare | NEVER D9; `07_MONITORING` §2 |
| Log every change, so a drop can be traced | `CHANGELOG.md` |
| Measure in Search Console; don't panic | `07_MONITORING_AND_DROP_RESPONSE.md` |
