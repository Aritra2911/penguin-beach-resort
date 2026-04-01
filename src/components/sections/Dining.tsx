"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";

const food = [
  { src: "/images/dining/01.svg", alt: "Breakfast spread" },
  { src: "/images/dining/02.svg", alt: "Seafood platter" },
  { src: "/images/dining/03.svg", alt: "Dinner ambience" }
];

export function Dining() {
  return (
    <Section
      id="dining"
      eyebrow="Dining"
      title="Dining Experience"
      description="Enjoy a wide variety of delicious meals from breakfast to dinner. Special customized fish preparations are available on request."
    >
      <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
        <MotionDiv {...fadeUp}>
          <div className="rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-md p-7 sm:p-9 shadow-soft">
            <p className="text-slate-700 leading-relaxed">
              From energizing mornings to slow, sea-breeze evenings—our kitchen
              brings comfort and freshness to every plate. Ask for customized
              fish preparations to match your taste.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Breakfast → Dinner",
                "Custom fish on request",
                "Family-friendly menu",
                "Beachside vibe"
              ].map((x) => (
                <div
                  key={x}
                  className="rounded-2xl border border-slate-200/60 bg-white/70 px-5 py-4 text-sm text-slate-700"
                >
                  <span className="h-2 w-2 mr-2 inline-block rounded-full bg-sand-400" />
                  {x}
                </div>
              ))}
            </div>
          </div>
        </MotionDiv>

        <MotionDiv {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.05 }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card overflow-hidden sm:row-span-2">
              <div className="relative aspect-[4/5] sm:aspect-[3/4]">
                <Image
                  src={food[1].src}
                  alt={food[1].alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src={food[0].src}
                  alt={food[0].alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="card overflow-hidden">
              <div className="relative aspect-[16/10]">
                <Image
                  src={food[2].src}
                  alt={food[2].alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </MotionDiv>
      </div>
    </Section>
  );
}

