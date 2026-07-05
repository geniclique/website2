"use client";

import { useEffect, useRef } from "react";
import { themedCalendlyUrl } from "@/lib/site-config";

/**
 * Inline Calendly scheduler, themed dark to match the site. Loads the widget
 * script once on mount; Calendly auto-initialises any `.calendly-inline-widget`.
 */
export default function CalendlyInline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!document.getElementById("calendly-css")) {
      const link = document.createElement("link");
      link.id = "calendly-css";
      link.rel = "stylesheet";
      link.href = "https://assets.calendly.com/assets/external/widget.css";
      document.head.appendChild(link);
    }
    if (!document.getElementById("calendly-js")) {
      const script = document.createElement("script");
      script.id = "calendly-js";
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      ref={ref}
      className="calendly-inline-widget overflow-hidden rounded-2xl border border-(--hairline)"
      data-url={themedCalendlyUrl()}
      style={{ minWidth: "320px", height: "700px" }}
    />
  );
}
