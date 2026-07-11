"use client";

import { Html, PerspectiveCamera } from "@react-three/drei";
import { Canvas, ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { memo, Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type CapabilityId = "copper" | "fiber" | "cabinet" | "outdoor" | "power" | "partner";

export type CapabilitySpec = {
  id: CapabilityId;
  num: string;
  title: string;
  short: string;
  tag: string;
  color: string;
  radius: number;
  height: number;
  phase: number;
  body: string;
  bullets: string[];
};

export const capabilities: CapabilitySpec[] = [
  {
    id: "copper",
    num: "01",
    title: "Copper Structured Cabling",
    short: "Copper",
    tag: "CAT6 / CAT6A / CAT8",
    color: "#d7192a",
    radius: 6.7,
    height: 1.5,
    phase: 0.1,
    body: "Copper channels, patch panels, keystone jacks, and patch cords form the first Datacom layer for dense enterprise networks.",
    bullets: ["CAT6A channels", "Patch panels", "Keystone termination"]
  },
  {
    id: "fiber",
    num: "02",
    title: "Fiber Optic Backbone",
    short: "Fiber",
    tag: "MPO / PLC / ODF",
    color: "#1688d8",
    radius: 7.5,
    height: -0.7,
    phase: Math.PI / 3,
    body: "Fiber panels, splitters, pigtails, patch cords, and enclosures connect campuses, data centers, and GPON distribution paths.",
    bullets: ["MPO/MTP paths", "PLC splitters", "DOME closures"]
  },
  {
    id: "cabinet",
    num: "03",
    title: "Cabinet Infrastructure",
    short: "Cabinet",
    tag: "Server / network racks",
    color: "#f59e0b",
    radius: 6.9,
    height: 2.8,
    phase: (2 * Math.PI) / 3,
    body: "Floor-standing cabinets, wall-mount enclosures, outdoor cabinets, and cable management bring order to active equipment.",
    bullets: ["Server cabinets", "Wall mount", "Cable management"]
  },
  {
    id: "outdoor",
    num: "04",
    title: "FTTH and Outside Plant",
    short: "Outdoor",
    tag: "Edge / telecom field",
    color: "#17a56b",
    radius: 6.3,
    height: -2.9,
    phase: Math.PI,
    body: "Outdoor cable, FTTH cabinets, termination boxes, and inline enclosures extend Datacom into field-ready infrastructure.",
    bullets: ["FTTH cabinet", "Termination boxes", "Inline enclosures"]
  },
  {
    id: "power",
    num: "05",
    title: "Rack Power Layer",
    short: "Power",
    tag: "PDU / cabinet energy",
    color: "#7c3aed",
    radius: 7.2,
    height: 4.3,
    phase: (4 * Math.PI) / 3,
    body: "Power distribution units and cabinet accessories help make rack environments usable, serviceable, and scalable.",
    bullets: ["Rack PDU", "Power accessories", "Service layout"]
  },
  {
    id: "partner",
    num: "06",
    title: "Partner and Warranty Layer",
    short: "Partner",
    tag: "Distributor / installer",
    color: "#111111",
    radius: 6.8,
    height: -4.5,
    phase: (5 * Math.PI) / 3,
    body: "Distributor, installer, certification, and warranty paths turn the catalog into a project delivery engine.",
    bullets: ["Certification", "Warranty", "Distributor leads"]
  }
];

function easeOutCubic(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function seededUnit(seed: number) {
  const value = Math.sin(seed * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function findCapability(id: CapabilityId) {
  return capabilities.find((item) => item.id === id) ?? capabilities[0];
}

function Label({ title, sub, color }: { title: string; sub?: string; color: string }) {
  return (
    <Html center distanceFactor={8.5} transform sprite position={[0, 1.34, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          minWidth: 132,
          padding: "7px 9px",
          color: "#090909",
          border: "1px solid rgba(9,9,9,.18)",
          borderBottom: `3px solid ${color}`,
          borderRadius: 4,
          background: "rgba(246,250,255,.7)",
          boxShadow: "0 16px 32px rgba(76,91,115,.14)",
          fontFamily: "Courier New, monospace",
          fontSize: 9,
          fontWeight: 900,
          textAlign: "center",
          textTransform: "uppercase",
          whiteSpace: "nowrap"
        }}
      >
        {title}
        {sub ? <div style={{ color: "rgba(9,9,9,.58)", fontSize: 8, marginTop: 3 }}>{sub}</div> : null}
      </div>
    </Html>
  );
}

function StageBackground() {
  const points = useMemo(() => {
    const count = 420;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();

    for (let index = 0; index < count; index++) {
      const radius = 14 + seededUnit(index * 5 + 1) * 44;
      const theta = seededUnit(index * 5 + 2) * Math.PI * 2;
      positions[index * 3] = Math.cos(theta) * radius;
      positions[index * 3 + 1] = -12 + seededUnit(index * 5 + 3) * 28;
      positions[index * 3 + 2] = Math.sin(theta) * radius - 6;
      color.setHSL(0.58 + seededUnit(index * 5 + 4) * 0.08, 0.35, 0.6 + seededUnit(index * 5 + 5) * 0.18);
      colors[index * 3] = color.r;
      colors[index * 3 + 1] = color.g;
      colors[index * 3 + 2] = color.b;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geometry;
  }, []);

  const ref = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.012;
  });

  return (
    <>
      <color attach="background" args={["#dde8f8"]} />
      <fog attach="fog" args={["#dde8f8", 18, 54]} />
      <ambientLight intensity={1.35} />
      <hemisphereLight args={["#ffffff", "#b9c5d7", 1.25]} />
      <directionalLight position={[8, 12, 9]} intensity={2.4} />
      <directionalLight position={[-8, 4, -8]} intensity={0.8} color="#bfdcff" />
      <points ref={ref} geometry={points}>
        <pointsMaterial size={0.05} vertexColors transparent opacity={0.58} depthWrite={false} />
      </points>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5.8, -2]}>
        <planeGeometry args={[58, 58]} />
        <meshBasicMaterial color="#f0f5ff" transparent opacity={0.5} />
      </mesh>
      <gridHelper args={[54, 36, "#111111", "#b9c9dc"]} position={[0, -5.76, -2]} />
    </>
  );
}

function FloatingBlocks() {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.rotation.y += delta * 0.04;
    group.current.position.y = Math.sin(elapsed.current * 0.42) * 0.12;
  });

  return (
    <group ref={group}>
      {Array.from({ length: 18 }, (_, index) => {
        const angle = index * 0.72;
        const radius = 8 + (index % 5) * 1.5;
        return (
          <mesh
            key={index}
            position={[
              Math.cos(angle) * radius,
              -3.2 + (index % 7) * 1.4,
              Math.sin(angle) * radius - 3
            ]}
            rotation={[index * 0.19, index * 0.13, index * 0.07]}
          >
            <boxGeometry args={[0.8 + (index % 3) * 0.38, 0.24, 0.48 + (index % 4) * 0.25]} />
            <meshStandardMaterial color="#f8fbff" roughness={0.5} metalness={0.08} />
          </mesh>
        );
      })}
    </group>
  );
}

function BrowserPanel({ active, scrollProgress }: { active: CapabilitySpec; scrollProgress: number }) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const accent = useMemo(() => new THREE.Color(active.color), [active.color]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    const intro = easeOutCubic(Math.min(1, elapsed.current / 1.8));
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.22 + scrollProgress * 0.32, 1 - Math.exp(-delta * 2.4));
    group.current.rotation.x = Math.sin(elapsed.current * 0.36) * 0.035;
    group.current.position.y = -0.12 + intro * 0.6 + Math.sin(elapsed.current * 0.55) * 0.08;
  });

  return (
    <group ref={group} position={[1.9, -0.25, -1.2]} rotation={[0, -0.22, 0]}>
      <mesh>
        <boxGeometry args={[7.6, 4.85, 0.16]} />
        <meshStandardMaterial color="#edf4ff" roughness={0.42} metalness={0.08} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(7.72, 4.96, 0.2)]} />
        <lineBasicMaterial color="#090909" transparent opacity={0.86} />
      </lineSegments>
      <mesh position={[0, 2.12, 0.1]}>
        <boxGeometry args={[7.55, 0.42, 0.035]} />
        <meshBasicMaterial color="#090909" transparent opacity={0.92} />
      </mesh>
      {[-3.25, -2.92, -2.59].map((x, index) => (
        <mesh key={x} position={[x, 2.13, 0.15]}>
          <sphereGeometry args={[0.08, 12, 12]} />
          <meshBasicMaterial color={index === 0 ? active.color : "#ffffff"} />
        </mesh>
      ))}
      <mesh position={[-1.26, 0.54, 0.13]}>
        <boxGeometry args={[4.55, 1.72, 0.04]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.72} />
      </mesh>
      <mesh position={[2.48, 0.42, 0.14]}>
        <boxGeometry args={[1.28, 2.8, 0.05]} />
        <meshBasicMaterial color={active.color} transparent opacity={0.78} />
      </mesh>
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={index} position={[-3.1 + index * 0.52, -1.68, 0.16]}>
          <boxGeometry args={[0.34, 0.18 + (index % 3) * 0.13, 0.04]} />
          <meshBasicMaterial color={index % 2 === 0 ? "#090909" : active.color} transparent opacity={0.88} />
        </mesh>
      ))}
      <mesh position={[-1.24, 0.64, 0.18]} rotation={[0, 0, scrollProgress * Math.PI]}>
        <torusGeometry args={[0.82, 0.025, 10, 80]} />
        <meshBasicMaterial color={accent} transparent opacity={0.75} />
      </mesh>
      <Label title={`${active.num} ${active.short}`} sub={active.tag} color={active.color} />
    </group>
  );
}

function CableCurve({ color, points, offset = 0 }: { color: string; points: Array<[number, number, number]>; offset?: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const elapsed = useRef(0);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uOffset: { value: offset } }),
    [color, offset]
  );
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)));
    return new THREE.TubeGeometry(curve, 48, 0.035, 8, false);
  }, [points]);

  useFrame((_, delta) => {
    if (!material.current) return;
    elapsed.current += delta;
    material.current.uniforms.uTime.value = elapsed.current;
  });

  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix * modelViewMatrix * vec4(position,1.0); }"
        fragmentShader="varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uOffset; void main(){ float t=mod(vUv.x-uTime*.42-uOffset,1.0); float p=smoothstep(.07,0.0,abs(t-.5)); gl_FragColor=vec4(uColor*(.55+p*1.4), .2+p*.72); }"
      />
    </mesh>
  );
}

function CopperArtifact({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[3.8, 0.44, 0.46]} />
        <meshStandardMaterial color="#101010" roughness={0.42} metalness={0.3} />
      </mesh>
      {Array.from({ length: 10 }, (_, index) => (
        <mesh key={index} position={[-1.65 + index * 0.36, 0.02, 0.25]}>
          <boxGeometry args={[0.18, 0.16, 0.06]} />
          <meshBasicMaterial color={index % 3 === 0 ? color : "#ffffff"} />
        </mesh>
      ))}
      {[-1.1, -0.36, 0.36, 1.1].map((x, index) => (
        <CableCurve key={x} points={[[x, -0.08, 0.26], [x + 0.32, -0.86, 1.2], [x - 0.55, -1.3, 2.1]]} color={color} offset={index * 0.16} />
      ))}
    </group>
  );
}

function FiberArtifact({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[2.7, 0.52, 1.05]} />
        <meshStandardMaterial color="#ffffff" roughness={0.34} metalness={0.06} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2.82, 0.62, 1.15)]} />
        <lineBasicMaterial color="#090909" transparent opacity={0.7} />
      </lineSegments>
      {Array.from({ length: 7 }, (_, index) => {
        const y = -0.74 + index * 0.24;
        return (
          <CableCurve
            key={index}
            points={[[-3.2, y, 0.1], [-1.2, y * 0.4, 0.74], [0, 0, 0.88], [1.4, -y * 0.5, 0.7], [3.3, -y, 0.08]]}
            color={index % 2 === 0 ? color : "#090909"}
            offset={index * 0.12}
          />
        );
      })}
    </group>
  );
}

function CabinetArtifact({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[2.15, 3.65, 1.38]} />
        <meshStandardMaterial color="#151515" roughness={0.52} metalness={0.4} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(2.28, 3.8, 1.5)]} />
        <lineBasicMaterial color={color} transparent opacity={0.94} />
      </lineSegments>
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={index} position={[0, -1.34 + index * 0.38, 0.73]}>
          <boxGeometry args={[1.52, 0.08, 0.05]} />
          <meshBasicMaterial color={index % 2 === 0 ? "#ffffff" : color} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

function OutdoorArtifact({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[1.8, 2.45, 0.92]} />
        <meshStandardMaterial color="#f8fbff" roughness={0.62} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.42, 0]}>
        <cylinderGeometry args={[1.05, 0.92, 0.32, 6]} />
        <meshStandardMaterial color="#ffffff" roughness={0.5} metalness={0.12} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1.94, 2.58, 1.02)]} />
        <lineBasicMaterial color="#090909" transparent opacity={0.76} />
      </lineSegments>
      {[-1.4, -0.45, 0.45, 1.4].map((x, index) => (
        <CableCurve key={x} points={[[0, -1, 0.55], [x, -1.86, 1.25], [x * 1.7, -2.34, 2]]} color={color} offset={index * 0.14} />
      ))}
    </group>
  );
}

function PowerArtifact({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.68, 3.9, 0.52]} />
        <meshStandardMaterial color="#111111" roughness={0.48} metalness={0.32} />
      </mesh>
      {Array.from({ length: 8 }, (_, index) => (
        <mesh key={index} position={[0, -1.45 + index * 0.42, 0.29]}>
          <boxGeometry args={[0.32, 0.16, 0.05]} />
          <meshBasicMaterial color={index % 3 === 0 ? color : "#ffffff"} transparent opacity={0.9} />
        </mesh>
      ))}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[1.38, 0.026, 8, 72]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function PartnerArtifact({ color }: { color: string }) {
  return (
    <group>
      {[-1.15, 0, 1.15].map((x, index) => (
        <group key={x} position={[x, index === 1 ? 0.26 : -0.12, 0]} rotation={[0, index * 0.14, 0]}>
          <mesh>
            <boxGeometry args={[0.92, 1.26, 0.1]} />
            <meshStandardMaterial color={index === 1 ? "#ffffff" : "#101010"} roughness={0.42} metalness={0.16} />
          </mesh>
          <mesh position={[0, 0.28, 0.07]}>
            <boxGeometry args={[0.62, 0.07, 0.03]} />
            <meshBasicMaterial color={index === 1 ? "#d7192a" : color} />
          </mesh>
          <mesh position={[0, -0.04, 0.07]}>
            <boxGeometry args={[0.54, 0.05, 0.03]} />
            <meshBasicMaterial color="#1688d8" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ProductArtifact({ activeId, scrollProgress }: { activeId: CapabilityId; scrollProgress: number }) {
  const group = useRef<THREE.Group>(null);
  const reveal = useRef(1);
  const elapsed = useRef(0);
  const active = findCapability(activeId);
  const targetScale = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    reveal.current = 0;
    elapsed.current = 0;
    if (group.current) {
      group.current.scale.setScalar(0.22);
      group.current.rotation.set(-0.08, active.phase * 0.35, 0.04);
    }
  }, [active.phase, activeId]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    reveal.current = Math.min(1, reveal.current + delta * 1.9);
    const eased = easeOutCubic(reveal.current);
    targetScale.setScalar(0.92 + eased * 0.28);
    group.current.scale.lerp(targetScale, 0.13);
    group.current.position.x = -2.45 + Math.sin(elapsed.current * 0.42 + active.phase) * 0.12;
    group.current.position.y = -0.62 + Math.sin(elapsed.current * 0.66) * 0.1;
    group.current.rotation.y += delta * (0.16 + scrollProgress * 0.09);
  });

  return (
    <group ref={group} position={[-2.45, -0.62, 0.8]} rotation={[-0.08, active.phase * 0.35, 0.04]}>
      {activeId === "copper" ? <CopperArtifact color={active.color} /> : null}
      {activeId === "fiber" ? <FiberArtifact color={active.color} /> : null}
      {activeId === "cabinet" ? <CabinetArtifact color={active.color} /> : null}
      {activeId === "outdoor" ? <OutdoorArtifact color={active.color} /> : null}
      {activeId === "power" ? <PowerArtifact color={active.color} /> : null}
      {activeId === "partner" ? <PartnerArtifact color={active.color} /> : null}
      <Label title={active.title} sub={active.tag} color={active.color} />
    </group>
  );
}

function CapabilityToken({
  capability,
  active,
  onSelect
}: {
  capability: CapabilitySpec;
  active: boolean;
  onSelect?: (capability: CapabilitySpec) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const position = useMemo(
    () => new THREE.Vector3(Math.cos(capability.phase) * capability.radius, capability.height, Math.sin(capability.phase) * capability.radius - 2),
    [capability]
  );

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    const t = elapsed.current;
    group.current.position.y = position.y + Math.sin(t * 0.75 + capability.phase) * 0.22;
    group.current.rotation.y += delta * 0.4;
    const target = active ? 1.18 : 0.92;
    group.current.scale.lerp(new THREE.Vector3(target, target, target), 0.08);
  });

  const handlePointer = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onSelect?.(capability);
  };

  return (
    <>
      <CableCurve points={[[0, -0.2, -0.6], [position.x * 0.4, position.y * 0.2, 0.2], [position.x, position.y, position.z]]} color={capability.color} offset={capability.phase * 0.1} />
      <group ref={group} position={position} onPointerDown={handlePointer} onPointerEnter={handlePointer}>
        <mesh>
          <octahedronGeometry args={[0.46, 0]} />
          <meshStandardMaterial color={capability.color} emissive={capability.color} emissiveIntensity={active ? 0.65 : 0.24} roughness={0.38} metalness={0.24} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.OctahedronGeometry(0.7, 0)]} />
          <lineBasicMaterial color="#090909" transparent opacity={active ? 0.8 : 0.32} />
        </lineSegments>
      </group>
    </>
  );
}

function CameraRig({ activeId, scrollProgress }: { activeId: CapabilityId; scrollProgress: number }) {
  const { camera, pointer } = useThree();
  const active = findCapability(activeId);
  const elapsed = useRef(0);
  const desired = useMemo(() => new THREE.Vector3(), []);
  const look = useMemo(() => new THREE.Vector3(), []);

  useFrame((_, delta) => {
    elapsed.current += delta;
    const intro = easeOutCubic(Math.min(1, elapsed.current / 2));
    desired.set(
      Math.cos(active.phase) * 2.1 + pointer.x * 0.9,
      3.2 + active.height * 0.08 + pointer.y * 0.48 + Math.sin(scrollProgress * Math.PI) * 0.6,
      14.8 - intro * 3.2 - scrollProgress * 1.2
    );
    look.set(0.15, -0.15 + active.height * 0.04, -0.85);
    camera.position.lerp(desired, 1 - Math.exp(-delta * 2.7));
    camera.lookAt(look);
  });

  return null;
}

function SceneContent({
  activeId,
  scrollProgress,
  onSelect
}: {
  activeId: CapabilityId;
  scrollProgress: number;
  onSelect?: (capability: CapabilitySpec) => void;
}) {
  const active = findCapability(activeId);

  return (
    <>
      <PerspectiveCamera makeDefault fov={43} position={[0, 3.8, 14.5]} near={0.1} far={120} />
      <CameraRig activeId={activeId} scrollProgress={scrollProgress} />
      <StageBackground />
      <FloatingBlocks />
      <BrowserPanel active={active} scrollProgress={scrollProgress} />
      <ProductArtifact activeId={activeId} scrollProgress={scrollProgress} />
      {capabilities.map((capability) => (
        <CapabilityToken key={capability.id} capability={capability} active={capability.id === activeId} onSelect={onSelect} />
      ))}
    </>
  );
}

export const DatacomScene = memo(function DatacomScene({
  activeId,
  scrollProgress = 0,
  onSelect
}: {
  activeId: CapabilityId;
  scrollProgress?: number;
  onSelect?: (capability: CapabilitySpec) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true }}
      aria-label="Interactive Datacom product story with floating website panels and 3D infrastructure artifacts"
    >
      <Suspense fallback={null}>
        <SceneContent activeId={activeId} scrollProgress={scrollProgress} onSelect={onSelect} />
      </Suspense>
    </Canvas>
  );
});
