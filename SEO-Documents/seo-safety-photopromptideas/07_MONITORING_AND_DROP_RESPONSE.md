# 07 — Monitoring and what to do if impressions drop

> **Seedhi baat:**
> - Har hafte 15 minute Search Console kholo aur neeche ki table bharo.
> - Impressions girein to **ghabrao mat**. Pehle Step 1 se dekho: penalty hai? Googlebot block hai? koi update chal raha hai?
> - Kabhi bhi ghabra ke pages delete mat karo, URL mat badlo, naya domain mat lo.

Sources S1–S22 are listed in `01_NEVER_DO.md`.

---

## 1. Weekly routine (weeks 1–8 after 29 Nov 2026, then monthly)

Fill one row per week in §5.

1. **Security & Manual actions:** must say "No issues detected".
2. **Indexing → Pages:**
   - indexed count vs the sitemap count (22 URLs on 3 Dec 2026);
   - the top "not indexed" reasons, especially "Crawled – currently not indexed", "Duplicate, Google chose different canonical", "Blocked due to access forbidden (403)" and "Excluded by noindex" on a page that should be indexed.
3. **Performance** (last 28 days vs the previous 28 days): clicks, impressions, top queries, top pages. Also check the Images search type.
4. **Settings → Crawl stats:**
   - "By response": no rise in 403, 5xx or "other";
   - "Host status": all green.
5. **Core Web Vitals and HTTPS:** no "Poor" URLs.
6. **Status dashboard** (https://status.search.google.com): is any core or spam update rolling out?
7. **`CHANGELOG.md`:** what we changed this week.

## 2. Monthly technical spot-check (10 minutes)

| Check | How | Expected |
|---|---|---|
| Googlebot can fetch pages | Search Console → URL Inspection → homepage and 2 posts → **Test live URL** | "URL is available to Google"; the screenshot shows the real page |
| Cloudflare isn't challenging bots | Cloudflare → Security → Events → filter user agent "Googlebot" | No Blocked or Challenge entries for verified Googlebot |
| Cloudflare bot settings | Security → Bots; AI Crawl Control | Bot Fight Mode off (or a verified-bots skip rule); **"Training" block off, or confirmed not to touch Googlebot** (S18) |
| https and host | `curl -I http://photopromptideas.com/` and `curl -I https://www.photopromptideas.com/` | Both 301 → `https://photopromptideas.com/` (http is 200 today, audit F15) |
| `*.pages.dev` | `curl -I https://<project>.pages.dev/` | 301 to the domain, or `x-robots-tag: noindex` (audit F16) |
| robots.txt | Open `https://photopromptideas.com/robots.txt` | `Allow: /`; sitemap lines present; nothing blocking posts |
| Contact email | Send a mail to `hello@photopromptideas.com` from another account | It arrives (fails today, audit F4) |
| Page speed | PageSpeed Insights (mobile) on 1 prompt post and 1 wishes post | LCP < 2.5 s, INP < 200 ms, CLS < 0.1 |

## 3. Triggers and what to do

| Signal | Action |
|---|---|
| **Manual action appears** | Stop all deploys. Read the exact reason and fix it on **every** affected page. Send a reconsideration request listing what was wrong, what you changed and the evidence (S6). |
| **Impressions fall > 40% within a few days** | 1. Check manual actions. 2. **Check Googlebot access** (§2, first 3 rows) — the most common overnight cause. 3. Check the status dashboard for an update on those dates. 4. Compare with `CHANGELOG.md` and revert the most recent SEO-relevant change if it lines up. 5. Only then look at content. |
| **Drop during a core update** | Wait until it completes **plus one full week** (S13). Then compare the pages that lost the most (Performance → Compare → Pages) against `01_NEVER_DO.md`. Improve them meaningfully, or noindex the weakest page type. **Don't** make quick "SEO folklore" changes (S13). Expect recovery around a later core update. |
| **Drop during a spam update** | Look for scaled, templated or thin pages and repeated boilerplate (audit F1 pattern). Remove, merge or noindex them. |
| **"Crawled – currently not indexed" > 30% of a page type after 4 weeks** | Stop adding pages of that type. Improve their unique value, or noindex them. |
| **"Duplicate, Google chose different canonical"** on several pages | Merge or noindex the duplicates (hub pairs, audit F6). Point internal links to the chosen page. |
| **403 or 5xx spike in Crawl stats** | Cloudflare and hosting check right away (§2). Fix it, then Test live URL. |
| **Indexed count drops for no visible reason** | Check for an accidental `noindex` or `canonical` change in the last deploy (view source on live pages), and a sitemap change. |
| **A core update rolls out** | Freeze: no big content or template changes for about 2 weeks. Only error fixes. |

## 4. Never do in a panic

- ❌ Mass-delete pages, or change many URLs at once.
- ❌ Bump `updatedDate`s or rewrite all titles to "look fresh".
- ❌ Buy links, or join link exchanges.
- ❌ Move to a new domain or subdomain (policy circumvention, S1; prior signals follow, S15).
- ❌ Disavow all links blindly (S6).
- ❌ Make changes during a core-update rollout and then read the effect too early.

## 5. Weekly log

Copy one row per week.

| Week of | Manual actions | Indexed / in sitemap | Top "not indexed" reason (count) | Impressions 28d (Δ) | Clicks 28d (Δ) | Crawl 403/5xx | CWV poor URLs | Update rolling? | Changes deployed (CHANGELOG ref) | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | — | — / 22 | — | — | — | — | — | Dec 2026 core update preannounced, not started | 3 Dec: wishes image fix + Shiv/God/Sunday indexable | Baseline week |
