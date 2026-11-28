import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '@data/site';
import { buildOgImage } from '@lib/images';
import { getEffectiveDate, getPublishedPosts } from '@lib/posts';
import { absoluteUrl, postUrl } from '@lib/urls';

export async function GET(context: APIContext) {
  const posts = (await getPublishedPosts())
    .filter((p) => !p.data.noindex)
    .slice(0, 50);

  const items = await Promise.all(
    posts.map(async (post) => {
      const ogSrc = post.data.ogImage ?? post.data.hero?.src;
      const og = ogSrc ? await buildOgImage(ogSrc) : null;
      return {
        title: post.data.title,
        description: post.data.description,
        link: postUrl(post.data.slug),
        pubDate: getEffectiveDate(post),
        ...(og
          ? {
              enclosure: {
                url: absoluteUrl(og.src),
                length: 0,
                type: 'image/jpeg',
              },
            }
          : {}),
      };
    }),
  );

  return rss({
    title: SITE.name,
    description: SITE.tagline,
    site: context.site ?? SITE.url,
    items,
  });
}
