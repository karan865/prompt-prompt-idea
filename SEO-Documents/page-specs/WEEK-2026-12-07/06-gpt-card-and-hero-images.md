# ChatGPT image prompts: home page card images + 2 naye hero

## Dikkat kya thi (aur code me kya theek hua)

Home page aur listing ke cards **4:5 (khade)** hain, par unme post ki **hero image (1200×630, chaudi, 3 photo wali)** lagti thi. Card us chaudi image ka sirf beech wala tukda dikhata tha aur use bada kar deta tha. Isliye image phati dikhti thi, aur kinaron pe dusri photo ki safed ya rangeen patti aati thi.

**Code me ho gaya:** har post me ab ek alag `card:` image lag sakti hai, aur card wahi dikhayega.
- Card image na ho to card purani hero dikhayega, isliye kuch nahi tootega.
- Post ke andar ka bada hero aur share image waise hi rahenge.

Isliye banana hai:
- **9 card images** (khadi, 4:5): 7 live posts + 2 nayi posts.
- **2 hero images** (chaudi): aesthetic aur passport posts ke liye.

---

## ChatGPT settings

- ChatGPT me image banao (GPT image).
- **Card:** har prompt ke andar "tall portrait image, 2:3" likha hai, isse **1024×1536** milega. Antigravity crop karke 1080×1350 (4:5) karega.
- **Hero:** prompt me "wide landscape image, 3:2" likha hai, isse **1536×1024** milega. Antigravity crop karke 1200×630 karega.
- Har prompt me **subject frame ke beech me** rakhne ko kaha hai, taaki crop me kuch na kate.
- Har prompt 2–3 baar chala sakte ho, best ek rakhna.
- ⚠️ **Har image ke liye NAYI chat kholo** (New chat). Ek hi chat me ChatGPT pichhli image ko "edit" karta rehta hai, isliye baar-baar wahi purani image banti hai. Nayi chat na kholni ho to prompt ke **shuru me** ye line jod do:
  `New image from scratch. Do not reuse, edit or reference any earlier image in this chat.`
- **Ek message me ek hi prompt bhejo**, saare 11 ek saath mat bhejo.
- **Download** karke yahan rakho, bilkul is naam se:
  ```
  d:\1_programmins\6. MrMatch-SEO\Bulk-generated-images\gpt-cards\
  ```

**Reject karo agar:** image me koi likha hua text, letter, logo ya watermark ho; ungliyan galat hon; koi kam umar ka lage; ya devi-devta ki image me kuch anuchit ho (galat haath, tooti shakal).

---

## A. Card images: 7 live posts

Har card image us post me sach me maujood ek scene se li gayi hai, taaki click karke user ko wahi mile jo card pe dikha.

### 1. Men prompts
**Save as:** `ai-photo-prompts-for-men-card.png`
```text
Create a tall portrait image (2:3). A realistic festive portrait of a handsome Indian man in his early 30s with neatly styled black hair and a short groomed beard, wearing a deep green kurta with a cream Nehru jacket, standing on old stone steps lit by rows of small clay diyas at dusk. Warm golden diya glow on his face, soft bokeh of lights behind him, confident relaxed smile, looking at the camera. Shot like a professional 85mm portrait, rich warm colours, natural skin texture, sharp eyes. Keep him centred with space above his head. No text, no letters, no logos, no watermark.
```

### 2. Couple prompts
**Save as:** `couple-photo-prompts-card.png`
```text
Create a tall portrait image (2:3). A realistic traditional Indian wedding portrait of a good-looking couple in their late 20s standing together under a decorated wedding mandap with marigold garlands and soft warm fairy lights. The bride wears a red silk saree with gold border and simple gold jewellery, the groom wears an ivory sherwani with a maroon stole. Both smiling gently at the camera, standing close but formal. Warm golden light, shallow depth of field, rich reds and golds, natural skin texture. Keep the couple centred. No text, no letters, no logos, no watermark.
```

### 3. Saree prompts
**Save as:** `saree-ai-photo-prompts-card.png`
```text
Create a tall portrait image (2:3). A realistic portrait of a graceful Indian woman in her late 20s wearing a rich magenta Kanjeevaram silk saree with a wide gold zari border, gold temple jewellery and jasmine flowers in her braided hair, standing in a long carved stone temple corridor with pillars fading into the distance. Soft morning light falling through the pillars onto her, calm elegant smile, looking at the camera. 85mm portrait look, deep magenta and warm stone tones, natural skin texture, sharp detail on the silk. Keep her centred with space above her head. No text, no letters, no logos, no watermark.
```

### 4. Shiv good morning images
**Save as:** `shiv-good-morning-images-card.png`
```text
Create a tall portrait image (2:3). A devotional digital painting of Lord Shiva meditating in lotus position on a rock on snowy Mount Kailash at sunrise, eyes peacefully closed, a crescent moon in his matted hair, the river Ganga flowing gently from his locks, a serpent around his neck, rudraksha malas, his trishul with a damru standing beside him. Soft golden-pink sunrise sky, glowing peaks, gentle mist. Calm, divine and respectful mood, rich detail, correct anatomy with two arms. Keep him centred. No text, no letters, no logos, no watermark.
```

### 5. Good morning god images
**Save as:** `good-morning-god-images-card.png`
```text
Create a tall portrait image (2:3). A devotional digital painting of Lord Ganesha seated on a large pink lotus, wearing a golden crown and yellow silk dhoti, holding a modak in one hand and blessing with another, a plate of modaks in front of him and his small mouse companion beside the lotus. Two lit brass diyas, soft morning sunlight and gentle golden glow behind him. Warm saffron, yellow and pink palette, rich detail, calm and auspicious mood, correct and respectful depiction. Keep him centred. No text, no letters, no logos, no watermark.
```

### 6. Sunday good morning images
**Save as:** `sunday-good-morning-images-with-quotes-card.png`
```text
Create a tall portrait image (2:3). A cosy Sunday morning still-life by a sunny window: a steaming clay kulhad of masala chai and a plate of golden aloo parathas with a small bowl of curd on a wooden table, a ginger cat sleeping on the window sill, potted marigolds and soft morning sunlight streaming in through the window bars. Warm, golden, peaceful mood, soft focus background, realistic photographic style. Keep the chai and parathas in the centre. No text, no letters, no logos, no watermark.
```

### 7. Good night images in Bengali
**Save as:** `good-night-images-in-bengali-card.png`
```text
Create a tall portrait image (2:3). A calm Bengal village night scene: a full moon glowing over a still pond covered with pink shapla water lilies, its reflection shimmering on the water, coconut palms and a small thatched hut silhouetted at the edge, a lit clay pradip on the pond steps in the foreground, fireflies softly glowing. Deep blue night sky with soft stars, silver moonlight and warm lamp glow, peaceful dreamy digital painting. Keep the moon and pond in the centre. No text, no letters, no logos, no watermark.
```

---

## B. Nayi 2 posts: card + hero

### 8. Aesthetic: card
**Save as:** `aesthetic-photo-prompts-card.png`
```text
Create a tall portrait image (2:3). A dreamy aesthetic film photograph of a beautiful Indian woman in her late 20s with long glossy dark hair, walking slowly through a tall golden wheat field at golden hour and looking back over her shoulder with a soft relaxed smile. Cream linen shirt with rolled sleeves. The low sun behind her gives warm rim light on her hair and a gentle lens flare. 35mm film look, soft grain, shallow depth of field, faded warm cream and gold tones, natural skin texture. Keep her centred with space above her head. No text, no letters, no logos, no watermark.
```

### 9. Aesthetic: hero (chaudi)
**Save as:** `aesthetic-photo-prompts-hero.png`
```text
Create a wide landscape image (3:2). A stunning aesthetic film photograph of a graceful Indian woman in her early 30s sitting on the old stone steps of a lotus pond early in the morning, wearing a simple off-white handloom cotton saree with a thin pink border and small gold jhumkas, her long braid over one shoulder, gently smiling as she looks across the water. Pink lotus flowers and round green pads fill the foreground, soft morning mist and warm sunlight glowing behind her, a quiet temple-town feel. Pastel pink, cream and soft gold palette, 35mm film grain, shallow depth of field, natural skin texture. Place her slightly left of centre, with her whole head well inside the frame and calm space around her. No text, no letters, no logos, no watermark.
```

### 10. Passport: card
**Save as:** `passport-size-photo-prompt-card.png`
```text
Create a tall portrait image (2:3). A clean, realistic passport-style portrait of a pleasant-looking Indian woman in her late 20s with long straight black hair tied neatly behind her shoulders, small gold studs, wearing a solid mustard yellow kurti with a neatly pinned maroon dupatta over both shoulders. Plain flat light blue background, head and shoulders, face centred and straight, eyes to the camera, neutral expression with lips closed. Soft even studio light, no shadows, sharp focus, natural skin texture. Leave generous plain background above her head and around her. Not a document: no border, no frame, no stamp, no numbers, no text, no letters, no logos, no watermark.
```

### 11. Passport: hero (chaudi, before/after)
**Save as:** `passport-size-photo-prompt-hero.png`
```text
Create a wide landscape image (3:2) split into two equal side-by-side photos with a thin light-grey gap between them, showing the same Indian man in his late 20s with short neat black hair and light stubble. Left photo: an ordinary casual selfie taken at arm's length in a home room, slightly tilted head, warm yellowish indoor light, a bed and shelf softly visible behind him, wearing a navy collared shirt. Right photo: the same man, same face and same navy shirt, now as a clean passport-style photo on a plain pure white background, head straight and centred, neutral expression with mouth closed, soft even light, sharp focus. Realistic, natural skin texture, his face clearly the same person in both. Not a document: no border, no frame, no stamp, no numbers, no labels, no arrows, no text, no letters, no logos, no watermark.
```

---

## C. Sab download hone ke baad, Antigravity ko ye prompt do

```text
Repo d:\1_programmins\6. MrMatch-SEO, branch posts/week-2026-12-07.

Context: post cards (home page "Trending This Week", hubs, related posts) are 4:5, but they used the 1200x630 hero triptych, so they looked cropped and pixelated. The schema now has an optional `card: { src, alt }` field (src/content.config.ts). PostCard.astro uses card first and falls back to hero. check-content.mjs validates the card alt and hashes the card image.

I generated new images with ChatGPT. They are in Bulk-generated-images/gpt-cards/:
- <slug>-card.png for: ai-photo-prompts-for-men, couple-photo-prompts, saree-ai-photo-prompts, shiv-good-morning-images, good-morning-god-images, sunday-good-morning-images-with-quotes, good-night-images-in-bengali, aesthetic-photo-prompts, passport-size-photo-prompt
- aesthetic-photo-prompts-hero.png and passport-size-photo-prompt-hero.png
The prompts are in SEO-Documents/page-specs/WEEK-2026-12-07/06-gpt-card-and-hero-images.md.

Do this:
1. Look at every image. Reject any with readable text, letters, logos, watermarks, wrong fingers, anyone who looks under 25, a disrespectful or broken depiction of a deity, or anything that looks like an ID document (passport images). List rejects with the reason and do not place them.
2. Cards: crop each to 4:5 with sharp (attention/centre crop, keeping the whole head or the main subject), resize to 1080x1350, and save as JPG q90 to src/content/posts/<slug>/<slug>-card.jpg.
3. In each post's index.mdx, add this right after the hero block:
   card:
     src: "./<slug>-card.jpg"
     alt: "<8–25 words describing what is visible; unique; different from the hero alt>"
4. Heroes for the two new posts: crop to 1200x630, keeping the whole head inside the frame. For the passport hero, keep both halves fully visible: scale it to 1200 wide, then crop the height, never cut a side off. Save over aesthetic-prompt-hero.jpg and passport-photo-prompt-hero.jpg. Update both hero alts to match the new images. The old triptych hero files are replaced, so nothing else changes.
5. In "How We Made These Examples" of both new posts, add one sentence: "The header and card images were made with ChatGPT." Keep the rest of the paragraph true.
6. Run node scripts/tag-ai-images.mjs on every new or changed JPG.
7. Run a dHash check of the new images against all site images.
8. Run node scripts/check-content.mjs and INCLUDE_DRAFTS=true npm run build. Open the home page on localhost and confirm the Trending cards now show the new 4:5 images sharply.
9. The 7 live posts change only by a new card image. Add one CHANGELOG row ("card images for post listings") for when this is deployed. Don't deploy, push or change draft status.
10. Commit with message ending:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

Report in Hinglish: what was placed, the reject list, and the QA results.
```
