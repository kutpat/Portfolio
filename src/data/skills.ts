// Tool Shed: one tag on the tool rail per group. Names only, no levels.
// farmOnly groups stay out of the office mode skills list.
export const toolGroups: { name: string; tools: string[]; farmOnly?: boolean }[] = [
  { name: 'Languages', tools: ['TypeScript', 'Python', 'Rust', 'Java', 'Go', 'C'] },
  {
    name: 'Web & backend',
    tools: ['React', 'NestJS', 'PostgreSQL', 'Prisma', 'Vite', 'Tailwind', 'NoSQL', 'WebSockets'],
  },
  {
    name: 'AI engineering',
    tools: ['AI agents', 'MCP', 'RAG', 'LLM evals', 'A2A / A2UI', 'Rig'],
  },
  { name: 'ML & data', tools: ['PyTorch', 'Time series', 'Pandas', 'Process mining'] },
  { name: 'Infrastructure', tools: ['Docker', 'Linux', 'Git', 'Grafana'] },
  {
    name: 'Gardening',
    tools: ['Spade', 'Rake', 'Hoe', 'Pruning shears', 'Watering can', 'Hose', 'Wheelbarrow'],
    farmOnly: true,
  },
];
