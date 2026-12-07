# 05 — Images and AI: rules for our core asset

Images are the product on this site. On a wishes page the image **is** the item; on a prompt page the image is the **proof** that the prompt works. Bad images, mismatched images or misleading image signals hurt more here than on a text site.

> **Seedhi baat:**
> - Har image apni hi honi chahiye, ek hi page par.
> - Jo title aur alt me likha hai, image me wahi dikhna chahiye.
> - Bhagwan ki image sahi aur izzat ke saath bani honi chahiye.
> - AI ne image me text nahi likhna chahiye.
> - Google ko wahi image dikhe jo user ko dikhti hai.
> - 3 Dec 2026 ko 155 images ke title galat nikle the aur 10 me defect tha. Neeche ka QA process isliye hai ki ye dobara na ho.

Sources S1–S22 are listed in `01_NEVER_DO.md`.

---

## 1. Generation

1. **Tools:**
   - use reputable image models (Gemini, ChatGPT, etc.);
   - note the tool and month for each batch in the post's `pending-tasks/<slug>.md`, so that "How we made these" stays true.
2. **Prompts:**
   - written for this site;
   - never copied from prompt marketplaces, Instagram reels or competitors (NEVER A7).
3. **Prompt-page samples:**
   - generated with **the exact prompt shown under the card**, using a **fictional AI-generated adult stand-in** face (25+), never a real user's or real person's photo;
   - if the result needed a retry, the shown prompt is still the one that produced the shown image.
4. **One image, one place:**
   - never reuse an image or a near-copy on another page;
   - never "re-colour" one image to make two.

## 2. People

- Only fictional adults (clearly 25+). No minors in couple, romantic or wedding contexts.
- No real people, celebrities, politicians, influencers or look-alikes. No "make me look like [actor]" prompts.
- No sexual or suggestive poses or clothing, and no body-change instructions ("slim", "fair skin", "thinner").
- No smoking, alcohol or weapons. No police or army uniforms. No brand logos on clothes or products.
- The Indian flag follows the Flag Code: never below the waist, on the ground or torn.

## 3. Deities and religious imagery (wishes pages)

**Iconography must be correct and respectful.** Our audience notices mistakes, and they read as low-effort and disrespectful.

| Deity | Must have | Never |
|---|---|---|
| Lord Shiva | Crescent moon in the jata, Ganga flowing from the hair, third eye, blue throat, snake around the neck, rudraksha, tripundra; trishul with damru; Nandi facing the Shivling | Extra or wrong arms, angry or scary form on a greeting card, wrong mount |
| Hanuman Ji | Gada, saffron or red, devotional posture, "Ram" writing where shown | Monkey-like caricature, wrong weapon |
| Ganesh Ji | Elephant head, modak, mouse (mushak) mount, broken tusk where shown | Extra trunk, wrong number of arms without reason |
| Maa Lakshmi | Pink lotus, gold coins, elephants, red saree | Mixing her symbols with another goddess |
| Lord Vishnu | Shankh, chakra, gada, lotus; yellow pitambar; Sheshnag | — |
| Shani Dev | Dark complexion, crow, mustard-oil lamp, peepal tree; calm and dignified | Frightening depiction |
| Surya Dev | Sun, chariot or arghya scene | — |
| Sai Baba | **Symbols only** (padukas, dhuni, lamp, white cloth), out of respect for his real likeness | A face or likeness |
| Ma Kali, Ma Durga, Ma Lakshmi on the **Bengali** page | **Symbols only** (alpana footprints, puja lights, lamps), never idol faces | Idol faces |

**The title and alt describe what the image actually shows.** Lesson from 3 Dec 2026: God #62 was titled "Shani Dev seated" but he is standing in the image.

## 4. Text inside images

- **The AI model never writes text into the image.** It garbles Devanagari and Bengali, and fake letters look cheap. Prompts end with "Avoid: text, fake letters".
- Quotes and wishes are shown **under** the image as copyable HTML text. The page copy must say so honestly. It must not claim "quote on every image".
- If we ever add text **on** images, it is typeset by us with real fonts (composer script, GOOGLE-SAFE §3.2), proofread, and each image keeps one unique line.
- An optional subtle site mark (`photopromptideas.com`, ≤ 3% of the width, bottom-right, 60% opacity) is allowed on greeting images only, never on prompt samples (GOOGLE-SAFE §3.8).

## 5. AI provenance and watermarks

1. **Every published image** carries IPTC `DigitalSourceType = http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia`:
   - add it with `node scripts/tag-ai-images.mjs <files>`;
   - **re-run it after any crop or resize,** because re-encoding drops metadata.
2. Keep the visible "AI-generated" badge on cards, and the page `aiNote`.
3. **Never** strip SynthID, C2PA or IPTC data. **Never** use third-party "watermark remover" tools (NEVER B5).
4. **The Gemini ✦ visible mark:**
   - allowed to stay, because it's honest;
   - for new images, the official Gemini setting may hide it where available (SynthID stays, S22);
   - don't write "Avoid: watermark" in a shown prompt if the shown image has the mark (audit F21).

## 6. Quality control (do this for every batch — lessons from 3 Dec 2026)

### What went wrong on 3 Dec 2026

The images were produced in bulk and placed by index:

- **155 slots** had titles and alts that didn't match the image;
- **90 images** were in the wrong slot;
- one pair was swapped;
- **10 images** had defects: a visible seam where two renders were stacked, or a white border.

The checks passed because none of them looked at the pixels.

### The QA steps

1. **Contact sheet:** render every image of the post with its slot number and title. Read each title against its image.
   - Fix the title and alt to describe the image, **or** move the image to the slot it fits.
   - Never leave a mismatch.
2. **Defect scan, then look at every flag:**
   - **seams:** a straight horizontal edge across the whole width where two renders were stacked;
   - **borders:** white or black frames;
   - **anatomy:** extra fingers or limbs, melted faces;
   - **garbled text** or fake letters;
   - **watermarks or logos** that shouldn't be there.
   - Fix by cropping to the clean region and upscaling back to 1080, or by regenerating.
   - The subject must stay intact.
3. **Near-duplicate check:** compare the perceptual hash (dHash) with every existing image on the site. Anything close gets checked by eye.
4. **Iconography check** against §3 for every deity image.
5. **Re-tag IPTC** after any edit.
6. **Count check:** rendered images = the number in the title (`check-content.mjs` checks the built HTML).

## 7. Files

| Item | Rule |
|---|---|
| Format | JPEG source files in `src/content/posts/<slug>/`. Astro outputs WebP/AVIF plus a JPEG download |
| Size | Gallery: 1080 px or larger on the short side (1:1 = 1080×1080, 9:16 = 1080×1920, 4:5 = 1080×1350). Hero: 1200×630 or larger |
| Filename | Short, descriptive and **matching the content**: `shiv-trishul-damru-orange-sunrise.jpg`, not `img-23.jpg`. If an image is replaced with different content, **rename the file** (audit F13) |
| Uniqueness | `check-content.mjs` blocks identical files. Near-copies are checked in §6.3 |
| Metadata | IPTC DigitalSourceType (required). Creator and credit line are optional |

## 8. Alt text

- Describe **what is visible**, in about 8–25 words, written after looking at the image.
- Include the subject and setting naturally. Don't add keyword lists, "HD", "free download", "for WhatsApp" or "best".
- On wishes cards, alt = a description of the image (the quote is shown separately).
- Every alt is unique on the page (`check-content.mjs` checks this).

| Quality | Example |
|---|---|
| ❌ Bad | `alt="good morning images shiv good morning images hd mahadev images free download whatsapp"` |
| ❌ Bad | `alt="image 23"` |
| ✅ Good | `alt="Milk being poured from a copper kalash onto a black Shivling, bel leaves and a lit diya beside it"` |
| ✅ Good | `alt="Man in a cream kurta and Nehru jacket standing on heritage haveli steps at dusk"` |

*Google:* alt stuffing "may cause your site to be seen as spam" (S4). Alt text is covered by the keyword-stuffing manual action (S6).

## 9. Placement and technical delivery

1. **Real `<img>` elements** (not CSS backgrounds), near relevant text, in a section whose H2 describes them (S4).
2. **Responsive markup:** `srcset` or `<picture>` **with a fallback `src`** (S4). Astro's `<Image>`/`<Picture>` already does this.
3. **Loading:**
   - only the hero is eager with `fetchpriority="high"`;
   - every gallery image is `loading="lazy"` with `width` and `height` (current ✅).
4. **The same image everywhere:** the `<img>`, the lightbox, the "Download HD" file and the share file are the same artwork. Never show crawlers a different image, and never cover the image with an overlay ("Cloaked images" manual action, S6).
5. **og:image / hero:**
   - relevant and representative, ≥ 1200 px wide;
   - not a logo, not text-heavy (S4, S9);
   - `max-image-preview:large` is set sitewide ✅;
   - Discover prefers about 16:9 and > 300,000 pixels (S9). The 1200×630 hero is fine.
6. **Image sitemap:** only `image:loc`. Caption, title, license and geo tags are deprecated (S11). It includes only images of indexable posts (current ✅).
7. **License metadata** (`ImageObject` or IPTC):
   - `contentUrl` must equal the URL actually served in `<img>`, or Google can't match it (S5);
   - describe the usage terms honestly (audit F17, F26).

## 10. Changing images on a live post

- Treat it as an edit (`04_PUBLISH_GATE.md` Gate 2):
  - QA steps (§6);
  - re-tag IPTC;
  - rename the file if the content changed;
  - update the title, alt and quote if needed;
  - `updatedDate` only if the change is substantial;
  - a `CHANGELOG.md` row.
- Never regenerate or swap many images just to look "fresh".
- Never bump dates without real changes (NEVER C3).
