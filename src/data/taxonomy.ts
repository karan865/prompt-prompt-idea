export type PillarSlug =
  | 'ai-photo-prompts'
  | 'wishes-images'
  | 'photo-ideas'
  | 'photo-guides';

export type PostType = 'prompts' | 'wishes' | 'ideas' | 'guide';

export type AccentToken = 'brand' | 'accent' | 'rose' | 'emerald';

export interface PillarMeta {
  slug: PillarSlug;
  type: PostType;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: AccentToken;
}

export interface CategoryMeta {
  slug: string;
  pillar: PillarSlug;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: AccentToken;
}

export interface OccasionMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  accent: AccentToken;
}

export const PILLARS: PillarMeta[] = [
  {
    slug: 'ai-photo-prompts',
    type: 'prompts',
    name: 'AI Photo Prompts',
    shortName: 'AI Prompts',
    description: 'Copy-paste AI photo prompts tested on Gemini and ChatGPT, complete with sample portraits, lighting cues, and quick customization tips.',
    icon: 'sparkles',
    accent: 'brand',
  },
  {
    slug: 'wishes-images',
    type: 'wishes',
    name: 'Wishes Images',
    shortName: 'Wishes Images',
    description: 'Download-ready AI greeting cards and festive wishes images in English and Hindi, built for WhatsApp Status, Instagram, and family shares.',
    icon: 'image',
    accent: 'accent',
  },
  {
    slug: 'photo-ideas',
    type: 'ideas',
    name: 'Photo Ideas',
    shortName: 'Photo Ideas',
    description: 'Real-world pose inspiration, outfit palettes, framing tips, and shot checklists for maternity, couples, families, and milestone shoots.',
    icon: 'camera',
    accent: 'rose',
  },
  {
    slug: 'photo-guides',
    type: 'guide',
    name: 'Photo Guides',
    shortName: 'Photo Guides',
    description: 'Step-by-step photography and print standards guides with exact pixel dimensions, passport size charts, and framing specifications.',
    icon: 'book-open',
    accent: 'emerald',
  },
];

export const CATEGORIES: CategoryMeta[] = [
  // ai-photo-prompts (12)
  {
    slug: 'couple',
    pillar: 'ai-photo-prompts',
    name: 'Couple AI Photo Prompts',
    shortName: 'Couple',
    description: 'Romantic, rainy-street, vintage, and candid AI couple photo prompts you can copy and paste into Gemini or ChatGPT in one tap.',
    icon: 'heart',
    accent: 'rose',
  },
  {
    slug: 'family',
    pillar: 'ai-photo-prompts',
    name: 'Family AI Photo Prompts',
    shortName: 'Family',
    description: 'Warm multi-generation family portrait prompts for studio, golden hour garden, and festive living room scenes.',
    icon: 'users',
    accent: 'brand',
  },
  {
    slug: 'men',
    pillar: 'ai-photo-prompts',
    name: 'Men Portrait AI Prompts',
    shortName: 'Men',
    description: 'Editorial, streetwear, classic monochrome, and outdoor portrait prompts tailored for sharp men’s AI photos.',
    icon: 'user',
    accent: 'brand',
  },
  {
    slug: 'women',
    pillar: 'ai-photo-prompts',
    name: 'Women Portrait AI Prompts',
    shortName: 'Women',
    description: 'Soft studio, golden hour, café aesthetic, and cinematic portrait prompts designed for natural-looking AI photos.',
    icon: 'sparkles',
    accent: 'rose',
  },
  {
    slug: 'saree',
    pillar: 'ai-photo-prompts',
    name: 'Saree AI Photo Prompts',
    shortName: 'Saree',
    description: 'Retro Bollywood, silk Banarasi, chiffon rain, and festive saree portrait prompts crafted for authentic fabric and lighting detail.',
    icon: 'sun',
    accent: 'accent',
  },
  {
    slug: 'birthday',
    pillar: 'ai-photo-prompts',
    name: 'Birthday AI Photo Prompts',
    shortName: 'Birthday',
    description: 'Cake-cutting, balloon studio, neon party, and milestone birthday photo prompts to transform everyday portraits.',
    icon: 'cake',
    accent: 'accent',
  },
  {
    slug: 'wedding',
    pillar: 'ai-photo-prompts',
    name: 'Wedding AI Photo Prompts',
    shortName: 'Wedding',
    description: 'Pre-wedding, haldi, sangeet, and royal bridal portrait prompts with rich jewelry, floral, and dusk lighting cues.',
    icon: 'gem',
    accent: 'rose',
  },
  {
    slug: 'festival',
    pillar: 'ai-photo-prompts',
    name: 'Festival AI Photo Prompts',
    shortName: 'Festival',
    description: 'Diwali diyas, Holi colors, Navratri garba, Eid lanterns, and Christmas celebration photo prompts for every season.',
    icon: 'flame',
    accent: 'accent',
  },
  {
    slug: 'styles',
    pillar: 'ai-photo-prompts',
    name: 'Art & Film Style Prompts',
    shortName: 'Styles',
    description: '35mm film grain, Polaroid, editorial magazine, cyberpunk, and watercolor portrait style prompts for creative transformations.',
    icon: 'palette',
    accent: 'brand',
  },
  {
    slug: 'editing',
    pillar: 'ai-photo-prompts',
    name: 'AI Photo Editing Prompts',
    shortName: 'Editing',
    description: 'Background swaps, outfit changes, lighting fixes, and studio backdrop prompts for editing existing photos with AI.',
    icon: 'wand-sparkles',
    accent: 'brand',
  },
  {
    slug: 'trending',
    pillar: 'ai-photo-prompts',
    name: 'Trending AI Photo Prompts',
    shortName: 'Trending',
    description: 'Viral social media AI photo trends updated regularly with tested prompts that keep facial likeness intact.',
    icon: 'trending-up',
    accent: 'rose',
  },
  {
    slug: 'chatgpt',
    pillar: 'ai-photo-prompts',
    name: 'ChatGPT Image Prompts',
    shortName: 'ChatGPT',
    description: 'Prompts formatted specifically for ChatGPT image generation and portrait edits with clear aspect ratio and framing notes.',
    icon: 'message-square',
    accent: 'emerald',
  },

  // wishes-images (7)
  {
    slug: 'good-morning',
    pillar: 'wishes-images',
    name: 'Good Morning Images',
    shortName: 'Good Morning',
    description: 'Fresh sunrise, flowers, chai, and uplifting good morning images in English and Hindi ready to download and share.',
    icon: 'sunrise',
    accent: 'accent',
  },
  {
    slug: 'good-night',
    pillar: 'wishes-images',
    name: 'Good Night Images',
    shortName: 'Good Night',
    description: 'Calm moonlit, starry sky, and peaceful good night greeting images with comforting quotes for family and friends.',
    icon: 'moon',
    accent: 'brand',
  },
  {
    slug: 'blessings',
    pillar: 'wishes-images',
    name: 'Blessings & Spiritual Images',
    shortName: 'Blessings',
    description: 'Devotional morning blessings, positive prayers, and serene spiritual greeting cards made for daily sharing.',
    icon: 'heart-handshake',
    accent: 'accent',
  },
  {
    slug: 'birthday-wishes',
    pillar: 'wishes-images',
    name: 'Birthday Wishes Images',
    shortName: 'Birthday Wishes',
    description: 'Aesthetic birthday cakes, floral greeting cards, and celebration images ready to download for friends and family.',
    icon: 'cake',
    accent: 'rose',
  },
  {
    slug: 'shayari',
    pillar: 'wishes-images',
    name: 'Shayari & Quotes Images',
    shortName: 'Shayari',
    description: 'Poetic Hindi and Urdu-inspired shayari images with clean Devanagari typography and calm aesthetic backgrounds.',
    icon: 'quote',
    accent: 'brand',
  },
  {
    slug: 'festival-wishes',
    pillar: 'wishes-images',
    name: 'Festival Wishes Images',
    shortName: 'Festival Wishes',
    description: 'Vibrant Diwali, Holi, Raksha Bandhan, Ganesh Chaturthi, and Eid greeting images ready for instant WhatsApp sharing.',
    icon: 'flame',
    accent: 'accent',
  },
  {
    slug: 'holiday-wishes',
    pillar: 'wishes-images',
    name: 'Holiday Wishes Images',
    shortName: 'Holiday Wishes',
    description: 'Cozy Christmas, New Year, Thanksgiving, and seasonal greeting images designed for cards, messages, and social posts.',
    icon: 'tree-pine',
    accent: 'emerald',
  },

  // photo-ideas (7)
  {
    slug: 'maternity',
    pillar: 'photo-ideas',
    name: 'Maternity Photo Ideas',
    shortName: 'Maternity',
    description: 'Flattering maternity photoshoot poses, flowing gown concepts, partner frames, and cozy indoor lighting ideas.',
    icon: 'baby',
    accent: 'rose',
  },
  {
    slug: 'engagement',
    pillar: 'photo-ideas',
    name: 'Engagement Photo Ideas',
    shortName: 'Engagement',
    description: 'Save-the-date ring shots, candid walking poses, golden hour silhouettes, and urban engagement shoot concepts.',
    icon: 'gem',
    accent: 'rose',
  },
  {
    slug: 'family-photos',
    pillar: 'photo-ideas',
    name: 'Family Photo Ideas',
    shortName: 'Family Photos',
    description: 'Coordinated outfit palettes, relaxed living-room framing, and seasonal outdoor ideas for stress-free family shoots.',
    icon: 'users',
    accent: 'brand',
  },
  {
    slug: 'senior-graduation',
    pillar: 'photo-ideas',
    name: 'Graduation & Senior Photo Ideas',
    shortName: 'Graduation',
    description: 'Cap-and-gown portraits, campus steps, confetti tosses, and proud family frames for graduation day.',
    icon: 'graduation-cap',
    accent: 'brand',
  },
  {
    slug: 'newborn-baby',
    pillar: 'photo-ideas',
    name: 'Newborn & Baby Photo Ideas',
    shortName: 'Newborn & Baby',
    description: 'Safe, natural-light newborn poses, monthly milestone flat-lays, and parent-and-baby keepsake photo ideas.',
    icon: 'heart',
    accent: 'accent',
  },
  {
    slug: 'poses',
    pillar: 'photo-ideas',
    name: 'Portrait & Couple Poses',
    shortName: 'Poses',
    description: 'Natural hand placement, candid movement cues, and camera angles that look effortless for solo and couple shoots.',
    icon: 'camera',
    accent: 'rose',
  },
  {
    slug: 'captions',
    pillar: 'photo-ideas',
    name: 'Photo Captions & Quotes',
    shortName: 'Captions',
    description: 'Short, witty, romantic, and festive captions paired with shot ideas for Instagram, Pinterest, and albums.',
    icon: 'type',
    accent: 'brand',
  },

  // photo-guides (3)
  {
    slug: 'passport-photos',
    pillar: 'photo-guides',
    name: 'Passport & ID Photo Guides',
    shortName: 'Passport Photos',
    description: 'Official passport, visa, and ID photo size requirements, background rules, lighting checklists, and DIY framing guides.',
    icon: 'id-card',
    accent: 'emerald',
  },
  {
    slug: 'print-sizes',
    pillar: 'photo-guides',
    name: 'Photo Print Sizes & DPI Guides',
    shortName: 'Print Sizes',
    description: 'Clear aspect ratio charts, pixel-to-inch print tables, and DPI recommendations so your photos print sharp without cropping.',
    icon: 'ruler',
    accent: 'emerald',
  },
  {
    slug: 'frames',
    pillar: 'photo-guides',
    name: 'Wall Frames & Gallery Layout Guides',
    shortName: 'Frames',
    description: 'Mat board proportions, gallery wall spacing rules, and frame pairing ideas for living rooms and hallways.',
    icon: 'frame',
    accent: 'brand',
  },
];

export const OCCASIONS: OccasionMeta[] = [
  {
    slug: 'birthday',
    name: 'Birthday',
    shortName: 'Birthday',
    description: 'AI birthday portrait prompts, celebratory wishes images, and cake-cutting photo ideas for every milestone age.',
    icon: 'cake',
    accent: 'rose',
  },
  {
    slug: 'couple-love',
    name: 'Couple & Love',
    shortName: 'Couple & Love',
    description: 'Romantic AI couple prompts, anniversary wishes cards, and candid two-person pose inspiration.',
    icon: 'heart',
    accent: 'rose',
  },
  {
    slug: 'wedding-engagement',
    name: 'Wedding & Engagement',
    shortName: 'Wedding & Engagement',
    description: 'Pre-wedding and bridal AI prompts, engagement shoot concepts, and save-the-date photo inspiration.',
    icon: 'gem',
    accent: 'brand',
  },
  {
    slug: 'maternity-baby',
    name: 'Maternity & Baby',
    shortName: 'Maternity & Baby',
    description: 'Gentle maternity shoot ideas, newborn milestone photography tips, and warm family announcement prompts.',
    icon: 'baby',
    accent: 'accent',
  },
  {
    slug: 'family',
    name: 'Family',
    shortName: 'Family',
    description: 'Coordinated family portrait prompts, group posing ideas, and frame-size guides for wall galleries.',
    icon: 'users',
    accent: 'brand',
  },
  {
    slug: 'good-morning',
    name: 'Good Morning & Daily Wishes',
    shortName: 'Good Morning',
    description: 'Daily Good Morning and Good Night images in English and Hindi, plus prompts to generate your own greeting cards.',
    icon: 'sun',
    accent: 'accent',
  },
  {
    slug: 'indian-festivals',
    name: 'Indian Festivals',
    shortName: 'Indian Festivals',
    description: 'Diwali, Holi, Navratri, and Raksha Bandhan AI photo prompts alongside share-ready festive wishes images.',
    icon: 'flame',
    accent: 'accent',
  },
  {
    slug: 'christmas-holidays',
    name: 'Christmas & Holidays',
    shortName: 'Christmas & Holidays',
    description: 'Cozy winter holiday portrait prompts, Christmas card shoot ideas, and festive family greeting images.',
    icon: 'tree-pine',
    accent: 'emerald',
  },
  {
    slug: 'graduation-senior',
    name: 'Graduation & Senior',
    shortName: 'Graduation & Senior',
    description: 'Senior portrait poses, cap-and-gown photography ideas, and print-size checklists for graduation keepsakes.',
    icon: 'graduation-cap',
    accent: 'brand',
  },
];

export const PILLAR_MAP = new Map(PILLARS.map((p) => [p.slug, p]));
export const CATEGORY_MAP = new Map(CATEGORIES.map((c) => [`${c.pillar}/${c.slug}`, c]));
export const OCCASION_MAP = new Map(OCCASIONS.map((o) => [o.slug, o]));

export function getPillar(slug: string): PillarMeta | undefined {
  return PILLAR_MAP.get(slug as PillarSlug);
}

export function getCategory(pillar: string, slug: string): CategoryMeta | undefined {
  return CATEGORY_MAP.get(`${pillar}/${slug}`);
}

export function getCategoriesForPillar(pillar: PillarSlug): CategoryMeta[] {
  return CATEGORIES.filter((c) => c.pillar === pillar);
}

export function getOccasion(slug: string): OccasionMeta | undefined {
  return OCCASION_MAP.get(slug);
}
