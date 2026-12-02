import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import TopBar from './TopBar.jsx';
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
      // Not when the section is too short to reach the top: the page is then scrolled to its
      // very end, and stepping back would leave it short of the bottom once the content settles.
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      if (behavior === 'instant' && content.current && !atEnd) {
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
      <TopBar />
      {/* The top bar is fixed: the page starts below it. */}
      <main className="relative px-4 pt-24 pb-6 sm:px-6 sm:pt-28 lg:px-8 lg:pb-10">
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
