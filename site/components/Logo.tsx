/**
 * Geni Clique constellation mark — the lowercase "g" built as a network of
 * nodes and edges (per the supplied brand logo), pink → purple → cyan.
 * All coordinates are precomputed and rounded to 2dp so server and client
 * render byte-identical SVG (trig drift causes hydration mismatches).
 */

const round2 = (n: number) => Math.round(n * 100) / 100;

type Pt = { x: number; y: number; r: number };

function cubic(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  return [x, y];
}

const nodeR = (i: number) => (i % 4 === 0 ? 2.2 : i % 2 === 0 ? 1.6 : 1.1);

// Bowl of the g — ring of 12 nodes
const BOWL: Pt[] = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
  return { x: round2(46 + 23 * Math.cos(a)), y: round2(34 + 23 * Math.sin(a)), r: nodeR(i) };
});

// Descender tail — two cubic beziers sampled into nodes
const TAIL_A: [number, number][] = [[64, 52], [74, 78], [28, 72], [28, 94]];
const TAIL_B: [number, number][] = [[28, 94], [28, 114], [62, 120], [62, 100]];
const TAIL: Pt[] = [
  { x: 64, y: 52, r: 1.6 },
  ...Array.from({ length: 6 }, (_, i) => {
    const [x, y] = cubic(TAIL_A[0], TAIL_A[1], TAIL_A[2], TAIL_A[3], (i + 1) / 6);
    return { x: round2(x), y: round2(y), r: nodeR(i + 1) };
  }),
  ...Array.from({ length: 6 }, (_, i) => {
    const [x, y] = cubic(TAIL_B[0], TAIL_B[1], TAIL_B[2], TAIL_B[3], (i + 1) / 6);
    return { x: round2(x), y: round2(y), r: nodeR(i) };
  }),
];

// Satellite cluster (the floating dot, top right)
const CLUSTER_C = { x: 84, y: 12, r: 1.8 };
const CLUSTER: Pt[] = Array.from({ length: 6 }, (_, i) => {
  const a = (i / 6) * Math.PI * 2;
  return { x: round2(84 + 6.5 * Math.cos(a)), y: round2(12 + 6.5 * Math.sin(a)), r: i % 2 ? 1 : 1.4 };
});

type Edge = [Pt, Pt];
const EDGES: Edge[] = [
  ...BOWL.map((p, i) => [p, BOWL[(i + 1) % 12]] as Edge),
  ...BOWL.filter((_, i) => i % 3 === 0).map((p, k) => [p, BOWL[(k * 3 + 2) % 12]] as Edge),
  [BOWL[4], TAIL[0]],
  ...TAIL.slice(0, -1).map((p, i) => [p, TAIL[i + 1]] as Edge),
  ...CLUSTER.map((p, i) => [p, CLUSTER[(i + 1) % 6]] as Edge),
  ...CLUSTER.map((p) => [p, CLUSTER_C] as Edge),
];

const NODES: Pt[] = [...BOWL, ...TAIL, ...CLUSTER, CLUSTER_C];

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 132" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gc-logo-grad" x1="0" y1="0" x2="0" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ff4d6d" />
          <stop offset="0.5" stopColor="#a855f7" />
          <stop offset="1" stopColor="#00e5ff" />
        </linearGradient>
      </defs>
      {/* Continuous letterform underlay for legibility at small sizes */}
      <circle cx="46" cy="34" r="23" fill="none" stroke="url(#gc-logo-grad)" strokeWidth="1" opacity="0.5" />
      <path
        d="M 64 52 C 74 78 28 72 28 94 C 28 114 62 120 62 100"
        fill="none"
        stroke="url(#gc-logo-grad)"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Mesh edges */}
      <g stroke="url(#gc-logo-grad)" strokeWidth="0.6" opacity="0.75">
        {EDGES.map(([a, b], i) => (
          <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
        ))}
      </g>
      {/* Nodes */}
      <g fill="url(#gc-logo-grad)">
        {NODES.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={p.r} />
        ))}
      </g>
    </svg>
  );
}
