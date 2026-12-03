// One stamp per real milestone. Level = number of unlocked stamps.
// farmOnly: about the chickens, so office mode leaves it out
export type Milestone = { when: string; name: string; text: string; locked?: boolean; farmOnly?: boolean };

export const milestones: Milestone[] = [
  { when: '2021', name: 'Hello World', text: 'Started Axion' },
  { when: 'Oct 2023', name: 'Planted Roots', text: 'CS at RWTH' },
  { when: '2024', name: 'First Flock', text: 'Five founding hens', farmOnly: true },
  { when: 'Sep 2025', name: 'Across the Sands', text: 'Semester in Oman' },
  { when: 'Mar 2026', name: 'AI Wrangler', text: 'Joined ilert' },
  { when: 'May 2026', name: 'First Hatch', text: '7 Orpington chicks', farmOnly: true },
  { when: 'Aug 2026', name: 'Six-Figure Flock', text: 'Axion hit 100k' },
  { when: 'Sep 2026', name: 'Bachelor of the Fields', text: 'B.Sc. in standard time' },
  { when: 'Oct 2026', name: 'Master in the Making', text: 'Started the M.Sc.' },
  { when: 'Nov 28, 2026', name: 'Grand Opening', text: 'Heimfix went live' },
  { when: 'Locked', name: 'Master Cultivator', text: 'Finish the M.Sc.', locked: true },
];

export const level = milestones.filter((m) => !m.locked).length;
export const nextUp = milestones.find((m) => m.locked);
export const levelTitle = 'Software Farmer';
