import type { ReactNode } from "react";
import Nav from "./Nav";
import Reveal from "./Reveal";
import ChapterObserver from "./ChapterObserver";
import PageFooter from "./PageFooter";

export default function LegalLayout({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <>
      <ChapterObserver />
      <Nav />
      <main id="main">
        <section data-bg="#030303" data-chapter="dark" className="pt-40 pb-14">
          <div className="container-site">
            <Reveal>
              <p className="mono-label">Legal</p>
              <h1 className="type-display-l mt-6 max-w-3xl text-(--text-hi)">{title}</h1>
              <p className="mono-label mt-5 !normal-case">Last updated {updated}</p>
              <p className="mt-6 max-w-2xl leading-relaxed text-(--text-mid)">{intro}</p>
            </Reveal>
          </div>
        </section>
        <section data-bg="#060606" data-chapter="dark" className="pb-32">
          <div className="container-site">
            <div className="post-body max-w-3xl">{children}</div>
            <p className="mono-label mt-16 max-w-3xl !normal-case leading-relaxed opacity-70">
              Geni Clique — ABN 72 698 853 191. This document is provided as general information and is not legal
              advice; we recommend having it reviewed by an Australian legal practitioner before you rely on it.
              [Confirm registered entity name, address, and governing state before publishing.]
            </p>
          </div>
        </section>
      </main>
      <PageFooter />
    </>
  );
}
