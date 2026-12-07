# Human review log: AI-written text, regional languages, trust pages, owner checks

**Why this exists.** Google says AI content published "without manual oversight or curation represents little to no effort", and asks site owners to fact-check everything, including metadata (S2, S3 in `01_NEVER_DO.md`). This table is the evidence that a real person checked each item.

**Rules:**

- **Only the human reviewer writes `approved`.** An AI agent never does: it may set `pending`, add notes, or apply corrections that the reviewer gave.
- Hindi lines need a person fluent in Hindi. Bengali lines need a **native** Bengali reviewer (hard stop).
- Don't write `approved` without actually reading the content. The row is the evidence.

**What to check:**

- facts correct;
- spelling and grammar;
- reads naturally;
- respectful, especially for deity content;
- no claim we can't defend;
- not generic filler;
- each image matches its title, alt and quote.

| Key | Content (file / page) | Lines / scope | Language | Reviewer | Date | Status (`pending` / `approved` / `rejected`) | Notes |
|---|---|---|---|---|---|---|---|
| `hindi-shiv` | `assets-src/wishes/shiv-good-morning-images/review.md` + `/shiv-good-morning-images/` | 100 card lines + 45 WishList = 145 | hi/en | | | pending | **P0.** The page is indexable since 3 Dec 2026. Review within ~7 days, or put `noindex` back (audit F5) |
| `hindi-god` | `assets-src/wishes/good-morning-god-images/review.md` + `/good-morning-god-images/` | 108 + 35 = 143 | hi/en | | | pending | **P0**, same as above. Also check deity iconography against `05_IMAGES_AND_AI_RULES.md` §3 |
| `hindi-sunday` | `assets-src/wishes/sunday-good-morning-images-with-quotes/review.md` + `/sunday-good-morning-images-with-quotes/` | 60 + 50 = 110 | hi/en | | | pending | **P0**, same as above |
| `bengali-goodnight` | `assets-src/wishes/good-night-images-in-bengali/review.md` + `/good-night-images-in-bengali/` | 60 + 100 = 160, + Tagore lines | bn | | | pending | **Hard stop.** The page stays `noindex` until approved by a native reviewer AND wishes ≤ prompt pages (§3.7, until end of January 2027) |
| `prompts-couple` | `src/content/posts/couple-photo-prompts/index.mdx` | 74 prompts + intro + FAQs | en | | | pending | Proofread prompts; check each sample image matches its prompt |
| `prompts-men` | `src/content/posts/ai-photo-prompts-for-men/index.mdx` | 60 prompts + intro + FAQs | en | | | pending | Same as above |
| `prompts-saree` | `src/content/posts/saree-ai-photo-prompts/index.mdx` | 40 prompts + intro + FAQs | en | | | pending | Same as above, plus regional drape accuracy |
| `trust-about` | `src/pages/about.astro` | whole page | en | | | pending | Rewrite first (audit F2, fix P0-4). The owner confirms every statement |
| `trust-editorial` | `src/pages/editorial-policy.astro` | whole page | en | | | pending | Rewrite first (audit F3) |
| `trust-ai-disclosure` | `src/pages/ai-disclosure.astro` | whole page | en | | | pending | Fix the "ImageObject on every image" claim (audit F17) |
| `author-karan` | `src/data/authors.ts` (`karan-kumar-yadav`) + `/authors/karan-kumar-yadav/` | bio, photo, profile link | en | | | pending | The owner confirms: real person, consented to the byline, real photo (audit F9) |
| `hubs-intros` | Hub intro texts (after fix P0-6) | each indexable hub | en | | | pending | Unique, useful, ≥ ~150 words, no filler |
| `prompts-aesthetic` | `src/content/posts/aesthetic-photo-prompts/index.mdx` | 48 prompts + intro + FAQs + alt texts | en | | | pending | Proofread prompts; check each sample matches its prompt and recipe line |
| `prompts-passport` | `src/content/posts/passport-size-photo-prompt/index.mdx` | 20 prompts + rules table + FAQs + alts | en | | | pending | Check every rules-table row against its linked government page; proofread prompts |

## Owner technical checks (evidence log)

| Check | Date | Result | Evidence (command output / screenshot path) |
|---|---|---|---|
| Contact email receives mail (MX present) | | ❌ on 2026-12-03: no MX record | `nslookup -type=mx photopromptideas.com` returned SOA only |
| `http://` → `https://` 301 | | ❌ on 2026-12-03: http returns 200 | `curl -I http://photopromptideas.com/` |
| `www` → apex 301 | 2026-12-03 | ✅ | `curl -I https://www.photopromptideas.com/` → 301 |
| Cloudflare bot settings don't block Googlebot | | not checked | Security → Bots / AI Crawl Control; Security → Events (Googlebot) |
| `*.pages.dev` not indexable | | not checked | `curl -I https://<project>.pages.dev/` |
| Search Console live test: home + 2 posts available | | not checked | URL Inspection → Test live URL |
| PageSpeed Insights mobile (1 prompt + 1 wishes post) | | not run | Record LCP / INP / CLS |
