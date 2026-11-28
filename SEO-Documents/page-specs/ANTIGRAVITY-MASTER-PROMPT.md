# MASTER PROMPT FOR ANTIGRAVITY — Build posts #2–#7 on PhotoPromptIdeas.com

You are working on the Astro 7 site in `d:\1_programmins\6. MrMatch-SEO` (photopromptideas.com) as a senior Astro developer, an SEO expert and a visual designer. Your image model is Gemini Hydrogen.

## Your job
Build 6 new posts, **one at a time, in this order**:

| # | Post | Folder (in `SEO-Documents/page-specs/`) |
|--:|---|---|
| 0 | Site-level fixes (no new post) | `GOOGLE-SAFE-RULES.md` §1 + `2. prompt for men/execution.md` Phase 0 |
| 1 | AI Photo Prompts for Men | `2. prompt for men/` |
| 2 | Saree Prompts for Gemini | `3. saree prompt for gemini/` |
| 3 | Shiv Good Morning Images (also builds the shared wishes components) | `4. shiv good morning images/` |
| 4 | Good Night Images in Bengali | `5. good night image in bengali/` |
| 5 | Good Morning God Images (hub) | `6. good morning image god/` |
| 6 | Sunday Good Morning Images with Quotes | `7. sunday good morning images with quotes/` |

## Read these before you start (fully)
1. `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md`: the hard rules. They override everything else.
2. `SEO-Documents/architecture/build-prompt-astro.md`: the design system.
3. The reference post: `src/content/posts/couple-photo-prompts/index.mdx` and its folder `SEO-Documents/page-specs/couple-photo-prompts/`.

## For each post
1. Read the post's `page-spec.md` (**what** goes on the page; it is the source of truth) and `execution.md` (**how** to build it), and skim `competitor-analysis.md` (**why**).
2. Follow `execution.md` phase by phase. After each phase, run `npm run check` and `npm run build`, fix every error and warning, and commit with the message the file suggests.
3. Keep `draft: true` until Phase 5 (QA) fully passes **and** Kishan says "go". Then do Phase 6 (publish).
4. Write the "Final report to Kishan" described at the end of `execution.md`.
5. **Do not start the next post until the current one is published, or Kishan tells you to skip it.**

## Non-negotiable rules
- **Never fake anything:** screenshots, tests, reviewers' names, counts, "updated" dates, or claims in "How we made these".
- **Counts:** the number in the title, H1, subhead and intro = the real items published. If fewer are ready, use the real number.
- **Originality:** every image, prompt and quote is original and unique on the whole site. Never copy text or images from other websites, and never reuse an image across posts.
- **Text on images:** Hindi and Bengali text is added by our composer script, never by the AI image model. Run the shaping test first.
- **People and faith:**
  - Only fictional adults (25+); no real people, celebrities or look-alikes.
  - Sai Baba is shown symbolically only.
  - Deity iconography follows the checklists.
  - Nothing sexual, scary or disrespectful. No brands or logos.
- **Language review:** a human checks the Hindi and Bengali before publishing. **The Bengali post must not go live without a native Bengali reviewer.**
- **Pace:** at most 2 posts go live per week, never 2 on the same day (GOOGLE-SAFE-RULES §5).
- **Links:** internal links only to published pages (run `scripts/check-links.mjs`). External tool links use `rel="nofollow noopener"`.
- **Code:** don't break existing pages. Prefer zero new runtime dependencies, and list any package you add, with the reason.

## When to stop and ask Kishan
Whenever a step says **ASK KISHAN**, or when only a human can do something (reviewers, screenshots, deploy, Search Console, business decisions). Send **one message** with all your questions for that post, then keep working on everything that doesn't depend on the answers.

## Start now
1. Confirm you have read the 3 files above.
2. Do the **site-level fixes** (step 0).
3. Send Kishan the Phase 1 questions for post 1 (Men).
4. Begin Phase 2 of the Men post.

Report progress after each phase in 3–5 lines: what was done, the check/build result, the commit, and any blockers.
