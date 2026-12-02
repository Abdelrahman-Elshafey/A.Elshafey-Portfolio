// A simple architecture diagram: steps from left to right (top to bottom on phones), each
// with one or more boxes. Built from HTML so it reflows on small screens and follows the theme.
// `steps` comes from projects.js: [[{ name, note }], …].
export default function ArchitectureDiagram({ steps, label }) {
  return (
    <ol aria-label={label} className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:gap-0">
      {steps.map((boxes, index) => (
        <li key={boxes.map((box) => box.name).join('+')} className="flex flex-col items-stretch md:flex-1 md:flex-row md:items-center">
          {index > 0 && (
            <span
              aria-hidden="true"
              className="self-center px-2 py-1 text-[16px] leading-none text-faint md:py-0 md:text-[18px]"
            >
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          )}
          <div className="flex flex-1 flex-col gap-2">
            {boxes.map((box) => (
              <div key={box.name} className="rounded-xl border border-line bg-surface px-3.5 py-3 text-center">
                <p className="text-[14px] font-semibold">{box.name}</p>
                <p className="text-[12px] leading-[1.4] text-muted">{box.note}</p>
              </div>
            ))}
          </div>
        </li>
      ))}
    </ol>
  );
}
