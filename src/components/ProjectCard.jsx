import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import ProjectPreview from './ProjectPreview.jsx';
import { ArrowIcon, IconButton, TagList, cardClasses } from './ui.jsx';
import { useLocale } from '../lib/locale.js';
import githubIcon from '../assets/icons/github.svg';
import externalLinkIcon from '../assets/icons/external-link.svg';
import arrowUpRight from '../assets/icons/arrow-up-right.svg';

const badge = 'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium';

// A project on the home page: preview, the problem → result line, one proof number and the stack.
// featured: the first project, shown wide with the preview beside the text.
export default function ProjectCard({ project, featured = false }) {
  const { t } = useTranslation('content', { keyPrefix: `projects.${project.slug}` });
  const { t: ui } = useTranslation();
  const { to } = useLocale();
  const title = t('title');
  const hasCaseStudy = Boolean(project.caseStudy);

  return (
    <article
      className={`group flex w-full flex-col ${featured ? 'md:grid md:grid-cols-[1.15fr_1fr]' : ''} ${cardClasses({ interactive: hasCaseStudy })}`}
    >
      <div className="relative flex flex-col overflow-hidden">
        <div className="flex flex-1 flex-col transition-[scale] duration-700 ease-out-soft group-hover:scale-[1.03]">
          <ProjectPreview type={project.preview} featured={featured} />
        </div>
        {hasCaseStudy && (
          // On hover (mouse only) the screenshot dims and a "View case study" pill rises over it.
          // Only a visual cue: the whole card is already the link.
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden place-items-center bg-black/0 transition-colors duration-300 pointer-fine:grid group-hover:bg-black/35"
          >
            <span className="inline-flex translate-y-3 items-center gap-2 rounded-full bg-accent px-4 py-2.5 text-[14px] font-medium text-white opacity-0 shadow-button transition-[opacity,translate] duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100">
              {ui('card.viewCaseStudy')}
              <span className="transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">→</span>
            </span>
          </div>
        )}
      </div>

      <div className={`flex flex-1 flex-col gap-4 p-5 sm:p-6 ${featured ? 'md:justify-center md:p-8' : ''}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <p className="text-[12px] tracking-wide text-muted">{t('category')}</p>
          {project.live && (
            <p className={`${badge} border-line text-soft`}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />
              {ui('card.live')}
            </p>
          )}
          {project.team && <p className={`${badge} border-line text-soft`}>{ui('card.teamProject')}</p>}
        </div>

        <div className="flex items-start justify-between gap-4">
          <h3 className={`font-semibold leading-[1.25] tracking-[-0.01em] ${featured ? 'text-[22px] sm:text-[24px]' : 'text-[19px]'}`}>
            {hasCaseStudy ? (
              // Stretches over the whole card so the card is clickable.
              <Link
                to={to(`/projects/${project.slug}`)}
                className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-accent"
              >
                {title}
              </Link>
            ) : (
              title
            )}
          </h3>
          <div className="relative z-10 flex shrink-0 gap-2">
            {project.github && (
              <IconButton href={project.github} label={ui('card.codeOnGithub', { title })}>
                <img className="not-dark:brightness-0" src={githubIcon} alt="" width="16" height="16" />
              </IconButton>
            )}
            {project.live && (
              <IconButton href={project.live} label={ui('card.liveApp', { title })}>
                <img src={externalLinkIcon} alt="" width="16" height="16" />
              </IconButton>
            )}
          </div>
        </div>

        <p className="text-[15px] leading-[1.6] text-muted">{t('summary')}</p>

        {project.proof && (
          <p className="flex items-baseline gap-3 border-t border-line pt-4">
            <span className="text-[28px] font-semibold leading-none tracking-[-0.02em] tabular-nums">{project.proof}</span>
            <span className="text-[13px] leading-[1.4] text-muted">{t('proofLabel')}</span>
          </p>
        )}

        <TagList items={project.tags} />

        {hasCaseStudy && (
          // The whole card is already a link (the title's), so this is only a visual cue. With a mouse
          // the pill over the screenshot takes its place.
          <span
            aria-hidden="true"
            className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[13px] font-medium text-muted transition-colors group-hover:text-fg pointer-fine:hidden"
          >
            {ui('card.viewCaseStudy')}
            <ArrowIcon src={arrowUpRight} />
          </span>
        )}
      </div>
    </article>
  );
}
