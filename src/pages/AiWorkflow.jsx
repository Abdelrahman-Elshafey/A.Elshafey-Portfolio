import { useTranslation } from 'react-i18next';
import { Card, ExternalArrow, PageFooter, PageHeader } from '../components/ui.jsx';
import { aiWorkflowSources } from '../data/aiWorkflow.js';
import { useLocale } from '../lib/locale.js';
import { usePageMeta } from '../lib/usePageMeta.js';
import { Reveal, RevealGroup, RevealItem } from '../lib/motion.jsx';

const sectionTitle = 'flex items-center gap-3 font-serif text-[24px] leading-[1.1] md:text-[28px]';

function SectionTitle({ id, children }) {
  return (
    <h2 id={id} className={sectionTitle}>
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-accent" />
      {children}
    </h2>
  );
}

// "How I build with AI": the real process behind the projects, step by step, with links
// to the files in the repositories where each part can be checked.
export default function AiWorkflow() {
  const { t } = useTranslation();
  const { to } = useLocale();
  const steps = t('content:aiWorkflow.steps', { returnObjects: true });
  const team = t('content:aiWorkflow.team', { returnObjects: true });

  usePageMeta({ title: t('aiPage.metaTitle'), description: t('content:aiWorkflow.intro') });

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <PageHeader
        backTo={to('/#approach')}
        backLabel={t('aiPage.back')}
        meta={t('aiPage.meta')}
        title={t('content:aiWorkflow.title')}
        intro={t('content:aiWorkflow.intro')}
      />

      {/* A heading only screen readers see, so the steps' titles (h3) sit under an h2. */}
      <section aria-labelledby="steps-title">
        <h2 id="steps-title" className="sr-only">
          {t('aiPage.stepsLabel')}
        </h2>
        <RevealGroup as="ol" stagger={0.07} className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-2">
          {steps.map((step, index) => (
            <RevealItem as="li" key={step.title} className="flex">
              <Card className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
                <p aria-hidden="true" className="text-[13px] font-semibold tracking-widest text-accent-text tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="text-[19px] font-semibold leading-[1.3] tracking-[-0.01em]">{step.title}</h3>
                <p className="text-[15px] leading-[1.7] text-muted">{step.body}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <Reveal className="grid grid-cols-1 gap-4 sm:gap-6 xl:grid-cols-[1.3fr_1fr]">
        <Card
          as="section"
          aria-labelledby="team-title"
          className="flex flex-col gap-5 p-6 sm:p-8"
        >
          <SectionTitle id="team-title">{t('aiPage.teamTitle')}</SectionTitle>
          <ul className="flex flex-col gap-4">
            {team.map((point) => (
              <li key={point} className="flex gap-3 text-[16px] leading-[1.65] text-soft">
                <span aria-hidden="true" className="mt-[11px] size-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        </Card>

        <Card as="section" aria-labelledby="sources-title" className="flex flex-col gap-5 p-6 sm:p-8">
          <SectionTitle id="sources-title">{t('aiPage.sourcesTitle')}</SectionTitle>
          <ul className="flex flex-col divide-y divide-line">
            {aiWorkflowSources.map((source) => (
              <li key={source.key}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3 text-[15px] text-soft transition-colors hover:text-fg"
                >
                  {t(`content:aiWorkflow.sources.${source.key}`)}
                  <ExternalArrow />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>

      <PageFooter />
    </div>
  );
}
