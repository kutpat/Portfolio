// Photos: src/assets/photos/chickens/<slug>.jpg
export type Chicken = {
  slug: string;
  name?: string;
  breed: string;
  title?: string;
  since: string;
  note?: string;
};

export const flock: Chicken[] = [
  {
    slug: 'heribert',
    name: 'Heribert',
    breed: 'Orpington rooster',
    title: 'Chief Security Officer',
    since: 'Hatched him myself, May 2026',
  },
  { slug: 'sisi', name: 'Sisi', breed: 'Bovan hen', title: 'Founding Board Member', since: 'Founding flock, since 2024', note: 'Blind in one eye.' },
  { slug: 'victoria', name: 'Victoria', breed: 'Light Sussex hen', since: 'Joined Nov 2026' },
  { slug: 'marans', breed: 'Marans hen', since: 'Joined Nov 2026', note: 'Black with a white neck.' },
  { slug: 'orpington-hen-1', breed: 'Orpington hen', since: 'Same hatch as Heribert, May 2026' },
  { slug: 'orpington-hen-2', breed: 'Orpington hen', since: 'Same hatch as Heribert, May 2026' },
  { slug: 'koenigsberger-1', breed: 'Königsberger hen', since: 'Joined Nov 2026' },
  { slug: 'koenigsberger-2', breed: 'Königsberger hen', since: 'Joined Nov 2026' },
  { slug: 'lohmann', breed: 'Lohmann Brown hen', since: 'Joined Nov 2026' },
];

// On the homepage
export const coopPreview = ['heribert', 'sisi', 'victoria', 'marans'].map((s) => flock.find((c) => c.slug === s)!);

// Hall of Hens: former flock. Never say why they left.
export const alumni: { name?: string; breed: string }[] = [
  { name: 'T-bag', breed: 'Sussex hen' },
  { name: 'Rotbart', breed: 'Bovan hen' },
  { name: 'Ronaldo', breed: 'Orpington rooster' },
  { breed: 'Sussex hens' },
  { breed: 'Orpington roosters' },
];
