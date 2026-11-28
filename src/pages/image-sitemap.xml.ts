import type { APIRoute } from 'astro';
import { buildGalleryImageSet, buildHeroImageSet } from '@lib/images';
import { getPublishedPosts } from '@lib/posts';
import { absoluteUrl, postUrl } from '@lib/urls';

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).filter((p) => !p.data.noindex);

  const urlNodes = await Promise.all(
    posts.map(async (post) => {
      const pageUrl = absoluteUrl(postUrl(post.data.slug));
      const hero = post.data.hero?.src ? await buildHeroImageSet(post.data.hero.src) : null;
      const gallery = await Promise.all(
        post.data.gallery
          .filter((g) => Boolean(g.src))
          .map(async (g) => buildGalleryImageSet(g.src!)),
      );

      const imageLocs = [
        ...(hero ? [absoluteUrl(hero.src960)] : []),
        ...gallery.map((g) => absoluteUrl(g.downloadJpg)),
      ];
      if (imageLocs.length === 0) return '';

      const imageTags = imageLocs
        .map(
          (loc) => `    <image:image>
      <image:loc>${escapeXml(loc)}</image:loc>
    </image:image>`,
        )
        .join('\n');

      return `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
${imageTags}
  </url>`;
    }),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes.filter(Boolean).join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
