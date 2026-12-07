# Passport post: saari images Google Flow me banane ki file

**Post:** http://localhost:4321/passport-size-photo-prompt/
**Kul images:** 20 cards + 3 "before" photos = 23 final images, 3 batches me.
**Is file ne `01-flow-image-prompts.md` ka passport wala hissa replace kar diya hai.** Passport ke liye sirf yahi file use karo.

---

## 0. Setup (ek baar)

**Folder** (Windows me bana lo):
```
d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\
d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\
```

**Google Flow settings:**

| Setting | Kya lagana hai |
|---|---|
| Mode | Image (video nahi) |
| Model | Nano Banana. Jo naam dikhe wo `MODELS.txt` me likh lena |
| Aspect ratio, cards #1–#15, #17 | **Portrait 3:4**. 3:4 na mile to **9:16** |
| Aspect ratio, card #16 | **Square 1:1** |
| Aspect ratio, befores aur afters (#18–#20) | **Portrait 3:4** (ya 9:16) |
| Outputs per prompt | Batch ke hisaab se: Batch 1 aur 2 me **x2**, Batch 3 me **x4** |

> Final size 4:5 (1080×1350) hai, par Flow me 4:5 option nahi hota. Isliye portrait me banao, Antigravity crop kar dega. Bas dhyan rakho ki **sir ke upar aur kandhon ke neeche thodi khaali jagah ho**, taaki crop me sir na kate.

**Batches** (Flow ek baar me max 24 images banata hai):

| Batch | Kya | Prompts × outputs | Images |
|---|---|---|---|
| 1 | Cards #1–#12 | 12 × 2 | 24 |
| 2 | Cards #13–#17 + 3 befores | 8 × 2 | 16 |
| 3 | Afters #18–#20 (before upload karke) | 3 × 4 | 12 |

Har prompt ki 2 (ya 4) images me se **sabse sundar aur sahi wali ek** rakho, baaki chhod do.

**Export aur naam:** Flow se download karo, phir file ka naam bilkul waisa rakho jaisa har prompt ke upar "Save as" me likha hai. PNG ya JPG, dono chalega.

---

## 1. Har image ki checklist (reject karo agar…)

- Chehra plastic ya wax jaisa ho, ya beauty-filter wala dikhe. Sundar chahiye, par **asli photo jaisa**: skin pe halka texture dikhe.
- Background plain na ho: pattern, cheezein ya deewar pe parchhai. (#18 ka *before* chhod ke, usme parchhai chahiye.)
- Sir tedha ho, aankhen band ya aadhi, ya chehra center me na ho. (#19 ka *before* chhod ke, usme sir tedha chahiye.)
- **Koi text, number, logo, stamp, border ya frame ho, ya image ID card ya passport page jaisi lage.**
- Ek se zyada log, ya haath frame me aa jaye.
- Kapde ya background card ke prompt se alag ho (galat colour ka shirt, galat background).
- Insaan 25 saal se kam ka lage, ya kisi celebrity jaisa lage.

---

## 2. Batch 1: cards #1–#12 (bina reference, outputs x2)

Ye sab **sirf text se** banenge, koi photo upload nahi karni. Har card me alag insaan hai, taaki page pe variety rahe.

### 01. Plain White Background, Your Own Clothes
- **Save as:** `01-white-background-own-clothes.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Passport-style photo of a handsome fictional Indian man in his late 20s, warm medium-brown skin, short neat black hair, light well-groomed stubble, bright clear eyes, healthy clear skin with natural texture. He wears his own casual olive green crew-neck t-shirt. Plain pure white background, head and top of the shoulders, face centred, looking straight at the camera, neutral expression with mouth closed. Even soft front light, no shadows on the face or behind him. Real camera photo, sharp focus, natural colours, photogenic but not retouched. Leave a little space above the head and below the shoulders. No text, no logos, no border, no frame, only one person.
```

### 02. Navy Shirt on a White Background
- **Save as:** `02-navy-shirt-white-background.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi · (hero image me jayegi)
```text
Passport-size photo of a good-looking fictional Indian man in his early 30s, wheatish skin, neatly side-parted black hair, clean-shaven, strong jawline, friendly calm eyes, clear healthy skin with natural texture. Plain navy blue collared shirt, collar neat. Clean pure white background, head and shoulders, straight-on, eyes looking into the lens, relaxed neutral face, lips closed. Soft even studio light from the front, no shadow on the wall, crisp clean edges around the hair. Realistic high-quality camera photo, attractive and well-groomed but natural, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 03. Turban or Headscarf Kept as It Is
- **Save as:** `03-turban-headscarf-kept.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Passport-style photo of a handsome fictional Sikh man in his early 30s, medium-brown skin, a neatly tied navy blue turban, full well-groomed black beard, kind confident eyes, healthy skin with natural texture. Plain charcoal grey collared shirt. Plain white background, head and shoulders, straight-on, full face clearly visible from chin to forehead, neutral expression, mouth closed. Even front light, no shadows across the face or on the background. Respectful, dignified, realistic camera photo, sharp detail on the turban folds and beard. Leave space above the turban. No text, no logos, no border, no frame, only one person.
```

### 04. White Background with a Slight Smile (ID Card)
- **Save as:** `04-white-background-slight-smile-id.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Clean ID-card photo of a beautiful fictional South Indian woman in her late 20s, rich deep-brown skin, long soft wavy black hair falling behind her shoulders, expressive dark eyes, glowing healthy skin with natural texture, small gold studs. Plain light blue collared shirt. Pure white background, head and shoulders, face centred, a small natural closed-mouth smile, eyes to the camera. Soft even light, sharp detail on the eyes and hair. Realistic camera photo, elegant and fresh, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 05. Light Blue Background, White Formal Shirt
- **Save as:** `05-light-blue-background-white-shirt.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Passport-size photo of a handsome fictional South Indian man in his late 20s, dusky brown skin, short wavy black hair neatly styled, clean-shaven, bright clear eyes, healthy skin with natural texture. Plain white formal shirt with the collar neatly in place. Flat, pale sky-blue background, head and shoulders, face centred and straight, neutral expression, mouth closed. Soft even light with no shadow on the background. Realistic camera photo, sharp and clean, well-groomed and photogenic but natural. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 06. Light Blue Background with a Dupatta
- **Save as:** `06-light-blue-background-dupatta.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi · (hero image me jayegi)
```text
Passport-style photo of a beautiful fictional North Indian woman in her late 20s, warm wheatish skin, long straight black hair neatly behind her shoulders and away from her eyes, graceful features, clear healthy skin with natural texture, small gold stud earrings. A simple solid mustard yellow kurti with a neatly pinned deep maroon dupatta over both shoulders. Plain light blue background, face centred and fully visible, neutral expression, mouth closed. Even front light, no shadow on the background. Realistic camera photo, elegant and fresh, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 07. Blue Background Photo from a Selfie
- **Save as:** `07-blue-background-from-selfie.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Formal ID photo of a pretty fictional woman from Northeast India in her late 20s, light warm skin, glossy straight black hair in a neat chin-length bob, bright eyes, clear healthy skin with natural texture. She wears her own casual navy and white striped top. Even pale blue background, head level, framed from mid-chest up with her face in the centre, neutral expression, mouth closed, soft frontal light, no harsh shadows. Realistic camera photo, fresh and natural, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, no phone visible, only one person.
```

### 08. Black Suit with a Tie
- **Save as:** `08-black-suit-tie.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi · (hero image me jayegi)
```text
Passport-style photo of a handsome fictional Indian man in his early 30s, light-medium skin, short neatly combed black hair, clean-shaven, sharp confident eyes, clear healthy skin with natural texture. Black formal suit, crisp white shirt and a plain dark tie, sharp fabric detail. Pure white background, head and upper shoulders, face centred, looking straight into the camera, neutral expression with mouth closed. Soft even studio light. Realistic high-quality camera photo, smart and professional, not airbrushed. Leave space above the head. No text, no logos, no tie pattern, no border, no frame, only one person.
```

### 09. Navy Blazer, No Tie
- **Save as:** `09-navy-blazer-no-tie.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
ID photo of a handsome fictional Indian man in his mid 30s, medium-brown skin, short black hair with a neat side part, a short well-trimmed beard, warm calm eyes, healthy skin with natural texture. A well-fitted navy blue blazer over a light blue open-collar shirt, no tie. Plain off-white background, head and shoulders, face square to the camera, calm neutral expression, lips closed. Even soft light from the front, clean edges around the hair and shoulders. Realistic camera photo, polished and confident, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 10. Women's Blazer over a Plain Top
- **Save as:** `10-womens-blazer-plain-top.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Passport-style photo of a beautiful fictional Indian woman in her early 30s, medium warm skin, smooth shoulder-length black hair kept clear of her eyes, confident elegant features, clear healthy skin with natural texture, small stud earrings. A charcoal grey women's blazer over a plain round-neck ivory top. Clean white background, head and shoulders, face centred, neutral expression, mouth closed. Soft even light, true skin tone. Realistic camera photo, professional and graceful, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 11. Grey Suit Jacket with an Open Collar
- **Save as:** `11-grey-suit-open-collar.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
ID photo of a good-looking fictional man from Northeast India in his late 20s, light warm skin, neat short black hair, clean-shaven, friendly eyes, clear healthy skin with natural texture. A light grey suit jacket over a white shirt with an open collar. Very light grey plain background, classic ID framing from mid-chest up, face centred and level, relaxed neutral face, mouth closed. Diffused front light, no shadows on the background. Realistic camera photo, crisp, natural and stylish, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 12. Simple Kurti on White
- **Save as:** `12-simple-kurti-white-background.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Neat passport size photo of a beautiful fictional Indian woman in her late 20s, dusky brown skin, long thick black hair placed behind her shoulders, large expressive eyes, glowing healthy skin with natural texture, small studs only. A plain maroon cotton kurti with a round neck. Clean white background, head and shoulders, face centred and fully visible, neutral expression with lips closed. Soft even light. Realistic camera photo, simple and graceful, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

---

## 3. Batch 2: cards #13–#17 + 3 befores (bina reference, outputs x2)

### 13. Cotton Saree for an Office ID
- **Save as:** `13-cotton-saree-office-id.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Office ID photo of a beautiful fictional Indian woman in her early 30s, medium-brown skin, black hair in a neat low bun, a small red bindi, graceful features, clear healthy skin with natural texture. A simple deep blue cotton saree with a thin contrast border, the pallu neatly pinned on her left shoulder. Plain white background, head and shoulders, face centred, neutral expression, mouth closed. Even soft light. Realistic camera photo, elegant and dignified, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 14. Teal Shirt with Hair Tied Back
- **Save as:** `14-teal-shirt-hair-tied-back.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Formal passport-style photo of a pretty fictional Indian woman in her late 20s, wheatish skin, black hair neatly tied back so both ears and the outline of her face show clearly, bright eyes, clear healthy skin with natural texture. A plain teal collared shirt. Pure white background, face centred and straight, neutral expression, lips closed. Even front light with no shadows, true colours. Realistic camera photo, fresh and confident, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 15. Resume Photo with a Soft Smile
- **Save as:** `15-resume-photo-soft-smile.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Professional resume photo of a beautiful fictional Indian woman around 30, warm medium skin, soft shoulder-length black hair with gentle waves, kind confident eyes, glowing healthy skin with natural texture. A neatly pressed navy formal blouse. Soft light grey background, head and shoulders, body slightly turned with her face to the camera, a warm closed-mouth smile. Soft studio light with a gentle fall-off, sharp eyes. Realistic camera photo, approachable and polished, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### 16. Square Photo for an Online Form
- **Save as:** `16-square-photo-online-form.png`
- **Aspect:** **Square 1:1** · **Upload:** kuch nahi
```text
Square photo for an online form of a handsome fictional Indian man in his late 20s, rich deep-brown skin, short neat curly black hair, clean-shaven, bright friendly eyes, clear healthy skin with natural texture. He wears his own plain maroon polo shirt. Plain white background, head and shoulders centred with a little space above the head, eyes level and looking at the camera, neutral expression, mouth closed. Even, bright light, sharp focus throughout. Realistic camera photo, well-groomed and natural, not airbrushed. No text, no logos, no border, no frame, only one person.
```

### 17. Kurta and Nehru Jacket on Light Grey
- **Save as:** `17-kurta-nehru-jacket-light-grey.png`
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
Formal profile photo of a handsome fictional Indian man in his early 30s, wheatish skin, neatly styled black hair, a short well-groomed beard, warm eyes, healthy skin with natural texture. A cream kurta with a dark brown Nehru jacket. Plain light grey background, head and shoulders, face centred, calm expression with a slight closed-mouth smile. Soft even studio light, clean edges, true skin tone. Realistic camera photo, graceful and confident, not airbrushed. Leave space above the head. No text, no logos, no border, no frame, only one person.
```

### B1. Before photo for #18 (shadow wala)
- **Save as:** `passport-before-shadow.png` → folder **`flow-output/stand-ins/`**
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
An ordinary phone photo of a beautiful fictional South Indian woman in her early 30s, deep-brown skin, curly shoulder-length black hair, warm eyes, natural skin texture, wearing a plain olive green cotton top. She stands very close to a plain white wall, chest-up, looking at the camera with a neutral face. A single lamp from the front-left throws a clear dark shadow of her head onto the wall just behind her, and the light is slightly uneven. Realistic everyday photo, not professional. No text, no logos, no border, only one person.
```

### B2. Before photo for #19 (tedha sir)
- **Save as:** `passport-before-tilt.png` → folder **`flow-output/stand-ins/`**
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
An ordinary selfie-style photo of a handsome fictional Indian man in his late 20s, medium-brown skin, short neat black hair, light stubble, natural skin texture, wearing a plain dark blue t-shirt, against a plain light grey wall. His head is tilted about 10 degrees to one side and his shoulders are slightly uneven, looking at the camera with a neutral face. Chest-up framing, realistic everyday phone photo. No phone visible, no text, no logos, no border, only one person.
```

### B3. Before photo for #20 (peeli light)
- **Save as:** `passport-before-yellow.png` → folder **`flow-output/stand-ins/`**
- **Aspect:** Portrait 3:4 · **Upload:** kuch nahi
```text
An ordinary phone photo taken indoors at night of a pretty fictional woman from Northeast India in her late 20s, light warm skin, straight black chin-length bob, natural skin texture, wearing a plain maroon crew-neck top. A single warm yellow ceiling bulb gives a strong yellow-orange colour cast over everything and a harsh shadow on one side of her face. Plain wall behind her, chest-up, looking at the camera with a neutral face. Realistic everyday photo. No text, no logos, no border, only one person.
```

---

## 4. Batch 3: afters #18–#20 (REFERENCE ke saath, outputs x4)

Yahan reference image chahiye. Batch 2 me jo before photo bani, **wahi upload karo** (Flow me image add / ingredient button se), phir prompt paste karo. Ye prompts wahi hain jo page pe chhapte hain, **inme ek shabd mat badalna**.

Check: after me chehra, baal aur kapde before jaise hi hone chahiye. Sirf problem theek honi chahiye.

### 18. Remove the Shadow Behind My Head
- **Upload (reference):** `flow-output/stand-ins/passport-before-shadow.png`
- **Save as:** `18-remove-shadow-behind-head.png`
- **Aspect:** Portrait 3:4
```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Fix only the light in my photo: remove the dark shadow behind my head and make the background an even plain white from edge to edge. Keep my pose, clothes, framing and expression the same. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 19. Straighten a Tilted Head
- **Upload (reference):** `flow-output/stand-ins/passport-before-tilt.png`
- **Save as:** `19-straighten-tilted-head.png`
- **Aspect:** Portrait 3:4
```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. My head is slightly tilted in this photo. Straighten it so my eyes are level and my face looks straight at the camera, and keep my face centred in the frame. Do not change my clothes, background or expression. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 20. Correct Yellow Indoor Light
- **Upload (reference):** `flow-output/stand-ins/passport-before-yellow.png`
- **Save as:** `20-correct-yellow-indoor-light.png`
- **Aspect:** Portrait 3:4
```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. This photo was taken under a yellow room bulb. Correct the colour to natural daylight, soften the harsh shadow on one side of my face, and keep the background plain and even. My clothes, pose and framing stay unchanged. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

---

## 5. Sab banne ke baad

**1. Folder aisa dikhna chahiye:**
```
flow-output/passport-size-photo-prompt/
  01-white-background-own-clothes.png … 20-correct-yellow-indoor-light.png   (20 files)
flow-output/stand-ins/
  passport-before-shadow.png, passport-before-tilt.png, passport-before-yellow.png
flow-output/MODELS.txt   ← ek line likho, jaise:  passport 01-20 + befores: Google Flow / Nano Banana
```

**2. Antigravity me Prompt B chalao** (`02-antigravity-prompts.md`), aur uske **upar ye extra note bhi paste karo:**

```text
EXTRA NOTE FOR THE PASSPORT POST (read before Prompt B):
- Cards #1–#17 were generated in Google Flow from text only, with NO uploaded photo, to get a different good-looking fictional adult on every card. So for #1–#17, skip the "face matches stand-in" check and instead check that the image matches the card's outfit, background, framing and expression.
- Only #18–#20 were made from an uploaded "before" photo. Those befores are in flow-output/stand-ins/passport-before-*.png. Use them as the left side of the before/after composites, and check that face, hair and clothes match between before and after.
- Flow exports are portrait 3:4 or 9:16, not 4:5. Crop to 1080x1350 keeping the whole head and the shoulders; #16 is 1080x1080.
- Because #1–#17 had no starting photo, rewrite the "How We Made These Examples" section of src/content/posts/passport-size-photo-prompt/index.mdx so it is true:
  - Samples #1–#17 were generated from the prompt text with Google Flow (use the model name from MODELS.txt), showing fictional AI-generated adults, without an uploaded photo.
  - #18–#20 started from a fictional "before" photo, which was then edited with the exact prompt shown.
  - Remove the sentence "Sample images are pending placement…".
  - Keep the lines saying these are not passport photos and that nobody should use an AI photo for a passport or visa.
  - Add this sentence just before the "Photo Looks Wrong? Fixes That Work" table: "Our samples #1–#17 were made without an uploaded photo, so check your own result carefully against your real face."
- Also update the aiNote in the frontmatter if it says the samples started from an uploaded photo.
```

**3. Agar koi image reject ho:** Antigravity reject list dega. Sirf wahi prompts Flow me dobara chalao, same naam se save karo, aur Prompt B dobara chalao.
