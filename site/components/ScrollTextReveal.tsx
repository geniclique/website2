"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

type ScrollTextRevealProps = {
  /** The statement that brightens word-by-word as it scrolls through view */
  text: string;
  /** Small uppercase label above the paragraph */
  eyebrow?: string;
  /** Dim opacity each word starts at (0–1) */
  dimOpacity?: number;
  /** Chapter background for the ChapterObserver morph */
  bg?: string;
};

/**
 * Word-by-word scroll brightening reveal (integrated from the supplied
 * component). Restyled to the Geni Clique tokens; the scroll mechanic is
 * kept intact — ref on the <p>, py-[40vh] scrub distance, dim ghost + bright
 * overlay per word, no pin — so it composes between any two sections.
 */
export default function ScrollTextReveal({
  text,
  eyebrow,
  dimOpacity = 0.12,
  bg = "#030303",
}: ScrollTextRevealProps) {
  const targetRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 0.9", "start 0.25"],
  });

  const words = text.split(" ");

  return (
    <section data-bg={bg} data-chapter="dark" className="flex w-full justify-center py-[40vh]">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          {eyebrow && <p className="mono-label mb-8 !text-[#ffb829]">{eyebrow}</p>}
          <p
            ref={targetRef}
            className="flex flex-wrap font-medium tracking-[-0.02em] text-(--text-hi)"
            style={{ fontSize: "clamp(1.8rem, 3.6vw, 3.4rem)", lineHeight: 1.3 }}
          >
            {words.map((word, i) => {
              const start = i / words.length;
              const end = start + 1 / words.length;
              return (
                <Word key={i} progress={scrollYProgress} range={[start, end]} dimOpacity={dimOpacity}>
                  {word}
                </Word>
              );
            })}
          </p>
        </div>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  dimOpacity,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  dimOpacity: number;
}) {
  const opacity = useTransform(progress, range, [dimOpacity, 1]);
  return (
    <span className="relative mr-[0.28em] mt-[0.18em]">
      <span style={{ opacity: dimOpacity }}>{children}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}
