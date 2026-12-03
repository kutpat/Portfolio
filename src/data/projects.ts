import type { ImageMetadata } from 'astro';
import type { CopyKey } from './copy';
import heimfixPreview from '../assets/projects/heimfix.png';
import axionLanding from '../assets/projects/axion.png';
import ilertLogo from '../assets/projects/ilert-logo.png';

export type SeedPacket = {
  slug: string;
  name: string;
  role: string;
  color: string;
  // Shown framed in the packet's colored band. contain: a logo, centered on white
  image: { src: ImageMetadata; alt: string; fit?: 'cover' | 'contain' };
  facts: { label: CopyKey; value: string }[];
  text: string;
  // Something worth a click, shown as its own box under the text
  feature?: { title: string; source: string; href: string };
  links: { label: string; href: string }[];
};

// The three big seed packets in The Fields
export const featured: SeedPacket[] = [
  {
    slug: 'heimfix',
    name: 'Heimfix',
    role: 'Founder & CEO',
    color: 'var(--harvest)',
    image: {
      src: heimfixPreview,
      alt: 'Heimfix link preview: "Angebote von Handwerkern aus deiner Nähe, mit Preis und Termin."',
    },
    facts: [
      { label: 'variety', value: 'Marketplace for local tradespeople' },
      { label: 'sown', value: 'April 2026' },
      { label: 'sprouted', value: 'Live since Nov 28, 2026' },
      { label: 'region', value: 'Cologne & Leverkusen' },
      { label: 'notes', value: 'TypeScript, React, NestJS, PostgreSQL, Prisma, Docker, monorepo' },
    ],
    text: 'Customers post a job, compare offers and manage the work. I built the entire tech stack and run the company.',
    links: [
      { label: 'heimfix.com', href: 'https://heimfix.com' },
      { label: 'Open the app', href: 'https://app.heimfix.com' },
    ],
  },
  {
    slug: 'axion',
    name: 'Axion Crypto',
    role: 'Co-Founder & CTO',
    color: 'var(--sage)',
    image: { src: axionLanding, alt: 'The Axion landing page with its live performance desk' },
    facts: [
      { label: 'variety', value: 'Crypto trading community' },
      { label: 'sown', value: '2021, still active' },
      { label: 'yield', value: '100,000+ members' },
      { label: 'notes', value: 'Python (discord.py), TypeScript, Next.js, Go, Rust' },
      { label: 'soil', value: 'PostgreSQL, MongoDB, Redis, Docker, Prometheus, Loki' },
    ],
    text: 'Discord bots, subscriptions and payments, moderation and ticketing, analyst tracking, signal processing and event logging. I built and maintain the entire tech stack and designed it to scale.',
    links: [{ label: 'axioncrypto.net', href: 'https://axioncrypto.net' }],
  },
  {
    slug: 'ilert',
    name: 'ilert',
    role: 'AI SRE Engineer',
    color: 'var(--clay)',
    image: { src: ilertLogo, alt: 'ilert logo', fit: 'contain' },
    facts: [
      { label: 'variety', value: 'Day job · AI for incident response' },
      { label: 'sown', value: 'March 2026, Cologne' },
      { label: 'notes', value: 'TypeScript, Rust, Java · MCP, RAG, LLM evals' },
    ],
    text: 'AI agents that help engineers investigate real production incidents: root cause investigation, conversational investigation, incident summaries and postmortems.',
    feature: {
      title: 'A walkthrough of a root cause analysis with ilert AI SRE',
      source: 'My article on the ilert blog',
      href: 'https://www.ilert.com/blog/ai-sre-root-cause-analysis-walkthrough',
    },
    links: [{ label: 'ilert.com', href: 'https://www.ilert.com' }],
  },
];

export type SmallProject = {
  name: string;
  year: string;
  tech: string;
  text: string;
  repo?: string;
  // A file in public/. The link shows up once the file exists.
  pdf?: { label: string; href: string };
};

// "More from the fields", newest first
export const more: SmallProject[] = [
  {
    name: 'Evaluating SemRich',
    year: '2026',
    tech: "Bachelor's thesis, RWTH Aachen · LLM evaluation",
    text: 'A claim-by-claim method, metrics and a desktop tool for judging LLM-based semantic enrichment of interview transcripts. Two raters judged 5,592 generated claims: none contradicted its input.',
    pdf: { label: 'Thesis (PDF)', href: '/thesis.pdf' },
  },
  {
    name: 'Axion Transparency Log',
    year: '2026',
    tech: 'Python',
    text: "Public log of Axion's trading signals: signal ids, record hashes and their anchors.",
    repo: 'https://github.com/kutpat/axion-transparency',
  },
  {
    name: 'Market Stream Gateway',
    year: '2026',
    tech: 'Rust',
    text: 'Fast, robust crypto futures market streams that feed Axion.',
    repo: 'https://github.com/kutpat/market-stream-gateway',
  },
  {
    name: 'Temporal Fusion Transformer',
    year: '2025',
    tech: 'Python, PyTorch',
    text: 'Multi-horizon market regime classification with walk-forward validation.',
    repo: 'https://github.com/kutpat/TFT_Crypto_Trading_Model',
  },
  {
    name: 'SabrBot',
    year: '2024 to now',
    tech: 'Python, asyncio',
    text: 'Event-driven Bybit trading framework with pluggable strategies.',
    repo: 'https://github.com/kutpat/SabrBotV3',
  },
  {
    name: 'Event Logging & Process Mining',
    year: '2025',
    tech: 'Python, Celonis',
    text: 'Event schemas for Axion operations, exported for process mining.',
  },
  {
    name: 'Bird vs. Drone SNN',
    year: '2025',
    tech: 'SNN, optimization',
    text: 'Spiking neural network with ant colony optimization.',
    repo: 'https://github.com/kutpat/Bird_vs_Drone_AML',
  },
  {
    name: 'Signal Classificator',
    year: '2025',
    tech: 'Python, OpenAI API',
    text: 'Structured trading signals from free-text analyst messages.',
    repo: 'https://github.com/kutpat/signal-classification',
  },
  {
    name: 'Multi-Agent Sokoban',
    year: '2025',
    tech: 'Multi-agent systems',
    text: 'Cooperative agents with distributed decision-making.',
    repo: 'https://github.com/kutpat/sokoban-dmas-project',
  },
  {
    name: 'BLL Classroom Helpers',
    year: '2022/23',
    tech: 'Python, Tkinter',
    text: 'Desktop tools for teachers, with a seat-plan generator.',
    repo: 'https://github.com/kutpat/BLL',
  },
  {
    name: 'Pulsewatch',
    year: '2022',
    tech: 'Rust, Tokio, Axum, SQLx',
    text: 'Asynchronous uptime monitoring for websites and APIs.',
    repo: 'https://github.com/kutpat/pulsewatch',
  },
];
