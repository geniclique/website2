/**
 * Geni Clique brand mark — the official networked-"g" on an amber disc,
 * supplied by the client. Used verbatim (resized only) at public/logo.png.
 */
export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.png" alt="Geni Clique" width={40} height={40} className={className} />;
}
