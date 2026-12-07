# SEO Safety — photopromptideas.com

**Why this folder exists.** The owner's other site, kkctools.com, lost about 99% of its Google impressions: from 800–900 a day to almost nothing, within 2–3 days. The cause was never confirmed. photopromptideas.com is a brand-new domain with no trust buffer, so one bad pattern can sink the whole site. This folder exists so that months of work are never lost.

It holds:

- the rules: what we must never do and what we must always do;
- an honest audit of the live site on 3 Dec 2026, with every problem found;
- the gate every new or edited post must pass;
- the Google update timeline, and how to check what happened to kkctools.com;
- the monitoring routine, and what to do if impressions drop;
- an ordered fix plan for the problems in the audit.

> **Seedhi baat (owner ke liye):**
> - Google AI content ko saza nahi deta. Saza milti hai **bahut saare ek jaise, kam-value pages** ko, **jhoothe daavon** ko, aur **"search engine ke liye" banaye content** ko, chahe wo AI ne banaya ho ya insaan ne.
> - Hamari site par abhi koi spam ya penalty wali cheez nahi hai: na link scheme, na cloaking, na popup, na ads. Lekin **kuch cheezein aisi hain jo November 2026 update me gire sites jaisi dikhti hain:**
>   1. Wishes pages par har image ke neeche ek hi tarah ka lamba AI prompt **100 baar** repeat hota hai. Page ke text ka 58–65% wahi hai.
>   2. About page par **nakli "editorial team"** likhi hai, aur aise content ke daave hain jo site par hai hi nahi (passport guides, photo ideas).
>   3. Contact email **kaam nahi karta**, kyunki domain par MX record nahi hai.
>   4. Do jodi hub pages bilkul ek jaise hain (same 3 posts, ~100 words).
>   5. Hindi quotes ka proofread abhi tak log nahi hua.
> - Ye sab theek karna mushkil nahi hai. Order `08_FIX_PLAN.md` me hai. **Pehle P0 wale kaam karo.**
> - Aage se koi bhi naya post ya edit `04_PUBLISH_GATE.md` ki checklist pass kiye bina live nahi hoga.

## Files

| File | What it is | Who reads it |
|---|---|---|
| `01_NEVER_DO.md` | Practices that get sites demoted or removed. Each item has the Google source and where it applies on this site | Everyone, before any content or code change |
| `02_MUST_DO.md` | What every indexable page, image and feature must have (page-type gates, Who/How/Why, technical) | Everyone |
| `03_AUDIT_2026-12-03.md` | Risk scan of the live site: findings, evidence, severity, fix | Owner + whoever fixes |
| `04_PUBLISH_GATE.md` | Checklists: new post, edited post, new page type, enabling ads, removing a `noindex` | Before every publish |
| `05_IMAGES_AND_AI_RULES.md` | Rules for our core asset: AI images (generation, iconography, people, text, watermark, IPTC, alt, filenames, QA) | Anyone creating or placing images |
| `06_GOOGLE_UPDATES_AND_KKCTOOLS.md` | 2025–2026 Google update timeline, what each targeted, and a step-by-step check of the kkctools.com drop | Owner |
| `07_MONITORING_AND_DROP_RESPONSE.md` | Weekly Search Console routine, drop triggers and actions, what never to do in a panic | Owner (weekly) |
| `08_FIX_PLAN.md` | Ordered fix tasks (P0 → P2) with acceptance criteria, plus a paste-ready prompt for a coding agent | Coding agent + owner |
| `CHANGELOG.md` | Log of every SEO-relevant change, so a drop can be traced to its cause | Update on every deploy |
| `REVIEW_LOG.md` | Human sign-off for AI-written text and Hindi/Bengali lines | Owner / reviewers |

## Order of work

1. **Read** `01_NEVER_DO.md` and `02_MUST_DO.md` once, fully.
2. **Fix** the problems in `03_AUDIT_2026-12-03.md` in the order of `08_FIX_PLAN.md`: P0 first.
3. **Owner-only items:**
   - real name and story on About;
   - working contact email;
   - Hindi proofreading;
   - Cloudflare settings check.
   An AI cannot do these honestly.
4. **From now on:** every new or edited post passes `04_PUBLISH_GATE.md`, and every deploy gets a line in `CHANGELOG.md`.
5. **Every week:** follow `07_MONITORING_AND_DROP_RESPONSE.md`.

## Relationship to other docs

- `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` is the original publishing rulebook (29 Nov 2026). It stays valid. This folder **extends** it with research done on 3 Dec 2026. Where the two differ, this folder wins, and `08_FIX_PLAN.md` lists the updates to make in `GOOGLE-SAFE-RULES.md`.
- `SEO-Documents/seo-safety/` belongs to the owner's other project (kkcgyan). It was used as the model for this folder. Do not apply its file paths or commands here.

## Main sources (read 3 Dec 2026)

Google (primary):

- Spam policies for Google web search — https://developers.google.com/search/docs/essentials/spam-policies
- Creating helpful, reliable, people-first content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Guidance on using generative AI content — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- Google Images SEO best practices — https://developers.google.com/search/docs/appearance/google-images
- Image license metadata — https://developers.google.com/search/docs/appearance/structured-data/image-license-metadata
- Manual actions report — https://support.google.com/webmasters/answer/9044175
- Structured data general guidelines — https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- Latest Search documentation updates (FAQ rich result deprecation, 2026) — https://developers.google.com/search/updates
- Google Discover — https://developers.google.com/search/docs/appearance/google-discover
- February 2026 Discover core update — https://developers.google.com/search/blog/2026/02/discover-core-update
- Back button hijacking policy (Apr 2026) — https://developers.google.com/search/blog/2026/04/back-button-hijacking
- Core updates guidance — https://developers.google.com/search/updates/core-updates
- Search Status Dashboard (ranking incidents) — https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history

Analysis (third-party; patterns, not Google statements):

- GSQi, November 2026 core update case studies — https://www.gsqi.com/marketing-blog/twas-the-core-before-core-google-november-2026-core-update-analysis-case-studies/
- Rank Math, November 2026 core update winners and losers — https://rankmath.com/google-update/november-2026-core-update/
- Search Engine Journal, December 2026 core update preannounced — https://www.searchenginejournal.com/google-december-2026-core-update/598760/
- Search Engine Journal, Cloudflare AI-bot blocking stopping Googlebot — https://www.searchenginejournal.com/report-that-cloudflare-ai-bot-blocking-prevents-googlebot-from-indexing-sites/584673/

The full source list with codes (S1–S22) is at the end of `01_NEVER_DO.md`.
