export interface AuthorMeta {
  id: string;
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  initials: string;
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
];

export const AUTHOR_MAP = new Map(AUTHORS.map((a) => [a.id, a]));

export function getAuthor(id: string): AuthorMeta {
  return AUTHOR_MAP.get(id) ?? AUTHORS[0];
}
