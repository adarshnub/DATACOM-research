"use client";

import dynamic from "next/dynamic";
import type { CoreFocus } from "./three/NetworkCoreScene";

const NetworkCoreScene = dynamic(() => import("./three/NetworkCoreScene").then((mod) => mod.NetworkCoreScene), {
  ssr: false,
  loading: () => <div className="dc-core-loading" aria-hidden="true" />
});

export function NetworkCoreIsland({ focus, onFocus }: { focus: CoreFocus; onFocus?: (focus: CoreFocus) => void }) {
  return <NetworkCoreScene focus={focus} onFocus={onFocus} />;
}
