"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { rooms } from "@/lib/data";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";

function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

export function Rooms({
  onBookNow
}: {
  onBookNow: (prefillRoom?: string) => void;
}) {
  return (
    <Section
      id="rooms"
      eyebrow="Rooms"
      title="Rooms & Cottages"
      description="Minimal, premium interiors—with sea-facing comfort built in."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {rooms.map((r, idx) => (
          <MotionDiv
            key={r.slug}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: idx * 0.04 }}
            className="group card overflow-hidden"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={r.image.src}
                alt={r.image.alt}
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-900 backdrop-blur">
                {formatInr(r.priceInrPerNight)}/night
              </div>
            </div>

            <div className="p-6">
              <h3 className="[font-family:var(--font-poppins)] text-xl font-semibold tracking-tight text-slate-900">
                {r.name}
              </h3>
              <ul className="mt-4 grid gap-2 text-sm text-slate-700">
                {r.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-ocean-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-center justify-between gap-3">
                <Button
                  variant="secondary"
                  onClick={() => onBookNow(r.name)}
                >
                  Book Now
                </Button>
                <a
                  href="#contact"
                  className="text-sm text-ocean-800 hover:text-ocean-900"
                >
                  Enquire →
                </a>
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}

