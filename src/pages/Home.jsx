import { useEffect, useRef, useState } from 'react';
import { animate, m, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useSpring } from 'motion/react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { ArrowIcon, ExternalArrow, IconButton, MutedIcon, PageFooter, PillLink, Underline } from '../components/ui.jsx';
import { approach, businessSkills, coreStack, education, experience, highlights, otherTools, profile } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { localizePath, useLocale } from '../lib/locale.js';
import { usePageMeta } from '../lib/usePageMeta.js';
import { useCv } from '../lib/cv.js';
import { CountUp, EASE_OUT, Magnetic, Reveal, RevealGroup, RevealItem, WordsRise } from '../lib/motion.jsx';
import portrait from '../assets/images/portrait.webp';
import portfolioShot from '../assets/images/portfolio-desktop.webp';
import activeDot from '../assets/icons/active-dot.svg';
import downloadIcon from '../assets/icons/download.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';
import githubIcon from '../assets/icons/github-social.svg';
import arrowWhite from '../assets/icons/arrow-white.svg';

// Serif only for the name and the section titles; everything else is Inter.
const sectionTitle = 'font-serif text-[34px] leading-[1.1] sm:text-[44px] 2xl:text-[56px]';
const groupLabel = 'text-[12px] font-semibold tracking-[0.08em] text-muted uppercase';
const sectionClasses = 'flex scroll-mt-24 flex-col gap-6 sm:gap-8';
const SITE_URL = import.meta.env.VITE_SITE_URL ?? '';

function CopyEmailButton({ email }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex max-w-full cursor-pointer items-center justify-between gap-2.5 rounded-full border border-line py-1.5 pr-1.5 pl-3.5 text-[14px] text-muted transition-colors hover:bg-fg/[0.03] hover:text-fg sm:justify-start sm:border-transparent sm:hover:border-line"
    >
      <span className="truncate">{email}</span>
      <span
        aria-live="polite"
        className={`shrink-0 rounded-full border px-2.5 py-1 text-[12px] transition-colors ${
          copied ? 'border-accent text-fg' : 'border-line text-muted group-hover:border-line-strong group-hover:text-fg'
        }`}
      >
        {copied ? t('home.copied') : t('home.copy')}
      </span>
    </button>
  );
}

// Copies a three-line summary (who, proof, links) that a recruiter can paste into an email
// to the hiring manager or into their applicant tracking system. In the page's language.
function CopySummaryButton() {
  const { t } = useTranslation();
  const cv = useCv();
  const { lang } = useLocale();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    const site = SITE_URL || window.location.origin;
    const facts = ['location', 'permit', 'languages', 'start'].map((key) => t(`content:profile.${key}`)).join(' · ');
    const summary = [
      `${profile.name} — ${t('content:profile.subtitle')} (${facts})`,
      t('home.summaryLine'),
      `Portfolio: ${site}${localizePath('/', lang)} · ${t('links.cvShort')}: ${site}${cv.href} · LinkedIn: ${profile.links.linkedin}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      // Clipboard blocked (old browser or no permission): nothing to undo, the button just stays as it is.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex min-h-6 cursor-pointer items-center gap-2 rounded-full text-[13px] font-medium text-muted transition-colors hover:text-fg"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-none stroke-current stroke-[1.8]">
        {copied ? (
          <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
        ) : (
          <>
            <rect x="9" y="9" width="12" height="12" rx="2" />
            <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" strokeLinecap="round" />
          </>
        )}
      </svg>
      <Underline>
        <span aria-live="polite">{copied ? t('home.summaryCopied') : t('home.summaryButton')}</span>
      </Underline>
    </button>
  );
}

// The photo, cropped to its circle. In the image file the circle is 439px wide and sits a little
// above the centre (504px square, with a faint shadow below it), so the file is enlarged and
// shifted until the circle exactly fills this round frame, centred.
function PortraitPhoto({ alt, className, width }) {
  return (
    <div className={`relative overflow-hidden rounded-full ${className}`}>
      <img
        className="absolute top-[-1.82%] left-[-7.29%] size-[114.81%] max-w-none"
        src={portrait}
        alt={alt}
        width={width}
        height={width}
      />
    </div>
  );
}

// One turn a minute; about three times faster while the mouse is over the portrait.
const RING_TURN_SECONDS = 60;
const RING_SPEED = { idle: 1, hover: 3 };

// The ring's turning: a looping animation whose speed eases up and down on hover. It pauses
// while the portrait is off screen, so it uses no battery when nobody can see it.
function useTurningRing(ref) {
  const reduceMotion = useReducedMotion();
  const inView = useInView(ref);
  const rotate = useMotionValue(0);
  const speed = useSpring(RING_SPEED.idle, { stiffness: 40, damping: 20 });
  const turning = useRef(null);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const animation = animate(rotate, [0, 360], { duration: RING_TURN_SECONDS, ease: 'linear', repeat: Infinity });
    turning.current = animation;
    return () => {
      animation.stop();
      turning.current = null;
    };
  }, [reduceMotion, rotate]);

  useEffect(() => {
    if (!turning.current) return;
    if (inView) turning.current.play();
    else turning.current.pause();
  }, [inView, reduceMotion]);

  useMotionValueEvent(speed, 'change', (value) => {
    if (turning.current) turning.current.speed = value;
  });

  const hover = (on) => (event) => {
    if (event.pointerType === 'mouse') speed.set(on ? RING_SPEED.hover : RING_SPEED.idle);
  };

  return { rotate, onPointerEnter: hover(true), onPointerLeave: hover(false) };
}

// The portrait inside a slowly turning ring of text (role and location), on a soft crimson glow.
function Portrait({ alt }) {
  const { t } = useTranslation();
  const ring = `${t('content:profile.role')} ✦ ${t('content:profile.location')} ✦ `;
  const box = useRef(null);
  const { rotate, onPointerEnter, onPointerLeave } = useTurningRing(box);

  return (
    <m.div
      ref={box}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: EASE_OUT, delay: 0.25 }}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      className="relative hidden place-items-center md:grid md:size-[240px] lg:size-[320px] 2xl:size-[400px] 3xl:size-[440px]"
    >
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-accent/25 blur-[64px]" />
      <m.svg aria-hidden="true" viewBox="0 0 200 200" style={{ rotate }} className="absolute inset-0 size-full text-muted">
        <defs>
          <path id="portrait-ring" d="M100,100 m-90,0 a90,90 0 1,1 180,0 a90,90 0 1,1 -180,0" />
        </defs>
        <text fill="currentColor" fontSize="9" fontWeight="500" style={{ textTransform: 'uppercase' }}>
          <textPath href="#portrait-ring" textLength="562" lengthAdjust="spacing">
            {ring}
          </textPath>
        </text>
      </m.svg>
      <PortraitPhoto alt={alt} width="414" className="size-[80%]" />
    </m.div>
  );
}

// Name, the one-line value statement, the facts recruiters screen for, and the CV.
function Intro() {
  const { t } = useTranslation();
  const cv = useCv();
  const portraitAlt = t('home.portraitAlt', { name: profile.name });
  const facts = ['location', 'permit', 'languages'].map((key) => t(`content:profile.${key}`));

  return (
    <div className="flex flex-col gap-8 lg:gap-10">
      <div className="flex items-center gap-4">
        {/* On phones the photo sits next to the name; on wider screens it gets its own column. */}
        <PortraitPhoto alt={portraitAlt} width="83" className="size-[72px] shrink-0 md:hidden" />
        <div className="flex flex-col gap-2 lg:gap-3">
          <h1
            id="intro-title"
            className="font-serif text-[clamp(40px,6.6vw,128px)] font-medium leading-[0.95] tracking-[-0.01em]"
          >
            <WordsRise text={profile.name} />
          </h1>
          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.3 }}
            className="text-[15px] font-medium text-muted sm:text-[17px] 2xl:text-[19px]"
          >
            {t('content:profile.subtitle')}
          </m.p>
        </div>
      </div>
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] lg:gap-16">
        <RevealGroup delay={0.35} className="flex min-w-0 flex-col items-start gap-6">
          <RevealItem as="p" className="max-w-[22ch] text-[clamp(24px,2.9vw,56px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            {t('content:profile.headline')}
          </RevealItem>
          <RevealItem as="p" className="max-w-[60ch] text-[16px] leading-[1.7] text-muted 2xl:text-[18px]">
            {t('content:profile.pitch')}
          </RevealItem>
          {/* Each fact wraps as a whole (a long one still wraps inside itself on narrow phones). */}
          <RevealItem
            as="p"
            aria-label={t('home.facts')}
            className="flex flex-wrap gap-x-2 gap-y-1 text-[13px] leading-[1.6] text-muted 2xl:text-[14px]"
          >
            {facts.map((fact, index) => (
              <span key={fact}>
                {index > 0 && (
                  <span aria-hidden="true" className="pr-2 text-faint">
                    ·
                  </span>
                )}
                {fact}
              </span>
            ))}
          </RevealItem>
          {/* Availability on its own line: recruiters look for it first. */}
          <RevealItem
            as="p"
            className="-mt-2 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[13px] font-medium text-fg 2xl:text-[14px]"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
            {t('content:profile.start')}
          </RevealItem>
          <RevealItem className="flex w-full items-center gap-2.5 sm:w-auto">
            <Magnetic className="flex flex-1 sm:flex-none">
              <PillLink id="hero-cv" size="lg" className="w-full justify-center" href={cv.href} download={cv.download}>
                {t('links.cv')}
                <img src={downloadIcon} alt="" width="16" height="16" />
              </PillLink>
            </Magnetic>
            <IconButton href={profile.links.linkedin} label={t('links.linkedin')} className="group">
              <MutedIcon src={linkedinIcon} size="18" />
            </IconButton>
            <IconButton href={profile.links.github} label={t('links.github')} className="group">
              <MutedIcon src={githubIcon} size="18" />
            </IconButton>
          </RevealItem>
        </RevealGroup>
        <Portrait alt={portraitAlt} />
      </div>
    </div>
  );
}

// The proof numbers, as a quiet strip rather than cards.
function Highlights() {
  const { t } = useTranslation();
  return (
    <RevealGroup
      as="ul"
      stagger={0.1}
      aria-label={t('home.highlightsLabel')}
      className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4"
    >
      {highlights.map((item) => (
        <RevealItem as="li" key={item.key} className="flex flex-col gap-2">
          <p className="text-[34px] font-semibold leading-none tracking-[-0.02em] tabular-nums sm:text-[40px] 2xl:text-[52px]">
            <CountUp value={item.title} />
          </p>
          <p className="max-w-[30ch] text-[13px] leading-[1.5] text-muted 2xl:text-[14px]">{t(`content:highlights.${item.key}`)}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

// "How I work" in one line: the three ideas and the link to the full page.
function Approach() {
  const { t } = useTranslation();
  const { to } = useLocale();
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="flex scroll-mt-24 flex-col gap-8 rounded-3xl border border-line bg-surface p-6 sm:p-8 lg:p-10"
    >
      <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="approach-title" className="font-serif text-[30px] leading-[1.1] sm:text-[36px] 2xl:text-[44px]">
          {t('home.approachTitle')}
        </h2>
        <Link
          to={to('/ai-workflow')}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line-strong px-4 py-2.5 text-[14px] font-medium text-fg transition-[border-color,background-color] duration-200 hover:border-accent hover:bg-accent/10 sm:self-auto"
        >
          {t('home.approachLink')}
          <span aria-hidden="true" className="transition-transform duration-200 ease-out-soft group-hover:translate-x-1">
            →
          </span>
        </Link>
      </Reveal>
      {/* Three ideas, numbered; on hover the line above one fills with crimson. */}
      <RevealGroup as="ol" stagger={0.1} className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        {approach.map((key, index) => (
          <RevealItem as="li" key={key} className="group/idea relative flex flex-col gap-2.5 pt-5">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-line" />
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 h-px w-10 bg-accent transition-[width] duration-500 ease-out-soft group-hover/idea:w-full"
            />
            <span aria-hidden="true" className="text-[13px] font-semibold tracking-widest text-accent-text tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] 2xl:text-[21px]">
              {t(`content:approach.${key}.title`)}
            </h3>
            <p className="text-[15px] leading-[1.65] text-muted">{t(`content:approach.${key}.text`)}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}

function Projects() {
  const { t } = useTranslation();
  const { to } = useLocale();
  const [featured, ...rest] = projects.filter((project) => !project.minor);
  const portfolio = projects.find((project) => project.minor);

  return (
    <section id="projects" className={sectionClasses} aria-labelledby="projects-title">
      <Reveal className="flex flex-col gap-2">
        <h2 id="projects-title" className={sectionTitle}>
          {t('projects.title')}
        </h2>
        <p className="max-w-[70ch] text-[15px] leading-[1.6] text-muted">{t('projects.intro')}</p>
      </Reveal>
      <div className="flex flex-col gap-6">
        <Reveal>
          <ProjectCard project={featured} featured />
        </Reveal>
        <RevealGroup stagger={0.12} className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <RevealItem key={project.slug} className="flex">
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      {portfolio && (
        // This website as a project: its own card, so it isn't missed under the big ones.
        <Reveal
          as="article"
          className="group relative flex flex-col gap-5 rounded-2xl border border-line bg-surface p-4 transition-[border-color,box-shadow,translate] duration-300 ease-out-soft hover:-translate-y-[3px] hover:border-accent/60 hover:shadow-glow sm:flex-row sm:items-center sm:gap-6 sm:p-5"
        >
          <div className="aspect-[1.6] w-full shrink-0 overflow-hidden rounded-xl border border-line sm:w-48 lg:w-56">
            <img
              src={portfolioShot}
              alt=""
              loading="lazy"
              className="size-full object-cover object-top transition-[scale] duration-700 ease-out-soft group-hover:scale-[1.04]"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <p className="text-[12px] tracking-wide text-muted uppercase">{t('projects.portfolioLabel')}</p>
            <h3 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] sm:text-[19px]">
              {/* Stretches over the whole card so the card is clickable. */}
              <Link
                to={to(`/projects/${portfolio.slug}`)}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
              >
                {t('projects.portfolioTitle')}
              </Link>
            </h3>
            <p className="text-[14px] leading-[1.6] text-muted">{t('projects.portfolioNote')}</p>
          </div>
          {/* Clicks pass through to the card's link, except on the Code button. */}
          <div className="pointer-events-none relative z-10 flex shrink-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[13px] font-medium text-white transition-shadow group-hover:shadow-button"
            >
              {t('projects.portfolioCase')}
              <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">→</span>
            </span>
            <PillLink variant="outline" size="sm" className="pointer-events-auto" href={portfolio.github} target="_blank" rel="noreferrer">
              {t('projects.portfolioCode')} <ExternalArrow />
            </PillLink>
          </div>
        </Reveal>
      )}
    </section>
  );
}

function Period({ start, end }) {
  const { t } = useTranslation();
  return (
    <p className="text-[12px] font-medium tracking-wide text-faint tabular-nums">
      {start} – {end ?? t('home.present')}
    </p>
  );
}

// The timeline's line draws itself; each step's dot pops in as the step arrives.
const timelineLine = {
  vertical: { hidden: { scaleY: 0 }, shown: { scaleY: 1, transition: { duration: 1.2, ease: EASE_OUT } } },
  horizontal: { hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 1.2, ease: EASE_OUT } } },
};
const timelineDot = {
  hidden: { scale: 0 },
  shown: { scale: 1, transition: { type: 'spring', stiffness: 420, damping: 18 } },
};

// The career change at a glance: oldest to newest, left to right (top to bottom on phones),
// ending with the developer role. Education and languages follow in one row.
function Experience() {
  const { t } = useTranslation();
  const languages = t('content:spokenLanguages', { returnObjects: true });
  const steps = [...experience].reverse();

  return (
    <section id="experience" className={sectionClasses} aria-labelledby="experience-title">
      <Reveal as="h2" id="experience-title" className={sectionTitle}>
        {t('home.experienceTitle')}
      </Reveal>
      <div className="flex flex-col gap-6">
        <h3 className={groupLabel}>{t('home.careerTitle')}</h3>
        <RevealGroup stagger={0.15} className="relative">
          {/* The timeline's line: down the left on phones, along the top from 961px. */}
          <m.span
            aria-hidden="true"
            variants={timelineLine.vertical}
            className="absolute top-0 bottom-0 left-0 w-px origin-top bg-line lg:hidden"
          />
          <m.span
            aria-hidden="true"
            variants={timelineLine.horizontal}
            className="absolute top-0 right-0 left-0 hidden h-px origin-left bg-line lg:block"
          />
          <ol className="grid grid-cols-1 gap-7 pl-6 lg:grid-cols-4 lg:gap-8 lg:pt-7 lg:pl-0">
            {steps.map((item, index) => {
              const current = index === steps.length - 1;
              return (
                <RevealItem as="li" key={item.key} className="relative flex flex-col gap-1.5">
                  <m.span
                    aria-hidden="true"
                    variants={timelineDot}
                    className={`absolute top-[5px] -left-[27.5px] rounded-full lg:-top-[31.5px] lg:left-0 ${
                      current ? 'size-2.5 bg-accent ring-4 ring-accent/15' : 'size-2 bg-line-strong'
                    }`}
                  />
                  <Period start={item.start} end={item.end} />
                  <h4 className="text-[16px] font-semibold leading-[1.35]">{t(`content:experience.${item.key}.role`)}</h4>
                  <p className="text-[13px] text-muted">{t(`content:experience.${item.key}.org`)}</p>
                  <p className="text-[14px] leading-[1.6] text-muted">{t(`content:experience.${item.key}.detail`)}</p>
                </RevealItem>
              );
            })}
          </ol>
        </RevealGroup>
      </div>

      <Reveal className="grid grid-cols-1 gap-8 border-t border-line pt-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-3">
          <h3 className={groupLabel}>{t('home.educationTitle')}</h3>
          <div className="flex flex-col gap-1">
            <Period start={education.start} end={education.end} />
            <h4 className="text-[16px] font-semibold">{t(`content:education.${education.key}.degree`)}</h4>
            <p className="text-[14px] leading-[1.6] text-muted">{t(`content:education.${education.key}.school`)}</p>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-3 self-end">
          {languages.map((language) => (
            <li key={language.name} className="flex flex-col">
              <span className="text-[15px] font-medium">{language.name}</span>
              <span className="text-[13px] text-muted">{language.level}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

// "Stack I ship with": each core technology links to the projects that use it,
// then one line each for AI & business and for the other tools.
function Skills() {
  const { t } = useTranslation();
  const { to } = useLocale();
  const projectName = (slug) => t(`content:projects.${slug}.title`).split(' — ')[0];

  return (
    <section id="about" className={sectionClasses} aria-labelledby="about-title">
      <Reveal as="h2" id="about-title" className={sectionTitle}>
        {t('home.aboutTitle')}
      </Reveal>
      <div className="flex flex-col gap-4">
        <h3 className={groupLabel}>{t('home.stackTitle')}</h3>
        <RevealGroup
          as="ul"
          stagger={0.05}
          className="grid grid-cols-1 gap-x-10 border-t border-line md:grid-cols-2 xl:grid-cols-3"
        >
          {coreStack.map((tech) => (
            <RevealItem as="li" key={tech.name} className="group/row flex flex-col gap-1 border-b border-line py-3.5">
              {/* On hover a short crimson line slides in before the name. */}
              <span className="flex items-center text-[16px] font-semibold">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-0 rounded-full bg-accent transition-[width,margin] duration-300 ease-out-soft group-hover/row:mr-2 group-hover/row:w-3"
                />
                {tech.name}
              </span>
              <span className="text-[13px] text-muted">
                <span className="sr-only">{t('home.usedIn')}: </span>
                {tech.projects.map((slug, index) => (
                  <span key={slug}>
                    {index > 0 && (
                      <span aria-hidden="true" className="px-1.5 text-faint">
                        ·
                      </span>
                    )}
                    <Link to={to(`/projects/${slug}`)} className="group transition-colors hover:text-fg">
                      <Underline>{projectName(slug)}</Underline>
                    </Link>
                  </span>
                ))}
              </span>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
      <Reveal as="dl" className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col gap-1.5">
          <dt className={groupLabel}>{t('content:skillGroups.business')}</dt>
          <dd className="text-[15px] leading-[1.7] text-soft">
            {businessSkills.map((key) => t(`content:businessSkills.${key}`)).join(' · ')}
          </dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className={groupLabel}>{t('home.alsoUsed')}</dt>
          <dd className="text-[15px] leading-[1.7] text-soft">{otherTools.join(' · ')}</dd>
        </div>
      </Reveal>
    </section>
  );
}

function Contact() {
  const { t } = useTranslation();
  const cv = useCv();
  return (
    <RevealGroup
      as="section"
      stagger={0.1}
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate flex min-h-[min(60vh,720px)] scroll-mt-24 flex-col justify-center gap-8 overflow-hidden rounded-3xl border border-line bg-surface px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20"
    >
      {/* A soft crimson glow in the corner. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -right-1/4 -z-10 aspect-square w-[80%] rounded-full bg-accent/15 blur-[120px] not-dark:bg-accent/[0.07]"
      />
      <RevealItem className="flex flex-col gap-4">
        <h2 id="contact-title" className="max-w-[20ch] font-serif text-[clamp(36px,4.6vw,80px)] leading-[1.02]">
          {t('home.ctaTitle')}
        </h2>
        <p className="max-w-[60ch] text-[16px] leading-[1.6] text-muted 2xl:text-[18px]">{t('home.ctaText')}</p>
      </RevealItem>
      <RevealItem className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Magnetic className="flex">
          <PillLink size="lg" className="w-full justify-center" href={`mailto:${profile.email}`}>
            {t('home.ctaButton')}
            <ArrowIcon src={arrowWhite} />
          </PillLink>
        </Magnetic>
        <PillLink
          variant="outline"
          size="lg"
          className="justify-center"
          href={profile.links.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          {t('links.linkedin')} <ExternalArrow />
        </PillLink>
        <PillLink variant="outline" size="lg" className="justify-center" href={cv.href} download={cv.download}>
          {t('links.cv')}
        </PillLink>
        {/* The CV in the other language (German on the English, French and Italian pages; English on /de). */}
        <a
          href={cv.other.href}
          download={cv.other.download}
          hrefLang={cv.other.lang}
          className="group inline-flex min-h-6 items-center justify-center gap-1.5 text-[14px] text-muted transition-colors hover:text-fg"
        >
          <Underline>{t(`links.cvIn.${cv.other.lang}`)}</Underline>
        </a>
        <CopyEmailButton email={profile.email} />
      </RevealItem>
      <RevealItem>
        <CopySummaryButton />
      </RevealItem>
    </RevealGroup>
  );
}

export default function Home() {
  const { t } = useTranslation();
  usePageMeta();

  return (
    <div className="flex flex-col gap-16 sm:gap-24 2xl:gap-32">
      <div className="flex flex-col gap-10 sm:gap-12">
        <m.header
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="flex min-h-6 flex-wrap items-center justify-between gap-x-6 gap-y-2"
        >
          <p className="inline-flex items-center gap-2 text-[13px] text-soft">
            <img className="animate-pulse-soft" src={activeDot} alt="" width="6" height="6" />
            {t('content:profile.availability')}
          </p>
          <LanguageSwitcher />
        </m.header>

        <section className="flex flex-col gap-12" aria-labelledby="intro-title">
          <Intro />
          <Highlights />
        </section>

        <Approach />
      </div>

      <Projects />
      <Experience />
      <Skills />
      <Contact />
      <PageFooter />
    </div>
  );
}
