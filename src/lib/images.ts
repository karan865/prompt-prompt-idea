import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export interface ResponsiveGalleryImage {
  src480: string;
  src960: string;
  srcset: string;
  downloadJpg: string;
  width: number;
  height: number;
}

/**
 * Central image optimization pipeline (Section 12.3).
 * Generates ONLY:
 * - WebP at 480w and 960w (srcset)
 * - 1080px JPG for Download HD button
 * Keeping all URL logic here makes future Cloudflare R2 migration seamless.
 */
export async function buildGalleryImageSet(image: ImageMetadata): Promise<ResponsiveGalleryImage> {
  const [w480, w960, jpg1080] = await Promise.all([
    getImage({ src: image, width: Math.min(480, image.width), format: 'webp', quality: 82 }),
    getImage({ src: image, width: Math.min(960, image.width), format: 'webp', quality: 84 }),
    getImage({ src: image, width: Math.min(1080, image.width), format: 'jpeg', quality: 88 }),
  ]);

  return {
    src480: w480.src,
    src960: w960.src,
    srcset: `${w480.src} 480w, ${w960.src} 960w`,
    downloadJpg: jpg1080.src,
    width: w960.attributes.width ? Number(w960.attributes.width) : image.width,
    height: w960.attributes.height ? Number(w960.attributes.height) : image.height,
  };
}

export async function buildHeroImageSet(image: ImageMetadata): Promise<{
  src480: string;
  src960: string;
  srcset: string;
  width: number;
  height: number;
}> {
  const [w480, w680, w960] = await Promise.all([
    getImage({ src: image, width: Math.min(480, image.width), format: 'webp', quality: 76 }),
    getImage({ src: image, width: Math.min(680, image.width), format: 'webp', quality: 76 }),
    getImage({ src: image, width: Math.min(960, image.width), format: 'webp', quality: 78 }),
  ]);

  return {
    src480: w480.src,
    src960: w960.src,
    srcset: `${w480.src} 480w, ${w680.src} 680w, ${w960.src} 960w`,
    width: w960.attributes.width ? Number(w960.attributes.width) : image.width,
    height: w960.attributes.height ? Number(w960.attributes.height) : image.height,
  };
}

export async function buildOgImage(image: ImageMetadata): Promise<{
  src: string;
  width: number;
  height: number;
}> {
  const og = await getImage({
    src: image,
    width: 1200,
    height: 630,
    fit: 'cover',
    format: 'jpeg',
    quality: 86,
  });

  return {
    src: og.src,
    width: 1200,
    height: 630,
  };
}
