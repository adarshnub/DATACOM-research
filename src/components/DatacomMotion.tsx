"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ReactNode } from "react";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function DatacomMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set(".dc-reveal", { autoAlpha: 1, y: 0, rotate: 0 });
        return;
      }

      const heroCenter = gsap.utils.toArray<HTMLElement>(".dc-suburbia-heading > *, .dc-suburbia-foot > *");
      if (heroCenter.length > 0) {
        gsap.from(heroCenter, {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.08
        });
      }

      gsap.utils.toArray<HTMLElement>(".dc-reveal").forEach((element) => {
        gsap.from(element, {
          y: 36,
          autoAlpha: 0,
          duration: 0.72,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%"
          }
        });
      });
    },
    { scope }
  );

  return <div ref={scope}>{children}</div>;
}
