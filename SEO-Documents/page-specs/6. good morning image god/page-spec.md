# PAGE SPEC — Good Morning God Images (HUB, post #6)

> **For:** Antigravity (Gemini). This file says **what** the page contains: headings, all copy, 108 images (scene + exact text), 35 copy-ready lines, a "Today" box, FAQs, SEO and policy.
> **How to build it:** `execution.md` (this folder). It reuses the Shiv-post wishes components.
> **Read first:** `SEO-Documents/page-specs/GOOGLE-SAFE-RULES.md` §3.
> **Research:**
> - `competitor-analysis.md`
> - the 3 CSVs in this folder (300 Semrush India keywords)
> - `SEO-Documents/target-keywords/india/india - SERP data/3. good-morning-image-god-SERP-CHECK.md`

---

## 0. Why this page is built this way

**The SERP:**
- 6 of the 10 slots are weak.
- **#3 `pikxal.in` is 1 month old.** It ranks with a full Monday-to-Sunday deity map, but has no quotes, no FAQ, misfiled images, and no Sai or Durga images.
- `milanmantra` (#7) shows no god images at all.
- `thephotoimages` (#10) has filenames that contradict its headings.
- Nobody is a true hub.

**PAA asks "What are some good morning Wednesday God images?"** That is direct weekday intent.

**Our edge:**
1. A complete **weekday-to-deity** structure, with a one-line explanation of *why* each day belongs to that deity.
2. **108 images**, each with a unique Hindi or English line, and a verified deity identity (the filename, alt text, caption and heading all agree).
3. A **"Today" box** that highlights today's day.
4. Extra sections for deities not tied to a day (Radha-Krishna, Ram, Devi, Saraswati).
5. Links to each dedicated deity page as it goes live.
6. A day-specific FAQ.
7. Hindu-only curation.

**Why 108?** It is a sacred number in Hindu tradition (a mala has 108 beads). The count is still real: 7 days × 12 + 24 = 108.

---

## 1. Keyword map

| Role | Keyword | Vol | KD | Abhi | Where it goes |
|---|---|--:|--:|--:|---|
| **Head (long-term)** | good morning god images | 90,500 | 30 | 100% | URL slug, seoTitle, H1, intro |
| **MAIN** | good morning image god | 1,900 | 13 | 79% | first sentence, meta description, FAQ #4, alt-text pattern |
| Variant | good morning god / good morning god pic / good morning god photo | 12,100 / 4,400 / 1,900 | 21–31 | 82–100% | intro and section intros, once each |
| Variant | good morning god images in hindi / good morning images bhagwan / good morning bhagwan image | 4,400 / 1,300 / 880 | 17–29 | 68–75% | H2 "Good Morning God Quotes in Hindi & English", subhead |
| Variant | good morning hindu god images / beautiful god good morning images | 2,900 / 1,600 | 26–31 | 58–86% | intro, "More Gods" intro |
| Day | good morning monday god images / monday god good morning images | 8,100 / 2,400 | 27–28 | 70–76% | H2 Monday |
| Day | good morning tuesday god images / tuesday good morning images god | 9,900 / 4,400 | 27–28 | 32–83% | H2 Tuesday |
| Day | good morning wednesday god images / wednesday good morning images god | 8,100 / 2,400 | 27–30 | 48–72% | H2 Wednesday, FAQ #2 (PAA) |
| Day | good morning thursday god images / thursday good morning wishes with god images | 6,600 / 2,900 | 19–28 | 77–94% | H2 Thursday |
| Day | friday good morning god images / good morning friday god images / good morning friday god | 12,100 / 9,900 / 1,600 | 20–28 | 23–68% | H2 Friday |
| Day | good morning saturday god images / saturday god good morning images | 9,900 / 2,900 | 20–28 | 30–42% | H2 Saturday |
| Day | good morning sunday god images / sunday god good morning images | 9,900 / 2,900 | 28–29 | 48–58% | H2 Sunday (B08 links here) |
| Box | today special good morning images god | 2,900 | 17 | 41% | "Today" box heading |
| Natural | good morning … god images for whatsapp (each day) | 1,300–2,400 | 19–28 | — | one mention in the how-to section only. **Not** in every heading. |

**Ownership (avoid cannibalization):**
- **Shiva + Somvar keywords → B01** (`/shiv-good-morning-images/`). The Monday H2 here is about the "Monday god" keywords and links to B01.
- **Sunday images and quotes → B08.** This hub owns "Sunday god images". B08 links here.
- **Radha Krishna → B02**, **Sai Baba → B03**, **Hanuman → B04**, **Ganesh → B05**. Link each one when it is published.
- **Plain weekday greetings without a god → B11. Generic blessings → B07.**
- **Language variants** (`good morning god images tamil`, …) → not this page.

---

## 2. URL, meta, frontmatter

```yaml
title: "108 Good Morning God Images: HD Bhagwan Photos by Day"     # 53 chars
seoTitle: "Good Morning God Images: 108 HD Bhagwan Photos by Day"      # 53 chars
subhead: "भगवान गुड मॉर्निंग इमेज · 108 HD images sorted by day · Hindi & English quotes · free download & WhatsApp share"
aiNote: "All images on this page are original AI-generated artwork made by our team. The text on each image was added by us."
faqTitle: "Good Morning God Images FAQs"
description: "108 HD good morning god images sorted by day: Monday Shiv, Tuesday Hanuman, Wednesday Ganesh, Friday Lakshmi and more, with Hindi quotes. Free download."
slug: "good-morning-god-images"     # https://photopromptideas.com/good-morning-god-images/
type: "wishes"
pillar: "wishes-images"
category: "good-morning"
occasions: ["good-morning"]
countries: ["in"]
keywordIds: ["B06"]
mainKeyword: "good morning image god"
supportingKeywords:
  - "good morning god images"
  - "good morning god images in hindi"
  - "today special good morning images god"
  - "good morning monday god images"
  - "good morning thursday god images"
  - "friday good morning god images"
  - "good morning hindu god images"
publishDate: <real go-live date>
author: "karan-kumar-yadav"
hasDevanagari: true
hero:
  src: "./god-good-morning-hero.jpg"
  alt: "Three good morning god images: Lord Ganesha with modak, Surya Dev on his chariot at sunrise and Maa Lakshmi on a lotus with gold coins"
ogImage: "./god-good-morning-hero.jpg"
featured: true
trending: true
draft: true
```

**Count rule:** "108" only if 108 accepted images are published. Otherwise use the real number.

---

## 3. Page layout

```
Breadcrumb: Home › Wishes Images › Good Morning
H1 + subhead + LastUpdated + byline + aiNote
Intro (~150 words)
"Today Special" box (TodaySpecial component)
Table: Which god on which day (7 rows)
Jump chips (7 days + More Gods + Quotes + FAQ)
H2 Monday (Somvar) Good Morning God Images: Lord Shiva (12)              section: monday
H2 Tuesday (Mangalvar) Good Morning God Images: Hanuman Ji (12)          section: tuesday
[Ad 1]
H2 Wednesday (Budhvar) Good Morning God Images: Ganesh Ji (12)           section: wednesday
H2 Thursday (Guruvar) Good Morning God Images: Vishnu & Sai Baba (12)    section: thursday
H2 Friday (Shukravar) Good Morning God Images: Lakshmi, Santoshi & Durga Maa (12)   section: friday
[Ad 2]
H2 Saturday (Shanivar) Good Morning God Images: Shani Dev & Hanuman (12)  section: saturday
H2 Sunday (Ravivar) Good Morning God Images: Surya Dev (12)               section: sunday
H2 More Good Morning God Images (H3 Radha-Krishna 8 · H3 Shri Ram 6 · H3 Maa Durga & Devi 6 · H3 Maa Saraswati 4)   sections: krishna, ram, devi, saraswati
[Ad 3]
H2 Good Morning God Quotes in Hindi & English (WishList: 20 hi + 15 en)
H2 WhatsApp par God Good Morning Image kaise bheje (3 steps)
H2 How We Made These Images
FAQ ("Good Morning God Images FAQs")
Author box · Share bar · Related posts
```

**Ads:** at most 3, at the marked places only.

---

## 4. Copy above the images

### Intro (~150 words)
> Looking for a **good morning image of God** for today? This page has 108 original good morning god images, sorted by the day of the week, because in Hindu tradition each day is linked to a deity:
> - **Monday** is for Lord Shiva and **Tuesday** for Hanuman Ji.
> - **Wednesday** is for Ganesh Ji and **Thursday** for Lord Vishnu (and Sai Baba for many devotees).
> - **Friday** is for Maa Lakshmi, Santoshi Maa and Durga Maa, and **Saturday** for Shani Dev and Hanuman Ji.
> - **Sunday** is for Surya Dev.
>
> Each image has a short Hindi or English blessing written on it. Tap **Download** to save it, **Share** to send it on WhatsApp, or **Copy** to copy the line. There are also sections for Radha-Krishna, Shri Ram, Maa Durga and Maa Saraswati, and 35 more good morning god quotes to copy.

### "Today Special" box (`TodaySpecial` component; see execution §2.1)
- **Heading:** `Today Special Good Morning God Images`
- **Static HTML (no JavaScript needed):** a row of 7 day chips, each linking to its section. The text reads `Pick today's day:` with the chips Monday · Shiv · Tuesday · Hanuman · … · Sunday · Surya.
- **With JavaScript:** the chip for today's weekday (by the visitor's local date) gets a "Today" badge and moves to the front. A line appears: `Today is {Thursday}: see {Vishnu & Sai Baba} good morning images →`, linking to that section.

### Table: H3 "Which god on which day?"
| Day | Deity | Why (traditional belief) |
|---|---|---|
| Monday (Somvar) | Lord Shiva | "Som" means the Moon, and Shiva wears the crescent moon (Chandrashekhar). |
| Tuesday (Mangalvar) | Hanuman Ji | Tuesday prayers to Hanuman Ji are widely kept. Some regions also pray to Ganesh Ji. |
| Wednesday (Budhvar) | Ganesh Ji | Wednesday is traditionally linked with Ganesh puja and new beginnings. |
| Thursday (Guruvar) | Lord Vishnu & Brihaspati (and Sai Baba for many) | "Guru" refers to Brihaspati (Jupiter); yellow offerings are common. |
| Friday (Shukravar) | Maa Lakshmi, Santoshi Maa, Durga Maa | Friday is linked with the Goddess; the Santoshi Maa vrat is kept on Fridays. |
| Saturday (Shanivar) | Shani Dev & Hanuman Ji | "Shani" is Saturn; many pray to Shani Dev and Hanuman Ji. |
| Sunday (Ravivar) | Surya Dev | "Ravi" means the Sun; arghya to the rising sun is offered. |

Muted line: `Customs differ by region and family; these are the most common traditions.`

### Jump chips
`Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday · More Gods · Quotes · How to Share · FAQ`

---

## 5. Image rules (all 108)

**Style:** "soft painterly devotional digital art, warm morning light, clean composition, respectful traditional iconography". Keep the top or bottom third calm for the text. **No text in the art.**

**One deity per image** (except family scenes like Ram Darbar). The filename, `title`, alt text, section and art must all name the same deity.

**Iconography checklist:**
| Deity | Must show |
|---|---|
| Shiva | crescent moon, Ganga from the jata, third eye, blue throat, snake, rudraksha, trishul with damru |
| Hanuman | gada (mace), orange/sindoor tone, devotion to Ram, sometimes carrying the Sanjeevani mountain |
| Ganesh | elephant head, one broken tusk, modak, mooshak (mouse), often a lotus or durva grass |
| Vishnu | four arms with shankh, chakra, gada and padma (conch, discus, mace, lotus); yellow pitambar; or resting on Sheshnag |
| Lakshmi | seated or standing on a lotus, gold coins, an owl or elephants |
| Santoshi Maa | seated on a lotus, a gentle face; offerings of gur-chana |
| Durga | the lion as her mount, traditional weapons, a red saree, a calm, protective face |
| Shani Dev | dark complexion, a crow, a mustard-oil lamp, a peepal tree. Calm, not scary |
| Surya Dev | a chariot with seven horses, golden light |
| Krishna | flute, peacock feather, blue complexion |
| Radha | beside Krishna, traditional attire |
| Ram | bow and arrow; Ram Darbar with Sita, Lakshman and Hanuman |
| Saraswati | white saree, veena, swan, books |

**Sai Baba (Thursday, 4 images): symbolic only, no face.**
- Sai Baba was a real historical person, and we do not generate a real person's likeness with AI.
- Use his padukas with flowers, a burning dhuni, a lamp and a white cloth.

**Never:**
- angry, scary or comic forms
- mixed or wrong deities
- real temple names or recognisable real temples
- human faces (hands only, e.g. offering arghya)
- non-Hindu religious symbols on this page

**Text, site mark, sizes:**
- Text: the exact line from the table, typeset by the composer.
- Site mark: as on the Shiv page.
- Sizes: `1:1` = 1080×1080, `9:16` = 1080×1920.

**Gallery fields:** `id`, `section`, `aspect`, `title` (e.g. "Ganesh Ji with Modak, Wednesday"), `quote`, `lang`, `alt`, `downloadable: true`.

**Alt pattern:** `Good morning god image for {Day}: {deity + scene}, with "{short text}" in Hindi` (or English).

**Filenames:** `god-good-morning-{id}.jpg`

**These images must be new.** None may reuse the Shiv page's art or compositions. The Monday scenes below are deliberately different from the Shiv page.

---

## 6. The 108 images

### 6.1 `monday`: H2 "Monday (Somvar) Good Morning God Images: Lord Shiva"
Intro: `Monday is Shiv ji's day. Start the week with these Monday god good morning images. For 100 more Shiva images, see our Shiv good morning images page.`
(The page name links to `/shiv-good-morning-images/` once that page is published. The anchor is "Shiv good morning images".)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 1 | mon-shiva-nandi-bells | 1:1 | Shiva seated with Nandi in a courtyard of hanging brass bells at sunrise | सोमवार की सुबह, शिव जी का आशीर्वाद। सुप्रभात! | hi |
| 2 | mon-shiva-lotus-throne | 1:1 | Lord Shiva on a white lotus seat, soft pink sky | शुभ सोमवार। आपका हफ्ता शिवमय और शुभ हो। | hi |
| 3 | mon-chandrashekhar | 1:1 | Close artwork of the crescent moon in Shiva's hair at dawn | चंद्रशेखर महादेव आपकी हर सुबह रोशन करें। | hi |
| 4 | mon-shiva-ganga-flow | 1:1 | The Ganga descending into Shiva's jata, mountains and morning mist | गंगाधर शिव की कृपा से मन निर्मल रहे। सुप्रभात। | hi |
| 5 | mon-trident-lamp | 1:1 | A trishul beside a lit brass lamp on a stone altar | सोमवार को शिव का नाम, सफल हों सारे काम। | hi |
| 6 | mon-shiva-blessing-en | 1:1 | Lord Shiva with a raised blessing hand, a golden sunrise | Happy Monday! May Lord Shiva guide your week. | en |
| 7 | mon-shiva-deer-forest | 1:1 | Lord Shiva in a forest clearing with a deer and birds, morning light | शुभ सोमवार — शिव की शांति आपके मन में बसे। | hi |
| 8 | mon-shivling-lotus-pond | 1:1 | A Shivling on the edge of a lotus pond at sunrise | सोमवार व्रत मंगलमय हो। ॐ नमः शिवाय। | hi |
| 9 | mon-shiva-river-sunrise | 1:1 | Shiva seated on a riverbank rock with the sunrise reflected in the water | भोलेनाथ के चरणों में नए हफ्ते की शुरुआत। सुप्रभात! | hi |
| 10 | mon-shiva-kailash-clouds | 1:1 | Kailash wrapped in clouds with Shiva small in meditation | Good morning! Start the week with Om Namah Shivaya. | en |
| 11 | mon-rudraksha-bel-thali | 1:1 | A puja thali with bel leaves, rudraksha, flowers and a diya | सोमवार की पूजा, मन की शुद्धि। शुभ प्रभात। | hi |
| 12 | mon-shiva-tall-sunrise | 9:16 | Lord Shiva standing on a mountain ridge at sunrise, the trishul at his side | शुभ सोमवार! महादेव का साथ, हर दिन खास। | hi |

### 6.2 `tuesday`: H2 "Tuesday (Mangalvar) Good Morning God Images: Hanuman Ji"
Intro: `Tuesday prayers to Bajrangbali are kept across India. These Tuesday good morning god images bring Hanuman Ji's strength and devotion.`

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 13 | tue-hanuman-gada-sunrise | 1:1 | Hanuman Ji standing with his gada against a sunrise | शुभ मंगलवार! जय बजरंगबली, सुप्रभात। | hi |
| 14 | tue-hanuman-sanjeevani | 1:1 | Hanuman Ji flying through clouds carrying the Sanjeevani mountain | संकट मोचन हनुमान आपके हर संकट दूर करें। | hi |
| 15 | tue-hanuman-ram-heart | 1:1 | Hanuman Ji with folded hands, a soft image of Ram and Sita glowing at his chest | जिसके मन में राम, उसके साथ हनुमान। सुप्रभात! | hi |
| 16 | tue-hanuman-meditating | 1:1 | Hanuman Ji in calm meditation on a mountain top | मंगलवार की सुबह, बजरंगबली का नाम। | hi |
| 17 | tue-hanuman-strength-en | 1:1 | Hanuman Ji with his gada over his shoulder, golden light | Happy Tuesday! May Hanuman Ji give you strength and courage. | en |
| 18 | tue-sindoor-diya | 1:1 | A small Hanuman shrine with sindoor, a jasmine garland and a ghee diya (no face closeup) | जय हनुमान! आपका मंगलवार मंगलमय हो। | hi |
| 19 | tue-hanuman-ocean-leap | 1:1 | Hanuman Ji leaping over the ocean at sunrise | हिम्मत और भक्ति का नाम — हनुमान। शुभ प्रभात। | hi |
| 20 | tue-hanuman-blessing | 1:1 | Hanuman Ji raising a hand in blessing, a saffron sky | पवनपुत्र हनुमान आपको बल, बुद्धि और विद्या दें। | hi |
| 21 | tue-red-flowers-thali | 1:1 | A puja thali with red flowers, boondi laddoo and a diya | मंगलवार को हनुमान जी का भोग, घर में सुख का योग। | hi |
| 22 | tue-hanuman-ram-naam | 1:1 | Hanuman Ji writing "Ram" on stones (shown as glowing marks, not letters) | राम काज करिबे को आतुर — जय हनुमान। सुप्रभात! | hi |
| 23 | tue-mangal-morning-en | 1:1 | A mountain temple bell with an orange flag at sunrise | Good morning! Jai Bajrangbali, have a fearless Tuesday. | en |
| 24 | tue-hanuman-tall | 9:16 | Hanuman Ji standing tall on a cliff with his gada, sunrise behind | शुभ मंगलवार! बजरंगबली की जय। | hi |

**Note on #22:** "राम काज करिबे को आतुर" is a line from the Hanuman Chalisa (16th-century, public domain). It is quoted exactly. Keep it as it is.

### 6.3 `wednesday`: H2 "Wednesday (Budhvar) Good Morning God Images: Ganesh Ji"
Intro: `What are some good morning Wednesday god images? Ganesh Ji, the remover of obstacles, is traditionally prayed to on Wednesday. Here are 12.`

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 25 | wed-ganesh-modak | 1:1 | Lord Ganesha seated with a plate of modak, his mouse beside him | शुभ बुधवार! गणपति बप्पा आपके सारे विघ्न हरें। | hi |
| 26 | wed-ganesh-lotus | 1:1 | Ganesha on a pink lotus in a calm pond, morning light | श्री गणेशाय नमः। आपका बुधवार शुभ हो। | hi |
| 27 | wed-ganesh-durva | 1:1 | Durva grass, red flowers and a small Ganesh idol on a brass plate | बुधवार की सुबह, गणेश जी का आशीर्वाद। सुप्रभात! | hi |
| 28 | wed-ganesh-rangoli | 1:1 | A colourful rangoli around a Ganesha painting with diyas | हर शुभ काम की शुरुआत गणेश जी से। शुभ प्रभात। | hi |
| 29 | wed-ganesh-en | 1:1 | Ganesha smiling with one hand in blessing, golden backdrop | Happy Wednesday! May Lord Ganesha bless your new beginnings. | en |
| 30 | wed-ganesh-mooshak | 1:1 | Ganesha's mouse holding a tiny modak at the foot of the idol (cute, respectful) | गणपति बप्पा मोरया! सुप्रभात। | hi |
| 31 | wed-ganesh-sunrise-hills | 1:1 | Ganesha seated on a hill at sunrise, sun behind his head | विघ्नहर्ता गणेश आपकी राह आसान करें। | hi |
| 32 | wed-ganesh-books | 1:1 | Ganesha writing with his broken tusk on palm leaves (no legible letters) | बुद्धि के दाता गणेश जी आपको सफलता दें। शुभ बुधवार। | hi |
| 33 | wed-ganesh-marigold | 1:1 | A Ganesha idol decorated with marigold garlands, warm light | शुभ बुधवार। गणेश जी का नाम लो, दिन सफल बनाओ। | hi |
| 34 | wed-ganesh-calm-en | 1:1 | Ganesha in a calm pose with a lotus in hand, soft pastel sky | Good morning! Om Gan Ganapataye Namah. | en |
| 35 | wed-ganesh-family-home | 1:1 | A home entrance with a Ganesha frame, a toran and flowers | गणेश जी आपके घर में सुख-समृद्धि लाएँ। सुप्रभात! | hi |
| 36 | wed-ganesh-tall | 9:16 | Ganesha seated on a throne of flowers, a tall golden backdrop | शुभ बुधवार! मंगलमूर्ति मोरया। | hi |

### 6.4 `thursday`: H2 "Thursday (Guruvar) Good Morning God Images: Vishnu & Sai Baba"
Intro: `Thursday is Guruvar, linked with Lord Vishnu and Brihaspati, and kept by many devotees as Sai Baba's day. The Sai Baba images here are symbolic (padukas and a lamp) out of respect for his real likeness.`

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 37 | thu-vishnu-sheshnag | 1:1 | Lord Vishnu resting on Sheshnag on the cosmic ocean, Lakshmi at his feet | शुभ गुरुवार! श्री हरि विष्णु आपका कल्याण करें। | hi |
| 38 | thu-vishnu-four-arms | 1:1 | Lord Vishnu standing with the shankh, chakra, gada and lotus, yellow pitambar | ॐ नमो भगवते वासुदेवाय। सुप्रभात। | hi |
| 39 | thu-lakshmi-narayan | 1:1 | Lakshmi-Narayan seated together on a lotus throne | लक्ष्मी-नारायण की कृपा से घर में सुख-शांति रहे। | hi |
| 40 | thu-yellow-offerings | 1:1 | A yellow puja setup: yellow flowers, chana dal, haldi, banana leaves and a diya | गुरुवार की सुबह, पीले फूलों से पूजा। शुभ प्रभात! | hi |
| 41 | thu-banana-tree-puja | 1:1 | A banana plant tied with a yellow thread, a lamp at its base, at sunrise | शुभ गुरुवार। गुरु कृपा से जीवन में ज्ञान और सुख आए। | hi |
| 42 | thu-vishnu-en | 1:1 | Lord Vishnu with a gentle smile, golden morning clouds | Happy Thursday! May Lord Vishnu bless you with peace. | en |
| 43 | thu-shankh-chakra-lotus | 1:1 | Symbolic art of a shankh, a sudarshan chakra and a lotus glowing at sunrise | श्री हरि का नाम, सुबह का पहला काम। सुप्रभात! | hi |
| 44 | thu-vishnu-tall | 9:16 | Lord Vishnu standing on a lotus above the water, tall golden light | शुभ गुरुवार! हरि ॐ। | hi |
| 45 | thu-sai-paduka-flowers | 1:1 | Silver padukas on a red cloth covered with flowers, a diya beside them (no face) | ॐ साईं राम। आपका गुरुवार शुभ हो। | hi |
| 46 | thu-sai-dhuni-lamp | 1:1 | A small burning dhuni and a brass lamp in a simple shrine, morning light (no face) | श्रद्धा और सबुरी — शुभ गुरुवार, सुप्रभात। | hi |
| 47 | thu-sai-white-cloth-en | 1:1 | A folded white cloth, flowers and a lamp on a wooden seat (no face) | Good morning! Om Sai Ram, have a blessed Thursday. | en |
| 48 | thu-sai-paduka-tall | 9:16 | Padukas with a jasmine garland on a marble step at dawn (no face) | साईं कृपा से हर दिन मंगल हो। शुभ गुरुवार। | hi |

### 6.5 `friday`: H2 "Friday (Shukravar) Good Morning God Images: Lakshmi, Santoshi & Durga Maa"
Intro: `Friday is the Goddess's day. These Friday good morning god images bring the blessings of Maa Lakshmi, Santoshi Maa and Durga Maa.`

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 49 | fri-lakshmi-lotus-coins | 1:1 | Maa Lakshmi seated on a pink lotus with gold coins flowing from her hand | शुभ शुक्रवार! माँ लक्ष्मी आपके घर में धन-धान्य भरें। | hi |
| 50 | fri-lakshmi-elephants | 1:1 | Maa Lakshmi on a lotus with two white elephants pouring water | माँ लक्ष्मी की कृपा से हर सुबह सुनहरी हो। | hi |
| 51 | fri-lakshmi-diya-door | 1:1 | A doorway with diyas, rangoli and small Lakshmi footprints leading inside | शुक्रवार की सुबह, लक्ष्मी जी का स्वागत। सुप्रभात! | hi |
| 52 | fri-lakshmi-en | 1:1 | Maa Lakshmi with a blessing hand, a golden background | Happy Friday! May Maa Lakshmi bless your home with joy. | en |
| 53 | fri-santoshi-maa | 1:1 | Santoshi Maa seated on a lotus, a gentle smile, warm light | जय संतोषी माँ! आपका शुक्रवार मंगलमय हो। | hi |
| 54 | fri-gur-chana | 1:1 | A small plate of gur-chana offering with a diya and flowers | संतोषी माँ का आशीर्वाद, मन में संतोष। शुभ प्रभात। | hi |
| 55 | fri-durga-lion | 1:1 | Maa Durga seated on her lion, a calm protective face, a red saree | जय माता दी! शुभ शुक्रवार। | hi |
| 56 | fri-durga-blessing | 1:1 | Maa Durga raising her hand in blessing, the sun behind her | माँ दुर्गा आपको शक्ति और साहस दें। सुप्रभात! | hi |
| 57 | fri-red-chunri-thali | 1:1 | A puja thali with a red chunri, sindoor, flowers and a coconut | माँ की चुनरी, माँ का प्यार — शुभ शुक्रवार। | hi |
| 58 | fri-devi-en | 1:1 | A glowing lamp before a Devi altar with red hibiscus (no face) | Good morning! Jai Mata Di, have a blessed Friday. | en |
| 59 | fri-lakshmi-kalash | 1:1 | A decorated kalash with mango leaves and a coconut, gold coins around it | शुभ शुक्रवार — सुख, शांति और समृद्धि आपके द्वार। | hi |
| 60 | fri-lakshmi-tall | 9:16 | Maa Lakshmi standing on a lotus, a tall golden sunrise | माँ लक्ष्मी की जय! शुभ शुक्रवार। | hi |

### 6.6 `saturday`: H2 "Saturday (Shanivar) Good Morning God Images: Shani Dev & Hanuman"
Intro: `On Saturday many devotees pray to Shani Dev and Hanuman Ji. These Saturday god good morning images are calm and respectful, never scary.`

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 61 | sat-shani-crow | 1:1 | Shani Dev seated calmly with his crow mount, a deep blue morning sky | शुभ शनिवार! शनि देव आपका कल्याण करें। | hi |
| 62 | sat-mustard-lamp-peepal | 1:1 | A mustard-oil lamp under a peepal tree at dawn | शनिवार की सुबह, पीपल के नीचे दीया। सुप्रभात! | hi |
| 63 | sat-shani-blessing | 1:1 | Shani Dev with a raised blessing hand, a calm expression, soft light | ॐ शं शनैश्चराय नमः। शुभ प्रभात। | hi |
| 64 | sat-black-til-offering | 1:1 | A small offering of black sesame, mustard oil and blue flowers | शनि देव की कृपा से हर काम सफल हो। | hi |
| 65 | sat-shani-en | 1:1 | Shani Dev seated, calm, with a crow beside him, a sunrise | Happy Saturday! May Shani Dev bless you with patience and success. | en |
| 66 | sat-hanuman-saturday | 1:1 | Hanuman Ji with his gada at a hilltop shrine on a Saturday morning | शनिवार को हनुमान जी का नाम, दूर हों सारे दुःख तमाम। | hi |
| 67 | sat-hanuman-chalisa-book | 1:1 | A closed prayer book with a red cloth cover, a diya and a garland (no legible text) | शुभ शनिवार। हनुमान चालीसा से दिन की शुरुआत। | hi |
| 68 | sat-shani-justice | 1:1 | Symbolic art: a scale of justice in dawn light beside a lamp | शनि देव न्याय के देवता हैं — अच्छे कर्म करें। सुप्रभात। | hi |
| 69 | sat-peepal-sunrise | 1:1 | A large peepal tree with red threads at sunrise | शुभ शनिवार — धैर्य रखें, सब अच्छा होगा। | hi |
| 70 | sat-hanuman-en | 1:1 | Hanuman Ji with folded hands, golden light | Good morning! Jai Hanuman, have a peaceful Saturday. | en |
| 71 | sat-shani-temple-lamp | 1:1 | Rows of small oil lamps on a stone step at dawn | शनिवार की सुबह, दीपों की रोशनी। शुभ प्रभात! | hi |
| 72 | sat-shani-tall | 9:16 | Shani Dev seated on a calm throne with a crow, a tall blue sky | शुभ शनिवार! जय शनि देव। | hi |

### 6.7 `sunday`: H2 "Sunday (Ravivar) Good Morning God Images: Surya Dev"
Intro: `Ravivar is Surya Dev's day. Offer an arghya to the rising sun and share these Sunday god good morning images. For more Sunday images with quotes, see our Sunday good morning images page.`
(The page name links to `/sunday-good-morning-images-with-quotes/` once it is published.)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 73 | sun-surya-chariot | 1:1 | Surya Dev on a golden chariot pulled by seven horses across the dawn sky | शुभ रविवार! सूर्य देव आपको ऊर्जा और आरोग्य दें। | hi |
| 74 | sun-arghya-hands | 1:1 | Hands offering water from a copper lota to the rising sun (hands only) | रविवार की सुबह, सूर्य को अर्घ्य। सुप्रभात! | hi |
| 75 | sun-surya-mantra | 1:1 | A glowing sun disc over the ocean with soft rays | ॐ सूर्याय नमः। शुभ प्रभात। | hi |
| 76 | sun-surya-en | 1:1 | Surya Dev with a halo of golden rays, a blessing hand | Happy Sunday! May Surya Dev fill your day with light. | en |
| 77 | sun-river-sunrise-diya | 1:1 | Floating diyas on a river at sunrise | शुभ रविवार — नई रोशनी, नई उम्मीद। | hi |
| 78 | sun-surya-lotus | 1:1 | Lotus flowers opening towards the rising sun | सूरज की पहली किरण आपके जीवन में उजाला लाए। | hi |
| 79 | sun-surya-namaskar | 1:1 | A small silhouette in a Surya Namaskar pose on a rooftop at sunrise (no face) | सूर्य नमस्कार से दिन की शुरुआत। शुभ रविवार! | hi |
| 80 | sun-copper-lota | 1:1 | A copper lota with red flowers and rice on a terrace at sunrise | रविवार को सूर्य देव का आशीर्वाद, घर में खुशियाँ अपार। | hi |
| 81 | sun-surya-en-2 | 1:1 | The sun rising over mountains with seven faint horse shapes in the clouds | Good morning! Om Suryaya Namah, have a bright Sunday. | en |
| 82 | sun-surya-closeup | 1:1 | Surya Dev's face glowing like the sun, crowned, peaceful | सूर्य देव की तरह चमकते रहो। सुप्रभात! | hi |
| 83 | sun-fields-sunrise | 1:1 | Golden wheat fields at sunrise, a small roadside shrine | शुभ रविवार। आराम का दिन, आभार का दिन। | hi |
| 84 | sun-surya-tall | 9:16 | Surya Dev's chariot rising over the horizon, a tall orange sky | शुभ रविवार! जय सूर्य देव। | hi |

### 6.8 H2 "More Good Morning God Images"
Intro: `Deities you can share on any day of the week.`

**H3 "Radha-Krishna Good Morning Images"** (`krishna`)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 85 | kr-radha-krishna-swing | 1:1 | Radha and Krishna on a flower swing at sunrise | राधे राधे! सुप्रभात, आपका दिन प्रेम से भरा हो। | hi |
| 86 | kr-krishna-flute-cows | 1:1 | Krishna playing his flute with cows in a green meadow at dawn | जय श्री कृष्ण! शुभ प्रभात। | hi |
| 87 | kr-radha-krishna-yamuna | 1:1 | Radha-Krishna by a river at sunrise, lotus flowers | राधा-कृष्ण का प्रेम, आपकी सुबह का आशीर्वाद। | hi |
| 88 | kr-baby-krishna-butter | 1:1 | Baby Krishna holding a pot of butter, playful and divine | माखन चोर की मुस्कान आपके दिन को मीठा बनाए। सुप्रभात! | hi |
| 89 | kr-flute-peacock-en | 1:1 | A flute and a peacock feather on silk in morning light | Good morning! Hare Krishna, have a joyful day. | en |
| 90 | kr-krishna-blessing | 1:1 | Krishna with a gentle smile and a blessing hand | कृष्ण कृपा से सब मंगल हो। सुप्रभात। | hi |
| 91 | kr-radha-krishna-garden | 1:1 | Radha-Krishna in a flower garden with peacocks | राधे कृष्ण! सुबह की शुरुआत प्रेम के साथ। | hi |
| 92 | kr-radha-krishna-tall | 9:16 | Radha-Krishna under a kadamb tree at sunrise | जय श्री राधे कृष्ण। शुभ प्रभात! | hi |

**H3 "Shri Ram Good Morning Images"** (`ram`)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 93 | ram-darbar | 1:1 | Ram Darbar: Ram and Sita seated, Lakshman standing, Hanuman at their feet | जय श्री राम! सुप्रभात, आपका दिन शुभ हो। | hi |
| 94 | ram-bow-sunrise | 1:1 | Lord Ram holding his bow against a sunrise | राम नाम से दिन की शुरुआत। शुभ प्रभात। | hi |
| 95 | ram-sita-ram | 1:1 | Ram and Sita together in a forest at morning | सिया राम की कृपा बनी रहे। सुप्रभात! | hi |
| 96 | ram-en | 1:1 | Lord Ram with a calm smile, a golden sky | Good morning! Jai Shri Ram, have a blessed day. | en |
| 97 | ram-ram-naam-lamp | 1:1 | A lamp beside a saffron flag with a bow-and-arrow motif (no text) | मर्यादा पुरुषोत्तम राम आपको सही राह दिखाएँ। | hi |
| 98 | ram-tall | 9:16 | Lord Ram standing tall with his bow, the sun behind | जय सियाराम। शुभ प्रभात! | hi |

**H3 "Maa Durga & Devi Good Morning Images"** (`devi`)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 99 | devi-sherawali | 1:1 | Maa Durga seated on her lion on a mountain at sunrise | जय माँ शेरावाली! सुप्रभात। | hi |
| 100 | devi-navratri-lamp | 1:1 | An akhand jyoti lamp with red flowers and a kalash | माँ की ज्योति आपके घर को रोशन करे। शुभ प्रभात। | hi |
| 101 | devi-maa-blessing | 1:1 | The Devi with a blessing hand, a red and gold backdrop | माँ का आशीर्वाद, हर दिन का सहारा। सुप्रभात! | hi |
| 102 | devi-en | 1:1 | Maa Durga with a calm, protective look, sunrise clouds | Good morning! May Maa Durga protect you always. | en |
| 103 | devi-hibiscus-thali | 1:1 | A thali with red hibiscus, a chunri, coconut and a diya | जय माता दी — शक्ति, भक्ति और विश्वास। शुभ प्रभात। | hi |
| 104 | devi-tall | 9:16 | Maa Durga on her lion, a tall golden sky | जय माँ अम्बे। शुभ प्रभात! | hi |

**H3 "Maa Saraswati Good Morning Images"** (`saraswati`)

| # | id | ar | Scene | Text on image | lang |
|--:|---|---|---|---|---|
| 105 | sar-veena-swan | 1:1 | Maa Saraswati in a white saree playing the veena, a swan beside her | माँ सरस्वती आपको ज्ञान और विद्या का आशीर्वाद दें। सुप्रभात! | hi |
| 106 | sar-books-lotus | 1:1 | Books, a white lotus and a veena in soft morning light | विद्या की देवी को प्रणाम। शुभ प्रभात। | hi |
| 107 | sar-en | 1:1 | Maa Saraswati seated on a white lotus by a lake | Good morning! May Maa Saraswati bless your studies and work. | en |
| 108 | sar-tall | 9:16 | Maa Saraswati on a lotus with a swan, a tall pastel sky | जय माँ सरस्वती। सुप्रभात! | hi |

---

## 7. Copy below the images

### H2 "Good Morning God Quotes in Hindi & English" (`WishList`, idPrefix `god-wish`)
Intro: `Copy a line for your caption, or send it straight to WhatsApp.`

**H3 "In Hindi"** (hi)
1. भगवान का नाम लेकर दिन शुरू करें, हर काम आसान होगा। सुप्रभात।
2. ईश्वर आपकी हर सुबह को खुशियों से भर दे।
3. सुबह की प्रार्थना, दिन भर की शक्ति। शुभ प्रभात!
4. भगवान पर भरोसा रखो, सब अच्छा होगा। सुप्रभात।
5. आपके घर में सदा भगवान का वास रहे। शुभ प्रभात।
6. हर दिन एक नया आशीर्वाद है, इसे मुस्कुराकर अपनाएँ।
7. प्रभु की कृपा से आपका आज का दिन मंगलमय हो।
8. सुबह-सुबह भगवान का ध्यान, मन को मिले आराम। सुप्रभात!
9. ईश्वर आपको अच्छी सेहत और लंबी उम्र दें।
10. जहाँ श्रद्धा है, वहाँ भगवान हैं। शुभ प्रभात।
11. आज का दिन भगवान के नाम, अच्छे कर्म और सच्ची मुस्कान।
12. प्रार्थना में बड़ी शक्ति है — दिन की शुरुआत प्रार्थना से करें।
13. भगवान आपकी हर मनोकामना पूरी करें। सुप्रभात!
14. सुबह की रोशनी भगवान का पहला तोहफा है। शुभ प्रभात।
15. सच्चे मन से की गई पूजा कभी खाली नहीं जाती।
16. भगवान का आशीर्वाद आपके परिवार पर सदा बना रहे।
17. मन साफ़, नीयत अच्छी — यही सबसे बड़ी पूजा है। सुप्रभात।
18. हर सुबह कहें — धन्यवाद भगवान, एक और सुंदर दिन के लिए।
19. ईश्वर का साथ हो तो हर राह आसान है। शुभ प्रभात!
20. भक्ति से मन शांत, कर्म से जीवन सफल। सुप्रभात।

**H3 "In English"** (en)
21. Good morning! May God bless you with a peaceful and happy day.
22. Start your day with a prayer and a grateful heart.
23. May God's blessings be with you and your family today.
24. Good morning. Trust God, work hard and stay kind.
25. Every sunrise is a new blessing from God. Good morning!
26. May God give you strength for every task today.
27. Good morning! Wishing you peace, health and happiness.
28. A short prayer in the morning keeps worries away all day.
29. May the divine light guide your path today. Good morning!
30. Good morning. Faith in God makes every day brighter.
31. Wishing you a blessed morning and a successful day.
32. May God fill your home with love and joy. Good morning!
33. Good morning! Count your blessings and keep smiling.
34. Begin with gratitude, end with peace. Have a blessed day.
35. Good morning! God is with you in every step you take.

### H2 "WhatsApp par God Good Morning Image kaise bheje"
`HowToSteps`, 3 steps:
1. Pick today's day from the **Today Special** box, then choose an image and tap **Share**.
2. Select a chat, a group or your Status.
3. To add a caption, tap **Copy** under the image, or copy a line from the quotes above.

Line: `On a computer, tap Download first and attach the image in WhatsApp Web. These good morning god images for WhatsApp work as a DP (square) or a Status (tall 9:16).`

### H2 "How We Made These Images"
> Every image on this page is original artwork created by our team with Google's Gemini image model in <month year>. We added the Hindi and English lines ourselves with proper fonts, so the spelling is correct, and every line was checked by a Hindi speaker. Each image shows one clearly identified deity, following traditional iconography. Sai Baba is shown only through symbols (his padukas and a lamp), out of respect for his real likeness. You're free to download and share these images for personal greetings.

Fill `<month year>`. Keep the "checked by a Hindi speaker" phrase only if that check was done.

### FAQs (frontmatter `faqs:`)
1. **Which god is worshipped on which day of the week?**
   Traditionally:
   - Monday is for Lord Shiva, Tuesday for Hanuman Ji and Wednesday for Ganesh Ji.
   - Thursday is for Lord Vishnu and Brihaspati (and Sai Baba for many devotees).
   - Friday is for Maa Lakshmi, Santoshi Maa and Durga Maa, Saturday for Shani Dev and Hanuman Ji, and Sunday for Surya Dev.

   Customs vary a little by region and family.
2. **What are some good morning Wednesday god images?**
   Wednesday is Ganesh Ji's day, so the best Wednesday images show Ganesha with modak, his mouse, durva grass or a lotus. You'll find 12 of them in the Wednesday section, each with a Hindi or English blessing.
3. **Which god images are best for Thursday?**
   Lord Vishnu, Lakshmi-Narayan and Brihaspati puja images (in yellow tones) suit Thursday. Many people also share Sai Baba blessings on Thursday; our Sai Baba images are symbolic, showing his padukas and a lamp.
4. **Are these good morning god images free to download?**
   Yes. Every good morning image of God on this page is free to download and share for personal greetings. Tap Download to save the HD image.
5. **Can I send these on WhatsApp or set them as a Status?**
   Yes. Tap Share under any image to open WhatsApp on your phone. Square images fit a DP, and the tall images marked "9:16 · Status" fill the whole screen.
6. **Do you have good morning god images with quotes in English?**
   Yes. Every day's section has English images, and there are 15 more English god quotes in the quotes section that you can copy.
7. **What is the most beautiful good morning message?**
   A short, sincere line works best, like "May God fill your home with love and joy" or "भगवान का आशीर्वाद आपके परिवार पर सदा बना रहे". Pick one from the quotes section and send it with an image of the day's deity.

### Related posts
Published only:
- Shiv (B01)
- Radha Krishna (B02)
- Sai Baba (B03)
- Hanuman (B04)
- Blessings (B07)
- Sunday (B08)
- Saturday (B09)
- Wednesday (B10)
- Hindi pillar (B13)

---

## 8. Hero and images summary

- **Hero:** 1200×630, a collage of the text-free art of #25 (Ganesh), #73 (Surya) and #49 (Lakshmi). No text.
- **108 images.** 1:1 = 1080×1080, 9:16 = 1080×1920. JPG q 90, IPTC AI tag.

---

## 9. Policy checklist for THIS page

- [ ] 108 images = the count in the title, seoTitle, subhead and intro. All are unique site-wide, and none reuses the Shiv page's art (hash check + a visual check of the Monday set against the Shiv page).
- [ ] **For every image:** the deity in the art = the deity in the `title`, alt text, filename and section. Do a manual pass over all 108.
- [ ] The iconography checklist passes. No scary, angry or comic forms. Shani Dev is calm.
- [ ] Sai Baba appears **only** symbolically (no face). No real person's likeness anywhere.
- [ ] Hindu-only content. No other faiths' symbols.
- [ ] Every `quote` is unique and matches its image exactly. The Hindi was proofread. The Hanuman Chalisa line (#22) is exact.
- [ ] The "Today" box works without JS (static chips) and with JS (today's day highlighted). No layout shift (CLS) when JS runs.
- [ ] Ads ≤ 3. FAQ schema = visible FAQ.
- [ ] "for WhatsApp" appears once in the how-to section, not in every heading.

---

## 10. Refresh plan

- **Monthly:** add 2–4 images to the days whose Search Console queries grow (Friday and Tuesday have the biggest volumes).
- **Festivals:** before Navratri, Diwali, Janmashtami, Ram Navami and Ganesh Chaturthi, add 4 images to the matching section.
- **After 6 months:** run SERP checks for the big day keywords (Friday 12.1K, Tuesday/Saturday/Sunday 9.9K, KD 28). Create separate day posts only if a SERP shows dedicated pages winning. This hub keeps its 12-image section for that day and links to the new post.
