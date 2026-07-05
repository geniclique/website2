"use client";

import { useState } from "react";
import { MessageCircle, X, Calendar, Send, Mail } from "lucide-react";
import { openCalendly } from "@/lib/calendly";
import { TELEGRAM_URL, CONTACT_EMAIL } from "@/lib/site-config";

/**
 * Floating concierge chat. Static-site friendly: routes visitors to a
 * Calendly booking, a direct Telegram chat, or email. Typed questions open
 * the visitor's mail client addressed to you, so nothing needs a backend.
 * (Upgrade path: swap this for an AI chatbot backed by a serverless route
 * that forwards to your Telegram bot.)
 */
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  const sendEmail = () => {
    const body = encodeURIComponent(msg.trim() || "Hi Geni Clique, I'd like to chat about ");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      "Website enquiry"
    )}&body=${body}`;
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-label="Chat with Geni Clique"
          className="w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-(--hairline) bg-ink-2 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-(--hairline) bg-ink-3 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="" width={28} height={28} className="h-7 w-7" />
              <div>
                <p className="text-sm font-medium text-(--text-hi)">Geni Clique</p>
                <p className="mono-data flex items-center gap-1.5 text-[11px] text-(--text-low)">
                  <span className="live-dot !h-1.5 !w-1.5" />
                  usually replies in minutes
                </p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-(--text-mid) hover:text-(--text-hi)">
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-4 px-4 py-5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-ink-3 px-4 py-3 text-sm leading-relaxed text-(--text-mid)">
              Hi — how can we help? Book a strategy call, message us on Telegram, or drop your question below and
              we&rsquo;ll reply fast.
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={openCalendly}
                className="flex items-center gap-2.5 rounded-lg border border-(--hairline) px-3.5 py-2.5 text-left text-sm text-(--text-hi) transition-colors hover:border-[#ffb829] hover:bg-ink-3"
              >
                <Calendar size={16} className="text-[#ffb829]" />
                Book a strategy call
              </button>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg border border-(--hairline) px-3.5 py-2.5 text-sm text-(--text-hi) transition-colors hover:border-[#00e5ff] hover:bg-ink-3"
              >
                <Send size={16} className="text-[#00e5ff]" />
                Message us on Telegram
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 rounded-lg border border-(--hairline) px-3.5 py-2.5 text-sm text-(--text-hi) transition-colors hover:border-[#a855f7] hover:bg-ink-3"
              >
                <Mail size={16} className="text-[#a855f7]" />
                Email {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Composer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendEmail();
            }}
            className="flex items-center gap-2 border-t border-(--hairline) p-3"
          >
            <input
              value={msg}
              onChange={(e) => setMsg(e.target.value)}
              placeholder="Type a message…"
              aria-label="Your message"
              className="min-w-0 flex-1 bg-transparent px-2 py-1.5 text-sm text-(--text-hi) placeholder:text-(--text-low) focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#7c3aed,#a855f7)] text-white transition-transform hover:scale-105"
            >
              <Send size={15} />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        aria-expanded={open}
        className="grid h-14 w-14 place-items-center rounded-full bg-[linear-gradient(135deg,#7c3aed,#a855f7)] text-white shadow-[0_10px_30px_rgba(124,58,237,0.5)] transition-transform hover:scale-105 active:scale-95"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
