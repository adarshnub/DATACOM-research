"use client";

import { Bounds, Center, ContactShadows, Environment, Html, OrbitControls, useGLTF, useProgress } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import Link from "next/link";
import { ArrowUpRight, CircleDot, Gauge, Layers3, RadioTower } from "lucide-react";
import { Suspense, useMemo, useRef, useState } from "react";
import * as THREE from "three";

const modelPath = "/assets/datacom/Meshy_AI_Exposed_twisted_pair__0713054437_texture.glb";

const modes = [
  {
    id: "signal",
    label: "Signal Pair",
    stat: "500 MHz",
    copy: "Balanced copper pairs keep high-speed Ethernet channels controlled through the link."
  },
  {
    id: "twist",
    label: "Twist Geometry",
    stat: "4 Pair",
    copy: "Pair lay length, insulation spacing, and jacket control reduce crosstalk in dense pathways."
  },
  {
    id: "field",
    label: "Field Ready",
    stat: "CAT6A",
    copy: "The exposed section turns a commodity cable into an inspectable product story for consultants and installers."
  }
] as const;

type ModeId = (typeof modes)[number]["id"];

function LoadingModel() {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="tp-canvas-loader">
        <span />
        <strong>{Math.round(progress)}%</strong>
      </div>
    </Html>
  );
}

function DataHalo({ activeMode }: { activeMode: ModeId }) {
  const group = useRef<THREE.Group>(null);
  const color = activeMode === "signal" ? "#42fcff" : activeMode === "twist" ? "#ff3044" : "#f4f8ff";

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.z += delta * 0.1;
    group.current.rotation.y += delta * 0.06;
  });

  return (
    <group ref={group} position={[0, 0, -0.1]} rotation={[Math.PI / 2.28, 0, 0]}>
      {[1.6, 2.18, 2.78].map((radius, index) => (
        <mesh key={radius} rotation={[0, 0, index * 0.3]}>
          <torusGeometry args={[radius, 0.006 + index * 0.002, 8, 128]} />
          <meshBasicMaterial color={color} transparent opacity={0.26 - index * 0.045} depthWrite={false} />
        </mesh>
      ))}
      {Array.from({ length: 16 }, (_, index) => {
        const angle = (index / 16) * Math.PI * 2;
        const radius = index % 2 === 0 ? 2.18 : 2.78;
        return (
          <mesh key={index} position={[Math.cos(angle) * radius, Math.sin(angle) * radius, 0]}>
            <boxGeometry args={[0.08, 0.012, 0.012]} />
            <meshBasicMaterial color={color} transparent opacity={0.42} />
          </mesh>
        );
      })}
    </group>
  );
}

function TwistedPairModel({ activeMode }: { activeMode: ModeId }) {
  const { scene } = useGLTF(modelPath);
  const group = useRef<THREE.Group>(null);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    clone.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;
      object.castShadow = true;
      object.receiveShadow = true;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if ("envMapIntensity" in material) {
          material.envMapIntensity = 1.15;
        }
      });
    });
    return clone;
  }, [scene]);

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.18;
    group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.42) * 0.035;
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.58) * 0.04;
  });

  return (
    <group ref={group} scale={activeMode === "twist" ? 1.08 : 1} rotation={[0.06, -0.7, -0.04]}>
      <primitive object={model} />
    </group>
  );
}

function Scene({ activeMode }: { activeMode: ModeId }) {
  return (
    <>
      <color attach="background" args={["#02050a"]} />
      <fog attach="fog" args={["#02050a", 5, 12]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 5, 3]} intensity={2.4} castShadow />
      <directionalLight position={[-4, -1, -3]} intensity={1.1} color="#42fcff" />
      <pointLight position={[0, 1.5, 3.5]} intensity={2.1} color={activeMode === "twist" ? "#ff3044" : "#42fcff"} />
      <Environment preset="city" />
      <DataHalo activeMode={activeMode} />
      <Bounds fit clip observe margin={1.14}>
        <Center>
          <TwistedPairModel activeMode={activeMode} />
        </Center>
      </Bounds>
      <ContactShadows position={[0, -1.65, 0]} scale={6} blur={2.8} opacity={0.42} color="#000000" />
      <OrbitControls enablePan={false} enableDamping dampingFactor={0.08} minDistance={2.8} maxDistance={6.5} autoRotate autoRotateSpeed={0.38} />
    </>
  );
}

useGLTF.preload(modelPath);

export function TwistedPairProductDemo() {
  const [activeMode, setActiveMode] = useState<ModeId>("signal");
  const active = modes.find((mode) => mode.id === activeMode) ?? modes[0];

  return (
    <div className="tp-page">
      <section className="tp-hero" aria-label="Exposed twisted pair product display">
        <div className="tp-grid" aria-hidden="true" />
        <div className="tp-copy">
          <span className="tp-kicker">Copper product lab</span>
          <h1>Exposed twisted pair cable.</h1>
          <p>
            A close product display for the copper layer inside structured networks: insulation, pair twist, and channel
            behavior shown as one inspectable object.
          </p>
          <div className="tp-actions">
            <Link className="tp-button primary" href="/products">
              Product catalog <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="tp-button" href="/contact">
              Project enquiry <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="tp-stage">
          <Canvas
            dpr={[1, 1.6]}
            camera={{ position: [0, 0.8, 4.8], fov: 38, near: 0.1, far: 60 }}
            gl={{ antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true }}
            shadows
            aria-label="Interactive 3D exposed twisted pair cable model"
          >
            <Suspense fallback={<LoadingModel />}>
              <Scene activeMode={activeMode} />
            </Suspense>
          </Canvas>
          <div className="tp-readout">
            <span>{active.label}</span>
            <strong>{active.stat}</strong>
          </div>
        </div>
        <div className="tp-modebar" aria-label="Cable inspection modes">
          {modes.map((mode) => (
            <button key={mode.id} type="button" data-active={mode.id === activeMode} onClick={() => setActiveMode(mode.id)}>
              <span>{mode.stat}</span>
              <strong>{mode.label}</strong>
            </button>
          ))}
        </div>
      </section>

      <section className="tp-inspector" aria-label="Cable product details">
        <article className="tp-inspector-lead">
          <span className="tp-kicker">Product anatomy</span>
          <h2>{active.label}</h2>
          <p>{active.copy}</p>
        </article>
        <article>
          <CircleDot size={20} aria-hidden="true" />
          <span>Application</span>
          <strong>High-density copper patching, horizontal cabling, and equipment-room links.</strong>
        </article>
        <article>
          <Layers3 size={20} aria-hidden="true" />
          <span>Construction</span>
          <strong>Four balanced pairs with differentiated insulation and exposed conductor geometry.</strong>
        </article>
        <article>
          <Gauge size={20} aria-hidden="true" />
          <span>Performance</span>
          <strong>CAT6A-style product storytelling for bandwidth, crosstalk, and deployment confidence.</strong>
        </article>
        <article>
          <RadioTower size={20} aria-hidden="true" />
          <span>Network role</span>
          <strong>The smallest physical part of the path, presented as the beginning of every digital room.</strong>
        </article>
      </section>
    </div>
  );
}
