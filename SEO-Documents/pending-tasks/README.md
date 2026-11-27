# Pending Tasks Tracker

Is folder me har us post/page ka track file rakha jata hai jiska kuch kaam (images, author info, screenshots, final QA ya publish) abhi baki hai.

## Active Pending Posts

| Post Slug | Post File | Status | Remaining Summary | Task File |
|---|---|---|---|---|
| `couple-photo-prompts` | `src/content/posts/couple-photo-prompts/index.mdx` | `draft: true` | 67/74 sample images, final hero collage (`#7`, `#21`, `#41`), real author info, optional 4 screenshots, `pothu` trend check, publish | [couple-photo-prompts.md](./couple-photo-prompts.md) |

## Naya Post Add Karne Ka Format

Jab bhi koi naya post draft me chhodein jisme kuch kaam baki ho:
1. Yahan `<post-slug>.md` file banayein (e.g., `saree-photo-prompts.md`).
2. Upar table me ek row add karein.
3. Har pending item ko `- [ ]` checkbox me likhein (kaunsi images baki hain, kaunse assets/info chahiye, aur publish se pehle kya check karna hai).
4. Jab post ke saare tasks complete aur `draft: false` ho jayein, status ko `Done` mark karein ya archive karein.
