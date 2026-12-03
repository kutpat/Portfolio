// Tool Shed: one shelf per group, one jar per skill. Names only, no levels.
export const shelves: { name: string; jars: string[] }[] = [
  { name: 'Languages', jars: ['TypeScript', 'Python', 'Rust', 'Java', 'Go', 'C'] },
  {
    name: 'Web & backend',
    jars: ['React', 'NestJS', 'PostgreSQL', 'Prisma', 'Vite', 'Tailwind', 'NoSQL', 'WebSockets'],
  },
  {
    name: 'AI engineering',
    jars: ['AI agents', 'MCP', 'RAG', 'LLM evals', 'A2A / A2UI', 'Rig'],
  },
  { name: 'ML & data', jars: ['PyTorch', 'Time series', 'Pandas', 'Process mining'] },
  { name: 'Infrastructure', jars: ['Docker', 'Linux', 'Git', 'Grafana'] },
];
