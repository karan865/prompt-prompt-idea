# Google Flow — image prompts (is hafte ki 2 posts)

**Kaun use karega:** Kishan (Google Flow me images banane ke liye). Images banne ke baad Antigravity inhe set karega (`02-antigravity-prompts.md` ka Prompt C).

## Pehle ye niyam padh lo (2 minute)
1. **Har image ek "upload" photo se banti hai.** Ye photos fictional log hain (stand-ins), asli insaan nahi. Flow me pehle stand-in photo ko reference/ingredient ki tarah upload karo, phir prompt paste karo.
2. **Prompt jaisa hai waisa paste karo.** Ye wahi text hai jo page pe chhapega. Agar badalna pade to Antigravity ko batana, kyunki page ka text bhi badlega.
3. **Aspect:** Flow me 4:5 ho to wahi lo. Na ho to portrait (3:4 ya 9:16) lo, Antigravity crop kar dega. 1:1 wale square hi lo.
4. **Har prompt ke 2–4 version banao aur best ek rakho.** Reject karo agar:
   - chehra stand-in se alag lage, ya skin gori/plastic ho jaye;
   - haath me 5 se zyada/kam ungliyan, extra log;
   - koi likha hua text, letter, logo, brand (phone, cup, kitaab, dukaan pe);
   - umar 25 se kam lage, ya pose/kapde suggestive;
   - border, seam, pighla hua detail.
5. **Save:** PNG ya JPG, naam bilkul neeche diye jaise (`01-golden-hour-wheat-field.png`). Folders:
   ```
   d:\1_programmins\6. MrMatch-SEO\flow-output\stand-ins\
   d:\1_programmins\6. MrMatch-SEO\flow-output\aesthetic-photo-prompts\
   d:\1_programmins\6. MrMatch-SEO\flow-output\passport-size-photo-prompt\
   ```
6. **Ek list rakho:** kaunsi image kis tool/model se bani (Flow me jo model dikhe, jaise "Nano Banana"). Ek `flow-output/MODELS.txt` me likh do, jaise `aesthetic 01-48: Flow / Nano Banana`. Page pe card ka `model` isi se bharega.
7. Kisi real celebrity ya jaan-pehchaan wale ka chehra **kabhi** upload mat karna.

---

## Step 0 — Stand-ins (sabse pehle)

Already hai (`assets-src/stand-ins/`): `men-m1` … `men-m4`, `couple-a-left`, `couple-a-right`. **Inhe dobara mat banao**, wahi upload karo.

Ye 4 naye banane hain (bina kisi upload ke, sirf text se). Aspect 4:5. Save `flow-output/stand-ins/` me.

### S1. `women-w1.jpg`
```text
A plain, front-facing chest-up photo of a fictional North Indian woman in her late 20s, long dark hair worn loose, medium skin tone, natural skin texture with no makeup look, simple plain t-shirt in muted blue. Standing against a plain light grey wall, soft even daylight from the front, neutral relaxed expression, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos, no jewellery except small studs.
```

### S2. `women-w2.jpg`
```text
A plain, front-facing chest-up photo of a fictional South Indian woman in her early 30s, curly shoulder-length black hair, deep brown skin tone, natural skin texture, simple olive green cotton top. Standing against a plain off-white wall, soft even daylight from a window, small natural smile, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### S3. `women-w3.jpg`
```text
A plain, front-facing chest-up photo of a fictional woman from Northeast India in her late 20s, straight black hair in a chin-length bob, light skin tone, natural skin texture, simple maroon crew-neck top. Standing against a plain beige wall, soft even daylight, calm neutral expression, looking straight at the camera. Ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### S4. `men-m5.jpg` (passport #3 ke liye)
```text
A plain, front-facing chest-up photo of a fictional Sikh man in his early 30s, neatly tied navy blue turban, full well-groomed black beard, medium-brown skin tone, plain grey t-shirt. Standing against a plain light grey wall, soft even daylight, calm friendly expression, looking straight at the camera. Respectful, natural, ordinary phone-photo quality, sharp focus, realistic. Not a celebrity or known person. No text, no logos.
```

### Passport ke "before" photos (stand-in upload karke banao)
Ye jaan-bujh ke kharab photos hain, taaki "fix" prompts ka before/after dikhe.

**S5. `passport-before-shadow.jpg`** — upload `women-w2.jpg`
```text
Keep this woman's face, age, skin tone, hair and clothes exactly the same. Re-shoot the photo with her standing very close to a plain white wall, lit by a single lamp from the front-left, so a clear dark shadow of her head falls on the wall just behind her. Slightly uneven light, ordinary phone photo, chest-up, looking at the camera. No text.
```

**S6. `passport-before-tilt.jpg`** — upload `men-m1.jpg`
```text
Keep this man's face, age, skin tone, hair and clothes exactly the same. Make it a casual selfie-style photo against a plain light wall where his head is tilted about 10 degrees to one side, shoulders slightly uneven, looking at the camera. Ordinary phone photo, chest-up. No text.
```

**S7. `passport-before-yellow.jpg`** — upload `women-w3.jpg`
```text
Keep this woman's face, age, skin tone, hair and clothes exactly the same. Re-shoot the photo indoors at night under a single warm yellow ceiling bulb: strong yellow colour cast over everything and a harsh shadow on one side of her face. Plain wall behind her, chest-up, looking at the camera, ordinary phone photo. No text.
```

**S8. `passport-before-selfie.jpg`** — upload `women-w3.jpg`
```text
Keep this woman's face, age, skin tone, hair exactly the same. Make it an ordinary arm's-length selfie inside a home room: phone held slightly below eye level, a casual striped top, a bed and a shelf softly visible behind her, normal indoor light, relaxed expression. Her arm may be partly in frame but the phone is not visible. No text, no logos.
```

✅ Stand-ins bante hi chehra check karo: sab clearly 25+ aur kisi famous insaan jaise nahi.

---
## Post 1 — Aesthetic Photo Prompts (48 images)

> ⚠️ **Purana hissa.** Aesthetic ki images ab `04-aesthetic-flow-images.md` se banao. Neeche wala sirf record ke liye hai.

Output folder: `flow-output/aesthetic-photo-prompts/` · har image ka naam neeche diya hai.

### 01. Golden Hour Walk in a Wheat Field
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `01-golden-hour-wheat-field.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Photograph me walking slowly through a tall wheat field at golden hour, looking back over my shoulder with a relaxed smile. Cream linen shirt with the sleeves rolled up. The low sun sits behind me, warm rim light on my hair and a soft lens flare. Shot on 35mm film, gentle grain, shallow depth of field, faded warm colours. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 02. Sheer Curtain Window Light
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `02-sheer-curtain-window-light.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me sitting near a tall window with white sheer curtains moving slightly, late-afternoon sun coming through and making soft patterned light on my face and shoulders. Plain white cotton top, calm expression, eyes looking just past the camera. Soft peach tones, creamy highlights, 50mm lens, a whisper of film grain. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 03. Backlit Tall Grass at Sunset
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `03-backlit-tall-grass-sunset.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Frame me standing in waist-high wild grass at sunset, the sun low behind me so every grass tip glows amber. Soft knit sweater, hands brushing the grass, eyes closed with a peaceful smile. Warm haze over the whole frame, dusty rose sky, 85mm lens, dreamy background blur, true skin texture. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 04. Instant-Film Look on a Garden Swing
- **Upload:** `women-w1.jpg`
- **Aspect:** 1:1
- **Save as:** `04-instant-film-garden-swing.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make a square instant-film style photo of me sitting on an old wooden garden swing, laughing and looking down, sunlight falling through the leaves above. Faded teal greens, warm yellow highlights, slightly soft focus and a light vignette, like a picture from a family album. Simple white kurta or shirt. Aspect ratio 1:1. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 05. Golden Hour Close-Up with Lens Flare
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `05-golden-hour-closeup-flare.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Capture a close-up portrait of me at golden hour, sun just above the horizon behind my right shoulder, a soft streak of lens flare crossing the frame. Hair lightly backlit, warm honey tones on my cheeks, eyes looking into the camera with a calm half-smile. 85mm lens at f/1.8, creamy background blur, real skin texture. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 06. Pastel Flower Market Morning
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `06-pastel-flower-market.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Picture me at a morning flower market holding a bunch of pink roses and white baby's breath, smiling down at the flowers. Blush pink kurti, hair loose as in my photo. Open shade, soft even light, buckets of flowers in pastel colours softly blurred behind me. Clean pastel colour grade, 50mm lens, natural skin with visible texture. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 07. Minimal Beige Wall Portrait
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `07-minimal-beige-wall-portrait.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Create a clean, minimal portrait of me against a warm beige wall, wearing an ivory blouse and small gold hoops, one hand lightly touching my collar. Large soft window light from the left, a gentle shadow on the wall, nothing else in the frame. Calm, confident expression. Neutral beige and ivory palette, 85mm lens, sharp eyes. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 08. Lavender Sunset Street Style
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `08-lavender-sunset-street-style.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Turn this into a street-style photo of me crossing a quiet tree-lined road just after sunset, mid-step, holding a small tote bag and glancing sideways. Oversized lavender shirt over a white top, loose blue jeans and white sneakers. Lavender and peach sky, the first warm street lights turning on. 35mm lens, slight motion, soft contrast. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 09. Sunflower Field in a Yellow Sundress
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `09-sunflower-field-yellow-dress.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Place me in a sunflower field wearing a flowy yellow sundress with short sleeves, holding a straw hat by my side, tall sunflowers all around. Bright late-morning sun, clear blue sky, an airy and fresh feel. Natural pose, small laugh, looking slightly off-camera. 35mm lens, light airy edit, real skin texture. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 10. Pink Bougainvillea Bokeh Close-Up
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `10-pink-bougainvillea-bokeh.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Frame a close-up of me with pink bougainvillea flowers in the foreground, out of focus, so they make a pink haze across the lower part of the photo. I look into the camera with a gentle smile, small silver earrings. Soft front light, cream background, dreamy rose tones, 85mm lens wide open. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 11. Moody Portrait Under a Single Bulb
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `11-moody-single-bulb-portrait.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make a moody portrait of me in a plain black tee under a single warm bulb hanging from the ceiling, the rest of the room in soft darkness. Looking slightly down and to the side, calm and thoughtful. Warm amber light on my face, charcoal shadows, fine film grain, 50mm lens. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 12. Old-Money Linen on Stone Steps
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `12-old-money-linen-stone-steps.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me sitting on wide old stone steps in a relaxed beige linen shirt with the top button open, white trousers and brown loafers, a light olive cardigan over my shoulders. Soft afternoon sun, an old heritage building and green trees behind me. Calm, classic pose with forearms on my knees. Quiet colours, 50mm lens. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 13. Underpass Tunnel Lights at Night
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `13-underpass-tunnel-lights.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Picture me standing in the middle of a long pedestrian underpass at night, rows of cool white ceiling lights leading to a vanishing point behind me, teal-tinted tiled walls. Dark bomber jacket, hands in pockets, steady look at the camera. Symmetrical frame, light haze, rich shadows, 35mm lens, no signs or graffiti. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 14. Old Bicycle by a Lake at Dawn
- **Upload:** `men-m3.jpg`
- **Aspect:** 4:5
- **Save as:** `14-old-bicycle-lake-dawn.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me standing beside an old black bicycle on a lakeside path at dawn, one hand on the handlebar, light mist over the water and hills behind. Grey hoodie and light trousers, looking out at the lake. Soft gold light breaking through the blue mist, calm and nostalgic mood, 35mm film grain. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 15. Film-Camera Street Portrait
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `15-film-camera-street-portrait.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make a 35mm film photo of me leaning against an old painted wall in a quiet lane, holding a vintage film camera at chest height, half-smiling. Brown corduroy overshirt over a cream tee. Late-afternoon sun from the side, a soft warm light leak at the edge of the frame, gentle grain, slightly faded blacks. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 16. Cotton Saree at a Lotus Pond
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `16-cotton-saree-lotus-pond.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Picture me sitting on the stone steps of a lotus pond early in the morning, in a simple off-white handloom cotton saree with a thin pink border and small gold jhumkas. Soft morning light, pink lotus flowers and green pads on the water, a calm temple-town feel. Gentle smile, 50mm lens, soft warm tones. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 17. Chikankari Kurta Under a Neem Tree
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `17-chikankari-kurta-neem-tree.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me in a white chikankari kurta with a light pastel dupatta, standing under a big neem tree in a quiet courtyard, dappled sunlight falling through the leaves onto my face and clothes. Relaxed pose, holding the dupatta edge, soft smile. Airy whites and fresh greens, 50mm lens, natural texture. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 18. Marigold Strings in Warm Bokeh
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `18-marigold-strings-warm-bokeh.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Frame me between hanging strings of orange marigold flowers at a festive doorway, warm string lights glowing into soft bokeh behind me. Deep red outfit with simple gold jewellery, looking at the camera with a soft smile. Rich warm festive colours, 85mm lens, shallow depth of field. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 19. Stepwell Steps in Soft Light
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `19-stepwell-steps-soft-light.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Place me sitting halfway down the carved sandstone steps of an ancient stepwell, the repeating geometric steps rising around me, soft indirect light and cool blue shadows. Rust-orange kurta set, looking up towards the camera with a calm expression. Warm beige stone, symmetrical frame, 35mm lens, crisp detail. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 20. Monsoon Chai on a Verandah
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `20-monsoon-chai-verandah.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me on an old verandah during heavy monsoon rain, holding a small glass of cutting chai, wearing a mustard yellow kurta and watching the rain with a calm smile. Rain falling from the roof edge in front of me, a wet green garden behind. Soft grey daylight with warm skin tones, 50mm lens, slightly misty. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 21. Pottery Wheel Workshop
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `21-pottery-wheel-workshop.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me at a pottery wheel in a small sunlit workshop, shaping a clay bowl with both hands, a few light clay marks on my apron. Shelves of handmade pots behind me, soft window light from the side, focused half-smile. Clay brown and cream palette, 35mm lens, fine grain, natural hands with five fingers. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 22. Record Player Corner with a Warm Lamp
- **Upload:** `men-m4.jpg`
- **Aspect:** 4:5
- **Save as:** `22-record-player-warm-lamp.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Picture me sitting on the floor beside a wooden record player in a cosy corner, holding a vinyl record sleeve with an abstract cover and no words. Warm table lamp, a few plants and a rug around me, relaxed smile looking at the record. Walnut brown and amber tones, 50mm lens, soft evening light. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 23. Journaling at a Desk at Night
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `23-journaling-desk-night.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Create a cosy night photo of me writing in a notebook at a wooden study desk, a warm desk lamp on, fairy lights on the wall, a cup of tea and a small plant beside me. Looking down at the page with a small smile, no readable writing on the page. Amber and cream tones, soft shadows, 35mm lens, light grain. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 24. Rainy Window Seat with a Blanket
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `24-rainy-window-seat-blanket.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me curled up on a cushioned window seat with a cream blanket over my legs, holding a mug, raindrops running down the glass beside me and a grey sky outside. Calm, dreamy expression watching the rain. Cool blue-grey window light with warm cream tones inside, 50mm lens, soft focus edges. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 25. Plant-Filled Sunroom
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `25-plant-filled-sunroom.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Place me in a bright sunroom full of indoor plants, sitting on a rattan chair and holding a small watering can, in light white clothes. Soft daylight from big windows, leafy shadows on the wall, a fresh green and white palette, relaxed smile. 35mm lens, airy edit, natural skin. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 26. Shoreline Walk at Blue Hour
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `26-shoreline-walk-blue-hour.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me walking barefoot along the edge of the sea at blue hour, holding my sandals, small waves around my feet. Light linen clothes moving in the wind. Dusty blue sky with a soft pink line on the horizon, wet sand reflecting the sky, calm and peaceful mood. 35mm lens, soft grain. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 27. Pine Road in Fog with Roadside Tea
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `27-pine-road-fog-tea.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Picture me standing on a winding hill road lined with tall pine trees, thick morning fog, wearing a warm jacket and a woollen scarf, both hands around a cup of tea from a roadside stall. Soft grey light, muted greens, quiet and moody. 50mm lens, gentle depth, natural skin. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 28. City Lights from a Bridge at Night
- **Upload:** `men-m3.jpg`
- **Aspect:** 4:5
- **Save as:** `28-city-bridge-night-bokeh.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Show me leaning on the railing of a bridge at night, city lights glowing into soft golden bokeh behind me. Dark denim jacket, calm look towards the camera. Deep blue night tones with warm golden highlights on my face, 85mm lens wide open, sharp eyes. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 29. Tea Garden Rows in Morning Mist
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `29-tea-garden-morning-mist.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Place me on a narrow path between neat rows of tea bushes on a hillside, morning mist drifting over the layered green hills behind me. Light cardigan, a woven basket on my arm, looking out at the view. Fresh greens and pale grey mist, soft light, 35mm lens, me small in the lower third. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 30. Snowy Lane with Warm Window Lights
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `30-snowy-lane-warm-windows.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Place me on a quiet snowy lane in a hill town in the evening, light snow falling, warm yellow light from wooden house windows behind me. Long woollen coat, a knit cap held in my hand, cheeks lightly pink from the cold. Soft snowflakes in front of the lens, white and amber palette, 50mm lens. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 31. Clean Mirror Selfie in a Bright Room
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `31-mirror-selfie-bright-room.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Recreate me taking a mirror selfie in a bright, tidy room, phone at chest height so my whole face stays visible. Plain phone case with no logo. Oversized white shirt and light jeans. Soft daylight, a plant and wooden furniture in the reflection, natural phone-camera colours. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 32. Reflection in a Shop Window
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `32-shop-window-reflection.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Capture me from the side looking into a shop window on a quiet street, my reflection showing faintly in the glass over soft blurred street colours. Simple beige trench coat, relaxed expression. Overcast daylight, layered reflections, nothing readable on the glass or behind it. 35mm lens, gentle contrast. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 33. Candid Laugh on a Market Street
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `33-candid-laugh-market-street.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make it look like a friend took a candid phone photo of me laughing while walking past a row of small market stalls, looking away from the camera, one hand holding my bag strap. Bright daylight, natural colours, slight motion blur on the background, everyday casual outfit. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 34. Low-Angle Shot Against the Sky
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `34-low-angle-shot-sky.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Shoot me from a very low angle, as if the phone is on the ground, while I stand against a bright blue sky with big white clouds, looking down at the camera with a playful smile. Casual summer clothes, slight wide-angle phone lens look, crisp clean colours. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 35. One-Day Photo Dump Grid
- **Upload:** `men-m4.jpg`
- **Aspect:** 1:1
- **Save as:** `35-one-day-photo-dump-grid.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Create a 2×2 grid of four phone photos from one relaxed day, same person and outfit in every frame: me sipping tea by a window, me walking on a leafy street, me laughing at a street-food stall, me on a balcony at sunset. Thin white gaps between the photos, candid phone-camera look, warm natural colours. Aspect ratio 1:1. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 36. Disposable-Camera Day Out
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `36-disposable-camera-day-out.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Recreate me as a disposable-camera photo taken on a day out at a park, direct flash even in daylight, slightly crooked framing, punchy greens, warm skin and soft corners. Holding an ice cream cone, mid-laugh, casual tee. Light grain, a little overexposed. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 37. 1970s Living-Room Film Portrait
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `37-seventies-living-room-film.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make a 1970s film portrait of me sitting in an armchair with an orange-and-brown patterned cushion, wooden wall panels behind me, wearing a rust-coloured shirt with a wide collar. Soft daylight, warm mustard and brown tones, strong film grain, slightly faded blacks, the feel of an old family photograph. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 38. Black-and-White Street Candid in the Rain
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `38-bw-street-candid-rain.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Turn this into a black-and-white street photograph of me crossing a wet road in light rain under a plain black umbrella, reflections shining on the road. Taken from across the street like documentary photography, natural mid-step pose. Rich silver greys, deep blacks, visible grain, 35mm lens. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 39. Sepia Portrait in a Palace Window
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `39-sepia-palace-window.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make a sepia-toned portrait of me seated inside a carved stone palace window, soft light falling on my face, in a simple traditional outfit. Calm, dignified expression, hands resting on my lap. Warm sepia browns and creams, slight fading at the edges, fine texture like an early 1900s photograph. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 40. Super 8 Home-Movie Frame in a Garden
- **Upload:** `men-m3.jpg`
- **Aspect:** 4:5
- **Save as:** `40-super8-garden-frame.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Make this look like a single frame from a Super 8 home movie: me in a sunny garden turning towards the camera mid-laugh, hazy afternoon light, faded greens and warm orange highlights, soft focus, gentle flicker and dust specks. Simple summer clothes, natural pose. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 41. Pink Trumpet-Tree Avenue
- **Upload:** `couple-a-left.jpg + couple-a-right.jpg (left pehle)`
- **Aspect:** 4:5
- **Save as:** `41-pink-trumpet-tree-avenue.png`

```text
Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly. Show the two of us walking hand in hand down an avenue lined with pink trumpet trees in full bloom, fallen petals on the road and a few drifting in the air. Light pastel casual clothes, both smiling at each other. Soft spring morning light, blossom pink and fresh green palette, 50mm lens. Aspect ratio 4:5. Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.
```

### 42. Back to Back on a Jetty at Sunset
- **Upload:** `couple-a-left.jpg + couple-a-right.jpg (left pehle)`
- **Aspect:** 4:5
- **Save as:** `42-back-to-back-jetty-sunset.png`

```text
Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly. Picture the two of us sitting back to back at the end of a wooden jetty on a calm lake at sunset, legs stretched out, both turning our heads slightly towards the camera with relaxed smiles. Simple cotton outfits. Peach and orange sky reflected in the water, wide 35mm frame with lots of sky. Aspect ratio 4:5. Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.
```

### 43. Park Picnic with a Film Camera
- **Upload:** `couple-a-left.jpg + couple-a-right.jpg (left pehle)`
- **Aspect:** 4:5
- **Save as:** `43-park-picnic-film-camera.png`

```text
Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly. Show the two of us on a red-and-white gingham picnic blanket under a big tree, a basket of fruit and sandwiches beside us. The person on the left is taking a photo of the other with a vintage film camera, both laughing. Dappled shade, meadow greens, 35mm film grain and warm colours. Aspect ratio 4:5. Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.
```

### 44. Cooking Together in a Sunlit Kitchen
- **Upload:** `couple-a-left.jpg + couple-a-right.jpg (left pehle)`
- **Aspect:** 4:5
- **Save as:** `44-cooking-together-sunlit-kitchen.png`

```text
Image 1 is the left person, image 2 the right; keep both faces, ages and skin tones exactly. Picture the two of us cooking together in a sunlit home kitchen, one rolling rotis and the other stirring a pot, both laughing at a shared joke. Copper pots, fresh vegetables and herbs on the counter, morning sun through the window. Warm white and copper tones, 35mm lens, candid moment. Aspect ratio 4:5. Avoid: changed or swapped faces, extra people, extra fingers, plastic skin, lighter skin, text, fake letters.
```

### 45. Soft Film Edit
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `45-simple-soft-film-edit.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Keep my pose, clothes and background. Give the photo a soft film look: warmer colours, gently lifted shadows and fine grain. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 46. Pastel Dream Colour Grade
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `46-simple-pastel-dream-grade.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Keep everything in my photo where it is and only change the colours to soft pastels: pale pink, mint and cream, with brighter, softer light. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 47. Moody Dark Grade
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `47-simple-moody-dark-grade.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Do not change the scene. Make the photo moody: darker shadows, deep teal tones in the background and warm natural tones on my face. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

### 48. Clean Bright Airy Edit
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `48-simple-bright-airy-edit.png`

```text
Keep my face, age, skin tone, hair and body shape exactly as in my photo. Leave my pose and background as they are. Make the whole photo bright and airy: clean whites, soft beige tones and gentle, even light. Aspect ratio 4:5. Avoid: changed face, lighter skin, extra fingers, plastic skin, extra people, text, fake letters.
```

---

## Post 2 — Passport Size Photo Prompts (20 images)

> ⚠️ **Purana hissa.** Passport ki images ab `03-passport-flow-images.md` se banao: bina reference, sundar log, batches me. Neeche wala sirf record ke liye hai.

Output folder: `flow-output/passport-size-photo-prompt/` · har image ka naam neeche diya hai.

### 01. Plain White Background, Your Own Clothes
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `01-white-background-own-clothes.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Turn my photo into a passport-style photo: plain pure white background, head and top of my shoulders, face centred and looking straight at the camera, neutral expression with mouth closed. Keep my own clothes. Even, soft front light with no shadows on my face or behind me. Sharp focus, natural colours. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 02. Navy Shirt on a White Background
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `02-navy-shirt-white-background.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make a passport-size photo of me in a plain navy blue collared shirt against a clean white background. Head and shoulders, straight-on, eyes looking into the lens, relaxed neutral face, lips closed. Soft, even studio light from the front, no shadow on the wall, crisp edges around my hair. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 03. Turban or Headscarf Kept as It Is
- **Upload:** `men-m5.jpg`
- **Aspect:** 4:5
- **Save as:** `03-turban-headscarf-kept.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a passport-style photo on a plain white background, keeping my turban or headscarf exactly as it is in my photo, neat and in place, with my full face visible from chin to forehead. Head and shoulders, straight-on, neutral expression, mouth closed. Even front light, no shadows across my face. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 04. White Background with a Slight Smile (ID Card)
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `04-white-background-slight-smile-id.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Give me a clean ID-card photo on a pure white background: head and shoulders, face centred, a small natural closed-mouth smile, eyes to the camera. Keep my own top unless it is white; if it is, change it to a plain light blue shirt. Soft even light, sharp detail on my eyes and hair. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 05. Light Blue Background, White Formal Shirt
- **Upload:** `men-m3.jpg`
- **Aspect:** 4:5
- **Save as:** `05-light-blue-background-white-shirt.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Change my photo into a passport-size photo with a flat, pale sky-blue background. Dress me in a plain white formal shirt with the collar neatly in place. Head and shoulders, face centred and straight, neutral expression, mouth closed. Soft even light with no shadow on the background, natural skin texture. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 06. Light Blue Background with a Dupatta
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `06-light-blue-background-dupatta.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a passport-style photo of me on a plain light blue background, wearing a simple solid-colour kurti with a neatly pinned dupatta over both shoulders. Face centred and fully visible, hair kept as in my photo and away from my eyes, neutral expression, mouth closed. Even front light, small stud earrings only. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 07. Blue Background Photo from a Selfie
- **Upload:** `passport-before-selfie.jpg`
- **Aspect:** 4:5
- **Save as:** `07-blue-background-from-selfie.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Use my selfie to make a formal ID photo: replace the background with an even pale blue, straighten my head so it is level, and frame me from mid-chest up with my face in the centre. Keep my own clothes and hairstyle. Neutral expression, mouth closed, soft frontal light, no harsh shadows. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 08. Black Suit with a Tie
- **Upload:** `men-m4.jpg`
- **Aspect:** 4:5
- **Save as:** `08-black-suit-tie.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Dress me in a black formal suit, a crisp white shirt and a plain dark tie, and place me on a pure white background. Passport framing: head and upper shoulders, face centred, looking straight into the camera, neutral expression with mouth closed. Soft even studio light, sharp fabric detail. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 09. Navy Blazer, No Tie
- **Upload:** `men-m1.jpg`
- **Aspect:** 4:5
- **Save as:** `09-navy-blazer-no-tie.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Put me in a well-fitted navy blue blazer over a light blue open-collar shirt, no tie, on a plain off-white background. Frame my head and shoulders, face square to the camera, calm neutral expression, lips closed. Even soft light from the front, natural skin texture, clean edges around my hair and shoulders. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 10. Women's Blazer over a Plain Top
- **Upload:** `women-w3.jpg`
- **Aspect:** 4:5
- **Save as:** `10-womens-blazer-plain-top.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Change my outfit to a charcoal grey women's blazer over a plain round-neck ivory top, with small stud earrings, and use a clean white background. Head and shoulders, face centred, hair kept as in my photo and clear of my eyes, neutral expression, mouth closed. Soft even light, true skin tone. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 11. Grey Suit Jacket with an Open Collar
- **Upload:** `men-m2.jpg`
- **Aspect:** 4:5
- **Save as:** `11-grey-suit-open-collar.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Show me in a light grey suit jacket over a white shirt with an open collar, on a very light grey background. Classic ID-photo framing from mid-chest up, face centred and level, relaxed neutral face, mouth closed. Diffused front light, no shadows on the background, crisp and natural. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 12. Simple Kurti on White
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `12-simple-kurti-white-background.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a neat passport size photo of me in a plain maroon cotton kurti with a round neck, against a clean white background. Head and shoulders, face centred and fully visible, hair kept as in my photo and behind my shoulders, neutral expression with lips closed. Soft even light, small studs only, natural skin. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 13. Cotton Saree for an Office ID
- **Upload:** `women-w1.jpg`
- **Aspect:** 4:5
- **Save as:** `13-cotton-saree-office-id.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make an office ID photo of me wearing a simple deep blue cotton saree with a thin border, the pallu neatly pinned on my left shoulder, on a plain white background. Head and shoulders, face centred, neutral expression, mouth closed, hair kept as in my photo. Even soft light, a small bindi only if I already wear one in my photo. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 14. Teal Shirt with Hair Tied Back
- **Upload:** `women-w2.jpg`
- **Aspect:** 4:5
- **Save as:** `14-teal-shirt-hair-tied-back.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Turn my photo into a formal passport-style photo: plain teal collared shirt, hair neatly tied back so my ears and the outline of my face show, pure white background. Face centred and straight, neutral expression, lips closed. Even front light with no shadows, true colours. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 15. Resume Photo with a Soft Smile
- **Upload:** `men-m3.jpg`
- **Aspect:** 4:5
- **Save as:** `15-resume-photo-soft-smile.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a professional resume photo of me on a soft light grey background: head and shoulders, body slightly turned with my face to the camera, a warm closed-mouth smile. Keep my own formal top, neatly pressed. Soft studio light with a gentle fall-off, sharp eyes, natural skin texture. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 16. Square Photo for an Online Form
- **Upload:** `women-w1.jpg`
- **Aspect:** 1:1
- **Save as:** `16-square-photo-online-form.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Make a square photo of me for an online form: plain white background, my head and shoulders centred with a little space above my head, eyes level and looking at the camera, neutral expression, mouth closed. Keep my own clothes. Even, bright light, sharp focus throughout. Aspect ratio 1:1. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 17. Kurta and Nehru Jacket on Light Grey
- **Upload:** `men-m4.jpg`
- **Aspect:** 4:5
- **Save as:** `17-kurta-nehru-jacket-light-grey.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Create a formal photo of me for a resume or office profile, wearing a cream kurta with a dark brown Nehru jacket, on a plain light grey background. Head and shoulders, face centred, calm expression with a slight closed-mouth smile. Soft even studio light, clean edges, true skin tone. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 18. Remove the Shadow Behind My Head
- **Upload:** `passport-before-shadow.jpg`
- **Aspect:** 4:5 (raw after; composite baad me banega)
- **Save as:** `18-remove-shadow-behind-head.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. Fix only the light in my photo: remove the dark shadow behind my head and make the background an even plain white from edge to edge. Keep my pose, clothes, framing and expression the same. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 19. Straighten a Tilted Head
- **Upload:** `passport-before-tilt.jpg`
- **Aspect:** 4:5 (raw after; composite baad me banega)
- **Save as:** `19-straighten-tilted-head.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. My head is slightly tilted in this photo. Straighten it so my eyes are level and my face looks straight at the camera, and keep my face centred in the frame. Do not change my clothes, background or expression. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

### 20. Correct Yellow Indoor Light
- **Upload:** `passport-before-yellow.jpg`
- **Aspect:** 4:5 (raw after; composite baad me banega)
- **Save as:** `20-correct-yellow-indoor-light.png`

```text
Keep my face, features, skin tone, hairline and age exactly as in my photo; do not beautify me. This photo was taken under a yellow room bulb. Correct the colour to natural daylight, soften the harsh shadow on one side of my face, and keep the background plain and even. My clothes, pose and framing stay unchanged. Aspect ratio 4:5. Avoid: beauty filter, smoothed skin, changed features, shadows on the background, glasses glare, borders, text.
```

---

## Hero images
Banane ki zaroorat nahi. Antigravity accepted images se hi triptych bana dega:
- aesthetic: #1, #16, #11;
- passport: #2, #6, #8.

## Total kaam
- 4 stand-ins + 4 before photos;
- 48 aesthetic images;
- 20 passport images.

Total **76 images**. Ek din me aesthetic ki 48 aur doosre din passport ki 20 bana lo.
