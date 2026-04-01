"use client";

import { Section } from "@/components/ui/Section";
import { amenities } from "@/lib/data";
import { AmenityIcon } from "@/components/icons/AmenityIcon";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";

export function Amenities() {
  return (
    <Section
      id="amenities"
      eyebrow="Amenities"
      title="Everything you need—by the sea"
      description="Thoughtful extras to elevate a calm, premium beach stay."
      className="bg-gradient-to-b from-white to-sand-50/60"
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {amenities.map((a, idx) => (
          <MotionDiv
            key={a.title}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: idx * 0.03 }}
            className="rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md p-6 shadow-soft hover:-translate-y-0.5 hover:shadow-glow transition"
          >
            <div className="flex items-start gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ocean-900/90 text-white shadow-soft">
                <AmenityIcon name={a.icon} className="h-6 w-6" />
              </div>
              <div className="min-w-0">
                <p className="font-medium text-slate-900">{a.title}</p>
                {a.note ? (
                  <p className="mt-1 text-sm text-slate-600">{a.note}</p>
                ) : (
                  <p className="mt-1 text-sm text-slate-600">
                    Included for a smoother stay
                  </p>
                )}
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}

