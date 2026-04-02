"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function AmbientGlow() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const particles = containerRef.current.querySelectorAll(".ambient-particle");

    particles.forEach((p) => {
      const startX = Math.random() * 100;
      const startY = 40 + Math.random() * 60;
      const size = 6 + Math.random() * 14;
      const duration = 8 + Math.random() * 14;
      const delay = Math.random() * 6;

      gsap.set(p, {
        left: `${startX}%`,
        top: `${startY}%`,
        width: size,
        height: size,
        opacity: 0,
      });

      animateRise(p, delay, duration);
      animatePulse(p, delay);
    });

    function animateRise(p: Element, delay: number, duration: number) {
      gsap.to(p, {
        y: -(100 + Math.random() * 250),
        x: -50 + Math.random() * 100,
        opacity: 0.4 + Math.random() * 0.4,
        duration: duration * 0.35,
        delay,
        ease: "power1.out",
        onComplete: () => {
          gsap.to(p, {
            y: `-=${60 + Math.random() * 100}`,
            opacity: 0,
            duration: duration * 0.65,
            ease: "power1.in",
            onComplete: () => reset(p, duration),
          });
        },
      });

      // Horizontal sway
      gsap.to(p, {
        x: `+=${-30 + Math.random() * 60}`,
        duration: 2 + Math.random() * 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay,
      });
    }

    // Pulsating scale animation — continuous breathing effect
    function animatePulse(p: Element, delay: number) {
      gsap.to(p, {
        scale: 1.5 + Math.random() * 0.8,
        duration: 0.8 + Math.random() * 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: delay + Math.random() * 2,
      });
    }

    function reset(p: Element, duration: number) {
      const startX = Math.random() * 100;
      const startY = 50 + Math.random() * 50;
      gsap.set(p, { left: `${startX}%`, top: `${startY}%`, y: 0, x: 0, opacity: 0, scale: 1 });
      animateRise(p, 0, duration);
      animatePulse(p, 0);
    }

    return () => {
      particles.forEach((p) => gsap.killTweensOf(p));
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="ambient-particle absolute rounded-full"
          style={{
            background:
              i % 5 === 0
                ? "radial-gradient(circle, rgba(196,120,74,0.9), rgba(196,120,74,0) 70%)"
                : i % 5 === 1
                  ? "radial-gradient(circle, rgba(184,149,106,0.8), rgba(184,149,106,0) 70%)"
                  : i % 5 === 2
                    ? "radial-gradient(circle, rgba(232,222,209,0.7), rgba(232,222,209,0) 70%)"
                    : i % 5 === 3
                      ? "radial-gradient(circle, rgba(212,136,90,0.85), rgba(212,136,90,0) 70%)"
                      : "radial-gradient(circle, rgba(245,237,224,0.6), rgba(245,237,224,0) 70%)",
          }}
        />
      ))}
    </div>
  );
}
