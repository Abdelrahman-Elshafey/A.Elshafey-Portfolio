import { useEffect, useState } from 'react';
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import Logo from './Logo.jsx';
import { profile } from '../data/profile.js';
import { useLocale } from '../lib/locale.js';
import { useActiveSection } from '../lib/useActiveSection.js';
import { useCv } from '../lib/cv.js';
import { pageContainer } from './ui.jsx';

const DESKTOP_QUERY = '(min-width: 961px)';

// Everything is one page: the links scroll to its sections. The highlighted item follows
// the section in view; on a case-study page ("/projects/<slug>") it's Projects.
const SECTION_IDS = ['projects', 'experience', 'about', 'contact'];
const navItems = [
  { key: 'projects', to: '/#projects', isActive: (path, section) => section === 'projects' || path.startsWith('/projects/') },
  { key: 'experience', to: '/#experience', isActive: (_, section) => section === 'experience' },
  { key: 'about', to: '/#about', isActive: (_, section) => section === 'about' },
  { key: 'contact', to: '/#contact', isActive: (_, section) => section === 'contact' },
];

// The download arrow, drawn in the text color so it works on the outlined and the filled button.
export function DownloadGlyph({ className = 'size-3.5' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 fill-none stroke-current stroke-[1.8] ${className}`}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// True once the visitor has scrolled past the home page's own CV button (#hero-cv): the bar's
// CV button then fills in. Before that it stays quiet, also while the hero's button is still
// below the bottom of the window (on short screens, or in languages with longer texts).
// Pages without that button keep the quiet one.
function useScrolledPastHeroCv(path) {
  const [passed, setPassed] = useState(false);

  useEffect(() => {
    const element = document.getElementById('hero-cv');
    if (!element) {
      setPassed(false);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setPassed(!entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2),
      { rootMargin: '-64px 0px 0px 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [path]);

  return passed;
}

// Keeps the address in step with the section in view (/#experience, /#contact…; nothing near
// the top), so a refresh or a copied link lands where the visitor is, not on the last link they
// clicked. It replaces the address in place: scrolling doesn't fill the back-button history.
function useHashFollowsSection(section, enabled) {
  const { key } = useLocation();

  useEffect(() => {
    if (!enabled) return;
    const hash = section ? `#${section}` : '';
    if (window.location.hash === hash) return;
    const { pathname, search } = window.location;
    window.history.replaceState(window.history.state, '', pathname + search + hash);
  }, [section, enabled, key]);
}

// The sections in the bar: a soft pill follows the cursor between the links, and the active
// section's underline glides to its new link instead of jumping.
function DesktopNav({ path, section }) {
  const { t } = useTranslation();
  const { to } = useLocale();
  const [hovered, setHovered] = useState(null);

  return (
    <nav aria-label={t('nav.main')} className="hidden lg:block">
      <ul className="flex items-center gap-1" onPointerLeave={() => setHovered(null)}>
        {navItems.map((item) => {
          const active = item.isActive(path, section);
          return (
            <li key={item.key} onPointerEnter={() => setHovered(item.key)}>
              <Link
                to={to(item.to)}
                aria-current={active ? 'true' : undefined}
                className={`relative isolate block rounded-full px-3.5 py-2 text-[14px] transition-colors duration-200 ${
                  active ? 'font-medium text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                <AnimatePresence>
                  {hovered === item.key && (
                    <m.span
                      layoutId="nav-hover"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-fg/[0.06]"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                </AnimatePresence>
                {t(`nav.${item.key}`)}
                {active && (
                  <m.span
                    layoutId="nav-active"
                    aria-hidden="true"
                    className="absolute inset-x-3.5 -bottom-[3px] h-0.5 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// How far down the page the visitor is: a thin light line along the bottom of the bar.
// The bar's own border only shows once the page has moved under it.
function useScrolled() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 8));
  return { progress, scrolled };
}

const socialLinks = [
  { key: 'linkedin', href: profile.links.linkedin },
  { key: 'github', href: profile.links.github },
];

// A slim bar fixed at the top: name on the left, the sections in the true middle (a three-column
// grid, so the different widths of the name and the CV button can't push them aside), the CV on the right.
// Below 961px the sections move into a full-screen menu behind the menu button.
export default function TopBar() {
  const { t } = useTranslation();
  const location = useLocation();
  const { path, to } = useLocale();
  const [menuOpen, setMenuOpen] = useState(false);
  const section = useActiveSection(SECTION_IDS, path === '/');
  const pastHeroCv = useScrolledPastHeroCv(path);
  const cv = useCv();
  useHashFollowsSection(section, path === '/');
  const { progress, scrolled } = useScrolled();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // While the menu is open: lock the page scroll, close on Escape,
  // and close it if the window grows to the desktop layout.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const close = () => setMenuOpen(false);
    const onKey = (event) => event.key === 'Escape' && close();
    const onResize = (event) => event.matches && close();

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  return (
    <header
      data-open={menuOpen}
      className={`group/bar fixed inset-x-0 top-0 z-20 border-b bg-page/80 backdrop-blur-[14px] transition-colors duration-300 data-[open=true]:bottom-0 data-[open=true]:border-line data-[open=true]:bg-page ${
        scrolled ? 'border-line' : 'border-transparent'
      }`}
    >
      <m.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-fg/35 group-data-[open=true]/bar:hidden"
      />
      <div className={`${pageContainer} flex h-16 items-center gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]`}>
        <Link
          to={to('/')}
          aria-label={t('nav.homeLink', { name: profile.name })}
          className="group flex min-w-0 items-center gap-3 justify-self-start rounded-lg"
        >
          <Logo className="size-9 shrink-0 transition-[scale] duration-300 ease-out-soft group-hover:scale-[1.05]" />
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[14px] font-semibold">{profile.name}</span>
            <span className="truncate text-[12px] text-muted">{t('content:profile.role')}</span>
          </span>
        </Link>

        <DesktopNav path={path} section={section} />

        <div className="ml-auto flex shrink-0 items-center gap-2 justify-self-end lg:ml-0">
          <a
            href={cv.href}
            download={cv.download}
            className={`group hidden h-9 items-center gap-2 rounded-full border px-4 text-[14px] font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ease-out-soft sm:inline-flex ${
              pastHeroCv
                ? 'border-accent bg-accent text-white hover:border-accent-hover hover:bg-accent-hover hover:shadow-button'
                : 'border-line-strong text-fg hover:border-fg/60 hover:bg-fg/4'
            }`}
          >
            {t('nav.cv')}
            <DownloadGlyph className="size-3.5 transition-transform duration-300 ease-out-soft group-hover:translate-y-0.5" />
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-10 cursor-pointer flex-col justify-center gap-1.5 rounded-full border border-line px-[11px] transition-colors hover:border-line-strong lg:hidden"
          >
            <span className="sr-only">{menuOpen ? t('nav.closeMenu') : t('nav.openMenu')}</span>
            <span className="block h-[1.5px] bg-fg transition-transform duration-250 group-data-[open=true]/bar:translate-y-[3.75px] group-data-[open=true]/bar:rotate-45" />
            <span className="block h-[1.5px] bg-fg transition-transform duration-250 group-data-[open=true]/bar:-translate-y-[3.75px] group-data-[open=true]/bar:-rotate-45" />
          </button>
        </div>
      </div>

      {/* The phone and tablet menu: big section links, then the ways to reach me. */}
      <div
        id="site-menu"
        className="hidden h-[calc(100dvh-4rem)] flex-col justify-between overflow-y-auto px-[clamp(16px,4vw,64px)] pt-8 pb-10 group-data-[open=true]/bar:flex group-data-[open=true]/bar:animate-menu-in lg:hidden"
      >
        <nav aria-label={t('nav.main')}>
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const active = item.isActive(path, section);
              return (
                <li key={item.key} className="border-b border-line">
                  <Link
                    to={to(item.to)}
                    aria-current={active ? 'true' : undefined}
                    className={`flex items-center justify-between py-4 font-serif text-[30px] leading-none ${active ? 'text-fg' : 'text-soft'}`}
                  >
                    {t(`nav.${item.key}`)}
                    {active && <span aria-hidden="true" className="size-2 rounded-full bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex flex-col gap-3">
          <a
            href={cv.href}
            download={cv.download}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-[15px] font-medium text-white"
          >
            {t('links.cv')}
            <DownloadGlyph className="size-4" />
          </a>
          <div className="grid grid-cols-2 gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-4 py-3 text-[15px] text-soft"
              >
                {t(`links.${link.key}`)} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
