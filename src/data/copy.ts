// Every string that differs between farm mode and office mode.
// Render with <M k="..." /> (both versions land in the HTML, CSS shows one).

export type ModeString = { farm: string; office: string };

export const copy = {
  brand: { farm: 'The Code Farm', office: 'Taylan Kutbay' },

  heroTitle: { farm: 'Growing software. Raising chickens.', office: 'Taylan Kutbay, software engineer.' },
  lead: {
    farm: "I'm Taylan Kutbay, a free-range software engineer from Cologne. I build AI agents for incident response at ilert and run Heimfix, my marketplace for local tradespeople. I also lead the tech at Axion, a paid crypto trading community of 100,000+ members, and study for my Master's at RWTH Aachen. Nine chickens keep an eye on things.",
    office:
      'AI SRE Engineer at ilert, Founder & CEO of Heimfix, Co-Founder & CTO of Axion, and M.Sc. Computer Science student at RWTH Aachen.',
  },
  cta: { farm: 'Take the tour', office: 'See projects' },
  stakeStartup: { farm: 'Startup', office: 'Company' },
  stakeVenture: { farm: 'Venture', office: 'Company' },
  stakeJob: { farm: 'Day job', office: 'Role' },
  stakeStudies: { farm: 'Studies', office: 'Studies' },

  fields: { farm: 'The Fields', office: 'Projects' },
  packetBrand: { farm: 'The Code Farm Seed Co.', office: 'Project' },
  variety: { farm: 'Variety', office: 'Type' },
  sown: { farm: 'Sown', office: 'Started' },
  sprouted: { farm: 'Sprouted', office: 'Launched' },
  region: { farm: 'Grows in', office: 'Market' },
  yield: { farm: 'Yield', office: 'Scale' },
  notes: { farm: 'Planting notes', office: 'Stack' },
  soil: { farm: 'Soil', office: 'Data & infra' },
  featureLabel: { farm: 'Field report', office: 'Demo' },
  more: { farm: 'More from the fields', office: 'More projects' },

  roots: { farm: 'The Roots', office: 'Experience & Education' },
  shed: { farm: 'Tool Shed', office: 'Skills' },
  almanac: { farm: 'The Almanac', office: 'Milestones' },
  gate: { farm: 'Farm Gate', office: 'Contact' },
  gateHead: { farm: 'Knock on the barn door.', office: 'Contact' },
  footer: { farm: 'Grown in Cologne · Office mode has the short version', office: 'Farm mode has the full tour' },

  lostTitle: { farm: 'Lost in the fields.', office: 'Page not found.' },
  lostText: {
    farm: "This path doesn't lead anywhere. Heribert checked.",
    office: "The page you're looking for doesn't exist.",
  },
} satisfies Record<string, ModeString>;

export type CopyKey = keyof typeof copy;

// Header navigation. A null label hides the link in that mode.
export const nav: { href: string; farm: string | null; office: string | null }[] = [
  { href: '/#fields', farm: 'The Fields', office: 'Projects' },
  { href: '/#roots', farm: 'The Roots', office: 'Experience' },
  { href: '/#shed', farm: null, office: 'Skills' },
  { href: '/#coop', farm: 'The Coop', office: null },
  { href: '/#almanac', farm: 'The Almanac', office: 'Milestones' },
  { href: '/#gate', farm: 'Farm Gate', office: 'Contact' },
];
