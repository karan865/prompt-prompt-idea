import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/index.{md,mdx}', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(20).max(70),
      seoTitle: z.string().max(60).optional(),
      subhead: z.string().optional(),
      aiNote: z.string().optional(),
      faqTitle: z.string().optional(),
      description: z.string().min(120).max(160),
      slug: z.string().regex(/^[a-z0-9-]+$/),
      type: z.enum(['prompts', 'wishes', 'ideas', 'guide']),
      pillar: z.enum(['ai-photo-prompts', 'wishes-images', 'photo-ideas', 'photo-guides']),
      category: z.string(),
      occasions: z.array(z.string()).default([]),
      countries: z.array(z.enum(['in', 'us', 'global'])).default(['global']),
      keywordIds: z.array(z.string()).default([]),
      mainKeyword: z.string(),
      supportingKeywords: z.array(z.string()).default([]),
      publishDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      author: z.string().default('team'),
      hasDevanagari: z.boolean().default(false),
      hasBengali: z.boolean().default(false),
      hero: z
        .object({
          src: image().optional(),
          alt: z.string().min(15).optional(),
        })
        .optional(),
      // 4:5 image for post cards (home page, hubs, related posts).
      // Falls back to hero, which is 1200x630 and crops badly into a 4:5 card.
      card: z
        .object({
          src: image(),
          alt: z.string().min(15),
        })
        .optional(),
      ogImage: image().optional(),
      gallery: z
        .array(
          z.object({
            id: z.string().regex(/^[a-z0-9-]+$/).optional(),
            section: z.string().optional(),
            uploads: z.union([z.literal(1), z.literal(2)]).optional(),
            aspect: z.enum(['4:5', '9:16', '1:1']).optional(),
            src: image().optional(),
            alt: z.string().min(15).optional(),
            title: z.string().optional(),
            prompt: z.string().optional(),
            model: z.enum(['gemini', 'chatgpt', 'other']).optional(),
            spec: z.string().max(220).optional(),
            tip: z.string().optional(),
            quote: z.string().optional(),
            downloadable: z.boolean().default(true),
            lang: z.string().optional(),
          }),
        )
        .default([]),
      faqs: z
        .array(
          z.object({
            q: z.string(),
            a: z.string(),
            lang: z.string().optional(),
            qLang: z.string().optional(),
          }),
        )
        .default([]),
      featured: z.boolean().default(false),
      trending: z.boolean().default(false),
      draft: z.boolean().default(false),
      noindex: z.boolean().default(false),
    }),
});

export const collections = { posts };
