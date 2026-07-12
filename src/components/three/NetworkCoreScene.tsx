"use client";

import { Billboard, ContactShadows, PerspectiveCamera, useGLTF } from "@react-three/drei";
import { Canvas, ThreeEvent, useFrame } from "@react-three/fiber";
import { memo, Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type CoreFocus = "core" | "fiber" | "copper" | "power";

type ModelProps = {
  src: string;
  size: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  speed?: number;
  active?: boolean;
};

const ASSET_ROOT = "/assets/3d-assets/optimized";

function Model({ src, size, position, rotation = [0, 0, 0], speed = 0, active = false }: ModelProps) {
  const group = useRef<THREE.Group>(null);
  const targetScale = useMemo(() => new THREE.Vector3(), []);
  const { scene } = useGLTF(src, false, false);
  const model = useMemo(() => scene.clone(true), [scene]);
  const normalizedScale = size / 2;

  useLayoutEffect(() => {
    model.traverse((child) => {
      if (!(child instanceof THREE.Mesh)) return;
      child.castShadow = true;
      child.receiveShadow = true;
    });
  }, [model]);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * speed;
    targetScale.setScalar(active ? 1.06 : 1);
    group.current.scale.lerp(targetScale, 1 - Math.exp(-delta * 5));
  });

  return (
    <group ref={group} position={position} rotation={rotation}>
      <primitive object={model} scale={normalizedScale} />
    </group>
  );
}

function DataStream({ offset, color }: { offset: number; color: string }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.5, -1.3 + offset, -0.4),
      new THREE.Vector3(-2.1, 1 + offset * 0.2, 0.7),
      new THREE.Vector3(0.2, -0.1 - offset * 0.15, 1.1),
      new THREE.Vector3(4.2, 1 - offset * 0.25, -0.1)
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.028, 8, false);
  }, [offset]);
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uColor: { value: new THREE.Color(color) }, uOffset: { value: offset } }),
    [color, offset]
  );

  useFrame((_, delta) => {
    if (material.current) material.current.uniforms.uTime.value += delta;
  });

  return (
    <mesh geometry={geometry}>
      <shaderMaterial
        ref={material}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={uniforms}
        vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }"
        fragmentShader="varying vec2 vUv; uniform float uTime; uniform vec3 uColor; uniform float uOffset; void main(){ float trail=1.0-smoothstep(.0,.15,abs(fract(vUv.x-uTime*.18-uOffset*.13)-.5)); float body=.12+trail*.88; gl_FragColor=vec4(uColor*body,body*.76); }"
      />
    </mesh>
  );
}

function Hotspot({ position, color, active, onSelect }: { position: [number, number, number]; color: string; active: boolean; onSelect: () => void }) {
  const pulse = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!pulse.current) return;
    elapsed.current += delta;
    const scale = 1 + Math.sin(elapsed.current * 3.2) * 0.12 + (active ? 0.24 : 0);
    pulse.current.scale.setScalar(scale);
  });

  const select = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect();
  };

  return (
    <Billboard position={position} follow>
      <group
        ref={pulse}
        onClick={select}
        onPointerEnter={() => (document.body.style.cursor = "pointer")}
        onPointerLeave={() => (document.body.style.cursor = "default")}
      >
        <mesh>
          <circleGeometry args={[0.115, 32]} />
          <meshBasicMaterial color={color} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -0.01]}>
          <ringGeometry args={[0.145, 0.18, 32]} />
          <meshBasicMaterial color="#061017" transparent opacity={0.52} />
        </mesh>
      </group>
    </Billboard>
  );
}

const focusRotation: Record<CoreFocus, number> = {
  core: -0.36,
  fiber: 0.36,
  copper: -0.78,
  power: 0.72
};

function Scene({ focus, onFocus }: { focus: CoreFocus; onFocus?: (focus: CoreFocus) => void }) {
  const origin = useRef<THREE.Group>(null);
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    if (!origin.current) return;
    elapsed.current += delta;
    origin.current.rotation.y = THREE.MathUtils.damp(origin.current.rotation.y, focusRotation[focus], 4, delta);
    origin.current.rotation.x = 0.06 + Math.sin(elapsed.current * 0.55) * 0.025;
    origin.current.position.y = Math.sin(elapsed.current * 0.7) * 0.09;
  });

  return (
    <>
      <PerspectiveCamera makeDefault fov={50} position={[0, 0.55, 10.8]} near={0.1} far={60} />
      <ambientLight intensity={1.75} />
      <hemisphereLight args={["#dffcff", "#7e9ba0", 1.75]} />
      <directionalLight position={[5, 8, 7]} intensity={3.2} color="#ffffff" castShadow />
      <pointLight position={[-5, 1, 4]} intensity={12} color="#27dfff" distance={12} />
      <pointLight position={[4, -3, 3]} intensity={6} color="#d7192a" distance={8} />

      <group ref={origin} rotation={[0.06, focusRotation.core, -0.035]}>
        <Model src={`${ASSET_ROOT}/fiber-network-cloud.glb`} size={5.4} position={[0, 0.05, -1.6]} rotation={[0.15, 0, 0]} speed={0.025} active={focus === "fiber"} />
        <Model src={`${ASSET_ROOT}/status-ring.glb`} size={4.85} position={[0, 0.12, 0]} rotation={[0, 0.12, 0.06]} speed={-0.055} active={focus === "core"} />
        <Model src={`${ASSET_ROOT}/network-core.glb`} size={3.75} position={[0, -0.12, 0.65]} rotation={[0, -0.18, 0]} speed={0.02} active={focus === "core"} />

        <Hotspot position={[-1.28, 1.36, 1.7]} color="#d7192a" active={focus === "fiber"} onSelect={() => onFocus?.("fiber")} />
        <Hotspot position={[-1.62, -0.72, 1.58]} color="#a9ff68" active={focus === "copper"} onSelect={() => onFocus?.("copper")} />
        <Hotspot position={[1.28, 0.46, 1.72]} color="#27a8ff" active={focus === "power"} onSelect={() => onFocus?.("power")} />
      </group>

      <DataStream offset={-0.7} color="#42fcff" />
      <DataStream offset={0.82} color="#d7192a" />
      <ContactShadows opacity={0.32} scale={8} blur={2.6} far={7} position={[0, -2.48, 0]} color="#183a40" />
    </>
  );
}

export const NetworkCoreScene = memo(function NetworkCoreScene({
  focus,
  onFocus
}: {
  focus: CoreFocus;
  onFocus?: (focus: CoreFocus) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      shadows
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.setClearColor("#000000", 0)}
      style={{ background: "transparent" }}
      aria-label="Interactive Datacom network core. Select the colored nodes to explore fiber, copper, and power."
    >
      <Suspense fallback={null}>
        <Scene focus={focus} onFocus={onFocus} />
      </Suspense>
    </Canvas>
  );
});

useGLTF.preload(`${ASSET_ROOT}/network-core.glb`, false, false);
useGLTF.preload(`${ASSET_ROOT}/fiber-network-cloud.glb`, false, false);
useGLTF.preload(`${ASSET_ROOT}/status-ring.glb`, false, false);
