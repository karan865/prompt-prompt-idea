import { getCollection, type CollectionEntry } from 'astro:content';
import readingTime from 'reading-time';
import {
  PILLARS,
  CATEGORIES,
  OCCASIONS,
  type PillarSlug,
  type CategoryMeta,
  type OccasionMeta,
  type PillarMeta,
} from '@data/taxonomy';

export type PostEntry = CollectionEntry<'posts'>;

export function shouldIncludeDrafts(): boolean {
  return import.meta.env.DEV || process.env.INCLUDE_DRAFTS === 'true';
}

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const includeDrafts = shouldIncludeDrafts();
  const all = await getCollection('posts', ({ data }) => {
    if (data.draft && !includeDrafts) return false;
    return true;
  });

  return all.sort((a, b) => {
    const dateA = (a.data.updatedDate ?? a.data.publishDate).getTime();
    const dateB = (b.data.updatedDate ?? b.data.publishDate).getTime();
    return dateB - dateA;
  });
}

export function getEffectiveDate(post: PostEntry): Date {
  return post.data.updatedDate ?? post.data.publishDate;
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatFullDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function getPostReadingTime(post: PostEntry): string {
  const galleryText = post.data.gallery
    .map((g) => [g.title, g.prompt, g.quote, g.tip].filter(Boolean).join(' '))
    .join(' ');
  const faqText = post.data.faqs.map((f) => `${f.q} ${f.a}`).join(' ');
  const combined = `${post.body ?? ''} ${galleryText} ${faqText}`;
  const stats = readingTime(combined);
  const mins = Math.max(2, Math.round(stats.minutes));
  return `${mins} min read`;
}

export function getPostCountSummary(post: PostEntry): string {
  const count = post.data.gallery.length;
  if (post.data.type === 'prompts' && count > 0) return `${count} prompts`;
  if (post.data.type === 'wishes' && count > 0) return `${count} images`;
  if (post.data.type === 'ideas' && count > 0) return `${count} ideas`;
  return getPostReadingTime(post);
}

export function getRelatedPosts(current: PostEntry, allPosts: PostEntry[], limit = 6): PostEntry[] {
  const currentOccasions = new Set(current.data.occasions);

  return allPosts
    .filter((p) => p.data.slug !== current.data.slug)
    .map((p) => {
      let score = 0;
      for (const occ of p.data.occasions) {
        if (currentOccasions.has(occ)) score += 10;
      }
      if (p.data.category === current.data.category && p.data.pillar === current.data.pillar) {
        score += 6;
      } else if (p.data.pillar === current.data.pillar) {
        score += 3;
      }
      if (p.data.trending) score += 1;
      return { post: p, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return getEffectiveDate(b.post).getTime() - getEffectiveDate(a.post).getTime();
    })
    .slice(0, limit)
    .map((item) => item.post);
}

export interface HubCounts {
  pillars: Map<PillarSlug, number>;
  categories: Map<string, number>;
  occasions: Map<string, number>;
}

export function computeHubCounts(posts: PostEntry[]): HubCounts {
  const pillars = new Map<PillarSlug, number>();
  const categories = new Map<string, number>();
  const occasions = new Map<string, number>();

  for (const p of PILLARS) pillars.set(p.slug, 0);
  for (const c of CATEGORIES) categories.set(`${c.pillar}/${c.slug}`, 0);
  for (const o of OCCASIONS) occasions.set(o.slug, 0);

  for (const post of posts) {
    pillars.set(post.data.pillar, (pillars.get(post.data.pillar) ?? 0) + 1);
    const catKey = `${post.data.pillar}/${post.data.category}`;
    categories.set(catKey, (categories.get(catKey) ?? 0) + 1);
    for (const occ of post.data.occasions) {
      occasions.set(occ, (occasions.get(occ) ?? 0) + 1);
    }
  }

  return { pillars, categories, occasions };
}

export function getActivePillars(counts: HubCounts): Array<PillarMeta & { count: number }> {
  return PILLARS.map((p) => ({ ...p, count: counts.pillars.get(p.slug) ?? 0 })).filter((p) => p.count > 0);
}

export function getActiveCategories(
  pillar: PillarSlug,
  counts: HubCounts,
): Array<CategoryMeta & { count: number }> {
  return CATEGORIES.filter((c) => c.pillar === pillar)
    .map((c) => ({ ...c, count: counts.categories.get(`${c.pillar}/${c.slug}`) ?? 0 }))
    .filter((c) => c.count > 0);
}

export function getActiveOccasions(counts: HubCounts): Array<OccasionMeta & { count: number }> {
  return OCCASIONS.map((o) => ({ ...o, count: counts.occasions.get(o.slug) ?? 0 })).filter((o) => o.count > 0);
}

export function isThinHub(postCount: number): boolean {
  return postCount < 3;
}
