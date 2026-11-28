import { SITE } from '@data/site';
import type { AuthorMeta } from '@data/authors';
import { absoluteUrl, authorUrl, postUrl } from './urls';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface GallerySchemaImage {
  contentUrl: string;
  name: string;
  caption: string;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = Object.values(SITE.socials).filter(
    (url): url is string => Boolean(url && url.trim()),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/favicon.svg`,
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    publisher: { '@id': `${SITE.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/search/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export function buildBlogPostingSchema(params: {
  headline: string;
  description: string;
  url: string;
  images: string[];
  datePublished: Date;
  dateModified: Date;
  author: AuthorMeta;
  articleSection: string;
}): Record<string, unknown> {
  const isOrgAuthor = params.author.id === 'team';
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: params.headline,
    description: params.description,
    image: params.images.map((img) => absoluteUrl(img)),
    datePublished: params.datePublished.toISOString(),
    dateModified: params.dateModified.toISOString(),
    author: isOrgAuthor
      ? {
          '@type': 'Organization',
          name: params.author.name,
          url: absoluteUrl(authorUrl(params.author.id)),
        }
      : {
          '@type': 'Person',
          name: params.author.name,
          url: absoluteUrl(authorUrl(params.author.id)),
          ...(params.author.socials?.instagram
            ? { sameAs: [params.author.socials.instagram] }
            : {}),
        },
    publisher: { '@id': `${SITE.url}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(params.url),
    },
    articleSection: params.articleSection,
    inLanguage: 'en',
  };
}

export function buildImageObjectSchemas(images: GallerySchemaImage[]): Record<string, unknown>[] {
  const licenseUrl = absoluteUrl('/image-license/');
  return images.map((img) => ({
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: absoluteUrl(img.contentUrl),
    name: img.name,
    caption: img.caption,
    description: img.caption,
    creator: {
      '@type': 'Organization',
      name: SITE.name,
    },
    creditText: SITE.name,
    copyrightNotice: `© ${new Date().getFullYear()} ${SITE.name}`,
    license: licenseUrl,
    acquireLicensePage: licenseUrl,
  }));
}

export function buildFaqSchema(faqs: Array<{ q: string; a: string }>): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildCollectionPageSchema(params: {
  name: string;
  description: string;
  url: string;
  posts: Array<{ title: string; slug: string }>;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: params.name,
    description: params.description,
    url: absoluteUrl(params.url),
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: params.posts.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: absoluteUrl(postUrl(p.slug)),
        name: p.title,
      })),
    },
  };
}

export function buildProfilePageSchema(author: AuthorMeta): Record<string, unknown> {
  const isOrg = author.id === 'team';
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(authorUrl(author.id)),
    mainEntity: {
      '@type': isOrg ? 'Organization' : 'Person',
      name: author.name,
      description: author.bio,
      url: absoluteUrl(authorUrl(author.id)),
      ...(!isOrg && author.socials?.instagram
        ? { sameAs: [author.socials.instagram] }
        : {}),
    },
  };
}

export function buildPromptItemListSchema(params: {
  url: string;
  items: Array<{ id?: string; title?: string; image?: string }>;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.title || `Prompt #${idx + 1}`,
      url: absoluteUrl(`${params.url}#${item.id || `prompt-${idx + 1}`}`),
      ...(item.image ? { image: absoluteUrl(item.image) } : {}),
    })),
  };
}
