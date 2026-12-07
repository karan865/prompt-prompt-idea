# Google Flow Image Generation Sheet — Passport Size Photo Prompts (`/passport-size-photo-prompt/`)

**Preview URL:** `http://localhost:4321/passport-size-photo-prompt/`
**Total Images to Generate in Flow:** **28** (`8` Reference / Before Stand-ins + `20` Card Results). Hero collage (`1200x630`) script khud bana degi (#2, #6, #8 se).

---

## 1. Google Flow Settings & Folders (Shuru karne se pehle padho)

1. **Size / Aspect Ratio Setting (Google Flow me):**
   - **Cards #1–#15, #17, #18–#20 (raw), aur S1–S8:** Flow me **`4:5` (Portrait)** lagao. Agar Flow me sirf **`3:4`** aur **`9:16`** dikhen, to **`3:4` (Portrait)** select karo (Prompt B center-crop karke exact **`1080 × 1350 px`** JPG bana dega).
   - **Sirf Card #16 (`square-photo-online-form`):** Flow me **`1:1` (Square)** lagao (final **`1080 × 1080 px`** JPG banega).
   - **Cards #18–#20 (`fix` section):** Inke liye bhi Flow me **`4:5` / `3:4` (Portrait)** hi generate karna hai — `make-before-after.mjs` script baad me before + after jod kar **`1080 × 1080`** composite banayegi.
2. **Save Folders:**
   - Stand-ins / Before photos save path: `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\`
   - 20 Passport cards save path: `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\`
3. **Models Log (`MODELS.txt`):** Kaunsi image kis model se bani (e.g. Nano Banana / Gemini / Imagen), wo `d:\1_programmins\6. MrMatch-SEO\flow-output\MODELS.txt` me note kar lena.
4. **Prompt copy rule:** Har box me sirf pure prompt diya hai — image ka naam box ke turant upar likha hai taaki Flow image ke upar naam text na chhaap de. Box ka text **bina badle** paste karo.

---

## 2. Reference Images (Kaunsa Photo Kab Upload Karna Hai)

### A. Jo pehle se folder me hain (DOBARA MAT BANAO — sidha upload karo)
| Ref Name | Exact File Path (Windows) | Kin Cards me Upload Hogi |
|---|---|---|
| **M1 (`men-m1.jpg`)** | `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m1.jpg` | **#1**, **#9**, aur **S6 (`passport-before-tilt`)** |
| **M2 (`men-m2.jpg`)** | `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m2.jpg` | **#2**, **#11** |
| **M3 (`men-m3.jpg`)** | `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m3.jpg` | **#5**, **#15** |
| **M4 (`men-m4.jpg`)** | `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m4.jpg` | **#8**, **#17** |

> **Important (`WhatsApp Image...` note):** `assets-src\WhatsApp Image 2026-11-29 at 12.42.48 AM.jpeg` agar real insaan ki photo hai to **use mat karna** (`05_IMAGES_AND_AI_RULES.md` §1 ke hisab se sirf fictional AI stand-ins use karte hain — upar wale `men-m1` se `men-m4` already fictional AI stand-ins hain).

### B. Pehle Ye 8 Reference Photos Flow me Banao (`flow-output\stand-ins\` me save karo)

### S1. Save as: `women-w1.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w1.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `None (sirf text se banao)`
- **Used For:** Cards #6, #13, #16
```text
A plain, front-facing chest-up photo of a fictional North Indian woman in her late 20s, long dark hair worn loose, medium skin tone, natural skin texture with no makeup look, simple plain t-shirt in muted blue. Standing against a plain light grey wall, soft even daylight from the front, neutral relaxed expression, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos, no jewellery except small studs.
```

### S2. Save as: `women-w2.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w2.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `None (sirf text se banao)`
- **Used For:** Cards #4, #12, #14 aur S5
```text
A plain, front-facing chest-up photo of a fictional South Indian woman in her early 30s, curly shoulder-length black hair, deep brown skin tone, natural skin texture, simple olive green cotton top. Standing against a plain off-white wall, soft even daylight from a window, small natural smile, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### S3. Save as: `women-w3.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w3.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `None (sirf text se banao)`
- **Used For:** Card #10 aur S7, S8
```text
A plain, front-facing chest-up photo of a fictional woman from Northeast India in her late 20s, straight black hair in a chin-length bob, light skin tone, natural skin texture, simple maroon crew-neck top. Standing against a plain beige wall, soft even daylight, calm neutral expression, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### S4. Save as: `men-m5.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\men-m5.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `None (sirf text se banao)`
- **Used For:** Card #3 (Turban)
```text
A plain, front-facing chest-up photo of a fictional Sikh man in his early 30s, neatly tied navy blue turban, full well-groomed black beard, medium-brown skin tone, plain grey t-shirt. Standing against a plain light grey wall, soft even daylight, calm friendly expression, looking straight at the camera. Respectful, natural, ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### S5. Save as: `passport-before-shadow.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-shadow.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w2.png`
- **Used For:** Card #18 + composite left
```text
Keep this woman's face, age, skin tone, hair and clothes exactly the same. Re-shoot the photo with her standing very close to a plain white wall, lit by a single lamp from the front-left, so a clear dark shadow of her head falls on the wall just behind her. Slightly uneven light, ordinary phone photo, chest-up, looking at the camera. No text.
```

### S6. Save as: `passport-before-tilt.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-tilt.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m1.jpg`
- **Used For:** Card #19 + composite left
```text
Keep this man's face, age, skin tone, hair and clothes exactly the same. Make it a casual selfie-style photo against a plain light wall where his head is tilted about 10 degrees to one side, shoulders slightly uneven, looking at the camera. Ordinary phone photo, chest-up. No text.
```

### S7. Save as: `passport-before-yellow.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-yellow.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w3.png`
- **Used For:** Card #20 + composite left
```text
Keep this woman's face, age, skin tone, hair and clothes exactly the same. Re-shoot the photo indoors at night under a single warm yellow ceiling bulb: strong yellow colour cast over everything and a harsh shadow on one side of her face. Plain wall behind her, chest-up, looking at the camera, ordinary phone photo. No text.
```

### S8. Save as: `passport-before-selfie.png`
- **Folder:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-selfie.png`
- **Google Flow Size Setting:** `4:5 Portrait (ya 3:4 Portrait) -> 1080x1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w3.png`
- **Used For:** Card #7 (Selfie -> Blue BG)
```text
Keep this woman's face, age, skin tone, hair exactly the same. Make it an ordinary arm's-length selfie inside a home room: phone held slightly below eye level, a casual striped top, a bed and a shelf softly visible behind her, normal indoor light, relaxed expression. Her arm may be partly in frame but the phone is not visible. No text, no logos.
```

---

## 3. Sabhi 20 Card Images ke Prompts (`flow-output\passport-size-photo-prompt\`)

| # | Flow File Name (Save as) | Final Website Name | Flow Size Setting | Final Output Px | Reference Image Upload |
|--:|---|---|---|---|---|
| 1 | `01-white-background-own-clothes.png` | `passport-photo-prompt-white-background-own-clothes.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m1.jpg` |
| 2 | `02-navy-shirt-white-background.png` | `passport-photo-prompt-navy-shirt-white-background.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m2.jpg` |
| 3 | `03-turban-headscarf-kept.png` | `passport-photo-prompt-turban-headscarf-kept.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\men-m5.png` |
| 4 | `04-white-background-slight-smile-id.png` | `passport-photo-prompt-white-background-slight-smile-id.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w2.png` |
| 5 | `05-light-blue-background-white-shirt.png` | `passport-photo-prompt-light-blue-background-white-shirt.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m3.jpg` |
| 6 | `06-light-blue-background-dupatta.png` | `passport-photo-prompt-light-blue-background-dupatta.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w1.png` |
| 7 | `07-blue-background-from-selfie.png` | `passport-photo-prompt-blue-background-from-selfie.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\passport-before-selfie.png` |
| 8 | `08-black-suit-tie.png` | `passport-photo-prompt-black-suit-tie.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m4.jpg` |
| 9 | `09-navy-blazer-no-tie.png` | `passport-photo-prompt-navy-blazer-no-tie.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m1.jpg` |
| 10 | `10-womens-blazer-plain-top.png` | `passport-photo-prompt-womens-blazer-plain-top.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w3.png` |
| 11 | `11-grey-suit-open-collar.png` | `passport-photo-prompt-grey-suit-open-collar.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m2.jpg` |
| 12 | `12-simple-kurti-white-background.png` | `passport-photo-prompt-simple-kurti-white-background.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w2.png` |
| 13 | `13-cotton-saree-office-id.png` | `passport-photo-prompt-cotton-saree-office-id.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w1.png` |
| 14 | `14-teal-shirt-hair-tied-back.png` | `passport-photo-prompt-teal-shirt-hair-tied-back.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `flow-output\stand-ins\women-w2.png` |
| 15 | `15-resume-photo-soft-smile.png` | `passport-photo-prompt-resume-photo-soft-smile.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m3.jpg` |
| 16 | `16-square-photo-online-form.png` | `passport-photo-prompt-square-photo-online-form.jpg` | `1:1` (Square) | `1080×1080` | `flow-output\stand-ins\women-w1.png` |
| 17 | `17-kurta-nehru-jacket-light-grey.png` | `passport-photo-prompt-kurta-nehru-jacket-light-grey.jpg` | `4:5` ya `3:4 Portrait` | `1080×1350` | `assets-src\stand-ins\men-m4.jpg` |
| 18 | `18-remove-shadow-behind-head.png` | `passport-photo-prompt-remove-shadow-behind-head.jpg` | `4:5` ya `3:4 Portrait` (raw after) | `1080×1350` -> script makes `1080×1080` side-by-side | `flow-output\stand-ins\passport-before-shadow.png` |
| 19 | `19-straighten-tilted-head.png` | `passport-photo-prompt-straighten-tilted-head.jpg` | `4:5` ya `3:4 Portrait` (raw after) | `1080×1350` -> script makes `1080×1080` side-by-side | `flow-output\stand-ins\passport-before-tilt.png` |
| 20 | `20-correct-yellow-indoor-light.png` | `passport-photo-prompt-correct-yellow-indoor-light.jpg` | `4:5` ya `3:4 Portrait` (raw after) | `1080×1350` -> script makes `1080×1080` side-by-side | `flow-output\stand-ins\passport-before-yellow.png` |

---

### #01 — Plain White Background, Your Own Clothes
- **Image Name (Save in Flow as):** `01-white-background-own-clothes.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\01-white-background-own-clothes.png` *(final site filename: `passport-photo-prompt-white-background-own-clothes.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m1.jpg` *(Already hai (M1))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Turn my photo into a passport-style photo: plain pure white background, head and top of my shoulders, face centred and looking straight at the camera, neutral expression with mouth closed. Keep my own clothes. Even, soft front light with no shadows on my face or behind me. Sharp focus, natural colours. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #02 — Navy Shirt on a White Background
- **Image Name (Save in Flow as):** `02-navy-shirt-white-background.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\02-navy-shirt-white-background.png` *(final site filename: `passport-photo-prompt-navy-shirt-white-background.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m2.jpg` *(Already hai (M2))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make a passport-size photo of me in a plain navy blue collared shirt against a clean white background. Head and shoulders, straight-on, eyes looking into the lens, relaxed neutral face, lips closed. Soft, even studio light from the front, no shadow on the wall, crisp edges around my hair. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #03 — Turban or Headscarf Kept as It Is
- **Image Name (Save in Flow as):** `03-turban-headscarf-kept.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\03-turban-headscarf-kept.png` *(final site filename: `passport-photo-prompt-turban-headscarf-kept.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\men-m5.png` *(Step 0 S4 me banao (Sikh man))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a passport-style photo on a plain white background, keeping my turban or headscarf exactly as it is in my photo, neat and in place, with my full face visible from chin to forehead. Head and shoulders, straight-on, neutral expression, mouth closed. Even front light, no shadows across my face. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #04 — White Background with a Slight Smile (ID Card)
- **Image Name (Save in Flow as):** `04-white-background-slight-smile-id.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\04-white-background-slight-smile-id.png` *(final site filename: `passport-photo-prompt-white-background-slight-smile-id.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w2.png` *(Step 0 S2 me banao (W2))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Give me a clean ID-card photo on a pure white background: head and shoulders, face centred, a small natural closed-mouth smile, eyes to the camera. Keep my own top unless it is white; if it is, change it to a plain light blue shirt. Soft even light, sharp detail on my eyes and hair. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #05 — Light Blue Background, White Formal Shirt
- **Image Name (Save in Flow as):** `05-light-blue-background-white-shirt.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\05-light-blue-background-white-shirt.png` *(final site filename: `passport-photo-prompt-light-blue-background-white-shirt.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m3.jpg` *(Already hai (M3))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Change my photo into a passport-size photo with a flat, pale sky-blue background. Dress me in a plain white formal shirt with the collar neatly in place. Head and shoulders, face centred and straight, neutral expression, mouth closed. Soft even light with no shadow on the background, natural skin texture. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #06 — Light Blue Background with a Dupatta
- **Image Name (Save in Flow as):** `06-light-blue-background-dupatta.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\06-light-blue-background-dupatta.png` *(final site filename: `passport-photo-prompt-light-blue-background-dupatta.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w1.png` *(Step 0 S1 me banao (W1))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a passport-style photo of me on a plain light blue background, wearing a simple solid-colour kurti with a neatly pinned dupatta over both shoulders. Face centred and fully visible, hair kept as in my photo and away from my eyes, neutral expression, mouth closed. Even front light, small stud earrings only. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #07 — Blue Background Photo from a Selfie
- **Image Name (Save in Flow as):** `07-blue-background-from-selfie.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\07-blue-background-from-selfie.png` *(final site filename: `passport-photo-prompt-blue-background-from-selfie.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-selfie.png` *(Step 0 S8 me banao (W3 selfie))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Use my selfie to make a formal ID photo: replace the background with an even pale blue, straighten my head so it is level, and frame me from mid-chest up with my face in the centre. Keep my own clothes and hairstyle. Neutral expression, mouth closed, soft frontal light, no harsh shadows. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #08 — Black Suit with a Tie
- **Image Name (Save in Flow as):** `08-black-suit-tie.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\08-black-suit-tie.png` *(final site filename: `passport-photo-prompt-black-suit-tie.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m4.jpg` *(Already hai (M4))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Dress me in a black formal suit, a crisp white shirt and a plain dark tie, and place me on a pure white background. Passport framing: head and upper shoulders, face centred, looking straight into the camera, neutral expression with mouth closed. Soft even studio light, sharp fabric detail. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #09 — Navy Blazer, No Tie
- **Image Name (Save in Flow as):** `09-navy-blazer-no-tie.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\09-navy-blazer-no-tie.png` *(final site filename: `passport-photo-prompt-navy-blazer-no-tie.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m1.jpg` *(Already hai (M1))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Put me in a well-fitted navy blue blazer over a light blue open-collar shirt, no tie, on a plain off-white background. Frame my head and shoulders, face square to the camera, calm neutral expression, lips closed. Even soft light from the front, natural skin texture, clean edges around my hair and shoulders. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #10 — Women's Blazer over a Plain Top
- **Image Name (Save in Flow as):** `10-womens-blazer-plain-top.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\10-womens-blazer-plain-top.png` *(final site filename: `passport-photo-prompt-womens-blazer-plain-top.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w3.png` *(Step 0 S3 me banao (W3))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Change my outfit to a charcoal grey women's blazer over a plain round-neck ivory top, with small stud earrings, and use a clean white background. Head and shoulders, face centred, hair kept as in my photo and clear of my eyes, neutral expression, mouth closed. Soft even light, true skin tone. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #11 — Grey Suit Jacket with an Open Collar
- **Image Name (Save in Flow as):** `11-grey-suit-open-collar.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\11-grey-suit-open-collar.png` *(final site filename: `passport-photo-prompt-grey-suit-open-collar.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m2.jpg` *(Already hai (M2))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Show me in a light grey suit jacket over a white shirt with an open collar, on a very light grey background. Classic ID-photo framing from mid-chest up, face centred and level, relaxed neutral face, mouth closed. Diffused front light, no shadows on the background, crisp and natural. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #12 — Simple Kurti on White
- **Image Name (Save in Flow as):** `12-simple-kurti-white-background.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\12-simple-kurti-white-background.png` *(final site filename: `passport-photo-prompt-simple-kurti-white-background.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w2.png` *(Step 0 S2 me banao (W2))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a neat passport size photo of me in a plain maroon cotton kurti with a round neck, against a clean white background. Head and shoulders, face centred and fully visible, hair kept as in my photo and behind my shoulders, neutral expression with lips closed. Soft even light, small studs only, natural skin. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #13 — Cotton Saree for an Office ID
- **Image Name (Save in Flow as):** `13-cotton-saree-office-id.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\13-cotton-saree-office-id.png` *(final site filename: `passport-photo-prompt-cotton-saree-office-id.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w1.png` *(Step 0 S1 me banao (W1))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make an office ID photo of me wearing a simple deep blue cotton saree with a thin border, the pallu neatly pinned on my left shoulder, on a plain white background. Head and shoulders, face centred, neutral expression, mouth closed, hair kept as in my photo. Even soft light, a small bindi only if I already wear one in my photo. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #14 — Teal Shirt with Hair Tied Back
- **Image Name (Save in Flow as):** `14-teal-shirt-hair-tied-back.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\14-teal-shirt-hair-tied-back.png` *(final site filename: `passport-photo-prompt-teal-shirt-hair-tied-back.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w2.png` *(Step 0 S2 me banao (W2))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Turn my photo into a formal passport-style photo: plain teal collared shirt, hair neatly tied back so my ears and the outline of my face show, pure white background. Face centred and straight, neutral expression, lips closed. Even front light with no shadows, true colours. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #15 — Resume Photo with a Soft Smile
- **Image Name (Save in Flow as):** `15-resume-photo-soft-smile.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\15-resume-photo-soft-smile.png` *(final site filename: `passport-photo-prompt-resume-photo-soft-smile.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m3.jpg` *(Already hai (M3))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a professional resume photo of me on a soft light grey background: head and shoulders, body slightly turned with my face to the camera, a warm closed-mouth smile. Keep my own formal top, neatly pressed. Soft studio light with a gentle fall-off, sharp eyes, natural skin texture. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #16 — Square Photo for an Online Form
- **Image Name (Save in Flow as):** `16-square-photo-online-form.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\16-square-photo-online-form.png` *(final site filename: `passport-photo-prompt-square-photo-online-form.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`1:1` (Square)** -> final `1080×1080 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\women-w1.png` *(Step 0 S1 me banao (W1))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make a square photo of me for an online form: plain white background, my head and shoulders centred with a little space above my head, eyes level and looking at the camera, neutral expression, mouth closed. Keep my own clothes. Even, bright light, sharp focus throughout. Aspect ratio 1:1. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #17 — Kurta and Nehru Jacket on Light Grey
- **Image Name (Save in Flow as):** `17-kurta-nehru-jacket-light-grey.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\17-kurta-nehru-jacket-light-grey.png` *(final site filename: `passport-photo-prompt-kurta-nehru-jacket-light-grey.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> final `1080×1350 px`
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\assets-src\stand-ins\men-m4.jpg` *(Already hai (M4))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a formal photo of me for a resume or office profile, wearing a cream kurta with a dark brown Nehru jacket, on a plain light grey background. Head and shoulders, face centred, calm expression with a slight closed-mouth smile. Soft even studio light, clean edges, true skin tone. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #18 — Remove the Shadow Behind My Head
- **Image Name (Save in Flow as):** `18-remove-shadow-behind-head.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\18-remove-shadow-behind-head.png` *(final site filename: `passport-photo-prompt-remove-shadow-behind-head.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> raw after `1080×1350 px` (Prompt B isse `1080×1080` before/after composite banayega)
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-shadow.png` *(Step 0 S5 me banao (Shadow before))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Fix only the light in my photo: remove the dark shadow behind my head and make the background an even plain white from edge to edge. Keep my pose, clothes, framing and expression the same. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #19 — Straighten a Tilted Head
- **Image Name (Save in Flow as):** `19-straighten-tilted-head.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\19-straighten-tilted-head.png` *(final site filename: `passport-photo-prompt-straighten-tilted-head.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> raw after `1080×1350 px` (Prompt B isse `1080×1080` before/after composite banayega)
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-tilt.png` *(Step 0 S6 me banao (Tilt before))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. My head is slightly tilted in this photo. Straighten it so my eyes are level and my face looks straight at the camera, and keep my face centred in the frame. Do not change my clothes, background or expression. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### #20 — Correct Yellow Indoor Light
- **Image Name (Save in Flow as):** `20-correct-yellow-indoor-light.png`
- **Save Path:** `d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\20-correct-yellow-indoor-light.png` *(final site filename: `passport-photo-prompt-correct-yellow-indoor-light.jpg`)*
- **Size / Aspect Setting (Google Flow):** **`4:5` (ya `3:4 Portrait`)** -> raw after `1080×1350 px` (Prompt B isse `1080×1080` before/after composite banayega)
- **Reference Image Upload:** `d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\passport-before-yellow.png` *(Step 0 S7 me banao (Yellow bulb before))*

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. This photo was taken under a yellow room bulb. Correct the colour to natural daylight, soften the harsh shadow on one side of my face, and keep the background plain and even. My clothes, pose and framing stay unchanged. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

---

## 4. Hero Image (Flow me MAT Banao)
- **File Name:** `passport-photo-prompt-hero.jpg` (`1200 × 630 px`)
- **Kaise banegi:** Jab cards **#02**, **#06**, aur **#08** generate ho jayenge, to Prompt B `scripts/make-collage.mjs` script se teeno ko jod kar exact 1200×630 triptych hero automatic bana degi.

## 5. QA Check Har Image Save Karne Se Pehle
- Chehra upload kiye gaye stand-in jaisa hi ho; skin gori ya plastic na ho.
- Koi text, stamp, number, border ya ID-card look **bilkul na ho**.
- Sahi background colour (white / light blue / light grey) aur sahi kapde.
- Turban (#03) neat aur bina badle ho; 5 fingers, koi extra aadmi/haath nahi.
