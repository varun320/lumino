"use client";

import Image from "next/image";
import { storyBlocks } from "@/data/brand";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function BrandStory() {
  return (
    <section className="py-8 md:py-20 px-3 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-8 md:gap-12">
        {storyBlocks.map((block, index) => (
          <div
            key={index}
            className={`neo-panel grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch overflow-hidden ${
              block.imagePosition === "left" ? "" : "md:[direction:rtl]"
            }`}
          >
            <ScrollReveal
              direction={block.imagePosition === "left" ? "left" : "right"}
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b-2 md:border-b-0 md:border-r-2 border-charcoal bg-charcoal group md:[direction:ltr]">
                <Image
                  src={block.image}
                  alt={block.heading}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/20 via-transparent to-transparent" />
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction={block.imagePosition === "left" ? "right" : "left"}
            >
              <div className="flex h-full flex-col justify-center p-6 md:p-10 lg:p-12 md:[direction:ltr]">
                <p className="text-[11px] uppercase tracking-[0.35em] text-charcoal/55 font-semibold mb-4">
                  Story {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="font-heading text-2xl md:text-3xl text-charcoal">
                  {block.heading}
                </h3>
                <p className="mt-3 text-stone leading-relaxed font-body max-w-prose">
                  {block.text}
                </p>
              </div>
            </ScrollReveal>
          </div>
        ))}
      </div>
    </section>
  );
}
