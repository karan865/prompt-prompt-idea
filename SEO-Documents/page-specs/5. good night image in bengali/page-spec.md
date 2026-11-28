# PAGE SPEC — Good Night Images in Bengali (post #5)

> **For:** Antigravity (Gemini). This file says **what** the page contains: headings, all copy, the 60 images (scene + exact Bengali text), the 100 copy-ready Bengali lines, the FAQs, SEO and policy rules.
> **How to build it:** `execution.md` (this folder). It reuses the wishes components built in `4. shiv good morning images/execution.md` Phase 2.
> **Read first:** `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` §3.
> **Project:** `d:\1_programmins\6. MrMatch-SEO`.
> **Research:**
> - `competitor-analysis.md` (this folder)
> - `Keywords-100rows (2).csv` (100 Semrush India keywords)
> - `SEO-Documents/target-keywords/india/india - SERP data/4. good-night-image-in-bengali-SERP-CHECK.md`
>
> ⚠️ **The Bengali text below was written for this site and MUST be checked by a native Bengali speaker before publishing** (execution Phase 1). The reviewer may improve wording. If they do, update this spec too, so the spec and the page match.

---

## 0. Why this page is built this way

**The SERP is weak.**
- 7 of the top 10 slots are weak: 5 are Pinterest, 1 is ShareChat, and 1 is DR 10.

**The dedicated pages each do only half the job:**
- **PoetrySkills:** about 52 images, but no Bengali script and no text. The site also posts about betting.
- **ShayariDost:** claims "999+", but has about 28 images from 2021.
- **BongQuotes:** has 100+ text lines with share buttons, but only about 15 images, all from 2020.
- **RoopVibes:** good poetic text, but an English intro and no per-item buttons.

**The demand is for both:**
- `good night in bengali` (6,600) and `good night caption bengali` (4,400) are **text** searches.
- `good night image in bengali` is an **image** search.

**Our edge:**
- **60 fresh images, each with correctly typeset Bengali text, plus 100 copy-ready Bengali lines.** Both images and text have Copy and WhatsApp buttons.
- Family and Thakur sections. Nobody else has these.
- A "how to say good night in Bengali" box, which answers the People Also Ask question and the spelling variants.
- Native-checked Bengali.

---

## 1. Keyword map (Semrush India, folder CSV)

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **MAIN** | good night image in bengali | 1,000 | 6 | 100% | seoTitle, the English line of the intro, meta description, H2 #1, alt-text pattern |
| Core (text) | good night in bengali | 6,600 | 30 | 39% | the "How to say Good Night in Bengali" box, FAQ #1 (long-term) |
| Core | good night bengali / good night image bengali / bangla good night image / good night pic bengali | 720 / 590 / 260 / 480 | 17–25 | 51–78% | H2 #1 intro, alt text (once each) |
| Text section | good night caption bengali | 4,400 | 21 | 58% | H2 "Good Night Captions in Bengali" |
| Text section | good night quotes in bengali / good night bengali quotes / good night quotes bengali | 2,400 / 260 / 260 | 5–13 | 16–45% | H2 "Good Night Quotes in Bengali" |
| Text section | good night wishes in bengali / bengali good night message | 880 / 590 | 13–17 | 55–77% | H2 "Good Night Wishes in Bengali" |
| Text section | good night shayari bangla / good night shayari bengali / good night bangla shayari / good night bengali shayari / good night kobita | 880 / 590 / 390 / 590 / 260 | 5–11 | 28–55% | H2 "Good Night Kobita & Shayari Bangla" |
| Text section | good night sms bangla / good night status bengali / good night bengali sms | 320 / 260 / 480 | 7–25 | 27–66% | H2 "Short Good Night SMS & Status in Bengali" |
| Image section | romantic good night in bengali / romantic shubh ratri | 260 / 390 | 15–17 | 58–67% | H2 "Romantic Good Night Images in Bengali" |
| Image section | good night hindu god images | 480 | 27 | 62% | H2 "Thakur Good Night Images" |
| Image section | good night sweet dreams meaning in bengali | 320 | 23 | 87% | H2 "মিষ্টি স্বপ্ন: Sweet Dreams Images" |
| Spelling variants | subho ratri / suvo ratri / shuvo ratri / subharatri / subho ratri in bengali / shubh ratri bangla / suvo ratri image / subho ratri image / subha ratri image / bangla shubh ratri | 1,000 / 880 / 260 / 260 / 1,000 / 390 / 390 / 480 / 320 / 210 | 8–29 | 33–94% | **Only** in the "how to say" box and the FAQ #2 explanation. **Never** stuffed into headings. |
| Natural | good night in bengali style, good night in bengali language, good night bengali gif | 390 / 260 / 320 | 23–27 | — | once each, naturally |

**Do NOT target here:**
- **Good Morning Bengali** (`bangla good morning image`, `good morning image bengali`, `good morning image in bengali`, 12,100 each) → a separate future post, after its own SERP check.
- `facebook cover photo in bengali`, `bangla facebook cover photo`, `thank you images in bengali` → different intent.
- `good evening images bengali` → a possible future post.
- `good night shiva image` → no.

---

## 2. URL, meta, frontmatter

```yaml
title: "60 Good Night Images in Bengali: শুভ রাত্রি Pics & Wishes"     # H1
seoTitle: "Good Night Image in Bengali: 60 শুভ রাত্রি Pics + Wishes"
subhead: "শুভ রাত্রি ছবি · 60 HD images · 100 Bengali wishes to copy · free download & WhatsApp share"
aiNote: "All images on this page are original AI-generated artwork made by our team. The Bengali text on each image was added by us."
faqTitle: "Good Night in Bengali: FAQs"
description: "60 HD Bengali good night images (শুভ রাত্রি ছবি) plus 100 Bengali wishes, quotes and captions to copy: romantic, friends, family and Thakur. Free to share."
slug: "good-night-images-in-bengali"     # https://photopromptideas.com/good-night-images-in-bengali/
type: "wishes"
pillar: "wishes-images"
category: "good-night"
occasions: []
countries: ["in"]
keywordIds: ["B18"]
mainKeyword: "good night image in bengali"
supportingKeywords:
  - "good night in bengali"
  - "good night caption bengali"
  - "good night quotes in bengali"
  - "good night wishes in bengali"
  - "good night shayari bangla"
  - "subho ratri"
publishDate: <real go-live date>
author: "karan-kumar-yadav"
hasBengali: true          # new field, added in execution §2.1
hero:
  src: "./bengali-good-night-hero.jpg"
  alt: "Three Bengali good night images: a full moon over a calm river, a tulsi lamp at night and a starry sky over a Kolkata-style rooftop"
ogImage: "./bengali-good-night-hero.jpg"
featured: true
trending: false
draft: true
```

**Rules:**
- Title ≤ 70 characters, seoTitle ≤ 60, description 120–160. Bengali characters count too. Verify with the build check.
- **Count rule:** "60" = the published images. "100" = the published copy lines in the WishList. If either count is lower, change the number.

---

## 3. Page layout

```
Breadcrumb: Home › Wishes Images › Good Night
H1 + subhead + LastUpdated + byline + aiNote
Intro (Bengali, ~120 words)
Box: "How to say Good Night in Bengali" (Callout)
Jump chips
H2 শুভ রাত্রি ছবি: Beautiful Good Night Images in Bengali (10)   section: shubho-ratri
H2 Romantic Good Night Images in Bengali (8)                       section: romantic
[Ad 1]
H2 Good Night Images for Friends (8)                               section: friends
H2 Family Good Night Images: Maa, Baba, Didi, Dada (8)             section: family
H2 Thakur Good Night Images (8)                                    section: thakur
[Ad 2]
H2 মিষ্টি স্বপ্ন: Sweet Dreams Images (6)                         section: mishti-swapno
H2 Moon, Stars & Nature Good Night Images (6)                      section: nature
H2 Winter, Monsoon & Puja Night Images (6)                         section: seasonal
H2 Good Night Wishes in Bengali (20)                               WishList
H2 Good Night Quotes in Bengali (15)                               WishList
[Ad 3]
H2 Good Night Captions in Bengali for Facebook & Instagram (20)    WishList
H2 Good Night Kobita & Shayari Bangla (15)                         WishList
H2 Short Good Night SMS & Status in Bengali (20)                   WishList
H2 Good Night in Bengali, Written in English Letters (10)          WishList
H2 WhatsApp-এ কীভাবে পাঠাবেন (3 steps)
H2 How We Made These Images
FAQ ("Good Night in Bengali: FAQs")
Author box · Share bar · Related posts
```

**Ads:** at most 3, at the marked places only. Never between an image and its buttons, and never inside a WishList.

---

## 4. Copy above the images

### Intro (Bengali, `lang="bn"`; the first sentence contains the English keyword)
> Good night image in Bengali খুঁজছেন? এখানে পাবেন ৬০টি নতুন শুভ রাত্রি ছবি, আর প্রতিটি ছবিতে বাংলায় লেখা একটি শুভেচ্ছা। আছে রোমান্টিক ছবি, বন্ধুদের জন্য ছবি, মা-বাবা আর পরিবারের জন্য ছবি, ঠাকুরের ছবি, মিষ্টি স্বপ্নের ছবি, চাঁদ-তারার ছবি আর শীত-বর্ষার রাতের ছবি। প্রতিটি ছবির নিচে তিনটি বোতাম আছে: **Download** দিয়ে HD ছবি সেভ করুন, **Share** দিয়ে সরাসরি WhatsApp-এ পাঠান, আর **Copy** দিয়ে লেখাটি কপি করুন। ছবির পরে আছে আরও ১০০টি বাংলা শুভ রাত্রি শুভেচ্ছা, উক্তি, ক্যাপশন, ছোট কবিতা আর SMS। সবগুলো এক ট্যাপে কপি বা WhatsApp করা যায়।

### Callout box: H3 "How to say Good Night in Bengali" (answers the PAA)
- **শুভ রাত্রি** (Shubho Ratri) is the most common way to say good night in Bengali.
- **শুভ রজনী** (Shubho Rojoni) is another, slightly more poetic way.
- **মিষ্টি স্বপ্ন দেখো** (Mishti Swapno Dekho) means "sweet dreams".
- In English letters, people write it as **Shubho, Subho, Suvo or Shuvo Ratri**. These are all the same word, just spelled differently.

### Jump chips
`শুভ রাত্রি · Romantic · Friends · Family · Thakur · মিষ্টি স্বপ্ন · Nature · Seasonal · Wishes · Quotes · Captions · Kobita · SMS · Banglish · FAQ`

---

## 5. Image rules (all 60)

**Art**
- Original, calm night scenes. Style: **"soft painterly digital art, gentle moonlight, deep blue and warm lamp tones, calm and cozy"**.
- Keep the top or bottom third calm for the text.
- **No text in the art.**
- **No human faces.** People may appear only as small silhouettes from behind, or as hands. Family images show the *feeling of home* (a lamp, a tea cup, a window, a shawl, slippers by the bed) rather than people.

**Thakur section rules**
- **Radha-Krishna and Shiva:** may be shown in respectful traditional art.
- **Ma Kali, Ma Durga and Ma Lakshmi:** shown **symbolically only**, with no idol face:
  - Kali: red hibiscus (জবা) flowers, a lamp and a sword-free altar
  - Durga: a pandal with lights, a dhak and a dhunuchi
  - Lakshmi: an alpana with Lakshmi's footprints, a conch and a small owl (lokkhi pyancha) motif
- No real saints or real people.

**Text on image**
- The exact Bengali line from the table, typeset by the composer with **Tiro Bangla** (poetic sections) or **Noto Sans Bengali SemiBold** (others).
- Spelling standard: **শুভ রাত্রি** as two words on every image.
- Check the conjuncts (ত্র, ষ্ট, স্ব, জ্যো) on every image.

**Site mark and sizes**
- Site mark: as on the Shiv page.
- Sizes: `1:1` = 1080×1080, `9:16` = 1080×1920.

**Gallery fields:** `id`, `section`, `aspect`, `title` (an English scene name), `quote` (the exact Bengali line), `lang: "bn"`, `alt`, `downloadable: true`.

**Alt text (bilingual, written after viewing):** `Bengali good night image: {scene in English}, with "{short Bengali text}" written in Bengali`.
- Example: `Bengali good night image: full moon over a calm river with lamps on a boat, with "শুভ রাত্রি" written in Bengali`

**Filenames:** `bengali-good-night-{id}.jpg`

---

## 6. The 60 images

### 6.1 `shubho-ratri`: H2 "শুভ রাত্রি ছবি: Beautiful Good Night Images in Bengali"
Intro (bn): `সবার জন্য সহজ, সুন্দর শুভ রাত্রির ছবি। পরিবারের গ্রুপে বা বন্ধুদের পাঠাতে পারেন।`

| # | id | ar | Scene | Text on image (= quote) |
|--:|---|---|---|---|
| 1 | ratri-river-moon | 1:1 | A full moon over a calm river, a small boat with a lantern | শুভ রাত্রি! সারাদিনের ক্লান্তি ভুলে শান্তিতে ঘুমাও। |
| 2 | ratri-moonlit-window | 1:1 | An open wooden window with the moonlight falling on a bed with a white sheet | চাঁদের আলোয় ভরে উঠুক তোমার রাত। শুভ রাত্রি। |
| 3 | ratri-day-ends | 1:1 | Dusk turning into night over rice fields, the first stars | আজকের দিন শেষ, কালকে নতুন শুরু। শুভ রাত্রি। |
| 4 | ratri-starry-sky | 1:1 | A starry sky over a quiet Kolkata-style rooftop with potted plants | তারাভরা আকাশ তোমাকে জানায়: শুভ রাত্রি। |
| 5 | ratri-bhalo-theko | 1:1 | A glowing bedside lamp, a glass of water and folded spectacles on a side table | ভালো থেকো, ভালো ঘুমিও। শুভ রাত্রি। |
| 6 | ratri-good-night-mix | 1:1 | A crescent moon hanging over soft clouds, pastel night sky | Good Night: শুভ রাত্রি, মিষ্টি স্বপ্ন দেখো। |
| 7 | ratri-worries-away | 1:1 | A closed diary with a pen and a candle on a desk by a night window | সব চিন্তা আজ রাতের জন্য তুলে রাখো। শুভ রাত্রি। |
| 8 | ratri-calm-sleep | 1:1 | A sleeping cat curled on a cozy quilt, moonlight | শান্ত রাত, মিষ্টি ঘুম: শুভ রাত্রি। |
| 9 | ratri-morning-will-come | 1:1 | A dark sky with a faint glow on the horizon, a lone tree | রাত যত গভীর হোক, সকাল ঠিকই আসে। শুভ রাত্রি। |
| 10 | ratri-close-eyes | 9:16 | A tall view of a moon over misty hills, a winding river below | চোখ বন্ধ করো, মন হালকা করো। শুভ রাত্রি। |

### 6.2 `romantic`: H2 "Romantic Good Night Images in Bengali"
Intro (bn): `প্রিয় মানুষটির জন্য মিষ্টি শুভ রাত্রি। স্বামী, স্ত্রী বা ভালোবাসার মানুষকে পাঠান।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 11 | romantic-thinking-of-you | 1:1 | Two cups of tea on a balcony railing under the moon, fairy lights | তোমার কথা ভেবেই আজকের রাতটা সুন্দর। শুভ রাত্রি, প্রিয়। |
| 12 | romantic-sweet-moon | 1:1 | A big soft moon with pink clouds, a heart-shaped constellation | চাঁদটাও আজ তোমার মতো মিষ্টি। শুভ রাত্রি। |
| 13 | romantic-meet-in-dreams | 1:1 | Two silhouettes from behind on a hilltop, looking at the stars | স্বপ্নে দেখা হবে, অপেক্ষায় থেকো। শুভ রাত্রি। |
| 14 | romantic-far-but-near | 1:1 | Two windows of different houses with warm lights under one moon | দূরে থাকলেও মনটা তোমার কাছেই। শুভ রাত্রি। |
| 15 | romantic-asked-stars | 1:1 | A night sky full of bright stars over a lake | তুমি ঘুমাও, আমি তারাদের বলে রাখলাম তোমায় দেখতে। শুভ রাত্রি। |
| 16 | romantic-your-smile | 1:1 | A single red rose on a pillow with soft moonlight | সারাদিনের শেষে তোমার হাসিটাই আমার শান্তি। শুভ রাত্রি। |
| 17 | romantic-every-night | 1:1 | Rose petals and a small lantern on a wooden table by a window | আমার প্রতিটা রাত তোমার নামে। শুভ রাত্রি, ভালোবাসা। |
| 18 | romantic-waiting-morning | 9:16 | A night sky slowly fading into a hint of dawn, a single star | কাল সকালে আবার তোমার সুপ্রভাতের অপেক্ষায়। শুভ রাত্রি। |

### 6.3 `friends`: H2 "Good Night Images for Friends"
Intro (bn): `বন্ধুদের গ্রুপে পাঠানোর মতো হালকা, মজার আর আন্তরিক শুভ রাত্রি।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 19 | friends-adda-over | 1:1 | Empty clay tea cups (bhaar) on a bench at a closed tea stall at night | বন্ধু, আজকের আড্ডা এখানেই শেষ। শুভ রাত্রি! |
| 20 | friends-phone-down | 1:1 | A phone face-down on a bed beside a sleeping-moon pillow | ফোনটা রাখো, এবার ঘুমাও। শুভ রাত্রি, বন্ধু। |
| 21 | friends-in-dreams | 1:1 | Three silhouettes from behind sitting on a rooftop under stars | ভালো বন্ধুরা স্বপ্নেও পাশে থাকে। শুভ রাত্রি। |
| 22 | friends-see-you-tomorrow | 1:1 | Two bicycles parked under a street lamp at night | কাল আবার দেখা হচ্ছে, মনে আছে তো? শুভ রাত্রি! |
| 23 | friends-thanks-for-laughs | 1:1 | A football resting on a quiet night-time field under floodlights switching off | সারাদিনের হাসি-মজার জন্য ধন্যবাদ, বন্ধু। শুভ রাত্রি। |
| 24 | friends-sweet-as-friendship | 1:1 | A plate of rosogolla beside a glowing lamp (cute still life) | বন্ধুত্বের মতোই মিষ্টি হোক তোমার ঘুম। শুভ রাত্রি। |
| 25 | friends-all-will-be-fine | 1:1 | A small paper boat on still water reflecting the moon | চিন্তা কোরো না, সব ঠিক হয়ে যাবে। শুভ রাত্রি, বন্ধু। |
| 26 | friends-rest-now | 9:16 | A hammock between two trees under a starry sky | আজ রাতে শুধু বিশ্রাম, বাকি কাল। শুভ রাত্রি! |

### 6.4 `family`: H2 "Family Good Night Images: Maa, Baba, Didi, Dada"
Intro (bn): `মা, বাবা, দিদি, দাদা আর দাদু-দিদার জন্য শুভ রাত্রি। পরিবারের গ্রুপে পাঠানোর জন্য সবচেয়ে ভালো।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 27 | family-maa-rest | 1:1 | A tidy kitchen at night with one warm light on, a folded sari-print towel | মা, সারাদিন অনেক খেটেছ, এবার একটু বিশ্রাম নাও। শুভ রাত্রি। |
| 28 | family-baba-blessing | 1:1 | An armchair with a folded newspaper and reading glasses under a lamp | বাবা, তোমার আশীর্বাদেই আমাদের শান্তির ঘুম। শুভ রাত্রি। |
| 29 | family-didi | 1:1 | A neatly made bed with a soft toy and a book, a night lamp | দিদি, ভালো ঘুমিও, কাল কথা হবে। শুভ রাত্রি। |
| 30 | family-dada | 1:1 | A study table with a laptop closed and a lamp being switched off | দাদা, অনেক রাত হলো, এবার ঘুমিয়ে পড়ো। শুভ রাত্রি। |
| 31 | family-dadu-dida | 1:1 | Two pairs of slippers beside an old wooden bed, a warm lantern | দাদু-দিদা, ভালো থেকো, শান্তিতে ঘুমিও। শুভ রাত্রি। |
| 32 | family-everyone | 1:1 | A house exterior at night with every window softly lit | পরিবারের সবাইকে জানাই শুভ রাত্রি। ভালো থাকুন সবাই। |
| 33 | family-shona-child | 1:1 | A crib-side night light shaped like a moon, soft stars on the ceiling | সোনা মা, মিষ্টি স্বপ্ন দেখো। শুভ রাত্রি। |
| 34 | family-peaceful-home | 9:16 | A courtyard house at night with a tulsi plant and a small lamp | বাড়ির সবার জন্য শান্তির রাত কামনা করি। শুভ রাত্রি। |

### 6.5 `thakur`: H2 "Thakur Good Night Images"
Intro (bn): `ঠাকুরের নাম নিয়ে দিন শেষ করুন। রাধা-কৃষ্ণ, মহাদেব, মা কালী, মা দুর্গা আর মা লক্ষ্মীর আশীর্বাদে শুভ রাত্রি।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 35 | thakur-radha-krishna | 1:1 | Radha and Krishna on a moonlit riverbank, Krishna with his flute and a peacock feather, traditional art | হরে কৃষ্ণ! রাধা-কৃষ্ণের আশীর্বাদে শান্তিতে ঘুমাও। শুভ রাত্রি। |
| 36 | thakur-maa-kali-symbolic | 1:1 | An altar with red hibiscus (jaba) flowers and a brass lamp at night (no idol) | জয় মা কালী। মায়ের কৃপায় ভালো কাটুক রাত। শুভ রাত্রি। |
| 37 | thakur-maa-durga-symbolic | 1:1 | A lit puja pandal at night from a distance, a dhak drum and a dhunuchi in front (no idol face) | মা দুর্গা সবাইকে ভালো রাখুন। শুভ রাত্রি। |
| 38 | thakur-maa-lakshmi-alpana | 1:1 | A white alpana with Lakshmi's footprints, a conch and a small owl motif, a diya | জয় মা লক্ষ্মী। ঘরে থাকুক সুখ ও শান্তি। শুভ রাত্রি। |
| 39 | thakur-take-name | 1:1 | A small home thakur-ghar corner with flowers, incense and a lamp (no idol face) | ঠাকুরের নাম নিয়ে ঘুমাও, সব ভালো হবে। শুভ রাত্রি। |
| 40 | thakur-radhe-radhe | 1:1 | A flute and a peacock feather on a silk cloth under moonlight | রাধে রাধে। শুভ রাত্রি, মিষ্টি স্বপ্ন দেখো। |
| 41 | thakur-mahadev | 1:1 | Lord Shiva meditating on Kailash under a crescent moon and stars, traditional iconography | হর হর মহাদেব। শিবের আশীর্বাদে নিশ্চিন্তে ঘুমাও। শুভ রাত্রি। |
| 42 | thakur-tulsi-lamp | 9:16 | A tulsi mancha with an evening lamp in a courtyard, stars above | সন্ধ্যার প্রদীপের আলোয় ভরে থাকুক মন। শুভ রাত্রি। |

### 6.6 `mishti-swapno`: H2 "মিষ্টি স্বপ্ন: Sweet Dreams Images"
Intro (bn + en): `"মিষ্টি স্বপ্ন দেখো" মানে sweet dreams। ছোটদের, প্রিয়জনদের বা বন্ধুদের জন্য মিষ্টি ছবি।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 43 | swapno-simple | 1:1 | A dreamy pastel sky with a smiling crescent moon and tiny stars | মিষ্টি স্বপ্ন দেখো। শুভ রাত্রি। |
| 44 | swapno-colourful | 1:1 | Colourful floating dream clouds over a sleeping town | আজ রাতে স্বপ্নগুলো হোক রঙিন। শুভ রাত্রি। |
| 45 | swapno-land-of-sleep | 1:1 | A paper boat sailing on a river of stars | ঘুমের দেশে হারিয়ে যাও, মিষ্টি স্বপ্নে ভাসো। শুভ রাত্রি। |
| 46 | swapno-sweet-dreams-en | 1:1 | A teddy bear holding a tiny moon lantern on a windowsill | Sweet dreams: মিষ্টি স্বপ্ন দেখো, শুভ রাত্রি। |
| 47 | swapno-chandmama | 1:1 | A big friendly moon over a village with thatched roofs (storybook style) | চাঁদমামা গল্প বলবে, তুমি শুধু ঘুমাও। শুভ রাত্রি। |
| 48 | swapno-good-news | 9:16 | A shooting star over a calm lake at night | স্বপ্নে আসুক খুশির খবর। শুভ রাত্রি। |

### 6.7 `nature`: H2 "Moon, Stars & Nature Good Night Images"
Intro (bn): `চাঁদ, তারা, নদী আর ফুল দিয়ে সাজানো শান্ত রাতের ছবি।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 49 | nature-moonlight-night | 1:1 | Bright moonlight over a field of kash flowers | জ্যোৎস্না রাতে ভালো থেকো। শুভ রাত্রি। |
| 50 | nature-soft-flower-sleep | 1:1 | Night-blooming white flowers (shiuli) in moonlight | ফুলের মতো কোমল হোক তোমার ঘুম। শুভ রাত্রি। |
| 51 | nature-star-fair | 1:1 | A deep blue sky crowded with stars over palm trees | নীল আকাশে তারার মেলা, তোমার জন্য শুভ রাত্রি। |
| 52 | nature-riverside-moon | 1:1 | A riverbank at night with a moon path on the water | নদীর ধারে চাঁদের আলো: শুভ রাত্রি, ভালো থেকো। |
| 53 | nature-rose-fragrance | 1:1 | Red roses on a garden bush in soft moonlight, dew drops | গোলাপের সুবাসে ভরে থাকুক রাত। শুভ রাত্রি। |
| 54 | nature-silent-night | 9:16 | A silent forest clearing with fireflies under the moon | রাতের নিস্তব্ধতায় মন শান্ত হোক। শুভ রাত্রি। |

### 6.8 `seasonal`: H2 "Winter, Monsoon & Puja Night Images"
Intro (bn): `শীতের লেপ, বর্ষার টুপটাপ আর পুজোর আলো: ঋতু আর উৎসবের রাতের শুভেচ্ছা।`

| # | id | ar | Scene | Text on image |
|--:|---|---|---|---|
| 55 | seasonal-winter-lep | 1:1 | A thick quilt (lep), a hot water bottle and a steaming cup by a frosty window | শীতের রাতে লেপের নিচে আরামের ঘুম। শুভ রাত্রি। |
| 56 | seasonal-foggy-night | 1:1 | A foggy winter street with yellow street lamps | কুয়াশাভরা রাতে সাবধানে থেকো। শুভ রাত্রি। |
| 57 | seasonal-rainy-night | 1:1 | Rain on a window at night, a warm room light behind the glass | বৃষ্টিভেজা রাতে শান্তির ঘুম হোক। শুভ রাত্রি। |
| 58 | seasonal-monsoon-drops | 1:1 | Raindrops falling into puddles under a street lamp | বর্ষার রাত, টুপটাপ বৃষ্টি: শুভ রাত্রি। |
| 59 | seasonal-pujo-lights | 1:1 | A street decorated with Durga Puja lights at night (no idol) | পুজোর আলোয় ঝলমলে রাত, সবাইকে শুভ রাত্রি। |
| 60 | seasonal-deepaboli | 9:16 | Rows of diyas and fairy lights on a balcony at Kali Puja / Diwali night | দীপাবলির আলোয় ভরে উঠুক মন। শুভ রাত্রি। |

---

## 7. The 100 copy-ready lines (`WishList`, `lang: "bn"` unless marked)

### H2 "Good Night Wishes in Bengali" (20)
Intro (bn): `যাকে খুশি পাঠান। Copy চাপুন বা সরাসরি WhatsApp করুন।`
1. সারাদিনের সব ক্লান্তি দূর হোক, শান্তির ঘুম আসুক। শুভ রাত্রি।
2. আজ রাতে ভালো করে ঘুমাও, কাল আরও ভালো দিন আসবে।
3. তোমার রাত হোক শান্ত আর স্বপ্ন হোক সুন্দর। শুভ রাত্রি।
4. দিনটা যেমনই যাক, রাতটা হোক নিশ্চিন্ত। শুভ রাত্রি।
5. আকাশের সব তারা তোমার জন্য জেগে থাকুক। শুভ রাত্রি।
6. মনের সব দুশ্চিন্তা ঝেড়ে ফেলে ঘুমিয়ে পড়ো। শুভ রাত্রি।
7. কালকের সকাল তোমার জন্য নতুন আশা নিয়ে আসুক।
8. শুভ রাত্রি! ঈশ্বর তোমাকে সবসময় ভালো রাখুন।
9. যারা আমার কথা ভাবে, তাদের সবাইকে শুভ রাত্রি।
10. চাঁদের মতো শান্ত হোক তোমার মন। শুভ রাত্রি।
11. আজকের সব ভুল ভুলে যাও, কাল আবার নতুন করে শুরু করো।
12. শুভ রাত্রি! ভালো ঘুম মানেই সুন্দর সকাল।
13. তোমার প্রতিটা স্বপ্ন সত্যি হোক। শুভ রাত্রি।
14. রাতের এই শান্তি তোমার মনে থেকে যাক। শুভ রাত্রি।
15. ঘুমানোর আগে একবার হাসো, দেখবে রাতটাও হাসবে।
16. শুভ রাত্রি, ভালো থেকো, নিজের যত্ন নিও।
17. যত দূরেই থাকো, তোমার জন্য শুভকামনা রইল। শুভ রাত্রি।
18. আজ অনেক পরিশ্রম করেছ, এবার একটু বিশ্রাম তোমার প্রাপ্য।
19. শুভ রাত্রি! কাল দেখা হবে নতুন উদ্যমে।
20. ঘুম আসুক মায়ের কোলের মতো আরামে। শুভ রাত্রি।

### H2 "Good Night Quotes in Bengali" (15)
Intro (bn): `রাত, ঘুম আর নতুন সকাল নিয়ে ছোট ছোট উক্তি।`
1. **[TAGORE-1, reviewer must verify]** চাঁদের হাসির বাঁধ ভেঙেছে, উছলে পড়ে আলো। (রবীন্দ্রনাথ ঠাকুর, গান: "চাঁদের হাসির বাঁধ ভেঙেছে")
2. **[TAGORE-2, reviewer must verify]** আজি জ্যোৎস্নারাতে সবাই গেছে বনে। (রবীন্দ্রনাথ ঠাকুর, গান)
3. রাত আসে বিশ্রাম দিতে, সকাল আসে স্বপ্ন পূরণ করতে।
4. অন্ধকার যত গভীর, ভোরের আলো তত কাছে।
5. ঘুম হলো দিনের সবচেয়ে সুন্দর উপহার।
6. যে রাতে মন শান্ত, সেই রাতই সবচেয়ে সুন্দর।
7. প্রতিটা রাত শেখায়, শেষ মানেই নতুন শুরু।
8. তারারা মনে করিয়ে দেয়, অন্ধকারেও আলো থাকে।
9. ভালো ঘুম, ভালো মন, ভালো আগামীকাল।
10. রাতের নীরবতায় নিজের সঙ্গে কথা বলো।
11. আজকের ক্লান্তি কালকের শক্তি হয়ে ফিরুক।
12. চাঁদ একা থেকেও আকাশ আলো করে রাখে।
13. স্বপ্ন দেখো বড়, ঘুমাও শান্তিতে।
14. রাত মানে শুধু অন্ধকার নয়, রাত মানে বিশ্রাম।
15. দিনের শেষে কৃতজ্ঞ থাকো: এটাই শান্তির ঘুমের মন্ত্র।

**Rule for #1–2:**
- These are lines from Tagore songs.
- The reviewer must confirm the exact wording against a printed source (e.g. *Gitabitan*) and keep the attribution in brackets.
- If they cannot be verified, **replace them with two more original lines** and remove the attribution. Never publish an unverified "Tagore quote".
- The `[TAGORE-n…]` labels are spec notes only. They never appear on the page.

### H2 "Good Night Captions in Bengali for Facebook & Instagram" (20)
Intro (bn): `ছবির নিচে লেখার জন্য ছোট ক্যাপশন।`
1. রাত নামলো, মন জুড়োলো। শুভ রাত্রি 🌙
2. চাঁদ, চা আর একটু নীরবতা।
3. আজকের গল্প এখানেই শেষ। শুভ রাত্রি।
4. ঘুমের আগে একটু চাঁদ দেখা।
5. রাত্রি নামে চুপিচুপি।
6. শান্ত রাত, শান্ত মন।
7. আলো নিভিয়ে স্বপ্ন জ্বালাও।
8. তারাদের সাথে আজকের রাত ✨
9. ক্লান্ত দিন, মিষ্টি রাত।
10. শুভ রাত্রি, পৃথিবী।
11. চোখে ঘুম, মনে স্বপ্ন।
12. আজ শুধু বিশ্রাম।
13. জ্যোৎস্নায় ভেজা রাত।
14. রাতের শহর, শান্ত আলো।
15. ঘুম ঘুম চোখ, মিষ্টি মিষ্টি স্বপ্ন।
16. এক কাপ চা, এক টুকরো চাঁদ।
17. দিন শেষে নিজের জন্য একটু সময়।
18. স্বপ্নের দেশে যাত্রা শুরু।
19. রাত যত গভীর, গল্প তত মিষ্টি।
20. Good night, শুভ রাত্রি, মিষ্টি স্বপ্ন।

### H2 "Good Night Kobita & Shayari Bangla" (15)
Intro (bn): `দুই লাইনের ছোট কবিতা, প্রিয়জনকে পাঠানোর জন্য।` In the source, ` / ` = a line break.
1. চাঁদ উঠেছে আকাশ জুড়ে, তারা জ্বলে মিটিমিটি, / ঘুমিয়ে পড়ো শান্ত মনে, স্বপ্ন আসুক মিষ্টি মিষ্টি।
2. রাতের হাওয়া বলছে কানে, আর জেগো না আজ, / কালকে সকাল আনবে আবার নতুন দিনের সাজ।
3. দিনের শেষে ক্লান্ত পাখি ফেরে আপন নীড়ে, / তুমিও এবার ঘুমিয়ে পড়ো স্বপ্নমাখা ভিড়ে।
4. জোনাকিরা আলো জ্বালে বাঁশঝাড়ের ধারে, / শুভ রাত্রি জানাই আমি তোমায় বারে বারে।
5. মেঘের ফাঁকে চাঁদ হাসে, রাত নামে ধীরে, / শান্তি এসে বসুক আজ তোমার ঘর ঘিরে।
6. তারার দেশে পাঠাই চিঠি তোমার নামটি লিখে, / মিষ্টি স্বপ্ন ছড়িয়ে পড়ুক তোমার চারদিকে।
7. নিভে গেছে সব আলো, জেগে আছে চাঁদ, / ঘুমিয়ে পড়ো প্রিয়, ভুলে সব অবসাদ।
8. বৃষ্টি পড়ে টাপুর টুপুর, রাত হয়েছে গভীর, / শুভ রাত্রি জানাই তোমায়, ঘুমাও এবার স্থির।
9. সারাদিনের গল্পগুলো রাখো বালিশের পাশে, / স্বপ্নরা সব আসবে ছুটে চাঁদের আলোয় ভেসে।
10. আকাশ জুড়ে তারার মালা, চাঁদের আলো ঝরে, / শুভ রাত্রি, প্রিয় বন্ধু, থেকো ভালো করে।
11. রাত্রি এলো চুপিচুপি, হাওয়ায় দোলে ফুল, / ঘুমিয়ে পড়ো, ভুলে যাও আজকের সব ভুল।
12. চাঁদের বুড়ি সুতো কাটে আকাশের ওই কোণে, / মিষ্টি স্বপ্ন দেখো তুমি আজ রাতের মনে।
13. দূরে থেকেও কাছে আছি, তোমার মনের মাঝে, / শুভ রাত্রি জানাই তোমায় আজকে রাতের সাঁঝে।
14. জ্যোৎস্না মাখা রাতের পথে হাঁটছে নীরবতা, / ঘুমের দেশে যাও এবার, থাকুক না সব কথা।
15. আলোর শেষে অন্ধকারে লুকিয়ে থাকে ভোর, / শুভ রাত্রি, কাল সকালে খুলবে নতুন দোর।

### H2 "Short Good Night SMS & Status in Bengali" (20)
Intro (bn): `এক লাইনের SMS বা WhatsApp স্ট্যাটাস।`
1. শুভ রাত্রি, ভালো ঘুম হোক।
2. ঘুমিয়ে পড়ো, অনেক রাত হলো।
3. শুভ রাত্রি, স্বপ্নগুলো হোক মিষ্টি।
4. কাল কথা হবে, এখন ঘুম।
5. ভালো থেকো, শুভ রাত্রি।
6. আজ এখানেই থাক, শুভ রাত্রি।
7. ফোন রাখো, চোখ বন্ধ করো।
8. শুভ রাত্রি, নিজের খেয়াল রেখো।
9. রাত জেগো না, শরীর খারাপ হবে।
10. সবাইকে শুভ রাত্রি।
11. শুভ রাত্রি, কাল দেখা হবে।
12. আরাম করে ঘুমাও।
13. চাঁদ দেখেছ? এবার ঘুমাও। শুভ রাত্রি।
14. শুভ রাত্রি, স্বপ্নে দেখা হবে।
15. আজকের মতো বিদায়, শুভ রাত্রি।
16. শুভ রাত্রি, ঠাকুর ভালো রাখুক।
17. গুড নাইট, ঘুমিয়ে পড়ো তাড়াতাড়ি।
18. শুভ রাত্রি, সকালটা সুন্দর হোক।
19. চিন্তা ছাড়ো, ঘুমাও শান্তিতে।
20. শুভ রাত্রি, ভালোবাসা নিও।

### H2 "Good Night in Bengali, Written in English Letters" (10; `lang: "bn-Latn"`)
Intro (en): `For friends who read Bengali better in English letters.`
1. Shubho ratri! Bhalo theko, bhalo ghumiyo.
2. Mishti swapno dekho. Good night!
3. Aaj onek raat holo, ebar ghumiye poro.
4. Shubho ratri bondhu, kal abar dekha hobe.
5. Chander alo te bhore thak tomar raat.
6. Shob chinta bhule shantite ghumao.
7. Good night, priyo. Swapne dekha hobe.
8. Shubho ratri, nijer kheyal rekho.
9. Kal shokal ta notun asha niye ashuk.
10. Shubho ratri shobaike, bhalo thakun.

**Uniqueness:** none of the 100 lines may repeat any of the 60 image lines. The guard checks the gallery; the reviewer checks the WishList by eye.

---

## 8. Copy below

### H2 "WhatsApp-এ কীভাবে পাঠাবেন" (`HowToSteps`, bn)
1. পছন্দের ছবির নিচে **Share** চাপুন। ফোনে WhatsApp ছবিসহ খুলে যাবে।
2. যাকে পাঠাতে চান তাকে বা **Status** বেছে নিন, তারপর পাঠান।
3. সঙ্গে কিছু লিখতে চাইলে ছবির নিচে **Copy** চাপুন, বা ওপরের তালিকা থেকে একটি লাইন বেছে নিন।

Line (bn): `কম্পিউটারে আগে Download করুন, তারপর WhatsApp Web-এ ছবিটি পাঠান।`

### H2 "How We Made These Images"
> Every image on this page is original artwork created by our team with Google's Gemini image model in <month year>. The Bengali lines were written for this page, and we added them to the images ourselves using proper Bengali fonts, so every letter renders correctly. All Bengali text was checked by <reviewer first name>, a native Bengali speaker. Thakur images follow traditional, respectful depictions. Ma Kali, Ma Durga and Ma Lakshmi are shown through their symbols rather than idol faces. You're free to download and share these images for personal greetings.

- Fill `<month year>` and the reviewer's first name **only if** the review really happened (execution Phase 1).
- Otherwise remove that sentence. **Do not publish** without a review (see execution Phase 6).

### FAQs (frontmatter `faqs:`; mixed Bengali/English as written)
1. **How do you say "Good Night" in Bengali?**
   বাংলায় Good Night-কে বলা হয় "শুভ রাত্রি" (Shubho Ratri)। একটু কাব্যিক করে "শুভ রজনী"ও বলা যায়। ঘুমের আগে "মিষ্টি স্বপ্ন দেখো" (sweet dreams) বললে আরও আন্তরিক শোনায়।
2. **শুভ রাত্রি না শুভরাত্রি: কোনটা ঠিক?**
   দুটোই চলে। আলাদা করে "শুভ রাত্রি" লেখাই বেশি প্রচলিত, তবে "শুভরাত্রি" একসঙ্গেও লেখা হয়। ইংরেজি অক্ষরে Shubho, Subho, Suvo বা Shuvo Ratri একই কথা, শুধু বানান আলাদা।
3. **How to wish good night in a cute way in Bengali?**
   "মিষ্টি স্বপ্ন দেখো" বা "চাঁদমামা গল্প বলবে, তুমি শুধু ঘুমাও"-এর মতো ছোট, মিষ্টি লাইন পাঠান। এই পেজের Romantic আর মিষ্টি স্বপ্ন অংশে এমন অনেক ছবি ও লাইন আছে।
4. **এই ছবিগুলো কি ফ্রি ডাউনলোড করা যায়?**
   হ্যাঁ। ব্যক্তিগত শুভেচ্ছার জন্য সব ছবি বিনামূল্যে ডাউনলোড ও শেয়ার করতে পারেন। ছবির নিচে Download চাপলেই HD ছবি সেভ হবে।
5. **WhatsApp-এ কীভাবে পাঠাবো বা স্ট্যাটাস দেবো?**
   ছবির নিচে Share চেপে WhatsApp বেছে নিন। স্ট্যাটাসের জন্য "9:16 · Status" লেখা লম্বা ছবিগুলো সবচেয়ে ভালো, কারণ সেগুলো পুরো স্ক্রিন জুড়ে দেখায়।
6. **বাংলায় সুপ্রভাতের ছবিও কি আছে?**
   এই পেজে শুধু শুভ রাত্রির ছবি ও শুভেচ্ছা আছে। বাংলা সুপ্রভাতের ছবির আলাদা পেজ তৈরি হলে এখানে লিংক যোগ করা হবে।

### Related posts
Published only:
- the Shiv page (B01)
- the God hub (B06)
- the future Bengali Good Morning page

---

## 9. Hero and image summary

- **Hero:** 1200×630, a collage of the **text-free art** of #1, #42 and #4. No text.
- **60 images.** 1:1 = 1080×1080, 9:16 = 1080×1920, JPG q 90.
- IPTC AI tag on every image.

---

## 10. Policy checklist for THIS page

- [ ] 60 images and 100 WishList lines match the numbers in the title, subhead and intro.
- [ ] **A native Bengali reviewer checked every line** (images + WishList), and their fixes are applied in both the spec and the page.
- [ ] The Tagore lines are verified and attributed, or replaced.
- [ ] The Bengali text on every image matches its `quote` exactly and renders the conjuncts correctly. Spelling is "শুভ রাত্রি" (two words) on the images.
- [ ] No human faces. No idol faces for Kali, Durga or Lakshmi. Radha-Krishna and Shiva use respectful traditional art.
- [ ] No image reused from any other post (hash check).
- [ ] Bengali text in the HTML has `lang="bn"`, and the Banglish lines have `lang="bn-Latn"`.
- [ ] Ads ≤ 3, none touching buttons or inside WishLists.
- [ ] FAQ schema = visible FAQ.
- [ ] No spelling-variant stuffing in headings.

---

## 11. Refresh plan

- **Before Durga Puja and Kali Puja (by September):** add 4–6 puja-night images.
- **Winter (December):** add 4 more winter-night images.
- **After 6 weeks:** check the Search Console queries. If "good night caption bengali" or "quotes" rank, grow those WishLists by 10 lines each. Then plan the Bengali Good Morning page with its own SERP check.
