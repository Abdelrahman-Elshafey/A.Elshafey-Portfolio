// Every project shown on the site lives here.
// - Texts (title, summary, proof label, case study…) are translated in src/locales/*/content.json,
//   under projects.<slug>. Add a new project's texts there in all four languages.
// - Projects appear on the home page in this order; the first one is shown large.
// - `preview` picks the screenshot shown on the project's card (not needed for `minor` projects).
// - `proof` is the one number on the card (its label is translated: projects.<slug>.proofLabel).
// - `caseStudy` (optional) gives the project its own page at /projects/<slug>.
//   `decisionLinks` go with caseStudy.decisions in content.json, in the same order.
//   `demo` adds a live demo section (only 'freutransfer' exists).
//   `architecture` is the diagram: a list of steps from left to right, each with one or more boxes.
// - Leave `github` or `live` as null to hide that button.
// - `team: true` marks a team project; `minor: true` shows it as a short note, not a card.

const github = 'https://github.com/Abdelrahman-Elshafey';

export const projects = [
  {
    slug: 'freutransfer',
    tags: ['TypeScript', 'React', 'Express', 'PostgreSQL', 'Docker'],
    github: `${github}/FreuTransfer`,
    live: 'https://freutransfer.aelshafey.com',
    preview: 'freutransfer',
    proof: '~490',
    caseStudy: {
      stack: [
        'TypeScript',
        'React 19',
        'Tailwind CSS v4',
        'Express 5',
        'Zod',
        'PostgreSQL',
        'Prisma',
        'decimal.js',
        'Vitest',
        'Docker',
        'GitHub Actions',
        'Cloudflare Tunnel',
      ],
      showcase: 'freutransfer',
      demo: 'freutransfer',
      decisionLinks: [
        `${github}/FreuTransfer/blob/main/docs/adr/0003-no-wise-data-frankfurter-and-manual.md`,
        `${github}/FreuTransfer/blob/main/docs/adr/0004-public-access-via-cloudflare-tunnel.md`,
        `${github}/FreuTransfer/blob/main/docs/adr/0014-openapi-from-zod-schemas.md`,
      ],
      architecture: [
        [{ name: 'Browser', note: 'React 19 · Vite' }],
        [{ name: 'Cloudflare Tunnel', note: 'no open port' }],
        [{ name: 'nginx', note: 'CSP · rate limit' }],
        [
          { name: 'API', note: 'Express 5 · Zod' },
          { name: 'Collector', note: 'ECB rate · hourly' },
        ],
        [
          { name: 'Core engine', note: 'decimal.js · pure' },
          { name: 'PostgreSQL', note: 'append-only' },
        ],
      ],
    },
  },
  {
    slug: 'urconnection',
    tags: ['React', 'TypeScript', 'Express', 'PostgreSQL', 'Docker'],
    github: `${github}/UrConnection`,
    live: 'https://urconnections.aelshafey.com',
    preview: 'urconnection',
    proof: '96',
    caseStudy: {
      stack: [
        'React 19',
        'TypeScript',
        'Tailwind CSS v4',
        'TanStack Query',
        'Zod',
        'Express 5',
        'PostgreSQL',
        'Docker',
        'GitHub Actions',
      ],
      showcase: 'urconnection',
      // Each decision links to the code that carries it out.
      decisionLinks: [
        `${github}/UrConnection/blob/main/api/src/modules/auth/sessions.repository.ts`,
        `${github}/UrConnection/blob/main/packages/shared/src/schemas/group.ts`,
        `${github}/UrConnection/blob/main/Caddyfile`,
      ],
      architecture: [
        [{ name: 'Browser', note: 'React 19 · TanStack Query' }],
        [{ name: 'Caddy', note: 'HTTPS · CSP' }],
        [{ name: 'API', note: 'Express 5 · sessions' }],
        [
          { name: 'PostgreSQL', note: 'Kysely' },
          { name: 'Garage', note: 'S3 · avatars' },
        ],
        [{ name: 'Cloudflare R2', note: 'off-site backups' }],
      ],
    },
  },
  {
    slug: 'harmonysmiles',
    tags: ['TypeScript', 'Express', 'PostgreSQL', 'JWT', 'Bootstrap'],
    github: `${github}/HarmonySmiles`,
    live: null,
    team: true,
    preview: 'harmonysmiles',
    proof: '12',
    caseStudy: {
      stack: ['TypeScript', 'Node.js', 'Express 5', 'PostgreSQL', 'Zod', 'JWT', 'bcrypt', 'Bootstrap 5', 'Render'],
      showcase: 'harmonysmiles',
      // HarmonySmiles' current code lives on its `dev` branch.
      decisionLinks: [
        `${github}/HarmonySmiles/blob/dev/database/schema.sql`,
        `${github}/HarmonySmiles/tree/dev/backend/src/services`,
        `${github}/HarmonySmiles/blob/dev/backend/src/utils/clinicTime.ts`,
      ],
      architecture: [
        [{ name: 'Website', note: 'HTML · Bootstrap 5' }],
        [{ name: 'API', note: 'Express 5 · Zod · JWT' }],
        [{ name: 'Services', note: 'clinic rules · transactions' }],
        [{ name: 'PostgreSQL', note: 'partial unique index' }],
      ],
    },
  },
  {
    slug: 'personal-portfolio',
    tags: ['React', 'Tailwind CSS', 'Vite', 'i18next', 'Figma to Code'],
    github: `${github}/A.Elshafey-Portofolio`,
    live: 'https://www.aelshafey.com',
    minor: true,
    caseStudy: {
      stack: ['React 19', 'React Router 8', 'Vite 8', 'Tailwind CSS v4', 'Motion', 'react-i18next', 'Figma', 'Vercel'],
      showcase: 'portfolio',
      decisionLinks: [
        `${github}/A.Elshafey-Portofolio/blob/main/src/index.css`,
        `${github}/A.Elshafey-Portofolio/blob/main/src/i18n.js`,
        `${github}/A.Elshafey-Portofolio/blob/main/vercel.json`,
      ],
    },
  },
];

export function getProject(slug) {
  return projects.find((project) => project.slug === slug);
}
