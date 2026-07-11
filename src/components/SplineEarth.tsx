"use client";

import Spline from "@splinetool/react-spline";
import type { Application, SPEObject } from "@splinetool/runtime";
import { useCallback, useEffect, useRef } from "react";

const scenePath = "/assets/spline/holographic-earth.scene.splinecode";
const globeNamePattern = /(earth|globe|sphere|merged geometry|merged)/i;
const excludedNamePattern = /(camera|light|page|scene|orthographic|personal camera)/i;

function getRotationTargets(app: Application) {
  const objects = app.getAllObjects().filter((object) => object.visible !== false && object.rotation);
  const namedTargets = objects.filter((object) => globeNamePattern.test(object.name));

  if (namedTargets.length > 0) {
    return namedTargets;
  }

  return objects.filter((object) => !excludedNamePattern.test(object.name)).slice(0, 8);
}

function disableBuiltInAutoRotate(app: Application) {
  app.pauseGameControls();

  const controls = app.controls as
    | {
        autoRotate?: boolean;
        enabled?: boolean;
        controls?: { autoRotate?: boolean; enabled?: boolean };
        _controls?: { autoRotate?: boolean; enabled?: boolean };
      }
    | undefined;

  if (!controls) return;
  controls.autoRotate = false;
  if (typeof controls.enabled === "boolean") controls.enabled = false;
  if (controls.controls) {
    controls.controls.autoRotate = false;
    if (typeof controls.controls.enabled === "boolean") controls.controls.enabled = false;
  }
  if (controls._controls) {
    controls._controls.autoRotate = false;
    if (typeof controls._controls.enabled === "boolean") controls._controls.enabled = false;
  }
}

export function SplineEarth() {
  const appRef = useRef<Application | null>(null);
  const targetObjectsRef = useRef<SPEObject[]>([]);
  const targetVelocityRef = useRef(0);
  const smoothVelocityRef = useRef(0);
  const frameRef = useRef(0);

  const handleLoad = useCallback((app: Application) => {
    appRef.current = app;
    targetObjectsRef.current = getRotationTargets(app);
    disableBuiltInAutoRotate(app);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let lastFrameTime = lastScrollTime;

    const onScroll = () => {
      const now = performance.now();
      const nextScrollY = window.scrollY;
      const delta = nextScrollY - lastScrollY;
      const elapsed = Math.max(now - lastScrollTime, 16);

      targetVelocityRef.current = delta / elapsed;
      lastScrollY = nextScrollY;
      lastScrollTime = now;
    };

    const animate = (time: number) => {
      frameRef.current = requestAnimationFrame(animate);

      if (reduceMotion) return;

      const app = appRef.current;
      const targets = targetObjectsRef.current;
      if (!app || targets.length === 0) return;

      const frameScale = Math.min(Math.max((time - lastFrameTime) / 16.67, 0.5), 2);
      lastFrameTime = time;

      smoothVelocityRef.current += (targetVelocityRef.current - smoothVelocityRef.current) * 0.16;
      targetVelocityRef.current *= 0.88;

      const isUserScrolling = Math.abs(smoothVelocityRef.current) > 0.025;
      const idleSpin = 0.0015 * frameScale;
      const scrollSpin = smoothVelocityRef.current * 0.03 * frameScale;
      const rotationStep = isUserScrolling ? scrollSpin : idleSpin;

      for (const target of targets) {
        target.rotation.y += rotationStep;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <Spline className="spline-earth" scene={scenePath} renderOnDemand={false} onLoad={handleLoad}>
      <div className="dc-spline-loading" />
    </Spline>
  );
}
