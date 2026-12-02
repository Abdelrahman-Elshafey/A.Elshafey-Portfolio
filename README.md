# Abdelrahman Elshafey — Portfolio

The personal site of a business-minded full-stack developer in Switzerland: who I am, what I have
built, how I work with AI, and how to reach me. In English, German, French and Italian.

**Live:** https://www.aelshafey.com

<img src="src/assets/images/portfolio-desktop.webp" alt="The portfolio home page: name, role, location, permit, languages, a Download CV button and four numbers about my work" width="100%">

## What is on it

- **The facts recruiters screen for first:** name, role, location, work permit, languages and the CV.
- **Projects with case studies:** FreuTransfer, UrConnections and HarmonySmiles, each with real
  screenshots, the business side of the problem, the tech stack and the technical highlights.
- **How I build with AI:** the actual process behind the projects (plans, rules, tests, reviews,
  approvals), with links to the files in each repository.
- **Experience, education, skills and contact**, with a downloadable CV.

## Built with

| Part | Stack |
|---|---|
| App | React 19, React Router 8, Vite 8 |
| Styling | Tailwind CSS v4 (design tokens in `src/index.css`, no other CSS files) |
| Fonts & icons | Inter and Cormorant Garamond served with the site (Fontsource, no Google requests); inline SVG icons in `src/components/icons.jsx` |
| Animations | Motion (entrance, scroll reveals, gliding nav, count-ups), helpers in `src/lib/motion.jsx`; off for visitors who prefer reduced motion |
| Languages | react-i18next; English ships with the page, German, French and Italian load on demand |
| Hosting | Vercel, DNS on Cloudflare; strict Content Security Policy and security headers in `vercel.json` |

## Project structure

| Path | Purpose |
|---|---|
| `src/pages` | Home, case study and "How I build with AI" pages |
| `src/components` | Layout, top bar, cards, logo, the FreuTransfer live demo and other shared pieces |
| `src/data` | Profile, experience, skills and projects (links, tags, stacks) |
| `src/locales/<lang>` | All texts: `common.json` for the interface, `content.json` for the content |
| `public` | CV, sitemap, robots.txt, icons and the link-preview image |

## Run it locally

Requirements: Node.js 22.22 or newer.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Author

**Abdelrahman Elshafey** · [aelshafey.com](https://www.aelshafey.com) ·
[LinkedIn](https://www.linkedin.com/in/abdelrahman-elshafey-466752176/) ·
[GitHub](https://github.com/Abdelrahman-Elshafey)
