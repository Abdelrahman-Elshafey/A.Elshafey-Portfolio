// Texts that change per language (role, pitch, about, location…) live in src/locales/*/content.json.
export const profile = {
  name: 'Abdelrahman Elshafey',
  email: 'abdelrahmanhamedg@gmail.com',
  cv: '/cv/Abdelrahman-Elshafey-CV.pdf',
  links: {
    github: 'https://github.com/Abdelrahman-Elshafey',
    linkedin: 'https://www.linkedin.com/in/abdelrahman-elshafey-466752176/',
  },
};

// The proof row under the intro: a number and what it means.
// Captions are translated in src/locales/*/content.json (highlights.<key>).
export const highlights = [
  { key: 'shipped', title: '3' },
  { key: 'tests', title: '~490' },
  { key: 'business', title: '5+' },
  { key: 'ventures', title: '2' },
];

// Work history, newest first. Role, company and details are translated (experience.<key>);
// `end: null` means "present".
export const experience = [
  { key: 'developer', start: '05/2025', end: null },
  { key: 'seller', start: '03/2024', end: '09/2025' },
  { key: 'trainer', start: '03/2022', end: '11/2026' },
  { key: 'accounting', start: '03/2020', end: '01/2023' },
];

export const education = { key: 'bachelor', start: '2014', end: '2018' };

// The three ideas in "How I work"; texts in src/locales/*/content.json (approach.<key>).
export const approach = ['business', 'ownership', 'ai'];

// "Stack I ship with": the core technologies, each with the projects (slugs) that use it.
// Names stay as they are in every language; the project names come from content.json.
export const coreStack = [
  { name: 'TypeScript', projects: ['freutransfer', 'urconnection', 'harmonysmiles'] },
  { name: 'React', projects: ['freutransfer', 'urconnection', 'personal-portfolio'] },
  { name: 'Node.js & Express', projects: ['freutransfer', 'urconnection', 'harmonysmiles'] },
  { name: 'PostgreSQL', projects: ['freutransfer', 'urconnection', 'harmonysmiles'] },
  { name: 'Zod', projects: ['freutransfer', 'urconnection', 'harmonysmiles'] },
  { name: 'Tailwind CSS', projects: ['freutransfer', 'urconnection', 'personal-portfolio'] },
  { name: 'Docker', projects: ['freutransfer', 'urconnection'] },
  { name: 'Vitest', projects: ['freutransfer', 'urconnection'] },
  { name: 'GitHub Actions', projects: ['freutransfer', 'urconnection'] },
];

// The other tools I have used, listed in one line.
export const otherTools = [
  'TanStack Query',
  'React Hook Form',
  'React Router',
  'Prisma',
  'Kysely',
  'OAuth 2.0',
  'S3 storage',
  'Testcontainers',
  'Nginx',
  'Caddy',
  'Cloudflare',
  'Linux VPS',
];

// The "AI & business" line; texts in content.json (businessSkills.<key>).
export const businessSkills = ['aiAgents', 'multiModel', 'requirements', 'accounting', 'payroll', 'sales', 'ecommerce'];
