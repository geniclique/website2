import Link from "next/link";
import Reveal from "./Reveal";
import SplitHeading from "./SplitHeading";
import HeroVisual from "./HeroVisual";

export default function Hero() {
  return (
    <section data-bg="#030303" data-chapter="dark" className="relative flex min-h-svh flex-col justify-between pt-16">
      <div className="container-site grid flex-1 items-center gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="mono-label">AI systems studio — est. 2024</p>
          </Reveal>
          <SplitHeading as="h1" className="type-display-xl mt-6 text-(--text-hi)" immediate delay={0.35}>
            Build Your
            <br />
            <span className="hl">Digital Workforce.</span>
          </SplitHeading>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-(--text-mid)">
              We build <span className="hl">AI employees</span>, <span className="hl">intelligent automation</span>,
              and <span className="hl">custom software</span> that eliminate repetitive work, capture more
              opportunities, and help businesses grow faster.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#cta" className="pill-primary">
                Book a Strategy Call
              </a>
              <Link href="/services" className="pill-secondary">
                Explore Solutions
              </Link>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-(--text-low)">
              Helping ambitious businesses transform operations through AI employees, automation architecture, and
              modern software engineering.
            </p>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
      <div className="container-site flex items-center justify-between pb-8">
        <p className="mono-data flex items-center gap-3 text-[13px] text-(--text-low)" aria-hidden="true">
          <span className="live-dot" />
          <span>09:41:07&nbsp;&nbsp;lead.captured → crm.updated&nbsp;&nbsp;✓</span>
          <span className="cursor-blink" />
        </p>
        <p className="mono-label hidden sm:block">Scroll ↓</p>
      </div>
    </section>
  );
}
