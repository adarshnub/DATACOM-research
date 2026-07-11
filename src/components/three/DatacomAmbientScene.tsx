"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { memo, Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type AmbientSceneProps = {
  activeColor: string;
};

const nodeColors = ["#27a8ff", "#ff4d2e", "#ffd24a", "#f4f1ea"];

function CableArc({ color, offset = 0 }: { color: string; offset?: number }) {
  const material = useRef<THREE.MeshBasicMaterial>(null);
  const elapsed = useRef(0);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.8, -1.9 + offset, -0.8),
      new THREE.Vector3(-2.6, 0.9 + offset * 0.3, 0.8),
      new THREE.Vector3(0.4, -0.2 - offset * 0.2, 1.2),
      new THREE.Vector3(4.7, 1.5 - offset, -0.4)
    ]);
    return new THREE.TubeGeometry(curve, 52, 0.018, 6, false);
  }, [offset]);

  useFrame((_, delta) => {
    if (!material.current) return;
    elapsed.current += delta;
    material.current.opacity = 0.28 + Math.sin(elapsed.current * 1.2 + offset * 4) * 0.12;
  });

  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial ref={material} color={color} transparent opacity={0.32} depthWrite={false} />
    </mesh>
  );
}

function RackPlanes({ activeColor }: AmbientSceneProps) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const emissive = useMemo(() => new THREE.Color(activeColor), [activeColor]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.rotation.y += delta * 0.08;
    group.current.position.y = Math.sin(elapsed.current * 0.55) * 0.08;
  });

  return (
    <group ref={group} rotation={[0.04, -0.25, 0]}>
      {[0, 1, 2].map((index) => (
        <group key={index} position={[index * 1.3 - 1.3, index * 0.16 - 0.16, index * -0.32]}>
          <mesh>
            <boxGeometry args={[1.05, 3.4, 0.08]} />
            <meshStandardMaterial color="#101010" roughness={0.48} metalness={0.38} emissive={index === 1 ? emissive : "#000000"} emissiveIntensity={index === 1 ? 0.16 : 0} />
          </mesh>
          <lineSegments>
            <edgesGeometry args={[new THREE.BoxGeometry(1.08, 3.44, 0.1)]} />
            <lineBasicMaterial color={index === 1 ? activeColor : "#f4f1ea"} transparent opacity={index === 1 ? 0.54 : 0.2} />
          </lineSegments>
          {Array.from({ length: 7 }, (_, row) => (
            <mesh key={row} position={[0, -1.18 + row * 0.38, 0.07]}>
              <boxGeometry args={[0.74, 0.035, 0.03]} />
              <meshBasicMaterial color={row % 2 === 0 ? activeColor : "#f4f1ea"} transparent opacity={0.72} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function OrbitNodes({ activeColor }: AmbientSceneProps) {
  const group = useRef<THREE.Group>(null);
  const elapsed = useRef(0);
  const active = useMemo(() => new THREE.Color(activeColor), [activeColor]);

  useFrame((_, delta) => {
    if (!group.current) return;
    elapsed.current += delta;
    group.current.rotation.y += delta * 0.12;
    group.current.rotation.z = Math.sin(elapsed.current * 0.42) * 0.05;
  });

  return (
    <group ref={group}>
      {Array.from({ length: 10 }, (_, index) => {
        const angle = (index / 10) * Math.PI * 2;
        const radius = 3.9 + (index % 3) * 0.38;
        const color = index % 4 === 0 ? activeColor : nodeColors[index % nodeColors.length];
        return (
          <group key={index} position={[Math.cos(angle) * radius, Math.sin(index * 1.7) * 1.65, Math.sin(angle) * radius * 0.48]}>
            <mesh rotation={[index * 0.3, index * 0.2, 0]}>
              <octahedronGeometry args={[index % 4 === 0 ? 0.24 : 0.14, 0]} />
              <meshStandardMaterial color={color} emissive={index % 4 === 0 ? active : color} emissiveIntensity={index % 4 === 0 ? 0.55 : 0.18} roughness={0.32} metalness={0.38} />
            </mesh>
            <lineSegments>
              <edgesGeometry args={[new THREE.OctahedronGeometry(index % 4 === 0 ? 0.42 : 0.26, 0)]} />
              <lineBasicMaterial color="#f4f1ea" transparent opacity={0.2} />
            </lineSegments>
          </group>
        );
      })}
    </group>
  );
}

function AmbientContent({ activeColor }: AmbientSceneProps) {
  return (
    <>
      <PerspectiveCamera makeDefault fov={38} position={[0, 1.1, 8.8]} near={0.1} far={80} />
      <ambientLight intensity={0.9} />
      <hemisphereLight args={["#ffffff", "#070707", 1.15]} />
      <directionalLight position={[4, 5, 6]} intensity={1.65} />
      <RackPlanes activeColor={activeColor} />
      <OrbitNodes activeColor={activeColor} />
      <CableArc color={activeColor} offset={-0.5} />
      <CableArc color="#f4f1ea" offset={0.15} />
      <CableArc color="#ff4d2e" offset={0.75} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.4, 0]}>
        <ringGeometry args={[2.1, 2.14, 96]} />
        <meshBasicMaterial color={activeColor} transparent opacity={0.22} depthWrite={false} />
      </mesh>
    </>
  );
}

export const DatacomAmbientScene = memo(function DatacomAmbientScene({ activeColor }: AmbientSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      aria-label="Subtle animated Datacom infrastructure model"
    >
      <Suspense fallback={null}>
        <AmbientContent activeColor={activeColor} />
      </Suspense>
    </Canvas>
  );
});
