"use client";

import { openCalendly } from "@/lib/calendly";

export default function BookCallButton({
  className,
  children = "Book a call",
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <button type="button" onClick={openCalendly} className={className}>
      {children}
    </button>
  );
}
