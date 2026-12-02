// Small building blocks shared by every page, so the same Tailwind classes
// aren't repeated in many places.
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { profile } from '../data/profile.js';
import LanguageSwitcher from './LanguageSwitcher.jsx';
import { useCv } from '../lib/cv.js';

// The page width shared by the top bar and the content, so their edges line up.
// The content grows to 1440px (1600px on very large screens); side spacing grows with the window.
export const pageContainer = 'mx-auto w-full max-w-[1568px] px-[clamp(16px,4vw,64px)] 3xl:max-w-[1728px]';

const cardBase =
  'relative overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,box-shadow,translate] duration-300 ease-out-soft';
const cardQuiet = 'hover:border-line-hover';
const cardInteractive = 'group hover:-translate-y-[3px] hover:border-accent/60 hover:shadow-glow';

// interactive: the card is clickable (lifts, with a soft shadow). Otherwise: a quiet border change.
export function cardClasses({ interactive = false } = {}) {
  return `${cardBase} ${interactive ? cardInteractive : cardQuiet}`;
}

export function Card({ as: Tag = 'div', interactive = false, className = '', ...props }) {
  return <Tag className={`${cardClasses({ interactive })} ${className}`} {...props} />;
}

export function TagList({ items, large = false, className = 'gap-2' }) {
  const size = large ? 'py-1.5 text-[13px] text-soft' : 'py-1 text-[12px] text-soft';
  return (
    <ul className={`flex flex-wrap ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`inline-flex whitespace-nowrap rounded-[5px] border border-line px-2 leading-[1.4] transition-colors duration-200 hover:border-line-strong hover:text-fg ${size}`}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

// An icon that slides toward the corner its arrow points at, when its parent `group` is hovered.
export function ArrowIcon({ src, size = 14 }) {
  return (
    <img
      className="transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      src={src}
      alt=""
      width={size}
      height={size}
    />
  );
}

// "↗" after the label of a link that opens another site; it nudges toward its corner on hover.
export function ExternalArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-block transition-transform duration-200 ease-out-soft group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      ↗
    </span>
  );
}

// A gray icon that turns to the text color (white in dark mode, near-black in light mode)
// when its parent `group` is hovered. The icon files are gray, so light mode darkens them.
export function MutedIcon({ src, size }) {
  return (
    <img
      className="transition-[filter,opacity] duration-200 not-dark:opacity-60 not-dark:brightness-0 group-hover:brightness-0 group-hover:opacity-100 dark:group-hover:invert"
      src={src}
      alt=""
      width={size}
      height={size}
    />
  );
}

// Text whose underline draws in from the left when its parent `group` is hovered.
export function Underline({ children }) {
  return (
    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-left-bottom bg-no-repeat pb-px transition-[background-size] duration-300 ease-out-soft group-hover:bg-[length:100%_1px]">
      {children}
    </span>
  );
}

// The primary button: on hover a band of light sweeps across it.
const sheen =
  'relative isolate overflow-hidden before:absolute before:inset-y-0 before:left-0 before:-z-10 before:w-1/2 before:-translate-x-full before:skew-x-[-20deg] before:bg-[linear-gradient(90deg,transparent,rgb(255_255_255/0.3),transparent)] before:transition-transform before:duration-700 before:ease-out-soft hover:before:translate-x-[260%]';

const pillVariants = {
  primary: `border-transparent bg-accent font-medium text-white hover:bg-accent-hover hover:shadow-button ${sheen}`,
  outline: 'border-line text-soft hover:border-line-strong hover:bg-fg/[0.03] hover:text-fg',
  accent:
    'border-accent bg-accent/10 font-medium text-accent-text hover:bg-accent/20 hover:shadow-button',
};

const pillSizes = {
  sm: 'px-3 py-2 text-[13px]',
  md: 'h-10 px-4 text-[12px]',
  lg: 'px-4 py-3 text-[13px]',
};

export function PillLink({ variant = 'primary', size = 'md', className = '', ...props }) {
  return (
    <a
      className={`group inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border transition-[background-color,border-color,color,box-shadow,translate] duration-200 ease-out-soft hover:-translate-y-0.5 active:translate-y-0 ${pillVariants[variant]} ${pillSizes[size]} ${className}`}
      {...props}
    />
  );
}

export function IconButton({ label, className = '', ...props }) {
  return (
    <a
      className={`inline-flex size-10 items-center justify-center rounded-full border border-line bg-raised transition-[background-color,border-color,box-shadow,translate] duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-line-strong hover:bg-fg/[0.04] active:translate-y-0 ${className}`}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      {...props}
    />
  );
}

export function BackLink({ to, children }) {
  return (
    <Link to={to} className="group inline-flex min-h-6 items-center gap-1.5 text-[13px] text-muted transition-colors hover:text-fg">
      <span className="transition-[translate,color] duration-200 ease-out-soft group-hover:-translate-x-1 group-hover:text-accent-text">
        ←
      </span>
      <Underline>{children}</Underline>
    </Link>
  );
}

// Back link + small label, then the page title and intro (Projects and case study pages).
export function PageHeader({ backTo, backLabel, meta, title, intro, titleSize = 'text-[clamp(36px,4.4vw,80px)]' }) {
  return (
    <header className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-muted">
        <BackLink to={backTo}>{backLabel}</BackLink>
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2">
          <p className="text-right text-[12px] tracking-wide">{meta}</p>
          <LanguageSwitcher />
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <h1 className={`font-serif font-medium leading-[1.04] ${titleSize}`}>{title}</h1>
        <p className="max-w-[75ch] text-[16px] leading-[1.6] text-muted 2xl:text-[18px]">{intro}</p>
      </div>
    </header>
  );
}

// Name on the left; the ways to reach me on the right (recruiters often scroll down for these).
export function PageFooter() {
  const { t } = useTranslation();
  const cv = useCv();
  const links = [
    { key: 'email', href: `mailto:${profile.email}` },
    { key: 'linkedin', href: profile.links.linkedin, external: true },
    { key: 'github', href: profile.links.github, external: true },
    { key: 'cvShort', href: cv.href, download: cv.download },
  ];

  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-6 text-[13px] text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {links.map((link) => (
          <li key={link.key}>
            <a
              href={link.href}
              download={link.download}
              {...(link.external && { target: '_blank', rel: 'noreferrer' })}
              className="group transition-colors hover:text-fg"
            >
              <Underline>{t(`links.${link.key}`)}</Underline>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
