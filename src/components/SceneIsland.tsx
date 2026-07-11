"use client";

import dynamic from "next/dynamic";
import type { CapabilityId, CapabilitySpec } from "./three/DatacomScene";

const DatacomScene = dynamic(() => import("./three/DatacomScene").then((mod) => mod.DatacomScene), {
  ssr: false,
  loading: () => (
    <div className="scene-fallback">
      Loading Datacom infrastructure model
    </div>
  )
});

export function SceneIsland({
  activeId,
  scrollProgress = 0,
  onSelect
}: {
  activeId: CapabilityId;
  scrollProgress?: number;
  onSelect?: (capability: CapabilitySpec) => void;
}) {
  return <DatacomScene activeId={activeId} scrollProgress={scrollProgress} onSelect={onSelect} />;
}
