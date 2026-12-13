// Central copy and navigation. Pages read from here so a text change is one edit.

export const site = {
  name: 'Orbia',
  url: 'https://get-orbia.com',
  tagline: 'The intelligence layer for your product.',
  audience: 'For AI-native product companies',
  description:
    'Orbia connects customer evidence, product decisions and engineering execution in one memory, and turns them into evidence-backed decisions and agent-ready specs.',
  email: 'hello@get-orbia.com', // TODO: confirm public contact address
  social: {
    linkedin: 'https://www.linkedin.com/', // TODO: company page
    x: 'https://x.com/', // TODO: company handle
  },
};

export type NavChild = { label: string; href: string; desc: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const nav: NavItem[] = [
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Dev-ready spec', href: '/products#spec', desc: 'From idea to implementation-ready spec in minutes.' },
      { label: 'Engineering ticket', href: '/products#ticket', desc: 'Tickets ready to assign, importable into Linear.' },
      { label: 'Decision record', href: '/products#decision', desc: 'What was decided, what was considered, and why.' },
    ],
  },
  {
    label: 'Platform',
    href: '/platform',
    children: [
      { label: 'Integrations', href: '/platform#integrations', desc: 'Connect the tools your team already uses.' },
      { label: 'Closed-Loop', href: '/platform#loop', desc: 'From evidence to decision to outcome.' },
      { label: 'Memory Explorer', href: '/platform#memory', desc: 'Ask why any decision was made.' },
      { label: 'Security', href: '/platform#security', desc: 'Human-approved, isolated, never used for training.' },
    ],
  },
  {
    label: 'Solutions',
    href: '/solutions',
    children: [
      { label: 'From noise to decisions', href: '/solutions#problems', desc: 'What breaks today and what Orbia fixes.' },
      { label: 'The Orbia difference', href: '/solutions#difference', desc: 'Why agent memory is not enough.' },
      { label: 'By role', href: '/solutions#roles', desc: 'Founders, product leads, engineering leads.' },
    ],
  },
  { label: 'FAQ', href: '/faq' },
  { label: 'Company', href: '/company' },
  { label: 'Blog', href: '/blog' },
];

export const footerNav = [
  { title: 'Products', links: [['Dev-ready spec', '/products#spec'], ['Engineering ticket', '/products#ticket'], ['Decision record', '/products#decision']] },
  { title: 'Platform', links: [['Integrations', '/platform#integrations'], ['Closed-Loop', '/platform#loop'], ['Memory Explorer', '/platform#memory'], ['Security', '/platform#security']] },
  { title: 'Solutions', links: [['Problems we solve', '/solutions#problems'], ['The Orbia difference', '/solutions#difference'], ['By role', '/solutions#roles']] },
  { title: 'Company', links: [['About', '/company'], ['Blog', '/blog'], ['FAQ', '/faq'], ['Get a Live Demo', '/demo']] },
] as const;

export const pillars = [
  { n: '01', key: 'Connect', label: 'Connect your stack' },
  { n: '02', key: 'Decide', label: 'Make evidence-backed decisions' },
  { n: '03', key: 'Hand off', label: 'Connect to any AI agent' },
  { n: '04', key: 'Ship', label: 'Generate dev-ready artifacts' },
];

// Problem → result pairs (from the "Skip the noise / Result" block on get-orbia.com)
export const problems = [
  {
    n: '01',
    noise: { title: 'Lost context', body: "Customer calls, product usage data, support tickets, engineering decisions and product strategies stay in separate silos. Decisions are made with incomplete context because the relationships between them aren't established." },
    result: { title: 'From evidence to decision', body: 'All this scattered data is automatically clustered. It turns into prioritized opportunities and decisions approved by PMs.' },
  },
  {
    n: '02',
    noise: { title: 'No decision memory', body: "Teams can't find why a decision made three months ago was made. The same discussion repeats, with the same mistakes." },
    result: { title: 'From decision to implementation', body: 'The same memory carries the "why is this needed" context to coding agents in a technical format, completely.' },
  },
  {
    n: '03',
    noise: { title: 'AI agents need context', body: 'You need to give coding agents not just what to do, but the context of "why is this needed, what has been tried before."' },
    result: { title: 'From outcome to learning', body: 'Every decision shipped to production is compared with actual results. The system learns which decisions worked.' },
  },
];

export const loop = [
  { n: '01', id: 'evidence', title: 'Evidence Flow', body: 'Slack, support and call signals are automatically clustered and gathered into one flow. Nothing gets lost.', output: 'Clustered problems with every source attached' },
  { n: '02', id: 'approval', title: 'Approval Screen', body: 'The LLM suggests a relationship, you approve with one click. The approved relationship is permanently written to memory.', output: 'Human-approved links in the knowledge graph' },
  { n: '03', id: 'memory', title: 'Memory Explorer', body: 'Ask "Why did we make this decision?" and get the answer with the source Slack thread, PR and reasoning chain.', output: 'Cited answers, from today back to day one' },
  { n: '04', id: 'prioritization', title: 'Prioritization', body: 'A prioritized list backed by RICE score and source evidence count.', output: 'A ranked backlog you can defend' },
  { n: '05', id: 'spec', title: 'Spec Approval', body: 'Highlights missing scenarios with a readiness score. Approved specs are sent directly to the agent.', output: 'Agent-ready specs with a readiness score' },
  { n: '06', id: 'outcome', title: 'Outcome Tracking', body: 'Predicted impact is compared with actual results. Learnings are fed back into memory.', output: 'A memory that learns which bets paid off' },
];

export const artifacts = [
  { id: 'spec', tag: 'Spec', title: 'Dev-ready spec', body: 'Go from idea to implementation in minutes. Scope, user stories, acceptance criteria, edge cases, dependencies and success metrics, generated from real product context.' },
  { id: 'ticket', tag: 'Linear Ticket', title: 'Engineering ticket', body: "A ticket that's ready to assign. Priority, labels, acceptance criteria, linked evidence and implementation context. Import directly into Linear." },
  { id: 'decision', tag: 'Decision Doc', title: 'Decision record', body: 'What was decided, what was considered, and why. Keeps the team aligned as the product and context grow.' },
];

export const difference = {
  intro: "Cursor and Claude Code can now connect to Slack, GitHub and Jira. But they ask from scratch every time. Orbia doesn't ask; it remembers.",
  agents: {
    label: 'Coding agents',
    title: 'Temporary memory, shallow context',
    body: "Agents work with momentary context windows. They scan data temporarily but can't build a permanent structure; when the session ends, the context is lost.",
    points: ['Context must be rebuilt from scratch for every new task.', "They can't establish structural, deep relationships between data.", "Prone to hallucination because there's no human approval."],
  },
  orbia: {
    label: 'Orbia',
    title: 'Enterprise memory that never forgets',
    body: 'Every validated relationship is written into a permanent knowledge graph. You never have to explain the same context to AI again.',
    points: ['Connects data.', 'Still knows exactly why product decisions from months ago were made.', 'Builds a human-approved closed loop from evidence to code.'],
  },
};

export const orbitInputs = ['Customer calls', 'Product usage data', 'Support tickets', 'Engineering decisions', 'Product strategies'];

export const roles = [
  { title: 'Founders & CTOs', body: 'Move fast with coding agents without building the wrong thing. Keep technical decisions tied to what customers actually need.', points: ['Stop re-explaining context to agents', 'See why every feature exists', 'Spend engineering time on proven problems'] },
  { title: 'Product leads', body: 'Turn scattered feedback into a ranked, evidence-backed roadmap, and keep the rationale for every call you make.', points: ['Prioritize with RICE and real evidence', 'Approve relationships in one click', 'Hand off specs that are ready to build'] },
  { title: 'Engineering leads', body: 'Get specs that carry the "why", the history and the constraints, so your team and your agents build it right the first time.', points: ['Acceptance criteria with edge cases', 'Past technical decisions in context', 'Linked evidence on every ticket'] },
];

export const faqs = [
  { q: 'What makes Orbia different from product intelligence tools?', a: 'Product intelligence tools summarize feedback. Orbia goes further: it links feedback to product data and engineering decisions in a permanent, human-approved knowledge graph, keeps the reasoning behind every decision, and turns validated decisions into specs that coding agents can build from.' },
  { q: 'What is an Agent-Ready Spec?', a: 'An implementation-ready spec generated from validated evidence and product decisions. It includes objectives, scope, acceptance criteria, historical technical decisions and implementation context. Missing scenarios are highlighted with a readiness score so a PM can review and approve it before it goes to Claude Code or Cursor.' },
  { q: 'How does Human-in-the-Loop work?', a: 'Orbia suggests; people decide. When the model proposes a relationship, for example that a support ticket belongs to a known problem, a PM approves or rejects it in one click. Only approved relationships are written to memory, and every spec needs approval before it is sent to an agent.' },
  { q: 'What is the Closed-Loop system?', a: 'Evidence flows in, is clustered and approved, becomes a prioritized decision, then a spec. After the work ships, predicted impact is compared with actual results and the learnings are written back to memory. Each cycle makes the next decision better informed.' },
  { q: 'Is my company data secure?', a: "Each customer's data is isolated, credentials are encrypted at rest, and access follows least privilege. Your data is never used to train models. We are happy to walk your security team through the details." },
  { q: 'Does AI make decisions automatically?', a: 'No. Orbia recommends and shows the evidence behind each recommendation. Decisions are always approved by a person on your team.' },
  { q: 'Can I control what evidence is used?', a: 'Yes. You choose which sources and channels are connected, you can exclude any item, and every recommendation lists the exact evidence it used so you can inspect or remove it.' },
  { q: 'Which tools does Orbia integrate with?', a: 'Sources include Intercom, Zendesk, Slack, GitHub, Amplitude, Mixpanel, Linear, Jira, Notion, Asana and Confluence. Specs and context can be delivered to Cursor, Claude Code, GitHub Copilot, Devin and OpenAI Codex.' },
  { q: 'Can AI coding agents use Orbia directly?', a: 'Yes. Agents connect to Orbia through MCP, so they can pull approved specs and ask why something was decided, instead of asking you from scratch every time.' },
];

export const sourceTools = ['intercom', 'zendesk', 'slack', 'github', 'amplitude', 'mixpanel', 'linear', 'jira', 'notion', 'asana', 'confluence'] as const;
export const agentTools = ['cursor', 'claude-code', 'github-copilot', 'devin', 'openai-codex'] as const;
export const toolNames: Record<string, string> = {
  intercom: 'Intercom', zendesk: 'Zendesk', slack: 'Slack', github: 'GitHub', amplitude: 'Amplitude', mixpanel: 'Mixpanel', linear: 'Linear', jira: 'Jira', notion: 'Notion', asana: 'Asana', confluence: 'Confluence',
  cursor: 'Cursor', 'claude-code': 'Claude Code', 'github-copilot': 'GitHub Copilot', devin: 'Devin', 'openai-codex': 'OpenAI Codex',
};

// Personal mailbox domains rejected by the demo form (company email only).
export const freeEmailDomains = [
  'gmail.com', 'googlemail.com', 'hotmail.com', 'hotmail.co.uk', 'outlook.com', 'live.com', 'msn.com', 'yahoo.com', 'yahoo.co.uk', 'ymail.com',
  'icloud.com', 'me.com', 'mac.com', 'aol.com', 'proton.me', 'protonmail.com', 'gmx.com', 'gmx.de', 'mail.com', 'yandex.com', 'yandex.ru',
  'zoho.com', 'hey.com', 'fastmail.com', 'tutanota.com', 'mail.ru', 'qq.com', '163.com', 'hotmail.com.tr', 'windowslive.com',
];
