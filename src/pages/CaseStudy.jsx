import { Link, Navigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import ArchitectureDiagram from '../components/ArchitectureDiagram.jsx';
import CaseStudyShowcase from '../components/CaseStudyShowcase.jsx';
import FreuTransferDemo from '../components/FreuTransferDemo.jsx';
import { ArrowIcon, ExternalArrow, PageFooter, PageHeader, PillLink, TagList, cardClasses } from '../components/ui.jsx';
import { getProject, projects } from '../data/projects.js';
import { useLocale } from '../lib/locale.js';
import { usePageMeta } from '../lib/usePageMeta.js';
import { Reveal } from '../lib/motion.jsx';
import arrowUpRight from '../assets/icons/arrow-up-right.svg';

const label = 'text-[12px] font-semibold tracking-[0.08em] text-muted uppercase';
const sectionTitle = 'font-serif text-[28px] leading-[1.15] sm:text-[34px] 2xl:text-[44px]';

function getNextCaseStudy(slug) {
  const studies = projects.filter((project) => project.caseStudy);
  const index = studies.findIndex((project) => project.slug === slug);
  const next = studies[(index + 1) % studies.length];
  return next.slug === slug ? null : next;
}

function Section({ id, title, children }) {
  return (
    <Reveal as="section" aria-labelledby={id} className="flex flex-col gap-5">
      <h2 id={id} className={sectionTitle}>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

// A case study reads Problem → (Live demo) → Architecture → What I built → Screenshots → Results → Key decisions → Next steps.
export default function CaseStudy() {
  const { t } = useTranslation();
  const { to } = useLocale();
  const { slug } = useParams();
  const project = getProject(slug);
  const text = (key, options) => t(`content:projects.${slug}.${key}`, options);

  usePageMeta({
    title: project?.caseStudy && t('meta.caseStudyTitle', { name: text('title').split(' — ')[0] }),
    description: project?.caseStudy && text('caseStudy.intro'),
  });

  if (!project?.caseStudy) {
    return <Navigate to={to('/#projects')} replace />;
  }

  const { caseStudy } = project;
  const overview = text('caseStudy.overview', { returnObjects: true });
  const results = text('caseStudy.results', { returnObjects: true });
  const decisions = text('caseStudy.decisions', { returnObjects: true });
  const nextSteps = text('caseStudy.next', { returnObjects: true, defaultValue: [] });
  const next = getNextCaseStudy(slug);

  return (
    <div className="flex flex-col gap-14 sm:gap-20">
      <div className="flex flex-col gap-8">
        <PageHeader
          backTo={to('/#projects')}
          backLabel={t('caseStudy.back')}
          meta={text('category')}
          title={text('caseStudy.title')}
          intro={text('caseStudy.intro')}
          titleSize="text-[clamp(34px,4.2vw,72px)]"
        />

        <section
          aria-label={t('caseStudy.keyDetails')}
          className="flex flex-col gap-5 border-y border-line py-5 md:flex-row md:items-center md:gap-10"
        >
          <div className="flex flex-col gap-1.5 md:w-[200px] md:shrink-0">
            <p className={label}>{t('caseStudy.role')}</p>
            <p className="text-[15px] font-medium">{text('caseStudy.role')}</p>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <p className={label}>{t('caseStudy.stack')}</p>
            <TagList items={caseStudy.stack} large className="gap-1.5" />
          </div>
        </section>
      </div>

      <Section id="problem-title" title={t('caseStudy.problemTitle')}>
        <p className="max-w-[70ch] text-[18px] leading-[1.7] text-soft">{text('caseStudy.problem')}</p>
      </Section>

      {caseStudy.demo === 'freutransfer' && (
        <Section id="demo-title" title={t('demo.title')}>
          <FreuTransferDemo live={project.live} />
        </Section>
      )}

      {caseStudy.architecture && (
        <Section id="architecture-title" title={t('caseStudy.architectureTitle')}>
          <ArchitectureDiagram steps={caseStudy.architecture} label={t('caseStudy.architectureTitle')} />
        </Section>
      )}

      <Section id="built-title" title={t('caseStudy.builtTitle')}>
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-2 xl:gap-12">
          {overview.map((column) => (
            <div key={column.heading} className="flex flex-col gap-2.5">
              <h3 className="text-[17px] font-semibold">{column.heading}</h3>
              <p className="text-[15px] leading-[1.75] text-muted">{column.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Reveal as="section" className="flex flex-col gap-4" aria-labelledby="showcase-title">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <h2 id="showcase-title" className={sectionTitle}>
            {t('caseStudy.showcase')}
          </h2>
          <p className={label}>{text('caseStudy.showcaseCaption')}</p>
        </div>
        <CaseStudyShowcase type={caseStudy.showcase} />
        {(project.live || project.github) && (
          <div className="flex flex-wrap justify-center gap-2 pt-2">
            {project.live && (
              <PillLink className="min-w-[150px] justify-center" href={project.live} target="_blank" rel="noreferrer">
                {t('caseStudy.liveApp')} <ExternalArrow />
              </PillLink>
            )}
            {project.github && (
              <PillLink
                variant="outline"
                className="min-w-[150px] justify-center"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                {t('caseStudy.repo')} <ExternalArrow />
              </PillLink>
            )}
          </div>
        )}
      </Reveal>

      <Section id="results-title" title={t('caseStudy.resultsTitle')}>
        <ul className="flex flex-col gap-4">
          {results.map((result) => (
            <li key={result} className="flex gap-3.5 text-[16px] leading-[1.6]">
              <span aria-hidden="true" className="mt-[3px] text-[14px] font-semibold text-accent-text">
                ✓
              </span>
              {result}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="decisions-title" title={t('caseStudy.decisionsTitle')}>
        <ol className="flex flex-col divide-y divide-line border-y border-line">
          {decisions.map((decision, index) => (
            <li key={decision.title} className="flex flex-col gap-1.5 py-5 md:flex-row md:gap-10">
              <p className="text-[13px] font-semibold text-accent-text tabular-nums md:w-8 md:shrink-0 md:pt-0.5">
                {String(index + 1).padStart(2, '0')}
              </p>
              <div className="flex flex-1 flex-col gap-1.5">
                <h3 className="text-[17px] font-semibold">{decision.title}</h3>
                <p className="max-w-[75ch] text-[15px] leading-[1.65] text-muted">{decision.why}</p>
                {caseStudy.decisionLinks?.[index] && (
                  <a
                    href={caseStudy.decisionLinks[index]}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-6 items-center gap-1.5 self-start pt-1 text-[13px] font-medium text-soft transition-colors hover:text-fg"
                  >
                    {t('caseStudy.decisionLink')} <ExternalArrow />
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {nextSteps.length > 0 && (
        <Section id="next-title" title={t('caseStudy.nextTitle')}>
          <ul className="flex flex-col gap-3">
            {nextSteps.map((step) => (
              <li key={step} className="flex gap-3.5 text-[16px] leading-[1.6] text-soft">
                <span aria-hidden="true" className="mt-[1px] text-faint">
                  →
                </span>
                {step}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="flex flex-col gap-6">
        {next && (
          <Link
            to={to(`/projects/${next.slug}`)}
            className={`flex items-center justify-between gap-6 p-5 sm:px-7 sm:py-6 ${cardClasses({ interactive: true })}`}
          >
            <div className="flex min-w-0 flex-col gap-2">
              <p className={label}>{t('caseStudy.next')}</p>
              <p className="text-[clamp(19px,2.2vw,24px)] font-semibold leading-[1.25] tracking-[-0.01em]">
                {t(`content:projects.${next.slug}.caseStudy.title`)}
              </p>
            </div>
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-raised transition-colors group-hover:border-line-strong">
              <ArrowIcon src={arrowUpRight} size={16} />
            </span>
          </Link>
        )}
        <PageFooter />
      </div>
    </div>
  );
}
