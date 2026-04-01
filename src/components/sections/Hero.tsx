"use client";

import Image from "next/image";
import { MotionDiv } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";

export function Hero({ onBookNow }: { onBookNow: () => void }) {
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero.svg"
          alt="Sea-facing resort at Mandarmani"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/35 to-white" />
      </div>

      <div className="relative">
        <div className="container-padded pt-20 sm:pt-28">
          <div className="max-w-2xl">
            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.21, 0.8, 0.21, 1] }}
              className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs text-white/90"
            >
              <span className="h-2 w-2 rounded-full bg-sand-200" />
              Sea-facing luxury in Mandarmani, West Bengal
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.06,
                ease: [0.21, 0.8, 0.21, 1]
              }}
            >
              <h1 className="mt-6 [font-family:var(--font-poppins)] text-4xl sm:text-6xl font-semibold tracking-tight text-white">
                Experience Serenity by the Sea
              </h1>
              <p className="mt-4 text-base sm:text-lg text-white/80">
                Luxury Stay at Mandarmani’s Finest Sea-Facing Resort
              </p>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: 0.12,
                ease: [0.21, 0.8, 0.21, 1]
              }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Button size="lg"  onClick={onBookNow}  className="cursor-pointer">
                Book Now
              </Button>
              <Button size="lg" variant="ghost" href="#rooms">
                View Rooms
              </Button>
            </MotionDiv>

            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { k: "Panoramic", v: "Sea views" },
                { k: "Relax", v: "Pool & vibes" },
                { k: "Taste", v: "Fresh dining" }
              ].map((i) => (
                <div
                  key={i.k}
                  className="glass rounded-2xl px-4 py-4 text-white"
                >
                  <p className="text-xs tracking-wide text-white/70">{i.k}</p>
                  <p className="mt-1 font-medium">{i.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="container-padded pb-14 sm:pb-20">
          <div className="mt-14 h-px w-full bg-gradient-to-r from-transparent via-slate-900/10 to-transparent" />
        </div>
      </div>
    </section>
  );
}

