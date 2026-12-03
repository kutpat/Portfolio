// Links to other sites and PDFs open in a new tab, so the farm stays open behind them
export const newTab = (href: string) =>
  /^https?:\/\//.test(href) || href.endsWith('.pdf') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
