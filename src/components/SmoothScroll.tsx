"use client";

import Lenis from "lenis";
import { useEffect } from "react";

declare global {
  interface Window {
    datacomLenis?: Lenis;
  }
}

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      // Preserve the polished feel without making the first transition feel heavy.
      lerp: 0.13,
      smoothWheel: true
    });
    window.datacomLenis = lenis;

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    return () => {
      delete window.datacomLenis;
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
