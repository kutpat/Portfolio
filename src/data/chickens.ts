// Photos: src/assets/photos/chickens/<slug>.jpg (alumni: photos/alumni/, hatchery: photos/hatchery/)
export type Chicken = {
  slug: string;
  name?: string;
  breed: string;
  title?: string;
  since: string;
  note?: string;
  // A loop in public/clips instead of a photo
  video?: string;
};

export const flock: Chicken[] = [
  {
    slug: 'heribert',
    name: 'Heribert',
    breed: 'Orpington rooster',
    title: 'Chief Security Officer',
    since: 'Hatched him myself, May 2026',
  },
  {
    slug: 'sisi',
    name: 'Sisi',
    breed: 'Bovan hen',
    title: 'Founding Board Member',
    since: 'Founding flock, since 2024',
    note: 'Blind in one eye. The last of the founding five.',
  },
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
export const alumni: Chicken[] = [
  { slug: 'ronaldo', name: 'Ronaldo', breed: 'Orpington rooster', since: 'First to hatch, May 2026' },
  { slug: 'brothers', name: "Heribert's brothers", breed: 'Orpington roosters', since: 'Hatched May 2026' },
  { slug: 't-bag', name: 'T-bag', breed: 'Sussex hen', since: 'Founding flock, 2024' },
  { slug: 'rotbart', name: 'Rotbart', breed: 'Bovan hen', since: 'Founding flock, 2024' },
  { slug: 'other-bovan', breed: 'Bovan hen', since: 'Founding flock, 2024' },
  {
    slug: 'sussex-run',
    name: 'The Sussex pair',
    breed: 'Sussex hens',
    since: 'Founding flock, July 2025',
    note: 'T-bag and the other Sussex.',
    video: 'sussex-run',
  },
]

// The founding flock of 2024 was five hens: Sisi, Rotbart, T-bag, one more Sussex and one more Bovan.
// The hatch of May 2026: seven chicks, five roosters (Heribert, Ronaldo, three more) and two hens.
// Photos from photos/hatchery/<slug>, loops from public/clips/<video>
export const hatchery: { slug?: string; video?: string; caption: string }[] = [
  { slug: '1-candling', caption: 'Candling the eggs' },
  { video: 'hatch-first', caption: 'May 8: Ronaldo, first out' },
  { video: 'hatch-fluffy', caption: 'A few hours later' },
  { video: 'hatch-others', caption: 'Then the others' },
  { slug: '3-brooder', caption: 'May 10: in the brooder' },
  { video: 'june-lawn', caption: 'June: garden time' },
  { slug: '4-july', caption: 'July: getting big' },
  { slug: '5-september', caption: 'September: all grown up' },
]

export const hatcheryText =
  'May 2026: seven Orpington chicks hatched on the farm, Ronaldo first. Five roosters, two hens. Three stayed: Heribert and two hens from the same hatch.';

export const hallText =
  "T-bag and Rotbart from the founding flock, plus one more Sussex and one more Bovan. Ronaldo and three more of Heribert's brothers from the hatch. Coop alumni and part of the farm's story.";
