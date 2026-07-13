"use client";

import { useEffect, useRef, useState } from "react";

type SceneId = "fiber" | "cabinet" | "poe" | "city";

type FrameSequence = {
  id: "corridor" | SceneId;
  title: string;
  eyebrow: string;
  frameCount: number;
  framePath: (frame: number) => string;
};

const padFrame = (frame: number) => String(frame).padStart(3, "0");

const sequences: FrameSequence[] = [
  {
    id: "corridor",
    title: "Data center corridor",
    eyebrow: "Infrastructure core",
    frameCount: 201,
    framePath: (frame) => `/assets/omni-frames/corridor/frame-${padFrame(frame)}.webp`
  },
  {
    id: "fiber",
    title: "Fiber architecture",
    eyebrow: "Signal path",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/fiber/frame-${padFrame(frame)}.webp`
  },
  {
    id: "cabinet",
    title: "Cabinet systems",
    eyebrow: "Exploded view",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/cabinet/frame-${padFrame(frame)}.webp`
  },
  {
    id: "poe",
    title: "PoE infrastructure",
    eyebrow: "Power topology",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/poe/frame-${padFrame(frame)}.webp`
  },
  {
    id: "city",
    title: "Connected city",
    eyebrow: "Network scale",
    frameCount: 300,
    framePath: (frame) => `/assets/omni-frames/city/frame-${padFrame(frame)}.webp`
  }
];

type PreloadSnapshot = {
  completed: number;
  loaded: number;
  total: number;
  started: boolean;
  complete: boolean;
};

const PRELOAD_CONCURRENCY = 36;
const totalFrameCount = sequences.reduce((total, sequence) => total + sequence.frameCount, 0);
const frameCaches = new Map<FrameSequence["id"], Map<number, HTMLImageElement>>();
const frameRequests = new Map<string, Promise<HTMLImageElement>>();
const completedFrameKeys = new Set<string>();
const preloadListeners = new Set<(snapshot: PreloadSnapshot) => void>();

let preloadStarted = false;
let completedFrameCount = 0;
let loadedFrameCount = 0;

const getFrameKey = (sequence: FrameSequence, frame: number) => `${sequence.id}:${frame}`;

const getSequenceCache = (sequence: FrameSequence) => {
  let cache = frameCaches.get(sequence.id);
  if (!cache) {
    cache = new Map<number, HTMLImageElement>();
    frameCaches.set(sequence.id, cache);
  }
  return cache;
};

const getPreloadSnapshot = (): PreloadSnapshot => ({
  completed: completedFrameCount,
  loaded: loadedFrameCount,
  total: totalFrameCount,
  started: preloadStarted,
  complete: completedFrameCount >= totalFrameCount
});

const notifyPreloadListeners = () => {
  const snapshot = getPreloadSnapshot();
  preloadListeners.forEach((listener) => listener(snapshot));
};

const markFrameComplete = (key: string, loaded: boolean) => {
  if (completedFrameKeys.has(key)) return;
  completedFrameKeys.add(key);
  completedFrameCount += 1;
  if (loaded) loadedFrameCount += 1;
  notifyPreloadListeners();
};

const requestFrame = (sequence: FrameSequence, frame: number) => {
  const safeFrame = clamp(frame, 1, sequence.frameCount);
  const cache = getSequenceCache(sequence);
  const cachedImage = cache.get(safeFrame);

  if (cachedImage) return cachedImage;

  const key = getFrameKey(sequence, safeFrame);
  const image = new Image();
  image.decoding = "async";

  const request = new Promise<HTMLImageElement>((resolve) => {
    image.onload = () => {
      markFrameComplete(key, true);
      resolve(image);
    };
    image.onerror = () => {
      markFrameComplete(key, false);
      resolve(image);
    };
  });

  cache.set(safeFrame, image);
  frameRequests.set(key, request);
  image.src = sequence.framePath(safeFrame);

  return image;
};

const requestFramePromise = (sequence: FrameSequence, frame: number) => {
  const safeFrame = clamp(frame, 1, sequence.frameCount);
  const image = requestFrame(sequence, safeFrame);
  const request = frameRequests.get(getFrameKey(sequence, safeFrame));
  return request ?? Promise.resolve(image);
};

const getCachedFrame = (sequence: FrameSequence, frame: number) => {
  const safeFrame = clamp(frame, 1, sequence.frameCount);
  return getSequenceCache(sequence).get(safeFrame);
};

const startOmniFramePreload = () => {
  if (preloadStarted) return;
  preloadStarted = true;
  notifyPreloadListeners();

  const jobs = sequences.flatMap((sequence) =>
    Array.from({ length: sequence.frameCount }, (_, index) => ({ sequence, frame: index + 1 }))
  );

  let nextJobIndex = 0;
  let activeRequests = 0;

  const pump = () => {
    while (activeRequests < PRELOAD_CONCURRENCY && nextJobIndex < jobs.length) {
      const job = jobs[nextJobIndex];
      nextJobIndex += 1;
      activeRequests += 1;

      requestFramePromise(job.sequence, job.frame).finally(() => {
        activeRequests -= 1;
        pump();
      });
    }
  };

  pump();
};

function useOmniFramePreloader() {
  const [snapshot, setSnapshot] = useState<PreloadSnapshot>(() => getPreloadSnapshot());

  useEffect(() => {
    let animationFrame = 0;
    const listener = () => {
      if (animationFrame) return;
      animationFrame = requestAnimationFrame(() => {
        animationFrame = 0;
        setSnapshot(getPreloadSnapshot());
      });
    };

    preloadListeners.add(listener);
    startOmniFramePreload();

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
      preloadListeners.delete(listener);
    };
  }, []);

  return snapshot;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function useFrameScrubber(
  containerRef: React.RefObject<HTMLElement | null>,
  imageRef: React.RefObject<HTMLImageElement | null>,
  sequence: FrameSequence,
  mode: "page" | "element"
) {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let lastFrame = 1;
    let desiredFrame = 1;
    let smoothProgress = 0;
    let isNearViewport = mode === "page";

    const loadFrame = (frame: number) => {
      const safeFrame = clamp(frame, 1, sequence.frameCount);
      const image = requestFrame(sequence, safeFrame);
      if (safeFrame === desiredFrame && image.complete && image.naturalWidth > 0 && imageRef.current) {
        imageRef.current.src = image.src;
        lastFrame = safeFrame;
      }
    };

    const observer =
      mode === "element"
        ? new IntersectionObserver(
            ([entry]) => {
              isNearViewport = entry.isIntersecting;
              if (isNearViewport) {
                loadFrame(desiredFrame);
                loadFrame(desiredFrame + 1);
              }
            },
            { rootMargin: "70% 0px" }
          )
        : null;

    if (observer && containerRef.current) {
      observer.observe(containerRef.current);
    } else {
      for (let frame = 1; frame <= Math.min(8, sequence.frameCount); frame += 1) {
        loadFrame(frame);
      }
    }

    const update = () => {
      animationFrame = requestAnimationFrame(update);
      const container = containerRef.current;
      if (!container || !isNearViewport) return;

      const rect = container.getBoundingClientRect();
      const rawProgress =
        mode === "page"
          ? (() => {
              const firstStoryStep = document.querySelector<HTMLElement>(".dc-story-step");
              const corridorEnd = firstStoryStep
                ? firstStoryStep.getBoundingClientRect().top + window.scrollY + firstStoryStep.offsetHeight
                : window.innerHeight * 2;
              return clamp(window.scrollY / Math.max(corridorEnd, 1), 0, 1);
            })()
          : clamp((window.innerHeight * 0.78 - rect.top) / Math.max(rect.height + window.innerHeight * 0.56, 1), 0, 1);
      smoothProgress += (rawProgress - smoothProgress) * 0.24;
      const sceneEnvelope = Math.sin(smoothProgress * Math.PI);
      const nextFrame = reduceMotion
        ? 1
        : clamp(Math.round(smoothProgress * (sequence.frameCount - 1)) + 1, 1, sequence.frameCount);
      desiredFrame = nextFrame;

      container.style.setProperty("--scene-progress", smoothProgress.toFixed(4));
      container.style.setProperty("--scene-envelope", sceneEnvelope.toFixed(4));
      if (mode === "page") {
        container.style.setProperty("--hero-opacity", clamp((1 - smoothProgress) * 7, 0, 1).toFixed(4));
      }

      if (nextFrame !== lastFrame) {
        const cachedFrame = getCachedFrame(sequence, nextFrame);
        if (cachedFrame?.complete && cachedFrame.naturalWidth > 0 && imageRef.current) {
          imageRef.current.src = cachedFrame.src;
          lastFrame = nextFrame;
        } else {
          loadFrame(nextFrame);
        }
      }

      loadFrame(nextFrame + 1);
      loadFrame(nextFrame + 2);
      loadFrame(nextFrame - 1);
    };

    animationFrame = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(animationFrame);
      observer?.disconnect();
    };
  }, [containerRef, imageRef, mode, sequence]);
}

export function ScrollLinkedOmniBackdrop() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const sequence = sequences[0];
  const preload = useOmniFramePreloader();
  const preloadPercent = Math.round((preload.completed / Math.max(preload.total, 1)) * 100);
  useFrameScrubber(rootRef, imageRef, sequence, "page");

  return (
    <div ref={rootRef} className="omni-backdrop" data-ready={preload.complete}>
      {/* A raw img is required because scroll updates the frame URL imperatively. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imageRef} className="omni-hero-frame" src={sequence.framePath(1)} alt="" decoding="async" />
      <div className="omni-hero-shade" />
      {!preload.complete && (
        <div className="omni-preload-status" role="status" aria-live="polite">
          <span className="omni-preload-mark" aria-hidden="true" />
          <strong>Loading visual system</strong>
          <small>{preloadPercent}%</small>
          <i style={{ transform: `scaleX(${preload.completed / Math.max(preload.total, 1)})` }} />
        </div>
      )}
    </div>
  );
}

const storySteps = [
  {
    scene: "corridor" as const,
    number: "01",
    heading: "Infrastructure in motion.",
    copy: "Move through the same data center corridor introduced in the hero while the infrastructure story unfolds."
  },
  {
    scene: "cabinet" as const,
    number: "02",
    heading: "Systems designed from the inside out.",
    copy: "Watch the cabinet architecture separate into serviceable layers, then resolve into one deployment-ready system."
  },
  {
    scene: "poe" as const,
    number: "03",
    heading: "Power and data on one topology.",
    copy: "PoE infrastructure reduces installation complexity while keeping devices connected, powered, and visible."
  },
  {
    scene: "city" as const,
    number: "04",
    heading: "Infrastructure at city scale.",
    copy: "The same physical network principles extend from equipment rooms to connected buildings and urban systems."
  }
];

export function ScrollLinkedSequenceStory() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationFrame = 0;
    let desiredFrame = 1;
    let lastFrame = 1;
    let isNearViewport = false;

    const loadFrame = (sequenceIndex: number, frame: number) => {
      if (storySteps[sequenceIndex].scene === "corridor") return;
      const sequence = sequences.find((item) => item.id === storySteps[sequenceIndex].scene) ?? sequences[1];
      const safeFrame = clamp(frame, 1, sequence.frameCount);
      const image = requestFrame(sequence, safeFrame);
      const targetImage = imageRef.current;
      if (
        safeFrame === desiredFrame &&
        sequenceIndex === activeIndexRef.current &&
        targetImage &&
        image.complete &&
        image.naturalWidth > 0
      ) {
        targetImage.src = image.src;
        lastFrame = safeFrame;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) {
          storySteps.forEach((step, index) => {
            if (step.scene !== "corridor") loadFrame(index, 1);
          });
          loadFrame(activeIndexRef.current, desiredFrame);
        }
      },
      { rootMargin: "50% 0px" }
    );
    if (rootRef.current) observer.observe(rootRef.current);

    const update = () => {
      animationFrame = requestAnimationFrame(update);
      const root = rootRef.current;
      if (!root || !isNearViewport) return;

      const rect = root.getBoundingClientRect();
      const rawProgress = clamp(-rect.top / Math.max(rect.height - window.innerHeight, 1), 0, 0.9999);
      const scaled = rawProgress * storySteps.length;
      const nextIndex = clamp(Math.floor(scaled), 0, storySteps.length - 1);
      const localProgress = scaled - nextIndex;
      const sequence = sequences.find((item) => item.id === storySteps[nextIndex].scene) ?? sequences[1];
      const nextFrame = reduceMotion
        ? 1
        : clamp(Math.round(localProgress * (sequence.frameCount - 1)) + 1, 1, sequence.frameCount);

      if (nextIndex !== activeIndexRef.current) {
        activeIndexRef.current = nextIndex;
        lastFrame = -1;
        setActiveIndex(nextIndex);
        if (storySteps[nextIndex].scene !== "corridor" && imageRef.current) {
          const cachedFrame = getCachedFrame(sequence, nextFrame);
          if (cachedFrame?.complete && cachedFrame.naturalWidth > 0) {
            imageRef.current.src = cachedFrame.src;
            lastFrame = nextFrame;
          } else {
            loadFrame(nextIndex, nextFrame);
          }
        }
      }

      desiredFrame = nextFrame;
      root.style.setProperty("--story-progress", rawProgress.toFixed(4));
      root.style.setProperty("--scene-progress", localProgress.toFixed(4));
      root.style.setProperty("--scene-envelope", Math.sin(localProgress * Math.PI).toFixed(4));
      root.dataset.scene = storySteps[nextIndex].scene;

      const cachedFrame = getCachedFrame(sequence, nextFrame);
      const activeImage = imageRef.current;
      if (nextFrame !== lastFrame && cachedFrame?.complete && cachedFrame.naturalWidth > 0 && activeImage) {
        activeImage.src = cachedFrame.src;
        lastFrame = nextFrame;
      } else if (nextFrame !== lastFrame) {
        loadFrame(nextIndex, nextFrame);
      }

      loadFrame(nextIndex, nextFrame + 1);
      loadFrame(nextIndex, nextFrame + 2);
      loadFrame(nextIndex, nextFrame - 1);
      if (localProgress > 0.82 && nextIndex < storySteps.length - 1) loadFrame(nextIndex + 1, 1);
    };

    animationFrame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
    };
  }, []);

  const activeSequence = sequences.find((item) => item.id === storySteps[activeIndex].scene) ?? sequences[0];
  const firstObjectSequence = sequences.find((item) => item.id === "cabinet") ?? sequences[1];

  return (
    <section ref={rootRef} className="dc-scroll-story" data-scene="corridor" aria-label="Datacom infrastructure story">
      <div className="dc-story-stage" aria-hidden="true">
        <div className="dc-frame-light" />
        <div className="dc-frame-grid" />
        <div className="dc-frame-reticle"><i /><i /><i /><i /></div>
        {/* A raw img is required because scroll updates the frame URL imperatively. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          className="dc-frame-object"
          data-active={activeIndex > 0}
          src={activeIndex > 0 ? activeSequence.framePath(1) : firstObjectSequence.framePath(1)}
          alt=""
          decoding="async"
        />
        <div className="dc-story-index">
          <span>{activeSequence.eyebrow}</span>
          <strong>{activeSequence.title}</strong>
          <small>{String(activeIndex + 1).padStart(2, "0")} / 04</small>
        </div>
        <div className="dc-story-progress"><i /></div>
      </div>
      <div className="dc-story-steps">
        {storySteps.map((step, index) => (
          <article key={step.scene} className="dc-story-step" data-active={index === activeIndex}>
            <div>
              <span>{step.number} / Datacom system</span>
              <h2>{step.heading}</h2>
              <p>{step.copy}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
