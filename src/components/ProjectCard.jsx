import { useRef } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import ProjectPreview from './ProjectPreview.jsx';
import { ArrowIcon, IconButton, TagList, cardClasses } from './ui.jsx';
import { useLocale } from '../lib/locale.js';
import githubIcon from '../assets/icons/github.svg';
import externalLinkIcon from '../assets/icons/external-link.svg';
import arrowUpRight from '../assets/icons/arrow-up-right.svg';

// Where the cursor is over the card, as CSS variables for the spotlight and the border glow.
function useSpotlight() {
  const ref = useRef(null);
  function onPointerMove(event) {
    const card = ref.current;
    if (!card || event.pointerType !== 'mouse') return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', `${event.clientX - box.left}px`);
    card.style.setProperty('--y', `${event.clientY - box.top}px`);
  }
  return { ref, onPointerMove };
}

const badge = 'inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium';

// A project on the home page: preview, the problem → result line, one proof number and the stack.
// featured: the first project, shown wide with the preview beside the text.
export default function ProjectCard({ project, featured = false }) {
  const { t } = useTranslation('content', { keyPrefix: `projects.${project.slug}` });
  const { t: ui } = useTranslation();
  const { to } = useLocale();
  const title = t('title');
  const hasCaseStudy = Boolean(project.caseStudy);
  const spotlight = useSpotlight();

  return (
    <article
      ref={spotlight.ref}
      onPointerMove={spotlight.onPointerMove}
      className={`group isolate flex w-full flex-col ${featured ? 'md:grid md:grid-cols-[1.15fr_1fr]' : ''} ${cardClasses({ interactive: hasCaseStudy })}`}
    >
      {/* A small crimson light that follows the cursor behind the text (the screenshot covers it,
          so it never tints the picture), and the card's border lighting up near the cursor. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(180px_circle_at_var(--x,50%)_var(--y,50%),rgb(220_38_38/0.38),transparent_75%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] bg-[radial-gradient(200px_circle_at_var(--x,50%)_var(--y,50%),rgb(239_68_68),transparent_75%)] p-px opacity-0 transition-opacity duration-300 [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] group-hover:opacity-100"
      />
      <div className="flex flex-col overflow-hidden">
        <div className="flex flex-1 flex-col transition-[scale] duration-700 ease-out-soft group-hover:scale-[1.02]">
          <ProjectPreview type={project.preview} featured={featured} />
        </div>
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
          // The whole card is already a link (the title's), so this is only a visual cue.
          <span
            aria-hidden="true"
            className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[13px] font-medium text-muted transition-colors group-hover:text-fg"
          >
            {ui('card.viewCaseStudy')}
            <ArrowIcon src={arrowUpRight} />
          </span>
        )}
      </div>
    </article>
  );
}
