import Link from "next/link";
import Logo from "./Logo";

export default function PageFooter() {
  return (
    <footer className="hairline-t">
      <div className="container-site flex flex-wrap items-center justify-between gap-4 py-8">
        <Link href="/" className="flex items-center gap-3 text-sm font-medium tracking-[0.14em] text-(--text-hi)">
          <Logo className="h-7 w-7" />
          GENI CLIQUE
        </Link>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/services" className="mono-label transition-colors hover:text-(--text-mid)">
            Services
          </Link>
          <Link href="/work" className="mono-label transition-colors hover:text-(--text-mid)">
            Work
          </Link>
          <Link href="/about" className="mono-label transition-colors hover:text-(--text-mid)">
            About
          </Link>
          <Link href="/blog" className="mono-label transition-colors hover:text-(--text-mid)">
            Blog
          </Link>
          <Link href="/contact" className="mono-label transition-colors hover:text-(--text-mid)">
            Contact
          </Link>
          <Link href="/privacy" className="mono-label transition-colors hover:text-(--text-mid)">
            Privacy
          </Link>
          <Link href="/terms" className="mono-label transition-colors hover:text-(--text-mid)">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  );
}
