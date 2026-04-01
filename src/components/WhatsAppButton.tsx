"use client";

import { MotionDiv } from "@/components/ui/Motion";

export function WhatsAppButton() {
  const phone = "919153437993"; // +91 9153437993
  const text = encodeURIComponent(
    "Hi Penguin Beach Resort! I'd like to know more about availability and room options."
  );
  const href = `https://wa.me/${phone}?text=${text}`;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-white shadow-glow backdrop-blur-xl hover:bg-slate-950/70"
        aria-label="Chat on WhatsApp"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500/90 text-white shadow-soft">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm5.7 14.5c-.2.6-1.2 1.1-1.7 1.2-.4.1-.8.1-1.3 0-2.1-.7-3.8-2-5.2-3.7-1.2-1.5-1.9-3.2-2-3.6-.2-.6.2-1.3.5-1.6.3-.3.6-.4.9-.4h.7c.2 0 .5 0 .7.5.2.4.8 2 .9 2.2.1.2.1.4 0 .6-.1.2-.2.4-.3.5-.2.2-.3.3-.4.5-.1.1-.2.3-.1.5.1.2.6 1.2 1.4 2 .9.9 1.8 1.2 2.1 1.4.2.1.4.1.5 0l.8-1c.2-.2.4-.3.7-.2.3.1 1.8.9 2.1 1 .3.2.5.2.6.4.1.2.1.8 0 1.3Z" />
          </svg>
        </span>
        <span className="hidden sm:block">
          WhatsApp
          <span className="ml-2 text-white/70 group-hover:text-white/80">
            Quick enquiry
          </span>
        </span>
      </a>
    </MotionDiv>
  );
}

