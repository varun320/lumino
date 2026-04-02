"use client";

import { useEffect, useRef, useState, useCallback, useId } from "react";
import gsap from "gsap";

type InteractiveCandleProps = {
  className?: string;
  interactive?: boolean;
  tilt?: number;
};

export function InteractiveCandle({
  className,
  interactive = true,
  tilt = 0,
}: InteractiveCandleProps) {
  const uid = useId().replace(/:/g, "");
  const flameRef = useRef<SVGGElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
  const outerGlowRef = useRef<SVGCircleElement>(null);
  const smokeRef = useRef<SVGGElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Continuous idle flame flicker
  useEffect(() => {
    if (!flameRef.current || !glowRef.current) return;
    const flame = flameRef.current;
    const glow = glowRef.current;
    const outerGlow = outerGlowRef.current;

    gsap.to(flame, {
      scaleX: 0.92,
      scaleY: 1.06,
      duration: 0.4 + Math.random() * 0.3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center bottom",
    });

    gsap.to(flame, {
      rotation: -3,
      duration: 0.8 + Math.random() * 0.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "center bottom",
    });

    gsap.to(flame, {
      x: -1.5,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(glow, {
      opacity: 0.5,
      attr: { r: 28 },
      duration: 0.6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    if (outerGlow) {
      gsap.to(outerGlow, {
        opacity: 0.15,
        attr: { r: 55 },
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }

    return () => {
      gsap.killTweensOf(flame);
      gsap.killTweensOf(glow);
      if (outerGlow) gsap.killTweensOf(outerGlow);
    };
  }, []);

  // Smoke particles
  useEffect(() => {
    if (!smokeRef.current) return;
    const particles = smokeRef.current.querySelectorAll(".smoke-p");

    particles.forEach((p, i) => {
      gsap.set(p, { opacity: 0, y: 0, x: 0, scale: 0.5 });
      gsap.to(p, {
        y: -20 - Math.random() * 15,
        x: -4 + Math.random() * 8,
        opacity: 0.12 + Math.random() * 0.1,
        scale: 1 + Math.random() * 0.5,
        duration: 2 + Math.random() * 1.5,
        repeat: -1,
        delay: i * 0.7,
        ease: "power1.out",
        onRepeat() {
          gsap.set(p, { y: 0, x: 0, opacity: 0, scale: 0.5 });
        },
      });
    });

    return () => {
      particles.forEach((p) => gsap.killTweensOf(p));
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!interactive) return;
    setIsHovered(true);
    if (!flameRef.current || !glowRef.current) return;
    timelineRef.current?.kill();
    timelineRef.current = gsap.timeline();
    timelineRef.current
      .to(flameRef.current, { scaleY: 1.35, scaleX: 1.1, duration: 0.6, ease: "elastic.out(1, 0.5)", transformOrigin: "center bottom" }, 0)
      .to(glowRef.current, { opacity: 0.8, attr: { r: 38 }, duration: 0.5, ease: "power2.out" }, 0)
      .to(outerGlowRef.current, { opacity: 0.35, attr: { r: 70 }, duration: 0.6, ease: "power2.out" }, 0);
  }, [interactive]);

  const handleMouseLeave = useCallback(() => {
    if (!interactive) return;
    setIsHovered(false);
    if (!flameRef.current || !glowRef.current) return;
    timelineRef.current?.kill();
    timelineRef.current = gsap.timeline();
    timelineRef.current
      .to(flameRef.current, { scaleY: 1, scaleX: 1, duration: 0.8, ease: "power2.inOut", transformOrigin: "center bottom" }, 0)
      .to(glowRef.current, { opacity: 0.35, attr: { r: 24 }, duration: 0.6, ease: "power2.inOut" }, 0)
      .to(outerGlowRef.current, { opacity: 0.12, attr: { r: 48 }, duration: 0.8, ease: "power2.inOut" }, 0);
  }, [interactive]);

  return (
    <div
      className={className}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ cursor: interactive ? "pointer" : "default" }}
    >
      <svg
        viewBox="5 15 110 175"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        style={{ transform: tilt ? `rotate(${tilt}deg)` : undefined, overflow: "visible" }}
      >
        <defs>
          <radialGradient id={`fg${uid}`} cx="50%" cy="70%" r="50%">
            <stop offset="0%" stopColor="#FFF7E6" />
            <stop offset="25%" stopColor="#FFD699" />
            <stop offset="50%" stopColor="#E8A44A" />
            <stop offset="75%" stopColor="#C4784A" />
            <stop offset="100%" stopColor="#8B4513" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`ifg${uid}`} cx="50%" cy="60%" r="40%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#FFF0CC" />
            <stop offset="100%" stopColor="#FFD699" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`cg${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="50%" stopColor="#E8DED1" />
            <stop offset="100%" stopColor="#D4C9B8" />
          </linearGradient>
          <radialGradient id={`wp${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5EDE0" />
            <stop offset="100%" stopColor="#E8DED1" />
          </radialGradient>
          <filter id={`gf${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer glow */}
        <circle ref={outerGlowRef} cx="60" cy="68" r="48" fill="#C4784A" opacity="0.12" style={{ filter: "blur(20px)" }} />

        {/* Inner glow */}
        <circle ref={glowRef} cx="60" cy="70" r="24" fill="#FFD699" opacity="0.35" style={{ filter: "blur(10px)" }} />

        {/* Candle body */}
        <rect x="38" y="95" width="44" height="90" rx="4" fill={`url(#cg${uid})`} stroke="#D4C9B8" strokeWidth="0.5" />
        <rect x="42" y="98" width="12" height="82" rx="3" fill="white" opacity="0.15" />

        {/* Wax pool */}
        <ellipse cx="60" cy="95" rx="22" ry="5" fill={`url(#wp${uid})`} stroke="#D4C9B8" strokeWidth="0.3" />

        {/* Wick */}
        <line x1="60" y1="92" x2="60" y2="78" stroke="#3E2F23" strokeWidth="1.2" strokeLinecap="round" />

        {/* Flame */}
        <g ref={flameRef}>
          <ellipse cx="60" cy="66" rx="8" ry="16" fill={`url(#fg${uid})`} filter={`url(#gf${uid})`} />
          <ellipse cx="60" cy="64" rx="5" ry="12" fill="#E8A44A" opacity="0.8" />
          <ellipse cx="60" cy="64" rx="3" ry="8" fill={`url(#ifg${uid})`} />
          <ellipse cx="60" cy="54" rx="2" ry="5" fill="#FFD699" opacity="0.6" />
        </g>

        {/* Smoke */}
        <g ref={smokeRef}>
          <circle className="smoke-p" cx="60" cy="50" r="2" fill="#E8DED1" opacity="0" />
          <circle className="smoke-p" cx="58" cy="48" r="1.5" fill="#D4C9B8" opacity="0" />
          <circle className="smoke-p" cx="62" cy="46" r="1.8" fill="#E8DED1" opacity="0" />
        </g>

        {/* Wax drips on hover */}
        {interactive && (
          <>
            <path d="M 45 120 Q 44 128 45 135 Q 46 138 48 135 Q 47 128 46 120" fill="#F0E8DA" opacity={isHovered ? 0.7 : 0} style={{ transition: "opacity 0.8s ease" }} />
            <path d="M 73 110 Q 74 118 73 125 Q 72 128 70 125 Q 71 118 72 110" fill="#F0E8DA" opacity={isHovered ? 0.5 : 0} style={{ transition: "opacity 1s ease 0.3s" }} />
          </>
        )}

      </svg>
    </div>
  );
}
