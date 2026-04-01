"use client";

import { MotionDiv } from "@/components/ui/Motion";

export function EmailFloatingButton() {
  const email = "aritraghosh2911@gmail.com";
  const subject = encodeURIComponent("Booking Enquiry - Penguin Beach Resort");
  const body = encodeURIComponent(
    "Hi Penguin Beach Resort,\n\nI’d like to request booking/availability details.\n\nThanks"
  );
  const href = `mailto:${email}?subject=${subject}&body=${body}`;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <a
        href={href}
        className="group inline-flex items-center gap-3 rounded-full border border-white/15 bg-slate-950/60 px-4 py-3 text-sm text-white shadow-glow backdrop-blur-xl hover:bg-slate-950/70"
        aria-label="Email Penguin Beach Resort"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full bg-ocean-600/90 text-white shadow-soft">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 4h16v16H4z" opacity="0.2" />
            <path d="M4 6l8 6 8-6" />
            <path d="M4 18l6-6" />
            <path d="M20 18l-6-6" />
          </svg>
        </span>
        <span className="hidden sm:block">
          Email Us
          <span className="ml-2 text-white/70 group-hover:text-white/80">
            Quick enquiry
          </span>
        </span>
      </a>
    </MotionDiv>
  );
}

