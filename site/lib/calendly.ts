import { themedCalendlyUrl } from "./site-config";

type CalendlyWindow = Window & {
  Calendly?: { initPopupWidget: (opts: { url: string }) => void };
};

/**
 * Opens the Calendly scheduling popup, lazy-loading the widget script on
 * first use so it never weighs down initial page load. Falls back to a new
 * tab if the script is blocked.
 */
export function openCalendly() {
  if (typeof window === "undefined") return;
  const url = themedCalendlyUrl();
  const w = window as CalendlyWindow;
  const init = () => {
    if (w.Calendly) w.Calendly.initPopupWidget({ url });
    else window.open(url, "_blank", "noopener");
  };

  if (w.Calendly) return init();

  if (!document.getElementById("calendly-css")) {
    const link = document.createElement("link");
    link.id = "calendly-css";
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);
  }
  let script = document.getElementById("calendly-js") as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "calendly-js";
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    document.body.appendChild(script);
  }
  script.addEventListener("load", init, { once: true });
}
