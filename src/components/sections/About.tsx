"use client";

import Image from "next/image";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Your Stay With Us"
      description="A perfectly balanced environment for a relaxed stay—crafted for comfort, views, and memorable moments."
      className="bg-gradient-to-b from-white to-ocean-50/40"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <MotionDiv {...fadeUp}>
          <div className="card overflow-hidden">
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/about.svg"
                alt="Resort overview with sea view"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </MotionDiv>

        <MotionDiv {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
          <div className="rounded-3xl border border-slate-200/60 bg-white/60 backdrop-blur-xl p-7 sm:p-9 shadow-soft">
            <p className="text-slate-700 leading-relaxed">
              Creating a perfectly balanced environment for a relaxed stay, we
              help you make wonderful memories every time you visit us. With a
              vibrant atmosphere and a spectacular panoramic sea view, Penguin
              Beach Resort is one of the most beautiful stays in Mandarmani.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { t: "Sea-facing property", d: "Breathe in the horizon" },
                { t: "Premium comfort", d: "Soft finishes & calm design" },
                { t: "Family-friendly", d: "Kids pool & open spaces" },
                { t: "Dining delights", d: "Customized fish on request" }
              ].map((x) => (
                <div
                  key={x.t}
                  className="rounded-2xl border border-slate-200/60 bg-white/70 px-5 py-4"
                >
                  <p className="font-medium text-slate-900">{x.t}</p>
                  <p className="mt-1 text-sm text-slate-600">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionDiv>
      </div>
    </Section>
  );
}

