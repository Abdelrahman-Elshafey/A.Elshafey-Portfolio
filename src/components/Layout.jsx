import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import Sidebar from './Sidebar.jsx';
import { LANGUAGES, localizePath, stripLanguage, useLocale } from '../lib/locale.js';

const SITE_URL = import.meta.env.VITE_SITE_URL ?? '';

// Scrolls to the section in the address (#projects, #about…) or to the top.
// Runs on every link click (`key`), so clicking "Projects" again scrolls there again —
// except when only the language changed: then the visitor stays where they are.
// Within the same page the scroll glides (CSS smooth scrolling); arriving from another page
// (e.g. a case study → About) it jumps straight there instead of gliding down from the top.
// `content` is the page wrapper: while it eases in it sits a few pixels lower, so a jump
// to a section takes that shift off to land where the section will settle.
function useScrollOnNavigate(content) {
  const { pathname, hash, key } = useLocation();
  const previous = useRef(null);

  useEffect(() => {
    const route = stripLanguage(pathname);
    const page = route + hash;
    const languageOnly = previous.current?.page === page && previous.current.pathname !== pathname;
    const samePage = previous.current?.route === route;
    previous.current = { page, pathname, route };
    if (languageOnly) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior = samePage && !reduceMotion ? 'smooth' : 'instant';
    if (hash) {
      const section = document.getElementById(hash.slice(1));
      if (!section) return;
      section.scrollIntoView({ behavior });
      if (behavior === 'instant' && content.current) {
        const shift = new DOMMatrix(getComputedStyle(content.current).transform).m42;
        if (shift) window.scrollBy({ top: -shift, behavior: 'instant' });
      }
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [pathname, hash, key, content]);
}

// The URL decides the language (e.g. /de/projects → German).
function useLanguageFromUrl() {
  const { lang } = useLocale();
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.resolvedLanguage !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang, i18n]);
}

// Tells search engines where the same page lives in the other languages.
function LanguageLinks() {
  const { lang, path } = useLocale();
  if (!SITE_URL) return null;

  return (
    <>
      <link rel="canonical" href={SITE_URL + localizePath(path, lang)} />
      {LANGUAGES.map((other) => (
        <link key={other} rel="alternate" hrefLang={other} href={SITE_URL + localizePath(path, other)} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={SITE_URL + path} />
    </>
  );
}

// The page (without its language) that is showing. A new value means the visitor moved to
// another page, so the content eases in; it stays false on the first page they open.
function usePageChange() {
  const route = stripLanguage(useLocation().pathname);
  const first = useRef(route);
  const moved = useRef(false);
  if (route !== first.current) moved.current = true;
  return { route, animate: moved.current };
}

export default function Layout() {
  const content = useRef(null);
  useScrollOnNavigate(content);
  useLanguageFromUrl();
  const { route, animate } = usePageChange();

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <LanguageLinks />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-[10%] h-[600px] w-[120%] bg-[radial-gradient(50%_50%_at_50%_50%,#dc2626_0%,transparent_100%)] opacity-[0.23] blur-[80px] lg:left-[400px] lg:h-[850px] lg:w-[1100px]"
      />
      <Sidebar />
      {/* The sidebar is fixed: the page starts after it (desktop) or below the top bar (mobile). */}
      <main className="relative px-4 pb-4 pt-[89px] sm:px-6 sm:pb-6 sm:pt-[97px] lg:ml-[248px] lg:p-8 xl:ml-[280px] xl:p-10">
        {/* Keyed by page: switching pages (not sections or languages) replays the ease-in. */}
        <div
          key={route}
          ref={content}
          className={`mx-auto max-w-[1080px] 3xl:max-w-[1240px] ${animate ? 'animate-page-in' : ''}`}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
