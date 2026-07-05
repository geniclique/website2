import Link from "next/link";
import MenuOverlay from "./MenuOverlay";
import Logo from "./Logo";
import BookCallButton from "./BookCallButton";

export default function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <nav className="container-site flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-sm font-medium tracking-[0.14em] text-(--text-hi)">
          <Logo className="h-8 w-auto" />
          GENI CLIQUE
        </Link>
        <div className="flex items-center gap-6">
          <MenuOverlay />
          <BookCallButton className="pill-primary !px-5 !py-2 text-sm" />
        </div>
      </nav>
    </header>
  );
}
