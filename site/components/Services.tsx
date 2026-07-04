"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";
import SplitHeading from "./SplitHeading";

type System = {
  n: string;
  slug: string;
  label: string;
  kicker: string;
  headlineTop: string;
  headlineBottom: string;
  body: string;
  stat: string;
  statLabel: string;
  tint: "violet" | "cyan";
};

const SYSTEMS: System[] = [
  {
    n: "01",
    slug: "ai-agents",
    label: "AI Agents",
    kicker: "Agents / Digital staff",
    headlineTop: "AI AGENTS",
    headlineBottom: "ON STAFF, 24/7",
    body: "Digital employees that answer, book, sell, and support — trained on your business, live in your tools, working every hour you don't.",
    stat: "24/7",
    statLabel: "Always answering",
    tint: "violet",
  },
  {
    n: "02",
    slug: "ai-automation",
    label: "AI Automation",
    kicker: "Ops / Automation",
    headlineTop: "AUTOMATION",
    headlineBottom: "THAT RUNS ON RAILS",
    body: "Your CRM, inbox, and back office wired together — the copying, chasing, and reporting handled without a human in the loop.",
    stat: "0",
    statLabel: "Swivel-chair steps",
    tint: "cyan",
  },
  {
    n: "03",
    slug: "n8n-automation",
    label: "n8n Workflows",
    kicker: "Workflows / n8n",
    headlineTop: "N8N WORKFLOWS",
    headlineBottom: "ONE NERVOUS SYSTEM",
    body: "Hundreds of apps connected into one enterprise-grade system, with AI where judgement is needed — on infrastructure you own.",
    stat: "500+",
    statLabel: "Apps connected",
    tint: "violet",
  },
  {
    n: "04",
    slug: "software",
    label: "Software — vibe-coded",
    kicker: "Build / Software",
    headlineTop: "CUSTOM SOFTWARE",
    headlineBottom: "SHIPPED IN WEEKS",
    body: "Internal tools and SaaS platforms — CRMs, portals, dashboards — built with AI-assisted engineering and owned outright by you.",
    stat: "Weeks",
    statLabel: "Not quarters",
    tint: "cyan",
  },
  {
    n: "05",
    slug: "apps",
    label: "Apps — vibe-coded",
    kicker: "Build / Mobile",
    headlineTop: "MOBILE APPS",
    headlineBottom: "AT STARTUP SPEED",
    body: "iOS, Android, and cross-platform products from idea to store — without the startup burn rate.",
    stat: "iOS + Android",
    statLabel: "One codebase",
    tint: "violet",
  },
  {
    n: "06",
    slug: "web-development",
    label: "AI Web Development",
    kicker: "Build / Web",
    headlineTop: "AI WEBSITES",
    headlineBottom: "FAST, RANKED, CONVERTING",
    body: "High-performing, AI-integrated sites — premium design, obsessive speed, and the intelligence that turns a page into a system.",
    stat: "95+",
    statLabel: "Lighthouse score",
    tint: "cyan",
  },
  {
    n: "07",
    slug: "seo",
    label: "SEO & GEO",
    kicker: "Growth / SEO + GEO",
    headlineTop: "SEO & GEO",
    headlineBottom: "FOUND & CITED",
    body: "Technical, local, and semantic SEO plus GEO and AEO — ranked by Google and cited by ChatGPT when your buyers ask.",
    stat: "Google + AI",
    statLabel: "Search & answers",
    tint: "violet",
  },
];

function panelBackground(tint: System["tint"]) {
  const glow =
    tint === "violet" ? "rgba(124, 58, 237, 0.38)" : "rgba(0, 229, 255, 0.24)";
  return `radial-gradient(120% 130% at 12% 0%, ${glow}, transparent 55%), radial-gradient(90% 120% at 100% 100%, rgba(255, 184, 41, 0.12), transparent 60%), linear-gradient(120deg, #0a0a0a, #030303)`;
}

const OPEN_H = 460;
const CLOSED_H = 108;

export default function Services() {
  const [active, setActive] = useState(0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="services" data-bg="#0a0a0a" data-chapter="dark" className="section relative overflow-hidden">
        {/* Header */}
        <div className="container-site mb-16 grid gap-8 md:mb-20 md:grid-cols-12">
          <SplitHeading as="h2" className="type-display-l text-(--text-hi) md:col-span-8">
            What we build. Seven systems, one outcome:{" "}
            <span className="hl">hours back</span>.
          </SplitHeading>
          <p className="self-end text-lg font-light leading-relaxed text-(--text-mid) md:col-span-4">
            One studio, the full stack — agents, automation, and custom software, carried end to end. Tap a system to
            open it.
          </p>
        </div>

        {/* Accordion rows (full-bleed) */}
        <div className="border-t border-(--hairline)">
          {SYSTEMS.map((s, i) => {
            const open = active === i;
            return (
              <div key={s.n} className="group relative overflow-hidden border-b border-(--hairline)">
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={open}
                  aria-label={`${s.label} — ${s.kicker}`}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                  className="block w-full cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-(--color-signal)"
                >
                  <motion.div
                    initial={false}
                    animate={{ height: open ? OPEN_H : CLOSED_H }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full overflow-hidden"
                  >
                    {/* OPEN PANEL */}
                    <AnimatePresence>
                      {open && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.5 }}
                          className="absolute inset-0"
                          style={{ background: panelBackground(s.tint) }}
                        >
                          <div
                            className="container-site relative flex flex-col justify-between py-8 md:py-10"
                            style={{ height: OPEN_H }}
                          >
                            <div className="flex items-start justify-between gap-6">
                              <div className="flex items-center gap-3">
                                <span className="mono-data bg-[linear-gradient(90deg,#ffb829,#ffd67a)] bg-clip-text text-[1.4rem] font-medium leading-none text-transparent">
                                  {s.n}
                                </span>
                                <span className="mono-label !text-white/60">{s.kicker}</span>
                              </div>
                              <span className="mono-label !text-white/45">In focus</span>
                            </div>

                            <div className="flex items-end justify-between gap-10">
                              <div>
                                <h3 className="max-w-[16ch] font-medium leading-[0.92] tracking-[-0.04em] text-white text-[clamp(2.2rem,6vw,5.5rem)]">
                                  {s.headlineTop}
                                  <br />
                                  <span className="text-white/60">{s.headlineBottom}</span>
                                </h3>
                                <Link
                                  href={`/services/${s.slug}`}
                                  onClick={(e) => e.stopPropagation()}
                                  className="mono-label mt-6 inline-flex items-center gap-1.5 !text-white/80 transition-colors hover:!text-[#ffb829]"
                                >
                                  Explore {s.label}
                                  <ArrowUpRight size={14} aria-hidden />
                                </Link>
                              </div>
                              <div className="hidden shrink-0 flex-col items-end gap-1 text-right md:flex">
                                <span className="bg-[linear-gradient(90deg,#ffb829,#ffd67a)] bg-clip-text font-medium leading-none text-transparent text-[clamp(1.8rem,3.2vw,2.8rem)]">
                                  {s.stat}
                                </span>
                                <span className="mono-label !text-white/45">{s.statLabel}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* CLOSED PANEL */}
                    <AnimatePresence>
                      {!open && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="absolute inset-0 flex items-center transition-colors group-hover:bg-ink-2"
                        >
                          <div className="container-site w-full">
                            <div className="flex items-center justify-between gap-4 md:grid md:grid-cols-12 md:gap-6">
                              <div className="flex items-center md:col-span-1">
                                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-(--hairline) text-(--text-low) transition-colors group-hover:border-[#ffb829] group-hover:text-[#ffb829]">
                                  <Plus size={14} aria-hidden />
                                </span>
                              </div>
                              <div className="md:col-span-4">
                                <h3 className="text-2xl font-medium leading-[1.05] tracking-[-0.02em] text-(--text-hi) transition-transform duration-300 group-hover:translate-x-1 md:text-[clamp(1.4rem,2vw,2rem)]">
                                  {s.label}
                                </h3>
                                <span className="mono-label mt-1 block !normal-case">
                                  {s.n} — {s.kicker}
                                </span>
                              </div>
                              <div className="hidden md:col-span-5 md:block">
                                <p className="max-w-[46ch] text-[0.95rem] font-light leading-[1.6] text-(--text-mid)">
                                  {s.body}
                                </p>
                              </div>
                              <div className="hidden items-center justify-end md:col-span-2 md:flex">
                                <span className="bg-[linear-gradient(90deg,#ffb829,#ffd67a)] bg-clip-text text-xl font-medium text-transparent">
                                  {s.stat}
                                </span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing line */}
        <p className="container-site mt-24 text-center type-display-m text-(--text-hi) md:mt-32">
          One studio, one system, one point of accountability.{" "}
          <span className="text-(--text-low)">Start to finish.</span>
        </p>
      </section>
    </MotionConfig>
  );
}
