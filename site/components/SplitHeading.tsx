"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// Layout effect on the client (no-flash), plain effect on the server.
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Props = {
  as?: ElementType;
  className?: string;
  children: ReactNode;
  /** Play on mount (hero) instead of on scroll into view. */
  immediate?: boolean;
  delay?: number;
};

/**
 * Premium masked line reveal (doc 06 §2). Splits the rendered heading into
 * lines, clips each behind a mask, and rises them in with a stagger.
 * Preserves nested markup (e.g. the amber .hl span). Real text stays in the
 * DOM for SEO; reduced-motion and no-JS render it plainly.
 */
export default function SplitHeading({
  as: Tag = "h2",
  className = "",
  children,
  immediate = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useIso(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: gsap.Context | undefined;

    const build = () => {
      if (!ref.current) return;
      try {
        ctx = gsap.context(() => {
          const split = new SplitText(ref.current!, {
            type: "lines",
            mask: "lines",
            linesClass: "split-line",
          });
          gsap.set(ref.current!, { autoAlpha: 1 });
          gsap.from(split.lines, {
            yPercent: 120,
            opacity: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.12,
            delay,
            ...(immediate
              ? {}
              : { scrollTrigger: { trigger: ref.current!, start: "top 85%", once: true } }),
          });
        }, el);
      } catch {
        gsap.set(ref.current, { autoAlpha: 1 }); // never leave a heading hidden
      }
    };

    // Fonts are usually loaded by hydration; split synchronously (no flash).
    // If not, hide until fonts settle so line breaks measure correctly.
    if (!document.fonts || document.fonts.status === "loaded") {
      build();
    } else {
      gsap.set(el, { autoAlpha: 0 });
      document.fonts.ready.then(build);
    }

    return () => ctx?.revert();
  }, [immediate, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
