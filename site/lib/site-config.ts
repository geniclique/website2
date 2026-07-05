/**
 * Central place for the booking / contact links used across the site.
 * ⚠️ REPLACE the two placeholder URLs below with your real accounts:
 *   - CALENDLY_URL: your Calendly event link (e.g. https://calendly.com/your-name/strategy-call)
 *   - TELEGRAM_URL: your Telegram handle or bot (e.g. https://t.me/your_handle)
 * Change them here once and they update everywhere (buttons + chat widget).
 */
export const CALENDLY_URL = "https://calendly.com/geniclique/strategy-call";
export const TELEGRAM_URL = "https://t.me/geniclique";
export const CONTACT_EMAIL = "hello@geniclique.com";

/** Calendly link themed to match the dark site. */
export function themedCalendlyUrl(): string {
  const params = "hide_gdpr_banner=1&background_color=0a0a0a&text_color=f4f4f5&primary_color=7c3aed";
  return CALENDLY_URL.includes("?") ? `${CALENDLY_URL}&${params}` : `${CALENDLY_URL}?${params}`;
}
