/**
 * Geni Clique badge — a clean lowercase "g" in ink on a solid amber
 * (#FFB829) disc, so the mark reads clearly at nav/favicon size (the
 * fine constellation version disappeared against black). A single node
 * top-right nods to the original networked-g brand mark.
 */
export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <circle cx="50" cy="50" r="49" fill="#ffb829" />
      <g fill="none" stroke="#0a0a0a" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="44" cy="41" r="16" />
        <path d="M60 41 L60 72 C60 86 35 86 35 73" />
      </g>
      <circle cx="79" cy="21" r="5.5" fill="#0a0a0a" />
    </svg>
  );
}
