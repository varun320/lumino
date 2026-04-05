"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { InteractiveCandle } from "@/components/ui/interactive-candle";

// --- SVG icon shapes for the scattered background ---

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 40" fill="none" className={className}>
      <path
        d="M12 0C12 0 2 14 2 24c0 5.5 4.5 10 10 10s10-4.5 10-10C22 14 12 0 12 0z"
        fill="currentColor"
      />
      <path
        d="M12 8c0 0-5 8-5 14a5 5 0 0010 0c0-6-5-14-5-14z"
        fill="currentColor"
        opacity="0.5"
      />
    </svg>
  );
}

function CandleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 30 60" fill="none" className={className}>
      <rect x="8" y="20" width="14" height="35" rx="2" fill="currentColor" opacity="0.6" />
      <ellipse cx="15" cy="20" rx="7" ry="2.5" fill="currentColor" opacity="0.4" />
      <line x1="15" y1="18" x2="15" y2="10" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      <ellipse cx="15" cy="7" rx="3" ry="6" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 32" fill="none" className={className}>
      <path
        d="M12 0C12 0 0 10 0 20c0 6.6 5.4 12 12 12s12-5.4 12-12C24 10 12 0 12 0z"
        fill="currentColor"
        opacity="0.4"
      />
      <line x1="12" y1="8" x2="12" y2="28" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
    </svg>
  );
}

function DropIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 28" fill="none" className={className}>
      <path
        d="M10 0C10 0 0 12 0 18a10 10 0 0020 0C20 12 10 0 10 0z"
        fill="currentColor"
        opacity="0.35"
      />
    </svg>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className}>
      <path
        d="M10 0l2.5 7.5H20l-6 4.5 2.5 7.5L10 15l-6.5 4.5L6 12 0 7.5h7.5z"
        fill="currentColor"
        opacity="0.3"
      />
    </svg>
  );
}

function RingIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className}>
      <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1" opacity="0.3" fill="none" />
    </svg>
  );
}

// Scattered background icons data — position, type, size, color, rotation
const bgIcons = [
  // Top area
  { Icon: FlameIcon, x: 5, y: 8, size: 28, color: "#C4784A", rotate: -10, opacity: 0.12 },
  { Icon: CandleIcon, x: 18, y: 5, size: 32, color: "#B8956A", rotate: 5, opacity: 0.1 },
  { Icon: LeafIcon, x: 35, y: 3, size: 22, color: "#E8DED1", rotate: 20, opacity: 0.08 },
  { Icon: RingIcon, x: 55, y: 6, size: 30, color: "#C4784A", rotate: 0, opacity: 0.1 },
  { Icon: DropIcon, x: 75, y: 4, size: 18, color: "#B8956A", rotate: -15, opacity: 0.09 },
  { Icon: FlameIcon, x: 90, y: 10, size: 24, color: "#E8DED1", rotate: 12, opacity: 0.1 },

  // Upper-mid
  { Icon: StarIcon, x: 8, y: 25, size: 16, color: "#B8956A", rotate: 30, opacity: 0.08 },
  { Icon: CandleIcon, x: 28, y: 20, size: 26, color: "#C4784A", rotate: -8, opacity: 0.07 },
  { Icon: FlameIcon, x: 48, y: 22, size: 20, color: "#E8DED1", rotate: 0, opacity: 0.09 },
  { Icon: LeafIcon, x: 68, y: 18, size: 24, color: "#B8956A", rotate: -25, opacity: 0.08 },
  { Icon: RingIcon, x: 85, y: 25, size: 22, color: "#C4784A", rotate: 15, opacity: 0.07 },

  // Mid
  { Icon: DropIcon, x: 3, y: 45, size: 20, color: "#C4784A", rotate: 10, opacity: 0.1 },
  { Icon: FlameIcon, x: 22, y: 42, size: 18, color: "#B8956A", rotate: -5, opacity: 0.06 },
  { Icon: StarIcon, x: 42, y: 48, size: 14, color: "#E8DED1", rotate: 45, opacity: 0.07 },
  { Icon: CandleIcon, x: 62, y: 40, size: 24, color: "#C4784A", rotate: 8, opacity: 0.08 },
  { Icon: RingIcon, x: 80, y: 45, size: 26, color: "#B8956A", rotate: 0, opacity: 0.09 },
  { Icon: LeafIcon, x: 95, y: 42, size: 20, color: "#E8DED1", rotate: -30, opacity: 0.07 },

  // Lower-mid
  { Icon: FlameIcon, x: 10, y: 65, size: 22, color: "#B8956A", rotate: -12, opacity: 0.09 },
  { Icon: DropIcon, x: 30, y: 62, size: 16, color: "#C4784A", rotate: 20, opacity: 0.08 },
  { Icon: CandleIcon, x: 50, y: 68, size: 28, color: "#E8DED1", rotate: -3, opacity: 0.06 },
  { Icon: StarIcon, x: 72, y: 65, size: 18, color: "#B8956A", rotate: -20, opacity: 0.1 },
  { Icon: RingIcon, x: 92, y: 60, size: 24, color: "#C4784A", rotate: 10, opacity: 0.08 },

  // Bottom
  { Icon: LeafIcon, x: 6, y: 82, size: 20, color: "#E8DED1", rotate: 15, opacity: 0.07 },
  { Icon: FlameIcon, x: 25, y: 85, size: 26, color: "#C4784A", rotate: -8, opacity: 0.1 },
  { Icon: CandleIcon, x: 45, y: 80, size: 22, color: "#B8956A", rotate: 6, opacity: 0.06 },
  { Icon: DropIcon, x: 65, y: 88, size: 20, color: "#E8DED1", rotate: -18, opacity: 0.09 },
  { Icon: StarIcon, x: 82, y: 82, size: 14, color: "#C4784A", rotate: 35, opacity: 0.07 },
  { Icon: RingIcon, x: 96, y: 85, size: 20, color: "#B8956A", rotate: 0, opacity: 0.08 },
];

function ScatteredBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const icons = ref.current.querySelectorAll(".bg-icon");

    icons.forEach((icon, i) => {
      // Gentle float
      gsap.to(icon, {
        y: -8 + Math.random() * 16,
        x: -6 + Math.random() * 12,
        duration: 5 + Math.random() * 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.3,
      });

      // Subtle pulse
      gsap.to(icon, {
        opacity: `+=${0.03 + Math.random() * 0.04}`,
        scale: 1.05 + Math.random() * 0.1,
        duration: 3 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.5,
      });
    });

    return () => {
      icons.forEach((icon) => gsap.killTweensOf(icon));
    };
  }, []);

  return (
    <div
      ref={ref}
      className="absolute inset-0 z-2 pointer-events-none"
      aria-hidden="true"
    >
      {bgIcons.map((item, i) => (
        <div
          key={i}
          className="bg-icon absolute"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: item.size,
            height: item.size,
            transform: `rotate(${item.rotate}deg)`,
            color: item.color,
            opacity: item.opacity,
          }}
        >
          <item.Icon className="w-full h-full" />
        </div>
      ))}
    </div>
  );
}

function FloatingEmbers() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const embers = containerRef.current.querySelectorAll(".ember");

    embers.forEach((ember) => {
      const startX = Math.random() * 100;
      const duration = 6 + Math.random() * 8;
      const delay = Math.random() * 10;
      const size = 2 + Math.random() * 4;

      gsap.set(ember, {
        x: `${startX}vw`,
        y: "100%",
        width: size,
        height: size,
        opacity: 0,
      });

      gsap.to(ember, {
        y: "-20vh",
        x: `+=${-30 + Math.random() * 60}`,
        opacity: 0.8,
        duration: duration * 0.3,
        delay,
        ease: "power1.out",
        onComplete: () => {
          gsap.to(ember, {
            y: `-=${40 + Math.random() * 30}vh`,
            x: `+=${-20 + Math.random() * 40}`,
            opacity: 0,
            duration: duration * 0.7,
            ease: "power1.in",
            onComplete: () => restartEmber(ember, duration),
          });
        },
      });

      gsap.to(ember, {
        x: `+=${-15 + Math.random() * 30}`,
        duration: 2 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay,
      });
    });

    function restartEmber(ember: Element, duration: number) {
      const startX = Math.random() * 100;
      gsap.set(ember, { x: `${startX}vw`, y: "100%", opacity: 0 });
      gsap.to(ember, {
        y: "-20vh",
        opacity: 0.7 + Math.random() * 0.3,
        duration: duration * 0.3,
        ease: "power1.out",
        onComplete: () => {
          gsap.to(ember, {
            y: `-=${40 + Math.random() * 30}vh`,
            opacity: 0,
            duration: duration * 0.7,
            ease: "power1.in",
            onComplete: () => restartEmber(ember, duration),
          });
        },
      });
    }

    return () => {
      embers.forEach((e) => gsap.killTweensOf(e));
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-20"
      aria-hidden="true"
    >
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className="ember absolute rounded-full"
          style={{
            background:
              i % 3 === 0
                ? "radial-gradient(circle, #C4784A, transparent)"
                : i % 3 === 1
                  ? "radial-gradient(circle, #B8956A, transparent)"
                  : "radial-gradient(circle, #E8DED1, transparent)",
            filter: "blur(0.5px)",
          }}
        />
      ))}
    </div>
  );
}

const floatingLine = {
  animate: {
    pathLength: [0, 1, 0],
    opacity: [0, 0.3, 0],
  },
  transition: {
    duration: 8,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
};

export function Hero() {
  return (
    <section
      className="relative min-h-svh overflow-hidden border-b-2 border-charcoal bg-cream flex items-center"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 50% 100%, 0 92%)" }}
    >
      {/* Scattered SVG graphics background */}
      <ScatteredBackground />

      {/* Radial warmth from center */}
      <div
        className="absolute inset-0 z-3 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 50% at 35% 55%, rgba(241,100,47,0.14) 0%, transparent 70%)",
        }}
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0 z-3 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 45%, rgba(21,18,15,0.08) 100%)",
        }}
      />

      <FloatingEmbers />

      {/* Decorative SVG rings */}
      <div className="absolute inset-0 z-15 pointer-events-none" aria-hidden="true">
        <svg className="absolute top-[12%] left-[6%] w-48 h-48 opacity-25" viewBox="0 0 200 200">
          <motion.circle cx="100" cy="100" r="80" fill="none" stroke="#15120f" strokeWidth="1" {...floatingLine} />
        </svg>
        <svg className="absolute bottom-[18%] right-[10%] w-32 h-32 opacity-15" viewBox="0 0 200 200">
          <motion.circle
            cx="100" cy="100" r="60" fill="none" stroke="#B8956A" strokeWidth="0.5"
            animate={{ pathLength: [0, 1, 0], opacity: [0, 0.25, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" as const, delay: 3 }}
          />
        </svg>
      </div>

      {/* Main content */}
      <div className="neo-panel relative z-30 mx-auto flex h-full max-w-7xl flex-col overflow-hidden bg-warm-white/95 px-4 pt-0 pb-10 md:flex-row md:items-stretch md:px-0 md:pb-0 md:my-auto">
        {/* Left: text */}
        <div className="flex flex-1 flex-col justify-center p-6 text-center md:text-left md:p-10 lg:p-12 md:pr-8 lg:pr-12">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 48 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-px bg-charcoal/70 mb-6 mx-auto md:mx-0"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 0.2 }}
            className="text-[11px] uppercase tracking-[0.4em] text-charcoal/55 font-semibold mb-5"
          >
            Hand-poured with intention
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="font-heading text-4xl md:text-7xl lg:text-[5.5rem] text-charcoal max-w-3xl leading-[1.02]"
          >
            Light That Tells
            <br />
            <motion.span
              className="inline-block text-transparent bg-clip-text"
              style={{
                backgroundImage: "linear-gradient(135deg, #f1642f, #efb046, #15120f)",
                backgroundSize: "200% 200%",
              }}
              animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              a Story
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="mt-4 md:mt-6 max-w-md text-sm md:text-lg text-stone font-body leading-relaxed mx-auto md:mx-0"
          >
            Candles crafted from natural waxes and essential oils.
            Each scent is a chapter — earthy, warm, unforgettable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
            className="mt-6 md:mt-10 mx-auto md:mx-0"
          >
            <Link href="/shop">
              <Button size="lg" arrow>Shop Collection</Button>
            </Link>
          </motion.div>
        </div>

        {/* Right: interactive candle — floating, tilted */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
          className="hidden md:flex w-auto shrink-0 items-center justify-start self-stretch bg-espresso md:py-10 md:pl-0 md:pr-10"
        >
          <div className="flex h-full w-auto items-center justify-start p-6 lg:p-8 -rotate-1">
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <InteractiveCandle className="w-56 lg:w-64 h-auto" tilt={-5} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-px h-10 bg-linear-to-b from-transparent via-charcoal/40 to-transparent" />
      </motion.div>
    </section>
  );
}
