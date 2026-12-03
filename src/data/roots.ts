export type RootEntry = {
  when: string;
  title: string;
  org: string;
  href?: string;
  text: string;
  extra?: string[];
};

export const work: RootEntry[] = [
  {
    when: 'Mar 2026 to now',
    title: 'AI SRE Engineer',
    org: 'ilert, Cologne',
    href: 'https://www.ilert.com',
    text: 'AI agents for incident response: root cause investigation, conversational investigation, incident summaries and postmortems.',
  },
  {
    when: 'Apr 2026 to now',
    title: 'Founder & CEO',
    org: 'Heimfix',
    href: 'https://heimfix.com',
    text: 'Marketplace for local tradespeople in Cologne and Leverkusen. Built the entire tech stack, live since Nov 28, 2026.',
  },
  {
    when: '2021 to now',
    title: 'Co-Founder & CTO',
    org: 'Axion Crypto',
    href: 'https://axioncrypto.net',
    text: 'Built and maintain the entire tech stack: bots, payments, moderation, ticketing, signal processing and automation for a community of 100,000+ members.',
  },
];

export const education: RootEntry[] = [
  {
    when: 'Oct 2026 to now',
    title: 'M.Sc. Computer Science',
    org: 'RWTH Aachen',
    text: 'Focus on AI and AI agents, IT security, cybersecurity and cryptography.',
  },
  {
    when: 'Oct 2023 to Sep 2026',
    title: 'B.Sc. Computer Science',
    org: 'RWTH Aachen',
    text: 'Finished in standard time. Thesis: Analytical Evaluation of Semantic Enrichment for Semi-Structured Interview Transcripts.',
    extra: [
      'Lab course: embedded operating system in C on an ATmega microcontroller',
      'Lab course: multi-agent AI text adventure',
    ],
  },
  {
    when: 'Sep 2025 to Jan 2026',
    title: 'Semester abroad',
    org: 'GUtech, Oman',
    text: 'Advanced Machine Learning, Decision Making for Autonomous Systems, Blockchain & Cryptography, Ethical Hacking, Disaster Recovery & Business Continuity.',
  },
];
