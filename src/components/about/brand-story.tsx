"use client";

import { storyBlocks } from "@/data/brand";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function BrandStory() {
  return (
    <section className="py-14 md:py-20 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col gap-14 md:gap-20">
        {storyBlocks.map((block, index) => (
          <div
            key={index}
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${
              block.imagePosition === "left" ? "" : "md:[direction:rtl]"
            }`}
          >
            <ScrollReveal
              direction={block.imagePosition === "left" ? "left" : "right"}
            >
              <div className="relative aspect-3/4 overflow-hidden rounded-2xl group md:[direction:ltr]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={block.image}
                  alt={block.heading}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction={block.imagePosition === "left" ? "right" : "left"}
            >
              <div className="md:[direction:ltr]">
                <span className="inline-block w-8 h-0.5 bg-terracotta mb-4" />
                <h3 className="font-heading text-2xl md:text-3xl text-charcoal">
                  {block.heading}
                </h3>
                <p className="mt-3 text-stone leading-relaxed font-body">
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
