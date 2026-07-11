"use client";

import gsap from "gsap";
import type { CSSProperties, ReactNode, RefObject } from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export interface ShuffleProps {
  text: string;
  className?: string;
  style?: CSSProperties;
  shuffleDirection?: "left" | "right" | "up" | "down";
  duration?: number;
  maxDelay?: number;
  ease?: string | ((t: number) => number);
  threshold?: number;
  rootMargin?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  textAlign?: CSSProperties["textAlign"];
  onShuffleComplete?: () => void;
  shuffleTimes?: number;
  animationMode?: "random" | "evenodd";
  loop?: boolean;
  loopDelay?: number;
  stagger?: number;
  scrambleCharset?: string;
  colorFrom?: string;
  colorTo?: string;
  triggerOnce?: boolean;
  respectReducedMotion?: boolean;
  triggerOnHover?: boolean;
}

const defaultCharset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function ShuffleElement({
  tag,
  elementRef,
  className,
  style,
  children
}: {
  tag: NonNullable<ShuffleProps["tag"]>;
  elementRef: RefObject<HTMLElement | null>;
  className: string;
  style: CSSProperties;
  children: ReactNode;
}) {
  if (tag === "h1") {
    return (
      <h1 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h1>
    );
  }
  if (tag === "h2") {
    return (
      <h2 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h2>
    );
  }
  if (tag === "h3") {
    return (
      <h3 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h3>
    );
  }
  if (tag === "h4") {
    return (
      <h4 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h4>
    );
  }
  if (tag === "h5") {
    return (
      <h5 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h5>
    );
  }
  if (tag === "h6") {
    return (
      <h6 ref={elementRef as RefObject<HTMLHeadingElement | null>} className={className} style={style}>
        {children}
      </h6>
    );
  }
  if (tag === "p") {
    return (
      <p ref={elementRef as RefObject<HTMLParagraphElement | null>} className={className} style={style}>
        {children}
      </p>
    );
  }
  return (
    <span ref={elementRef as RefObject<HTMLSpanElement | null>} className={className} style={style}>
      {children}
    </span>
  );
}

export default function Shuffle({
  text,
  className = "",
  style,
  shuffleDirection = "right",
  duration = 0.35,
  maxDelay = 0,
  ease = "power3.out",
  threshold = 0.1,
  rootMargin = "0px",
  tag = "span",
  textAlign = "center",
  onShuffleComplete,
  shuffleTimes = 1,
  animationMode = "evenodd",
  loop = false,
  loopDelay = 0,
  stagger = 0.03,
  scrambleCharset = defaultCharset,
  colorFrom,
  colorTo,
  triggerOnce = true,
  respectReducedMotion = true,
  triggerOnHover = true
}: ShuffleProps) {
  const ref = useRef<HTMLElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const playedRef = useRef(false);
  const [display, setDisplay] = useState(text);
  const chars = useMemo(() => Array.from(display), [display]);

  const reducedMotion = useCallback(() => {
    return (
      respectReducedMotion &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, [respectReducedMotion]);

  const randomText = useCallback(() => {
    const charset = scrambleCharset || defaultCharset;
    return Array.from(text, (char) => {
      if (char.trim() === "") return char;
      return charset[Math.floor(Math.random() * charset.length)] ?? char;
    }).join("");
  }, [scrambleCharset, text]);

  const play = useCallback(() => {
    const element = ref.current;
    if (!element) return;
    if (triggerOnce && playedRef.current && !loop) return;

    timelineRef.current?.kill();

    if (reducedMotion()) {
      setDisplay(text);
      playedRef.current = true;
      onShuffleComplete?.();
      return;
    }

    const steps = Math.max(1, Math.floor(shuffleTimes));
    const characters = Array.from(element.querySelectorAll<HTMLElement>("[data-shuffle-char]"));
    const axis = shuffleDirection === "up" || shuffleDirection === "down" ? "y" : "x";
    const distance = shuffleDirection === "left" || shuffleDirection === "up" ? -10 : 10;

    const timeline = gsap.timeline({
      repeat: loop ? -1 : 0,
      repeatDelay: loop ? loopDelay : 0,
      onComplete: () => {
        setDisplay(text);
        playedRef.current = true;
        onShuffleComplete?.();
      }
    });

    for (let step = 0; step < steps; step += 1) {
      timeline.call(() => setDisplay(randomText()), undefined, step * duration * 0.48);
    }

    timeline.call(() => setDisplay(text), undefined, steps * duration * 0.48);
    timeline.fromTo(
      characters,
      { autoAlpha: 0.42, [axis]: distance, color: colorFrom },
      {
        autoAlpha: 1,
        [axis]: 0,
        color: colorTo,
        duration,
        ease,
        stagger: animationMode === "evenodd" ? stagger : () => Math.random() * Math.max(maxDelay, stagger)
      },
      0
    );

    timelineRef.current = timeline;
  }, [
    animationMode,
    colorFrom,
    colorTo,
    duration,
    ease,
    loop,
    loopDelay,
    maxDelay,
    onShuffleComplete,
    randomText,
    reducedMotion,
    shuffleDirection,
    shuffleTimes,
    stagger,
    text,
    triggerOnce
  ]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) play();
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      timelineRef.current?.kill();
    };
  }, [play, rootMargin, threshold]);

  useEffect(() => {
    const element = ref.current;
    if (!element || !triggerOnHover) return;
    element.addEventListener("mouseenter", play);
    return () => element.removeEventListener("mouseenter", play);
  }, [play, triggerOnHover]);

  return (
    <ShuffleElement
      tag={tag}
      elementRef={ref}
      className={`shuffle-text ${className}`.trim()}
      style={{ textAlign, ...style }}
    >
      {chars.map((char, index) => (
        <span key={`${char}-${index}`} data-shuffle-char className="shuffle-char">
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </ShuffleElement>
  );
}
