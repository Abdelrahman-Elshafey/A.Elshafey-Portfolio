import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import TopBar from './TopBar.jsx';
import { pageContainer } from './ui.jsx';
import { LANGUAGES, localizePath, stripLanguage, useLocale } from '../lib/locale.js';

const SITE_URL = import.meta.env.VITE_SITE_URL ?? '';

// Where the visitor was on each page, kept for this browser tab: a refresh (or coming back with
// the browser's back button from another site) returns them to that exact spot.
const SCROLL_KEY = 'scroll:';

function cameBackToThisPage() {
  const type = performance.getEntriesByType('navigation')[0]?.type;
  return type === 'reload' || type === 'back_forward';
}

// Restores the saved spot once, on the page the tab opens on. Fonts arriving a moment later can
// move the text a little, so it is put back once more then, unless the visitor scrolled already.
function restoreScroll(pathname) {
  const saved = Number(sessionStorage.getItem(SCROLL_KEY + pathname));
  if (!cameBackToThisPage() || !saved) return false;
  window.scrollTo({ top: saved, behavior: 'instant' });
  document.fonts?.ready.then(() => {
    if (Math.abs(window.scrollY - saved) < 200) window.scrollTo({ top: saved, behavior: 'instant' });
  });
  return true;
}

// The site restores the spot itself, after the page has been drawn (the browser would try
// before the texts and sections are there).
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

function useRememberScroll() {
  useEffect(() => {
    const save = () => sessionStorage.setItem(SCROLL_KEY + window.location.pathname, String(Math.round(window.scrollY)));
    window.addEventListener('pagehide', save);
    return () => window.removeEventListener('pagehide', save);
  }, []);
}

// Scrolls to the section in the address (#projects, #about…) or to the top.
// Runs on every link click (`key`), so clicking "Projects" again scrolls there again —
// except when only the language changed: then the visitor stays where they are.
// After a refresh it returns to the exact spot the visitor was at instead.
// Within the same page the scroll glides (CSS smooth scrolling); arriving from another page
// (e.g. a case study → About) it jumps straight there instead of gliding down from the top.
// `content` is the page wrapper: while it eases in it sits a few pixels lower, so a jump
// to a section takes that shift off to land where the section will settle.
function useScrollOnNavigate(content) {
  const { pathname, hash, key } = useLocation();
  const previous = useRef(null);

  useEffect(() => {
    const route = stripLanguage(pathname);
    const firstPage = previous.current === null;
    // Same page, other language prefix: only the language changed. (The #section in the address
    // follows the scroll, so it isn't compared.)
    const languageOnly = previous.current?.route === route && previous.current.pathname !== pathname;
    const samePage = previous.current?.route === route;
    previous.current = { pathname, route };
    if (languageOnly) return;
    if (firstPage && restoreScroll(pathname)) return;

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
  useRememberScroll();
  useScrollOnNavigate(content);
  useLanguageFromUrl();
  const { route, animate } = usePageChange();

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <LanguageLinks />
      <TopBar />
      {/* The top bar is fixed: the page starts below it. */}
      <main className="relative pt-24 pb-6 sm:pt-28 lg:pb-10">
        {/* Keyed by page: switching pages (not sections or languages) replays the ease-in. */}
        <div
          key={route}
          ref={content}
          className={`${pageContainer} ${animate ? 'animate-page-in' : ''}`}>
          <Outlet />
        </div>
      </main>
    </div>
  );
}
