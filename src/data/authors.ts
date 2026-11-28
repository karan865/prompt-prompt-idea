import type { ImageMetadata } from 'astro';
import karanAvatar from '@assets/authors/karan-kumar-yadav.jpg';

export interface AuthorMeta {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  initials: string;
  avatar?: ImageMetadata;
  socials?: {
    instagram?: string;
  };
}

export const AUTHORS: AuthorMeta[] = [
  {
    id: 'team',
    name: 'Photo Prompt Ideas Editorial Team',
    role: 'Prompt Engineers & Visual Designers',
    bio: 'Our editorial team tests every AI prompt across Gemini and ChatGPT, curates downloadable wishes graphics, and verifies photography size standards before publishing.',
    expertise: ['Gemini Image Prompts', 'ChatGPT Portrait Editing', 'Festive Greeting Design', 'Print & ID Photo Specs'],
    initials: 'PP',
  },
  {
    id: 'karan-kumar-yadav',
    name: 'Karan Kumar Yadav',
    role: 'Software Engineer & AI Prompt Creator',
    bio: 'Software Engineer who tests and refines AI photo prompts across Google Gemini and ChatGPT, focusing on realistic face preservation, Indian festive looks, and clean copy-paste workflows.',
    expertise: ['Gemini Image Prompts', 'ChatGPT Portrait Editing', 'AI Face-Lock Prompting', 'Software Engineering'],
    initials: 'KY',
    avatar: karanAvatar,
    socials: {
      instagram: 'https://www.instagram.com/karankryadav3/',
    },
  },
];

export const AUTHOR_MAP = new Map(AUTHORS.map((a) => [a.id, a]));

export function getAuthor(id: string): AuthorMeta {
  return AUTHOR_MAP.get(id) ?? AUTHORS[0];
}
