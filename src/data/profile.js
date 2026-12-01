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
  { key: 'trainer', start: '03/2022', end: null },
  { key: 'accounting', start: '03/2020', end: '01/2023' },
];

export const education = { key: 'bachelor', start: '2014', end: '2018' };

// The three ideas in "How I work"; texts in src/locales/*/content.json (approach.<key>).
export const approach = ['business', 'ownership', 'ai'];

// Group names are translated (skillGroups.<key>); technology names stay as they are.
// A group with `translate: true` lists keys whose texts live in content.json (businessSkills.<key>).
export const skillGroups = [
  {
    key: 'business',
    translate: true,
    skills: ['aiAgents', 'multiModel', 'requirements', 'accounting', 'payroll', 'sales', 'ecommerce'],
  },
  {
    key: 'frontend',
    skills: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'TanStack Query',
      'React Router',
      'React Hook Form',
      'HTML5',
      'CSS3',
    ],
  },
  {
    key: 'backend',
    skills: [
      'Node.js',
      'Express',
      'PostgreSQL',
      'Kysely',
      'Prisma',
      'REST APIs',
      'Zod',
      'Auth & Sessions',
      'OAuth 2.0',
      'S3 Storage',
    ],
  },
  {
    key: 'devops',
    skills: ['Docker', 'GitHub Actions (CI/CD)', 'Linux VPS', 'Nginx', 'Caddy', 'Cloudflare'],
  },
  {
    key: 'tools',
    skills: ['Vitest', 'Testcontainers', 'Git', 'Postman', 'ESLint', 'Monorepos', 'Web Security'],
  },
];
