"use client";

import dynamic from "next/dynamic";

const DatacomAmbientScene = dynamic(() => import("./three/DatacomAmbientScene").then((mod) => mod.DatacomAmbientScene), {
  ssr: false,
  loading: () => <div className="df-ambient-loading" aria-hidden="true" />
});

export function AmbientSceneIsland({ activeColor }: { activeColor: string }) {
  return <DatacomAmbientScene activeColor={activeColor} />;
}
