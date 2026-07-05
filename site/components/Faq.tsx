"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const FAQS = [
  {
    q: "How much does an AI agent or automation project cost?",
    a: "Most engagements start between [SLOT — pricing band] for a single system and scale with complexity. Every project begins with a mapping week that attaches an ROI figure to each automation before you commit to building it.",
  },
  {
    q: "How long until something is live?",
    a: "The first system is typically live in weeks, not quarters. Mapping takes one week, design one more, and the first working build ships within the first sprint — you see it running every week after that.",
  },
  {
    q: "Do you work with the tools we already use?",
    a: "Yes. We build on top of your existing stack — Gmail or Outlook, HubSpot or Salesforce, Xero, Slack, WhatsApp and 500+ other tools — via n8n and custom APIs. Replacing your tools is almost never the answer.",
  },
  {
    q: "What happens to our data? Where does it live?",
    a: "Your data stays in your accounts, under your ownership. We build inside infrastructure you control, document every data flow, and follow least-access principles. Nothing is trained on your data without explicit agreement.",
  },
  {
    q: "Do we need technical staff to run this?",
    a: "No. Systems are built to be boringly reliable, with monitoring and fallbacks included. Your team gets training and plain-English documentation; we handle the maintenance layer under an ongoing run agreement.",
  },
  {
    q: "What's the difference between AI automation and hiring a VA?",
    a: "A VA works set hours, needs training, and scales linearly with cost. An AI system runs 24/7, executes the process identically every time, and costs the same whether it handles ten tasks a day or ten thousand.",
  },
  {
    q: "We already use n8n or Zapier — can you build on it?",
    a: "Yes, and we prefer to. We audit what you have, keep what works, and upgrade it to production grade: error handling, monitoring, AI steps, and documentation your team can actually maintain.",
  },
  {
    q: "What support do we get after launch?",
    a: "Every build includes a run phase: monitoring, tuning, and iteration. Most clients keep a monthly run agreement; some graduate to fully self-managed systems — you own everything either way.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" data-bg="#060606" data-chapter="dark" className="section hairline-t relative overflow-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="container-site grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Left heading */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="mono-label">FAQ</p>
            <h2 className="type-display-l mt-6 text-(--text-hi)">
              Before you ask,
              <br />
              <span className="text-(--text-low)">we&rsquo;ve </span>
              <span className="hl">answered.</span>
            </h2>
            <p className="mt-6 max-w-[40ch] leading-relaxed text-(--text-mid)">
              Still not sure? Email{" "}
              <a
                href="mailto:hello@geniclique.com"
                className="text-(--text-hi) underline-offset-4 hover:underline"
              >
                hello@geniclique.com
              </a>{" "}
              or{" "}
              <Link href="/contact" className="text-(--text-hi) underline-offset-4 hover:underline">
                book a strategy call
              </Link>
              .
            </p>
          </div>
        </div>

        {/* Right accordion */}
        <div className="lg:col-span-8">
          <ul className="flex flex-col">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-t border-(--hairline) last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start justify-between gap-6 py-6 text-left md:py-7"
                    aria-expanded={isOpen}
                  >
                    <span className="text-xl font-medium leading-snug tracking-[-0.01em] text-(--text-hi)">
                      {f.q}
                    </span>
                    <span
                      className={`mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-(--hairline) text-(--text-mid) transition-all duration-500 ${
                        isOpen ? "rotate-45 border-[#ffb829] text-[#ffb829]" : "group-hover:scale-105 group-hover:text-(--text-hi)"
                      }`}
                      aria-hidden
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-[64ch] pb-7 pr-4 leading-relaxed text-(--text-mid) md:pr-12">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
