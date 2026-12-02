import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { ArrowIcon, ExternalArrow, IconButton, MutedIcon, PageFooter, PillLink, TagList, Underline } from '../components/ui.jsx';
import { approach, education, experience, highlights, profile, skillGroups } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { useLocale } from '../lib/locale.js';
import { usePageMeta } from '../lib/usePageMeta.js';
import portrait from '../assets/images/portrait.webp';
import activeDot from '../assets/icons/active-dot.svg';
import downloadIcon from '../assets/icons/download.svg';
import linkedinIcon from '../assets/icons/linkedin.svg';
import githubIcon from '../assets/icons/github-social.svg';
import arrowWhite from '../assets/icons/arrow-white.svg';

// Serif only for the name and the section titles; everything else is Inter.
const sectionTitle = 'font-serif text-[34px] leading-[1.15] sm:text-[44px]';
const groupLabel = 'text-[12px] font-semibold tracking-[0.08em] text-muted uppercase';
const sectionClasses = 'flex scroll-mt-[89px] flex-col gap-6 sm:gap-8 lg:scroll-mt-8';
const cvFile = 'Abdelrahman-Elshafey-CV.pdf';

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

// Name, the one-line value statement, the facts recruiters screen for, and the CV.
function Intro() {
  const { t } = useTranslation();
  const portraitAlt = t('home.portraitAlt', { name: profile.name });
  const facts = ['location', 'permit', 'languages'].map((key) => t(`content:profile.${key}`));

  return (
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto] lg:gap-16">
      <div className="flex min-w-0 flex-col items-start gap-6">
        <div className="flex items-center gap-4">
          {/* On phones the photo sits next to the name; on wider screens it gets its own column. */}
          <img className="size-[72px] shrink-0 md:hidden" src={portrait} alt={portraitAlt} width="72" height="72" />
          <div className="flex flex-col gap-1.5">
            <h1 id="intro-title" className="font-serif text-[clamp(40px,6vw,72px)] font-medium leading-[1]">
              {profile.name}
            </h1>
            <p className="text-[15px] font-medium text-muted sm:text-[17px]">{t('content:profile.subtitle')}</p>
          </div>
        </div>
        <p className="max-w-[26ch] text-[clamp(24px,3vw,34px)] font-semibold leading-[1.2] tracking-[-0.01em]">
          {t('content:profile.headline')}
        </p>
        <p className="max-w-[60ch] text-[16px] leading-[1.7] text-muted">{t('content:profile.pitch')}</p>
        {/* Each fact wraps as a whole (a long one still wraps inside itself on narrow phones). */}
        <p aria-label={t('home.facts')} className="flex flex-wrap gap-x-2 gap-y-1 text-[13px] leading-[1.6] text-muted">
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
        </p>
        <div className="flex w-full items-center gap-2.5 sm:w-auto">
          <PillLink size="lg" className="flex-1 justify-center sm:flex-none" href={profile.cv} download={cvFile}>
            {t('links.cv')}
            <img src={downloadIcon} alt="" width="16" height="16" />
          </PillLink>
          <IconButton href={profile.links.linkedin} label={t('links.linkedin')} className="group">
            <MutedIcon src={linkedinIcon} size="18" />
          </IconButton>
          <IconButton href={profile.links.github} label={t('links.github')} className="group">
            <MutedIcon src={githubIcon} size="18" />
          </IconButton>
        </div>
      </div>
      <img
        className="hidden md:block md:size-[200px] lg:size-[240px]"
        src={portrait}
        alt={portraitAlt}
        width="240"
        height="240"
      />
    </div>
  );
}

// The proof numbers, as a quiet strip rather than cards.
function Highlights() {
  const { t } = useTranslation();
  return (
    <ul
      aria-label={t('home.highlightsLabel')}
      className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4"
    >
      {highlights.map((item) => (
        <li key={item.key} className="flex flex-col gap-2">
          <p className="text-[34px] font-semibold leading-none tracking-[-0.02em] tabular-nums sm:text-[40px]">
            {item.title}
          </p>
          <p className="max-w-[28ch] text-[13px] leading-[1.5] text-muted">{t(`content:highlights.${item.key}`)}</p>
        </li>
      ))}
    </ul>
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
      className="flex scroll-mt-[89px] flex-col gap-4 border-y border-line py-6 md:flex-row md:items-center md:justify-between lg:scroll-mt-8"
    >
      <div className="flex flex-col gap-1.5">
        <h2 id="approach-title" className={groupLabel}>
          {t('home.approachTitle')}
        </h2>
        <p className="text-[17px] font-medium leading-[1.5]">
          {approach.map((key, index) => (
            <span key={key}>
              {index > 0 && (
                <span aria-hidden="true" className="px-2 text-accent">
                  ·
                </span>
              )}
              {t(`content:approach.${key}.title`)}
            </span>
          ))}
        </p>
      </div>
      <Link
        to={to('/ai-workflow')}
        className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line px-4 py-2.5 text-[14px] font-medium text-soft transition-[border-color,color] duration-200 hover:border-line-strong hover:text-fg md:self-auto"
      >
        {t('home.approachLink')}
        <span aria-hidden="true" className="transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5">
          →
        </span>
      </Link>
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
      <div className="flex flex-col gap-2">
        <h2 id="projects-title" className={sectionTitle}>
          {t('projects.title')}
        </h2>
        <p className="max-w-[70ch] text-[15px] leading-[1.6] text-muted">{t('projects.intro')}</p>
      </div>
      <div className="flex flex-col gap-6">
        <ProjectCard project={featured} featured />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
      {portfolio && (
        <p className="text-[14px] leading-[1.6] text-muted">
          {t('projects.portfolioNote')}{' '}
          <Link to={to(`/projects/${portfolio.slug}`)} className="group text-soft hover:text-fg">
            <Underline>{t('projects.portfolioCase')}</Underline>
          </Link>
          <span aria-hidden="true" className="px-2 text-faint">
            ·
          </span>
          <a href={portfolio.github} target="_blank" rel="noreferrer" className="group text-soft hover:text-fg">
            <Underline>{t('projects.portfolioCode')}</Underline> <ExternalArrow />
          </a>
        </p>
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

function Experience() {
  const { t } = useTranslation();
  const languages = t('content:spokenLanguages', { returnObjects: true });

  return (
    <section id="experience" className={sectionClasses} aria-labelledby="experience-title">
      <h2 id="experience-title" className={sectionTitle}>
        {t('home.experienceTitle')}
      </h2>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <div className="flex flex-col gap-6">
          <h3 className={groupLabel}>{t('home.workTitle')}</h3>
          <ol className="flex flex-col gap-7 border-l border-line pl-6">
            {experience.map((item, index) => (
              <li key={item.key} className="relative flex flex-col gap-1.5">
                <span
                  aria-hidden="true"
                  className={`absolute top-[5px] -left-[28.5px] size-2 rounded-full ${index === 0 ? 'bg-accent' : 'bg-line-strong'}`}
                />
                <Period start={item.start} end={item.end} />
                <h4 className="text-[16px] font-semibold">
                  {t(`content:experience.${item.key}.role`)}
                  <span className="font-normal text-muted"> · {t(`content:experience.${item.key}.org`)}</span>
                </h4>
                <p className="text-[14px] leading-[1.6] text-muted">{t(`content:experience.${item.key}.detail`)}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-6">
          <h3 className={groupLabel}>{t('home.educationTitle')}</h3>
          <div className="flex flex-col gap-1.5">
            <Period start={education.start} end={education.end} />
            <h4 className="text-[16px] font-semibold">{t(`content:education.${education.key}.degree`)}</h4>
            <p className="text-[14px] leading-[1.6] text-muted">{t(`content:education.${education.key}.school`)}</p>
          </div>
          <ul className="flex flex-col divide-y divide-line border-y border-line">
            {languages.map((language) => (
              <li key={language.name} className="flex items-center justify-between gap-3 py-2.5 text-[14px]">
                <span>{language.name}</span>
                <span className="text-[13px] text-muted">{language.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { t } = useTranslation();
  return (
    <section id="about" className={sectionClasses} aria-labelledby="about-title">
      <h2 id="about-title" className={sectionTitle}>
        {t('home.aboutTitle')}
      </h2>
      <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.key} className="flex flex-col gap-3">
            <h3 className={groupLabel}>{t(`content:skillGroups.${group.key}`)}</h3>
            <TagList items={group.translate ? group.skills.map((key) => t(`content:businessSkills.${key}`)) : group.skills} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useTranslation();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex scroll-mt-[89px] flex-col gap-6 border-t border-line pt-12 lg:scroll-mt-8"
    >
      <div className="flex flex-col gap-3">
        <h2 id="contact-title" className={sectionTitle}>
          {t('home.ctaTitle')}
        </h2>
        <p className="max-w-[60ch] text-[16px] leading-[1.6] text-muted">{t('home.ctaText')}</p>
      </div>
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <PillLink size="lg" className="justify-center" href={`mailto:${profile.email}`}>
          {t('home.ctaButton')}
          <ArrowIcon src={arrowWhite} />
        </PillLink>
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
        <PillLink variant="outline" size="lg" className="justify-center" href={profile.cv} download={cvFile}>
          {t('links.cv')}
        </PillLink>
        <CopyEmailButton email={profile.email} />
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation();
  usePageMeta();

  return (
    <div className="flex flex-col gap-16 sm:gap-24">
      <div className="flex flex-col gap-10 sm:gap-12">
        <header className="flex min-h-6 flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="inline-flex items-center gap-2 text-[13px] text-soft">
            <img className="animate-pulse-soft" src={activeDot} alt="" width="6" height="6" />
            {t('content:profile.availability')}
          </p>
          <LanguageSwitcher />
        </header>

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
