import { SITE } from '@data/site';
import { ensureTrailingSlash, absoluteUrl } from './urls';

export function formatPostTitle(rawTitle: string, seoTitle?: string): string {
  const base = (seoTitle || rawTitle).trim();
  const suffix = ` | ${SITE.name}`;
  if (base.toLowerCase().includes(SITE.name.toLowerCase())) return base;
  if (base.length + suffix.length <= 60) {
    return `${base}${suffix}`;
  }
  return base;
}

export function formatHubTitle(hubName: string): string {
  const suffix = ` | ${SITE.name}`;
  if (hubName.length + suffix.length <= 60) {
    return `${hubName}${suffix}`;
  }
  return hubName;
}

export function buildRobotsContent(noindex = false): string {
  if (noindex) {
    return 'noindex, follow';
  }
  return 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
}

export function buildCanonicalUrl(pathname: string): string {
  return absoluteUrl(ensureTrailingSlash(pathname));
}
