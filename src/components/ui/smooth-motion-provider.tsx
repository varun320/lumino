"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import Lenis from "lenis";

declare global {
  interface Window {
    __luminoLenis?: Lenis;
    __luminoBarbaReady?: boolean;
  }
}

export function SmoothMotionProvider() {
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const transitionInnerRef = useRef<HTMLDivElement>(null);
  const hasMountedRef = useRef(false);
  const previousPathnameRef = useRef(pathname);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || window.__luminoLenis) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      gestureOrientation: "vertical",
    });

    window.__luminoLenis = lenis;
    document.documentElement.classList.add("lenis");

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      document.documentElement.classList.remove("lenis");
      window.__luminoLenis = undefined;
    };
  }, []);

  useEffect(() => {
    window.__luminoLenis?.scrollTo(0, {
      immediate: false,
      duration: 0.85,
      lock: true,
    });
  }, [pathname]);

  useEffect(() => {
    if (window.__luminoBarbaReady) {
      return;
    }

    const wrapper = document.querySelector('[data-barba="wrapper"]');
    if (!wrapper) {
      return;
    }

    let disposed = false;
    let barbaInstance: any = null;

    const initBarba = async () => {
      const mod = await import("@barba/core");
      const barba = (mod as any).default ?? mod;

      if (disposed) {
        return;
      }

      // Next App Router handles route changes. Barba is bootstrapped in passive mode
      // so the project can layer Barba conventions without fighting React navigation.
      barba.init({
        debug: false,
        timeout: 7000,
        preventRunning: true,
        prevent: () => true,
        transitions: [
          {
            name: "passive-bridge",
            leave: () => Promise.resolve(),
            enter: () => Promise.resolve(),
          },
        ],
      });

      barbaInstance = barba;
      window.__luminoBarbaReady = true;
    };

    void initBarba();

    return () => {
      disposed = true;
      barbaInstance?.destroy?.();
      window.__luminoBarbaReady = false;
    };
  }, []);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      previousPathnameRef.current = pathname;
      return;
    }

    if (previousPathnameRef.current === pathname) {
      return;
    }

    previousPathnameRef.current = pathname;

    const overlay = overlayRef.current;
    const inner = transitionInnerRef.current;

    if (!overlay || !inner) {
      return;
    }

    const transition = gsap.timeline({ defaults: { ease: "power3.inOut" } });

    transition
      .set(overlay, { clipPath: "inset(100% 0 0 0)" })
      .set(inner, { opacity: 0, y: 18 })
      .to(overlay, { clipPath: "inset(0% 0 0 0)", duration: 0.28 })
      .to(inner, { opacity: 1, y: 0, duration: 0.16 }, 0.08)
      .to(inner, { opacity: 0.92, y: -8, duration: 0.16 }, 0.26)
      .to(overlay, { clipPath: "inset(0 0 100% 0)", duration: 0.34 }, 0.34)
      .set(overlay, { clearProps: "clipPath,opacity" });
  }, [pathname]);

  return (
    <>
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-70 overflow-hidden opacity-0"
        style={{ clipPath: "inset(100% 0 0 0)" }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(21,18,15,0.96),rgba(241,100,47,0.9)_55%,rgba(239,176,70,0.9))]" />
        <div className="absolute inset-x-0 top-0 h-1 bg-charcoal/90" />
        <div
          ref={transitionInnerRef}
          data-lumino-transition-inner
          className="absolute inset-0 flex items-end justify-between p-4 md:p-8 text-charcoal"
        >
          <span className="text-[11px] uppercase tracking-[0.45em] font-semibold text-warm-white/90">
            Lumino
          </span>
          <span className="text-[11px] uppercase tracking-[0.35em] font-semibold text-warm-white/90">
            Transition
          </span>
        </div>
      </div>
    </>
  );
}
