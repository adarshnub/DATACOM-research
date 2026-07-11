"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type OmniClip = {
  id: string;
  file: string;
  title: string;
};

const omniClips: OmniClip[] = [
  {
    id: "corridor",
    file: "Data_center_corridor_hyper-speed_202607111533.mp4",
    title: "Data center corridor"
  },
  {
    id: "fiber",
    file: "Translucent_fiber-optic_cable_tw…_202607111440.mp4",
    title: "Fiber cable twist"
  },
  {
    id: "cabinet",
    file: "Server_cabinet_explodes_and_reas…_202607111459.mp4",
    title: "Cabinet assembly"
  },
  {
    id: "poe",
    file: "PoE_connectivity_animation_build…_202607111459.mp4",
    title: "PoE connectivity"
  },
  {
    id: "city",
    file: "Glowing_node_forming_connected_city_202607111504.mp4",
    title: "Connected city nodes"
  }
];

// The corridor has a slow title-card lead-in that does not add anything to the
// page experience. Keep the cinematic movement, but enter straight into it.
const HERO_VIDEO_IN_POINT = 0.18;
const HERO_VIDEO_OUT_POINT = 0.92;
const HERO_EXIT_DURATION_MS = 2400;

function assetPath(file: string) {
  return `/assets/omni-assets/${encodeURIComponent(file)}`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function easeInOutCubic(value: number) {
  return value < 0.5 ? 4 * value * value * value : 1 - Math.pow(-2 * value + 2, 3) / 2;
}

export function ScrollLinkedOmniBackdrop() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const progressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastActiveIndexRef = useRef(0);
  const frameRef = useRef(0);
  const heroExitFrameRef = useRef(0);
  const isHeroExitingRef = useRef(false);
  const hasCompletedHeroExitRef = useRef(false);
  const startedClipIndexesRef = useRef<Set<number>>(new Set());
  const completedClipIndexesRef = useRef<Set<number>>(new Set());
  const touchStartYRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const clips = useMemo(() => omniClips.map((clip) => ({ ...clip, src: assetPath(clip.file) })), []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const measureProgress = () => {
      const scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const segmentCount = clips.length;
      const heroRange = Math.max(window.innerHeight * 0.92, 1);
      const heroProgress = clamp(window.scrollY / heroRange, 0, 0.998);
      const remainingProgress = clamp((window.scrollY - heroRange) / Math.max(scrollable - heroRange, 1), 0, 1);

      progressRef.current =
        window.scrollY < heroRange
          ? heroProgress / segmentCount
          : (1 + remainingProgress * (segmentCount - 1)) / segmentCount;
    };

    const seekVideo = (video: HTMLVideoElement | null | undefined, progress: number) => {
      if (!video) return;
      if (!video.duration || Number.isNaN(video.duration)) return;
      const targetTime = clamp(progress, 0, 0.998) * video.duration;
      if (Math.abs(video.currentTime - targetTime) > 0.06) {
        video.currentTime = targetTime;
      }
    };

    const completeVideo = (index: number, video: HTMLVideoElement | null | undefined) => {
      completedClipIndexesRef.current.add(index);
      if (!video) return;
      video.pause();
      video.playbackRate = 1;
      seekVideo(video, 0.998);
    };

    const playVideo = (index: number, restartOnFirstPlay = true) => {
      const video = videoRefs.current[index];
      if (!video || reduceMotion) return;
      if (completedClipIndexesRef.current.has(index)) {
        completeVideo(index, video);
        return;
      }

      video.playbackRate = 1;
      if (!startedClipIndexesRef.current.has(index) && restartOnFirstPlay && video.duration && !Number.isNaN(video.duration)) {
        video.currentTime = 0;
      }
      startedClipIndexesRef.current.add(index);
      void video.play().catch(() => {
        seekVideo(video, 0.12);
      });
    };

    const pauseVideo = (index: number, video: HTMLVideoElement | null | undefined) => {
      if (!video) return;
      video.pause();
      video.playbackRate = 1;
      if (completedClipIndexesRef.current.has(index)) {
        seekVideo(video, 0.998);
      }
    };

    const getHeroExitTarget = () => {
      const productSection = document.querySelector<HTMLElement>(".dc-product-slice");
      if (!productSection) return window.innerHeight;

      return Math.max(productSection.offsetTop, 0);
    };

    const startHeroExit = () => {
      if (isHeroExitingRef.current || reduceMotion) return;

      const targetY = getHeroExitTarget();
      const startY = window.scrollY;
      if (startY >= targetY - 16) return;

      isHeroExitingRef.current = true;
      hasCompletedHeroExitRef.current = false;
      lastActiveIndexRef.current = 0;
      setActiveIndex(0);
      cancelAnimationFrame(heroExitFrameRef.current);

      const segmentCount = clips.length;
      const lenis = window.datacomLenis;
      const corridorVideo = videoRefs.current[0];
      const videoDuration = corridorVideo?.duration && !Number.isNaN(corridorVideo.duration) ? corridorVideo.duration : 10;
      const usableVideoDuration = videoDuration * (HERO_VIDEO_OUT_POINT - HERO_VIDEO_IN_POINT);
      const duration = Math.max(Math.min(usableVideoDuration * 700, HERO_EXIT_DURATION_MS), 1500);
      const startedAt = performance.now();
      let useManualSeekFallback = !corridorVideo;

      if (corridorVideo) {
        corridorVideo.pause();
        corridorVideo.currentTime = videoDuration * HERO_VIDEO_IN_POINT;
        corridorVideo.playbackRate = usableVideoDuration / (duration / 1000);
        startedClipIndexesRef.current.add(0);
        void corridorVideo.play().catch(() => {
          useManualSeekFallback = true;
        });
      }

      progressRef.current = 0;
      smoothProgressRef.current = 0;

      lenis?.scrollTo(targetY, {
        duration: duration / 1000,
        easing: easeInOutCubic,
        lock: true,
        force: true,
        onComplete: () => {
          isHeroExitingRef.current = false;
          hasCompletedHeroExitRef.current = true;
        }
      });

      const step = (time: number) => {
        const elapsed = time - startedAt;
        const rawProgress = clamp(elapsed / duration, 0, 1);
        const easedProgress = easeInOutCubic(rawProgress);
        const clipProgress =
          corridorVideo && !useManualSeekFallback && corridorVideo.duration
            ? clamp(
                (corridorVideo.currentTime / corridorVideo.duration - HERO_VIDEO_IN_POINT) /
                  (HERO_VIDEO_OUT_POINT - HERO_VIDEO_IN_POINT),
                0,
                0.998
              )
            : clamp(rawProgress, 0, 0.998);

        if (!lenis) {
          window.scrollTo(0, startY + (targetY - startY) * easedProgress);
        }
        progressRef.current = clipProgress / segmentCount;
        smoothProgressRef.current = progressRef.current;
        if (useManualSeekFallback) {
          seekVideo(
            corridorVideo,
            HERO_VIDEO_IN_POINT + clipProgress * (HERO_VIDEO_OUT_POINT - HERO_VIDEO_IN_POINT)
          );
        }

        if (rawProgress < 1) {
          heroExitFrameRef.current = requestAnimationFrame(step);
          return;
        }

        if (!lenis) {
          window.scrollTo(0, targetY);
          isHeroExitingRef.current = false;
          hasCompletedHeroExitRef.current = true;
        }
        progressRef.current = 0.998 / segmentCount;
        smoothProgressRef.current = progressRef.current;
        if (corridorVideo?.duration) {
          corridorVideo.pause();
          corridorVideo.currentTime = corridorVideo.duration * HERO_VIDEO_OUT_POINT;
        }
      };

      heroExitFrameRef.current = requestAnimationFrame(step);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0) return;
      const targetY = getHeroExitTarget();
      if (window.scrollY > targetY - 16) return;

      event.preventDefault();
      startHeroExit();
    };

    const onTouchStart = (event: TouchEvent) => {
      touchStartYRef.current = event.touches[0]?.clientY ?? 0;
    };

    const onTouchMove = (event: TouchEvent) => {
      const nextY = event.touches[0]?.clientY ?? touchStartYRef.current;
      const isScrollingDown = touchStartYRef.current - nextY > 8;
      const targetY = getHeroExitTarget();

      if (!isScrollingDown || window.scrollY > targetY - 16) return;

      event.preventDefault();
      startHeroExit();
    };

    const update = () => {
      frameRef.current = requestAnimationFrame(update);
      if (!isHeroExitingRef.current) {
        measureProgress();
      }

      smoothProgressRef.current += (progressRef.current - smoothProgressRef.current) * 0.28;
      const segmentCount = clips.length;
      const scaled = smoothProgressRef.current * segmentCount;
      const nextActiveIndex = isHeroExitingRef.current ? 0 : clamp(Math.floor(scaled), 0, segmentCount - 1);
      const localProgress = scaled - nextActiveIndex;
      const root = rootRef.current;

      if (root) {
        root.style.setProperty("--omni-progress", smoothProgressRef.current.toFixed(4));
        root.style.setProperty("--omni-local", localProgress.toFixed(4));
      }

      if (lastActiveIndexRef.current !== nextActiveIndex) {
        const previousIndex = lastActiveIndexRef.current;
        const previousVideo = videoRefs.current[lastActiveIndexRef.current];
        pauseVideo(previousIndex, previousVideo);
        if (nextActiveIndex > 0) {
          playVideo(nextActiveIndex);
        }
        lastActiveIndexRef.current = nextActiveIndex;
      }

      setActiveIndex((current) => (current === nextActiveIndex ? current : nextActiveIndex));

      const activeVideo = videoRefs.current[nextActiveIndex];
      const hasReachedEnd =
        activeVideo?.duration &&
        !Number.isNaN(activeVideo.duration) &&
        activeVideo.currentTime >= activeVideo.duration - 0.18;

      if (hasReachedEnd) {
        completeVideo(nextActiveIndex, activeVideo);
      }

      if (completedClipIndexesRef.current.has(nextActiveIndex)) {
        completeVideo(nextActiveIndex, activeVideo);
      } else if (!isHeroExitingRef.current && reduceMotion) {
        seekVideo(activeVideo, 0.22);
      } else if (
        !isHeroExitingRef.current &&
        nextActiveIndex > 0 &&
        !completedClipIndexesRef.current.has(nextActiveIndex) &&
        activeVideo?.paused
      ) {
        playVideo(nextActiveIndex, false);
      }
    };

    for (const video of videoRefs.current) {
      video?.pause();
      video?.load();
    }

    const endedHandlers = videoRefs.current.map((video, index) => {
      const onEnded = () => completeVideo(index, video);
      video?.addEventListener("ended", onEnded);
      return { video, onEnded };
    });

    measureProgress();
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("resize", measureProgress);
    frameRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("wheel", onWheel, true);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, true);
      window.removeEventListener("resize", measureProgress);
      cancelAnimationFrame(frameRef.current);
      cancelAnimationFrame(heroExitFrameRef.current);
      for (const { video, onEnded } of endedHandlers) {
        video?.removeEventListener("ended", onEnded);
      }
    };
  }, [clips.length]);

  return (
    <div ref={rootRef} className="omni-backdrop" aria-hidden="true">
      <div className="omni-stage">
        {clips.map((clip, index) => {
          const offset = index - activeIndex;
          return (
            <video
              key={clip.id}
              ref={(node) => {
                videoRefs.current[index] = node;
              }}
              className="omni-clip"
              data-active={index === activeIndex}
              data-offset={offset}
              src={clip.src}
              muted
              playsInline
              preload="auto"
              title={clip.title}
            />
          );
        })}
      </div>
    </div>
  );
}
