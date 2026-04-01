"use client";

import { Section } from "@/components/ui/Section";
import { testimonials } from "@/lib/data";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";

export function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Testimonials"
      title="Guests love the calm"
      description="A few words from recent stays (sample reviews)."
    >
      <div className="grid gap-6 lg:grid-cols-4">
        {testimonials.map((t, idx) => (
          <MotionDiv
            key={t.name}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: idx * 0.04 }}
            className="rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-md p-6 shadow-soft"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium text-slate-900">{t.name}</p>
              <div className="flex gap-0.5 text-sand-500" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                  >
                    <path d="M12 2l3.1 6.3 7 .9-5.1 4.9 1.2 6.9L12 17.9 5.8 21l1.2-6.9L2 9.2l7-.9L12 2z" />
                  </svg>
                ))}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              “{t.quote}”
            </p>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}

