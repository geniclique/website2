import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import Team from "@/components/Team";
import Why from "@/components/Why";
import StackGrid from "@/components/StackGrid";
import ChapterObserver from "@/components/ChapterObserver";
import PageFooter from "@/components/PageFooter";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "About — Our AI Studio, Vision & Team",
  description:
    "Meet Geni Clique, an Australian AI systems studio of senior builders. Our vision, mission, and the team who design, build and run your AI systems.",
  path: "/about",
  keywords: ["about Geni Clique", "AI studio Australia", "AI engineers", "AI development team"],
});

export default function AboutPage() {
  return (
    <>
      <ChapterObserver />
      <Nav />
      <main id="main">
        <section data-bg="#030303" data-chapter="dark" className="pt-40 pb-24">
          <div className="container-site">
            <Reveal>
              <p className="mono-label">About us</p>
            </Reveal>
            <SplitHeading as="h1" className="type-display-xl mt-8 max-w-4xl text-(--text-hi)" immediate delay={0.2}>
              The studio behind the <span className="hl">systems</span>.
            </SplitHeading>
            <Reveal delay={200}>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-(--text-mid)">
                <p>
                  Geni Clique is an AI systems studio. We design, build, and run the AI employees, automation, and
                  custom software that take repetitive work off ambitious businesses — so their teams spend the week
                  on the work that actually grows the company.
                </p>
                <p>
                  We&rsquo;re not an agency that talks about AI. We&rsquo;re a studio that ships it, hands you full
                  ownership, and measures itself in hours returned.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Vision & Mission */}
        <section data-bg="#060606" data-chapter="dark" className="section hairline-t">
          <div className="container-site grid gap-16 lg:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-(--hairline) bg-ink-2 p-10">
                <p className="mono-label !text-[#ffb829]">Our vision</p>
                <p className="type-display-m mt-6 text-(--text-hi)">
                  A world where no talented team wastes its week on work a system could do.
                </p>
                <p className="mt-6 leading-relaxed text-(--text-mid)">
                  Intelligent software should carry the repetitive load of running a business — quietly, reliably, and
                  at a price any ambitious company can justify. We build toward that future one system at a time.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="rounded-2xl border border-(--hairline) bg-ink-2 p-10">
                <p className="mono-label !text-[#ffb829]">Our mission</p>
                <p className="type-display-m mt-6 text-(--text-hi)">
                  Give every business we work with its first twenty hours back — then the next hundred.
                </p>
                <p className="mt-6 leading-relaxed text-(--text-mid)">
                  We map where AI pays for itself, build production-grade systems in weeks, and stay on to keep them
                  boringly reliable. Every engagement starts with a number and ends with a bigger one.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <Team />
        <Why />
        <StackGrid />

        <section data-bg="#030303" data-chapter="dark" className="section hairline-t">
          <div className="container-site text-center">
            <Reveal>
              <h2 className="type-display-m mx-auto max-w-2xl text-(--text-hi)">
                The best systems are the ones you stop noticing.
              </h2>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="/contact" className="pill-primary">
                  Work with us
                </Link>
                <Link href="/services" className="pill-secondary">
                  Explore what we build
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <PageFooter />
    </>
  );
}
