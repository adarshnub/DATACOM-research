"use client";

import { useEffect, useRef, useState } from "react";

type FrameSequence = {
  id: string;
  title: string;
  frameCount: number;
  framePath: (frame: number) => string;
};

const padFrame = (frame: number) => String(frame).padStart(3, "0");

const sequences: FrameSequence[] = [
  {
    id: "corridor",
    title: "Data center corridor",
    frameCount: 201,
    framePath: (frame) =>
      `/assets/ezgif-8de72a214569cbd9-png-split/ezgif-frame-${padFrame(frame)}.png`
  },
  {
    id: "fiber",
    title: "Fiber cable twist",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/fiber/frame-${padFrame(frame)}.webp`
  },
  {
    id: "cabinet",
    title: "Cabinet assembly",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/cabinet/frame-${padFrame(frame)}.webp`
  },
  {
    id: "poe",
    title: "PoE connectivity",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/poe/frame-${padFrame(frame)}.webp`
  },
  {
    id: "city",
    title: "Connected city nodes",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/city/frame-${padFrame(frame)}.webp`
  }
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function ScrollLinkedOmniBackdrop() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const imageRefs = useRef<Array<HTMLImageElement | null>>([]);
  const lastFramesRef = useRef(sequences.map(() => 1));
  const preloadedImagesRef = useRef<HTMLImageElement[]>([]);
  const progressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const animationFrameRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let preloadTimer = 0;
    let preloadSequence = 0;
    let preloadFrame = 1;

    const preloadBatch = () => {
      let loaded = 0;
      while (preloadSequence < sequences.length && loaded < 12) {
        const sequence = sequences[preloadSequence];
        const image = new Image();
        image.decoding = "async";
        image.src = sequence.framePath(preloadFrame);
        preloadedImagesRef.current.push(image);
        preloadFrame += 1;
        loaded += 1;

        if (preloadFrame > sequence.frameCount) {
          preloadSequence += 1;
          preloadFrame = 1;
        }
      }

      if (preloadSequence < sequences.length) {
        preloadTimer = window.setTimeout(preloadBatch, 36);
      }
    };

    const measureProgress = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const heroRange = Math.max(window.innerHeight * 0.92, 1);
      const heroProgress = clamp(window.scrollY / heroRange, 0, 0.998);
      const remainingProgress = clamp(
        (window.scrollY - heroRange) / Math.max(scrollable - heroRange, 1),
        0,
        1
      );

      progressRef.current =
        window.scrollY < heroRange
          ? heroProgress / sequences.length
          : (1 + remainingProgress * (sequences.length - 1)) / sequences.length;
    };

    const update = () => {
      animationFrameRef.current = requestAnimationFrame(update);
      measureProgress();
      smoothProgressRef.current += (progressRef.current - smoothProgressRef.current) * 0.28;

      const scaledProgress = smoothProgressRef.current * sequences.length;
      const nextActiveIndex = clamp(Math.floor(scaledProgress), 0, sequences.length - 1);
      const localProgress = clamp(scaledProgress - nextActiveIndex, 0, 1);
      const root = rootRef.current;

      if (root) {
        root.style.setProperty("--omni-progress", smoothProgressRef.current.toFixed(4));
        root.style.setProperty("--omni-local", localProgress.toFixed(4));
      }

      const sequence = sequences[nextActiveIndex];
      const nextFrame = reduceMotion
        ? 1
        : clamp(Math.round(localProgress * (sequence.frameCount - 1)) + 1, 1, sequence.frameCount);
      const activeImage = imageRefs.current[nextActiveIndex];

      if (activeImage && nextFrame !== lastFramesRef.current[nextActiveIndex]) {
        activeImage.src = sequence.framePath(nextFrame);
        lastFramesRef.current[nextActiveIndex] = nextFrame;
      }

      setActiveIndex((current) => (current === nextActiveIndex ? current : nextActiveIndex));
    };

    measureProgress();
    preloadBatch();
    animationFrameRef.current = requestAnimationFrame(update);
    window.addEventListener("resize", measureProgress);

    return () => {
      window.removeEventListener("resize", measureProgress);
      cancelAnimationFrame(animationFrameRef.current);
      window.clearTimeout(preloadTimer);
      preloadedImagesRef.current = [];
    };
  }, []);

  return (
    <div ref={rootRef} className="omni-backdrop" aria-hidden="true">
      <div className="omni-stage">
        {sequences.map((sequence, index) => {
          const offset = index - activeIndex;
          return (
            // A raw img is intentional: the frame URL is updated imperatively on every scroll tick.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={sequence.id}
              ref={(node) => {
                imageRefs.current[index] = node;
              }}
              className="omni-clip omni-frame-sequence"
              data-active={index === activeIndex}
              data-offset={offset}
              src={sequence.framePath(1)}
              alt=""
              title={sequence.title}
              decoding="async"
            />
          );
        })}
      </div>
    </div>
  );
}
