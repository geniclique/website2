/**
 * Geni Clique mark — the networked lowercase "g" (bowl, descender tail and
 * satellite cluster) in the brand gradient (pink → purple → cyan) on a solid
 * amber (#FFB829) badge, matching the supplied brand asset. Deterministic
 * SVG (fixed coords) so server and client render identically.
 */
export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gc-mark" x1="28" y1="14" x2="60" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff4d6d" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#00e5ff" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="24" fill="#ffb829" />
      <g stroke="url(#gc-mark)" strokeWidth="2.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="42" cy="40" r="17" />
        <path d="M59 40 C 59 66, 30 63, 30 76 C 30 89, 57 90, 55 74" />
        <circle cx="70" cy="20" r="6" />
        <path d="M25 40 L59 40 M42 23 L42 57 M31 74 L53 79" opacity="0.5" />
      </g>
      <g fill="url(#gc-mark)">
        <circle cx="42" cy="23" r="2.4" />
        <circle cx="59" cy="40" r="2.4" />
        <circle cx="42" cy="57" r="2.4" />
        <circle cx="25" cy="40" r="2.4" />
        <circle cx="30" cy="76" r="2.2" />
        <circle cx="55" cy="74" r="2.2" />
        <circle cx="70" cy="20" r="2.6" />
        <circle cx="42" cy="40" r="1.7" />
      </g>
    </svg>
  );
}
