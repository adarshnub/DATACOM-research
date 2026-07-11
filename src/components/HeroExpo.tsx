"use client";

import Link from "next/link";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { SceneIsland } from "./SceneIsland";
import { capabilities, type CapabilityId, type CapabilitySpec } from "./three/DatacomScene";

export function HeroExpo() {
  const [activeId, setActiveId] = useState<CapabilityId>("fiber");
  const active = useMemo(() => capabilities.find((item) => item.id === activeId) ?? capabilities[0], [activeId]);

  const selectCapability = (capability: CapabilitySpec) => {
    setActiveId(capability.id);
  };

  return (
    <section className="expo-hero" aria-label="Datacom interactive infrastructure twin">
      <div className="expo-canvas" aria-hidden="true">
        <SceneIsland activeId={activeId} onSelect={selectCapability} />
      </div>

      <div className="expo-vignette" aria-hidden="true" />

      <div className="expo-topbar">
        <div className="expo-brand">
          <span className="expo-brand-mark">D</span>
          <div>
            <strong>DATACOM 2.0</strong>
            <span>INTERACTIVE INFRASTRUCTURE TWIN</span>
          </div>
        </div>
        <div className="expo-actions">
          <button className="expo-chip" type="button" onClick={() => setActiveId("fiber")}>
            <RotateCcw size={14} aria-hidden="true" /> Reset view
          </button>
          <Link className="expo-chip primary" href="/contact">
            Talk to an expert <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="expo-copy">
        <span className="expo-kicker">Reference-driven rebuild</span>
        <h1>Datacom infrastructure, alive in 3D.</h1>
        <p>
          Copper, fiber, cabinets, power, outdoor plant, warranty, and partner programs become a living
          technical map instead of another static catalog page.
        </p>
        <div className="btn-row">
          <Link className="button primary" href="/products">
            Explore products <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link className="button dark" href="#journey">
            See capability channels
          </Link>
        </div>
      </div>

      <aside className="expo-panel" aria-live="polite">
        <div className="expo-panel-nav">
          <span>{active.num} / 06</span>
          <span style={{ color: active.color }}>{active.tag}</span>
        </div>
        <h2>{active.title}</h2>
        <p>{active.body}</p>
        <ul>
          {active.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </aside>

      <nav className="expo-channel-nav" aria-label="Capability channels">
        <span>Capability channels</span>
        <div>
          {capabilities.map((capability) => (
            <button
              key={capability.id}
              type="button"
              className={activeId === capability.id ? "active" : ""}
              style={{ "--c": capability.color } as CSSProperties}
              onClick={() => setActiveId(capability.id)}
            >
              <i aria-hidden="true" />
              <strong>{capability.num}</strong>
              {capability.short}
            </button>
          ))}
        </div>
      </nav>
    </section>
  );
}
