"use client";

import Link from "next/link";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { brandStoryIntro } from "@/data/brand";
import { brandImages } from "@/lib/candle-images";
import { ArrowRight } from "lucide-react";

export function BrandStrip() {
  return (
    <section className="bg-sand py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-14 items-center">
        <ScrollReveal direction="left">
          <div
            className="relative aspect-3/4 overflow-hidden rounded-2xl group"
            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={brandImages.craft}
              alt="Artisan candle making process"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div>
            <span className="inline-block w-8 h-0.5 bg-terracotta mb-4" />
            <p className="text-[11px] uppercase tracking-[0.2em] text-terracotta font-medium mb-3">
              Our Story
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-charcoal leading-tight">
              {brandStoryIntro.heading}
            </h2>
            <p className="mt-4 text-stone leading-relaxed font-body">
              {brandStoryIntro.text}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-terracotta text-sm font-medium hover:text-gold hover:gap-3 transition-all duration-200 group/link cursor-pointer"
            >
              Read Our Story
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
