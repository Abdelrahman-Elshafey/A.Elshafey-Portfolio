// The "AE" monogram: the site's serif on a tile in the theme's colors, with the crimson accent line.
// Inline SVG (not an <img>) so the letters use the page's Cormorant Garamond font.
// Without a title it is decorative (e.g. inside a link that already has a label).
export default function Logo({ title, className = '' }) {
  return (
    <svg
      viewBox="0 0 120 120"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="1" y="1" width="118" height="118" rx="28" strokeWidth="2" style={{ fill: 'var(--color-surface)', stroke: 'var(--color-line-hover)' }} />
      <text
        x="60"
        y="77"
        textAnchor="middle"
        style={{ fill: 'var(--color-fg)' }}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontSize="60"
        fontWeight="500"
        letterSpacing="-1"
      >
        AE
      </text>
      <rect x="42" y="88" width="36" height="3" rx="1.5" fill="#dc2626" />
    </svg>
  );
}
