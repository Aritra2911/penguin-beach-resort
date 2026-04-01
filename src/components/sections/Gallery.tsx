"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { galleryImages } from "@/lib/data";
import { MotionDiv, fadeUp } from "@/components/ui/Motion";

export function Gallery() {
  return (
    <Section
      id="gallery"
      eyebrow="Gallery"
      title="A glimpse of the resort"
      description="A calm, premium beach atmosphere—day to night."
      className="bg-gradient-to-b from-white to-ocean-50/40"
    >
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [column-fill:_balance]">
        {galleryImages.map((img, idx) => (
          <MotionDiv
            key={img.src}
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: idx * 0.02 }}
            className="mb-4 break-inside-avoid"
          >
            <div className="card overflow-hidden">
              <div className="relative aspect-[4/3]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </MotionDiv>
        ))}
      </div>
    </Section>
  );
}

