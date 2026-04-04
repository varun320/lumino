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
      className="relative h-[50vh] md:h-[60vh] min-h-[300px] md:min-h-[400px] overflow-hidden"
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
      <div className="absolute inset-0 bg-espresso/40" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] uppercase tracking-[0.3em] text-white/70 font-medium mb-3"
        >
          Est. 2021
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-heading text-4xl md:text-6xl text-white"
        >
          Our Story
        </motion.h1>
      </div>
    </div>
  );
}
