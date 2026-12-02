// The site's icons, drawn inline in the current text colour: they follow the theme and every
// hover colour without image files or CSS filters. Decorative (hidden from screen readers);
// the link or button around an icon carries its label.

function Icon({ viewBox, size = 16, className = '', children }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={viewBox}
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRightIcon(props) {
  return (
    <Icon viewBox="0 0 14 14" {...props}>
      <path d="M9.9162 9.9162V4.0838H4.0838M9.9162 4.0838L4.0838 9.9162" />
    </Icon>
  );
}

export function ExternalLinkIcon(props) {
  return (
    <Icon viewBox="0 0 16 16" {...props}>
      <path d="M14 6V2H10M14 2L6.667 9.333M12 8.667v4A1.333 1.333 0 0 1 10.667 14H3.333A1.333 1.333 0 0 1 2 12.667V5.333A1.333 1.333 0 0 1 3.333 4h4" />
    </Icon>
  );
}

export function DownloadIcon(props) {
  return (
    <Icon viewBox="0 0 24 24" {...props}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </Icon>
  );
}

export function GithubIcon(props) {
  return (
    <Icon viewBox="0 0 19 19" {...props}>
      <path d="M7.125 17.417V14.25a4.04 4.04 0 0 1 .791-2.771c-2.375 0-4.75-1.584-4.75-4.355a4.6 4.6 0 0 1 .792-2.771 4.5 4.5 0 0 1 0-2.771s.792 0 2.375 1.188a14.5 14.5 0 0 1 6.333 0c1.584-1.188 2.375-1.188 2.375-1.188.222.91.222 1.86 0 2.771a4.6 4.6 0 0 1 .792 2.771c0 2.771-2.375 4.355-4.75 4.355a3.85 3.85 0 0 1 .792 2.771v3.167M7.125 14.25c-3.571 1.584-3.959-1.583-5.542-1.583" />
    </Icon>
  );
}

export function LinkedinIcon(props) {
  return (
    <Icon viewBox="0 0 19 19" {...props}>
      <path d="M12.667 6.333a4.75 4.75 0 0 1 4.75 4.75v5.542h-3.167v-5.542a1.583 1.583 0 0 0-3.167 0v5.542H7.917v-5.542a4.75 4.75 0 0 1 4.75-4.75ZM1.583 7.125H4.75v9.5H1.583v-9.5ZM4.75 3.166a1.583 1.583 0 1 1-3.167 0 1.583 1.583 0 0 1 3.167 0Z" />
    </Icon>
  );
}
