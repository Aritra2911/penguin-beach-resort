"use client";

import { Section } from "@/components/ui/Section";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";
import { Button } from "@/components/ui/Button";

export function Contact({ onBookNow }: { onBookNow: () => void }) {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Plan your Mandarmani getaway"
      description="Reach us for availability, packages, and special requests."
      className="bg-gradient-to-b from-white to-sand-50/60"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <MotionDiv
          {...fadeUp}
          className="rounded-3xl border border-slate-200/60 bg-white/70 backdrop-blur-md p-7 sm:p-9 shadow-soft"
        >
          <div className="grid gap-6">
            {/* Location */}
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-ocean-700">
                LOCATION
              </p>
              <p className="mt-2 text-slate-900 font-medium">
                Penguin Beach Resort, Mandarmani, West Bengal – 721455
              </p>
            </div>

            {/* Phone */}
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-ocean-700">
                PHONE
              </p>
              <div className="mt-2 grid gap-1 text-sm text-slate-700">
                <a className="hover:text-slate-900" href="tel:+919153437993">
                  +91 9153437993
                </a>
                <a className="hover:text-slate-900" href="tel:+919474858249">
                  +91 9474858249
                </a>
                <a className="hover:text-slate-900" href="tel:+918617865180">
                  +91 8617865180
                </a>
              </div>
            </div>

            {/* NEW SECTION (Replaces Newsletter) */}
            <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-5">
              <p className="font-medium text-slate-900">
                Why Book With Us
              </p>
              <ul className="mt-3 text-sm text-slate-600 space-y-2">
                <li>✔️ Direct beach access & sea-facing rooms</li>
                <li>✔️ Best price guarantee on direct booking</li>
                <li>✔️ Family-friendly & couple-friendly stay</li>
                <li>✔️ 24/7 support for bookings & queries</li>
              </ul>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                variant="secondary"
                onClick={onBookNow}
                className="sm:flex-1 cursor-pointer"
              >
                Book Now
              </Button>
              <Button
                variant="secondary"
                className="sm:flex-1 cursor-pointer"
                href="#rooms"
              >
                View Rooms
              </Button>
            </div>
          </div>
        </MotionDiv>

        {/* Map */}
        <MotionDiv
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 }}
          className="overflow-hidden rounded-3xl border border-slate-200/60 bg-white/70 shadow-soft"
        >
          <div className="relative h-[420px]">
            <iframe
              title="Google Map - Penguin Beach Resort"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3708.1039711370645!2d87.69143749999999!3d21.659812499999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a032f31f3eec1af%3A0xb2b748fdb523bc2f!2sPenguin%20Beach%20Resort!5e0!3m2!1sen!2sin!4v1774959109243!5m2!1sen!2sin" 
            />
          </div>
        </MotionDiv>
      </div>
    </Section>
  );
}


