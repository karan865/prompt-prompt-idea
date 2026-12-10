# SEO-relevant change log — photopromptideas.com

Log every deploy that changes what Google sees, so an impressions drop can be traced to a change (`07_MONITORING_AND_DROP_RESPONSE.md`). Log changes to any of these:

- the indexable page set (`noindex` added or removed, new posts, hubs);
- titles, descriptions, H1/H2s or templates;
- image files, filenames, alt text or counts;
- redirects, robots.txt, sitemaps, canonical tags or structured data;
- nav and footer links;
- Cloudflare security, bot or SSL settings;
- ads or third-party scripts;
- large content edits.

**Newest first.** Add a row on the day of the deploy.

| Date | Commit | Change | Pages affected (count/types) | Why |
|---|---|---|---|---|
| 2026-12-10 | pending deploy | NEW post published: `/passport-size-photo-prompt/` (20 prompts, AI samples + ChatGPT hero/card). Rules table re-checked 10 Dec 2026 against passportindia.gov.in and gov.uk (travel.state.gov checked by owner in browser) | 1 new post | Second post of the 7–13 Dec week, 3 days after aesthetic |
| 2026-12-07 | pending deploy | NEW post published: `/aesthetic-photo-prompts/` (48 prompts, 48 AI sample images + ChatGPT hero/card). Post-layout badge "Tested on Gemini & ChatGPT" changed to "For Gemini & ChatGPT" on all prompt posts (unprovable claim). `/passport-size-photo-prompt/` stays draft until ≥ 2026-12-10 (cadence: ≥3 days apart) | 1 new post + badge text on 4 prompt posts | First post of the 7–13 Dec week |
| 2026-12-07 | pending deploy | 4:5 card images (ChatGPT) for 7 live posts + cards and new heroes for 2 draft posts; cards no longer crop the 1200x630 hero | 9 posts (7 live, 2 draft) | Cards had cropped the wide 1200x630 hero |
| 2026-12-03 | (docs only) | Created `SEO-Documents/seo-safety-photopromptideas/`: rules, audit, gates, fix plan. No site change | 0 | Prevent a kkctools-style drop |
| 2026-12-03 | `6b6ebeb`, `d876661` | Homepage hero collage: 5 slots filled with post images; men collage swapped, Sunday chai image added | Home | Better first impression |
| 2026-12-03 | `4319291` | Fixed `ImageGallery` bug (all 328 wishes cards showed "Artwork coming soon"); build guard added. 155 image/title/alt mismatches fixed and 90 images moved to correct slots on 4 wishes pages; Saree #37/#40 swapped; 10 seam/border defects cropped and re-tagged with IPTC; stale "images coming" and "quote on card" copy corrected; `updatedDate` 2026-12-03 on 6 posts; **Shiv, God, Sunday made indexable** (Bengali stays noindex) | +3 indexable posts (22 sitemap URLs); +hubs `/wishes-images/`, `/wishes-images/good-morning/`, `/occasions/good-morning/` | All promised images now live and correct. **Note:** Hindi proofreading was not done first (audit F5) |
| 2026-12-02 → 03 | `d1bba25` … `faa6e37` | Remaining gallery images added across all 7 posts (couple from 2 Dec, the rest on 3 Dec) with IPTC tags; post heroes replaced with triptychs (`4f31031`, `b304a50`, `1979096`); hero width constrained | 7 posts, 502/502 gallery images | Incremental image rollout completed |
| 2026-11-29 | (earlier commits) | Men, Saree, Shiv, Bengali, God and Sunday published on the **same day** (cadence breach, audit F25). The 4 wishes posts were noindexed until their images were complete. Sitemap excluded drafts; thin hubs noindexed on indexable-post count | 6 posts live, 3 indexable | Launch of posts #2–#7 |
| 2026-11-27 | (earlier commits) | Couple Photo Prompts published | 1 post | First post |
