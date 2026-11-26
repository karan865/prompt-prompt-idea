import { SITE } from '@data/site';

export function ensureTrailingSlash(path: string): string {
  if (!path || path === '/') return '/';
  const [pathname, hash] = path.split('#');
  const [cleanPath, query] = pathname.split('?');
  const normalized = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
  return `${normalized}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function postUrl(slug: string): string {
  return `/${slug}/`;
}

export function pillarUrl(pillar: string): string {
  return `/${pillar}/`;
}

export function categoryUrl(pillar: string, category: string): string {
  return `/${pillar}/${category}/`;
}

export function occasionsIndexUrl(): string {
  return '/occasions/';
}

export function occasionUrl(occasion: string): string {
  return `/occasions/${occasion}/`;
}

export function authorUrl(authorId: string): string {
  return `/authors/${authorId}/`;
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${clean}`;
}
