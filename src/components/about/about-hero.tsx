"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function AboutHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "5%"]);

  return (
    <div
      ref={ref}
      className="relative mx-auto mt-0 h-[50vh] min-h-[300px] max-w-7xl overflow-hidden border-b-2 border-charcoal bg-cream md:h-[60vh] md:min-h-[400px]"
      style={{ clipPath: "ellipse(75% 90% at 50% 0%)" }}
    >
      <motion.div className="absolute inset-0" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?w=1600&q=85"
          alt="Candles arranged in a warm, atmospheric setting"
          fill
          priority
          className="object-cover scale-110"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/20 to-espresso/25" />
      <div className="absolute inset-x-4 top-4 h-1 bg-charcoal md:inset-x-8" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center md:px-8">
        <div className="neo-panel bg-warm-white/90 px-6 py-5 md:px-10 md:py-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] uppercase tracking-[0.3em] text-charcoal/55 font-semibold mb-3"
        >
          Est. 2021
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-4xl md:text-6xl text-charcoal"
        >
          Our Story
        </motion.h1>
        </div>
      </div>
    </div>
  );
}
