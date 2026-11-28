// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';
import { getPostSitemapMeta } from './scripts/sitemap-meta.mjs';
import { PILLARS, CATEGORIES, OCCASIONS } from './scripts/taxonomy-slugs.mjs';

const siteUrl = (process.env.PUBLIC_SITE_URL || 'https://photopromptideas.com').replace(/\/+$/, '');
const meta = getPostSitemapMeta();

const thinHubPaths = new Set();
for (const p of PILLARS) {
  if ((meta.pillarCounts?.get(p) || 0) < 3) thinHubPaths.add(`/${p}/`);
}
for (const c of CATEGORIES) {
  if ((meta.categoryCounts?.get(c) || 0) < 3) thinHubPaths.add(`/${c}/`);
}
for (const o of OCCASIONS) {
  if ((meta.occasionCounts?.get(o) || 0) < 3) thinHubPaths.add(`/occasions/${o}/`);
}

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  integrations: [
    mdx(),
    icon(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (meta.excludedPaths.has(pathname)) return false;
        if (thinHubPaths.has(pathname)) return false;
        // Author pages with no published posts are noindex; keep them out of the sitemap too.
        const authorMatch = pathname.match(/^\/authors\/([^/]+)\/$/);
        if (authorMatch && !(meta.authorCounts?.get(authorMatch[1]) > 0)) return false;
        return true;
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        const lastmod = meta.lastmodMap.get(pathname);
        if (lastmod) {
          item.lastmod = lastmod;
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
