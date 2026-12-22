"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

/**
 * Lenis smooth scrolling, synced with GSAP ScrollTrigger. For a mouse or trackpad only: phones scroll natively,
 * so they never download it. Off for reduced-motion users.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let stop = () => {};
    let gone = false;
    const load = async () => {
      const [{ default: Smooth }, { gsap }, { ScrollTrigger }] = await Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]);
      if (gone) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis: Lenis = new Smooth({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };
    // after the page itself has loaded
    const timer = window.setTimeout(() => void load().catch(() => {}), 600);
    return () => {
      gone = true;
      window.clearTimeout(timer);
      stop();
    };
  }, []);
  return null;
}
