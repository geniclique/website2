import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import GlowField from "@/components/GlowField";
import ChapterObserver from "@/components/ChapterObserver";
import PageFooter from "@/components/PageFooter";
import CalendlyInline from "@/components/CalendlyInline";
import { TELEGRAM_URL, CONTACT_EMAIL } from "@/lib/site-config";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Book a Strategy Call",
  description:
    "Book a free 30-minute strategy call with Geni Clique. We map where AI pays for itself in your business — no deck, no obligation. Australia-wide, remote-first.",
  path: "/contact",
  keywords: ["book AI consultation", "AI strategy call", "contact Geni Clique", "AI automation quote"],
});

const NEXT_STEPS = [
  { n: "01", line: "Pick a time that suits you — 30 minutes, video or phone." },
  { n: "02", line: "Tell us two sentences about your business. That's enough to prepare." },
  { n: "03", line: "You leave with an automation map — keep it either way." },
];

export default function ContactPage() {
  return (
    <>
      <ChapterObserver />
      <Nav />
      <main id="main">
        <section data-bg="#030303" data-chapter="dark" className="relative overflow-hidden pt-40 pb-16">
          <GlowField
            blobs={[
              { color: "#7c3aed", top: "0%", right: "-8%", size: 620 },
              { color: "#a855f7", bottom: "-30%", left: "-6%", size: 580, delay: "-8s" },
            ]}
          />
          <div className="container-site relative">
            <Reveal>
              <p className="mono-label">Contact</p>
              <h1 className="type-display-xl mt-8 max-w-4xl text-(--text-hi)">
                Let&rsquo;s find your first 20 hours.
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-(--text-mid)">
                A 30-minute call. We map where AI pays for itself in your business — no deck, no obligation, no
                jargon. Pick a time below, or reach us however suits you.
              </p>
            </Reveal>
          </div>
        </section>

        <section data-bg="#060606" data-chapter="dark" className="section hairline-t">
          <div className="container-site grid gap-12 lg:grid-cols-12">
            {/* Left: steps + direct options */}
            <div className="lg:col-span-4">
              <Reveal>
                <p className="mono-label">What happens next</p>
                <ol className="mt-6">
                  {NEXT_STEPS.map((s, i) => (
                    <li key={s.n} className={i > 0 ? "hairline-t" : ""}>
                      <div className="flex gap-5 py-5">
                        <span className="mono-label shrink-0">{s.n}</span>
                        <p className="text-(--text-mid)">{s.line}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="hairline-t mt-6 space-y-3 pt-6">
                  <p className="mono-label">Prefer not to book?</p>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="block text-(--text-hi) underline-offset-4 hover:underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <a
                    href={TELEGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-(--text-hi) underline-offset-4 hover:underline"
                  >
                    Message us on Telegram
                  </a>
                </div>
                <p className="mono-data mt-8 flex items-center gap-2.5 text-[13px] text-(--text-low)" aria-hidden="true">
                  <span className="live-dot" />
                  SYD · systems running · humans replying
                </p>
              </Reveal>
            </div>

            {/* Right: Calendly scheduler */}
            <div className="lg:col-span-8">
              <CalendlyInline />
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </>
  );
}
