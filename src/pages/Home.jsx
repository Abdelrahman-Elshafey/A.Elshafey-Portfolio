import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../components/LanguageSwitcher.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import { ArrowIcon, Card, ExternalArrow, PageFooter, PillLink, TagList } from '../components/ui.jsx';
import { approach, education, experience, highlights, profile, skillGroups } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { useLocale } from '../lib/locale.js';
import { usePageMeta } from '../lib/usePageMeta.js';
import portrait from '../assets/images/portrait.webp';
import activeDot from '../assets/icons/active-dot.svg';
import downloadIcon from '../assets/icons/download.svg';
import mapPinIcon from '../assets/icons/map-pin.svg';
import badgeIcon from '../assets/icons/badge-check.svg';
import languagesIcon from '../assets/icons/languages.svg';
import arrowWhite from '../assets/icons/arrow-white.svg';

const sectionTitle = 'font-serif text-[32px] leading-[1.2] sm:text-[40px]';
const cardTitle = 'font-serif text-[28px] font-medium leading-[1.1] sm:text-[32px]';
const sectionClasses = 'flex scroll-mt-[89px] flex-col gap-4 sm:gap-6 lg:scroll-mt-6';
const pair = 'grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2';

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
      className="group inline-flex max-w-full cursor-pointer items-center justify-between gap-2.5 rounded-full border border-line py-1.5 pr-1.5 pl-3.5 text-[14px] text-muted transition-colors hover:bg-white/[0.03] hover:text-white sm:justify-start sm:border-transparent sm:hover:border-line"
    >
      <span className="truncate">{email}</span>
      <span
        aria-live="polite"
        className={`shrink-0 rounded-full border px-2.5 py-1 text-[12px] transition-colors ${
          copied
            ? 'border-accent bg-accent/10 text-white'
            : 'border-line text-muted group-hover:border-accent/30 group-hover:text-white'
        }`}
      >
        {copied ? t('home.copied') : t('home.copy')}
      </span>
    </button>
  );
}

// Name, role, pitch, the facts recruiters screen on, and the CV.
function Intro() {
  const { t } = useTranslation();
  const facts = [
    { key: 'location', icon: mapPinIcon },
    { key: 'permit', icon: badgeIcon },
    { key: 'languages', icon: languagesIcon },
  ];

  return (
    <Card className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-[auto_1fr] md:items-center md:gap-10 xl:p-10">
      <img
        className="size-[132px] sm:size-[168px] md:size-[200px] xl:size-[232px]"
        src={portrait}
        alt={t('home.portraitAlt', { name: profile.name })}
        width="232"
        height="232"
      />
      <div className="flex min-w-0 flex-col items-start gap-5">
        <div className="flex flex-col gap-2">
          <h1 id="intro-title" className="font-serif text-[clamp(40px,5.4vw,64px)] font-medium leading-[1.02]">
            {profile.name}
          </h1>
          <p className="text-[17px] font-medium text-soft">{t('content:profile.subtitle')}</p>
        </div>
        <p className="max-w-[64ch] text-[15px] leading-[1.7] text-muted">{t('content:profile.pitch')}</p>
        <ul aria-label={t('home.facts')} className="flex flex-wrap gap-x-5 gap-y-2.5 text-[14px] text-soft">
          {facts.map((fact) => (
            <li key={fact.key} className="inline-flex items-center gap-2">
              <img src={fact.icon} alt="" width="16" height="16" />
              {t(`content:profile.${fact.key}`)}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2.5 pt-1">
          <PillLink size="lg" href={profile.cv} download="Abdelrahman-Elshafey-CV.pdf">
            {t('links.cv')}
            <img src={downloadIcon} alt="" width="16" height="16" />
          </PillLink>
          <PillLink variant="outline" size="lg" href={profile.links.linkedin} target="_blank" rel="noreferrer">
            {t('links.linkedin')} <ExternalArrow />
          </PillLink>
          <PillLink variant="outline" size="lg" href={profile.links.github} target="_blank" rel="noreferrer">
            {t('links.github')} <ExternalArrow />
          </PillLink>
        </div>
      </div>
    </Card>
  );
}

function Highlights() {
  const { t } = useTranslation();
  return (
    <ul aria-label={t('home.highlightsLabel')} className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:gap-6 xl:grid-cols-4">
      {highlights.map((item) => (
        <Card as="li" key={item.key} className="group flex flex-col gap-2 p-5 sm:p-6">
          {/* Crimson top line that draws in on hover. */}
          <span
            aria-hidden="true"
            className="absolute top-0 left-5 h-px w-[calc(100%-40px)] origin-left scale-x-0 bg-accent/80 transition-[scale] duration-[400ms] ease-out-soft group-hover:scale-x-100 sm:left-6 sm:w-[calc(100%-48px)]"
          />
          <p className="font-serif text-[44px] leading-none sm:text-[52px]">{item.title}</p>
          <p className="text-[14px] leading-[1.5] text-muted">{t(`content:highlights.${item.key}`)}</p>
        </Card>
      ))}
    </ul>
  );
}

// Three short ideas: business first, end-to-end ownership, AI-assisted but human-verified.
function Approach() {
  const { t } = useTranslation();
  const { to } = useLocale();
  return (
    <>
      <ol className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
        {approach.map((key, index) => (
          <Card as="li" key={key} className="flex flex-col gap-3 p-6 sm:p-7">
            <p aria-hidden="true" className="text-[13px] font-semibold tracking-widest text-accent tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="font-serif text-[26px] font-medium leading-[1.15]">{t(`content:approach.${key}.title`)}</h3>
            <p className="text-[15px] leading-[1.65] text-muted">{t(`content:approach.${key}.body`)}</p>
          </Card>
        ))}
      </ol>
      <Link
        to={to('/ai-workflow')}
        className="group inline-flex items-center gap-2 self-start rounded-full border border-accent bg-accent/10 px-4 py-3 text-[14px] font-medium text-white transition-[background-color,box-shadow,translate] duration-200 ease-out-soft hover:-translate-y-0.5 hover:bg-accent/20 hover:shadow-button"
      >
        {t('home.approachLink')}
        <span aria-hidden="true" className="transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </>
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
    <div className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-[1.45fr_1fr]">
      <Card className="flex flex-col gap-6 p-6 sm:p-8">
        <h3 className={cardTitle}>{t('home.workTitle')}</h3>
        <ol className="flex flex-col gap-6 border-l border-line pl-6">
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
      </Card>

      <Card className="flex flex-col gap-6 p-6 sm:p-8">
        <h3 className={cardTitle}>{t('home.educationTitle')}</h3>
        <div className="flex flex-col gap-1.5">
          <Period start={education.start} end={education.end} />
          <h4 className="text-[16px] font-semibold">{t(`content:education.${education.key}.degree`)}</h4>
          <p className="text-[14px] leading-[1.6] text-muted">{t(`content:education.${education.key}.school`)}</p>
        </div>
        <hr className="h-px w-full border-0 bg-line" />
        <ul className="grid grid-cols-2 gap-3">
          {languages.map((language) => (
            <li
              key={language.name}
              className="flex items-center justify-between gap-2 rounded-lg border border-line px-3.5 py-2.5 text-[14px]"
            >
              <span>{language.name}</span>
              <span className="text-[12px] font-medium text-muted">{language.level}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

export default function Home() {
  const { t } = useTranslation();
  usePageMeta();
  const about = t('content:profile.about', { returnObjects: true });

  return (
    <div className="flex flex-col gap-10 sm:gap-12">
      <div className="flex flex-col gap-4 sm:gap-6">
        <header className="flex min-h-6 flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p className="inline-flex items-center gap-2 text-[13px] text-soft">
            <img className="animate-pulse-soft" src={activeDot} alt="" width="6" height="6" />
            {t('content:profile.availability')}
          </p>
          <LanguageSwitcher />
        </header>

        <section className="flex flex-col gap-4 sm:gap-6" aria-labelledby="intro-title">
          <Intro />
          <Highlights />
        </section>
      </div>

      <section id="approach" className={sectionClasses} aria-labelledby="approach-title">
        <h2 id="approach-title" className={sectionTitle}>
          {t('home.approachTitle')}
        </h2>
        <Approach />
      </section>

      <section id="projects" className={sectionClasses} aria-labelledby="projects-title">
        <div className="flex flex-col gap-2">
          <h2 id="projects-title" className={sectionTitle}>
            {t('projects.title')}
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted">{t('projects.intro')}</p>
        </div>
        {/* Project cards need room for their previews: one per row below 1200px. */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 2xl:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="experience" className={sectionClasses} aria-labelledby="experience-title">
        <h2 id="experience-title" className={sectionTitle}>
          {t('home.experienceTitle')}
        </h2>
        <Experience />
      </section>

      <section id="about" className={sectionClasses} aria-labelledby="about-title">
        <h2 id="about-title" className={sectionTitle}>
          {t('home.aboutTitle')}
        </h2>
        <div className={pair}>
          <Card className="flex flex-col gap-6 p-6 sm:p-8">
            <h3 className={cardTitle}>{t('home.expertiseTitle')}</h3>
            <div className="flex flex-col gap-5">
              {skillGroups.map((group) => (
                <div key={group.key} className="flex flex-col gap-2.5">
                  <h4 className="text-[12px] font-semibold tracking-wide text-muted uppercase">
                    {t(`content:skillGroups.${group.key}`)}
                  </h4>
                  <TagList
                    items={group.translate ? group.skills.map((key) => t(`content:businessSkills.${key}`)) : group.skills}
                  />
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex flex-col gap-6 p-6 sm:p-8">
            <h3 className={cardTitle}>{t('home.aboutMe')}</h3>
            <div className="flex flex-col gap-4 text-[15px] leading-[1.7] text-soft">
              {about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="relative flex scroll-mt-[89px] flex-col gap-6 overflow-hidden rounded-2xl border border-accent/80 bg-surface bg-[radial-gradient(120%_140%_at_100%_0%,rgb(220_38_38/0.08),transparent_55%)] p-6 transition-shadow duration-300 hover:shadow-glow sm:p-10 lg:scroll-mt-6"
      >
        <div className="flex flex-col gap-3">
          <h2 id="contact-title" className="font-serif text-[clamp(30px,3.2vw,40px)] font-medium leading-[1.1]">
            {t('home.ctaTitle')}
          </h2>
          <p className="text-[15px] leading-[1.6] text-muted">{t('home.ctaText')}</p>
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
          <PillLink
            variant="outline"
            size="lg"
            className="justify-center"
            href={profile.cv}
            download="Abdelrahman-Elshafey-CV.pdf"
          >
            {t('links.cv')}
          </PillLink>
          <CopyEmailButton email={profile.email} />
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
