"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { Equipment } from "./Equipment";
import { Lighting } from "./Lighting";

function Rig() {
  const group = useRef<THREE.Group>(null);
  const hero = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const { width } = useThree((s) => s.viewport);
  const wide = width > 6;
  // desktop: object sits right of the headline; mobile: above it, smaller
  const base: [number, number, number] = wide ? [width * 0.24, 0.6, 0] : [0, 1.55, 0];
  const scale = wide ? 1 : 0.62;

  useFrame((state, dt) => {
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
    const { x, y } = state.pointer;
    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.35, 3, dt);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.2, 3, dt);
      group.current.position.y = THREE.MathUtils.damp(group.current.position.y, base[1] + scroll * 1.6, 4, dt);
    }
    if (hero.current) {
      hero.current.rotation.y += dt * 0.45;
      hero.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.6) * 0.25 + scroll * 1.2;
    }
    if (ring.current) {
      ring.current.rotation.z += dt * 0.2;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.02;
      ring.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group} position={base} scale={scale}>
      <group ref={hero} position={[0, 0.1, 0]}>
        <Equipment kind="dumbbell" scale={2.6} />
      </group>

      <mesh ref={ring} position={[0, 0.1, -1.6]}>
        <torusGeometry args={[2.2, 0.025, 16, 160]} />
        <meshBasicMaterial color="#ff1f3d" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.1, -1.7]}>
        <torusGeometry args={[2.6, 0.006, 8, 160]} />
        <meshBasicMaterial color="#ff5a70" toneMapped={false} transparent opacity={0.5} />
      </mesh>

      <Float speed={1.6} rotationIntensity={1.2} floatIntensity={1.4}>
        <Equipment kind="kettlebell" position={[-2.9, -1.2, -0.6]} scale={0.9} rotation={[0.2, 0.6, 0.1]} />
      </Float>
      <Float speed={1.2} rotationIntensity={1.5} floatIntensity={1.2}>
        <Equipment kind="glove" position={[2.3, 1.3, -0.8]} scale={0.9} rotation={[0.4, -0.8, 0.3]} />
      </Float>
      <Float speed={2} rotationIntensity={2} floatIntensity={1}>
        <Equipment kind="dumbbell" position={[2.4, -1.6, 0.4]} scale={0.8} rotation={[0.5, 0.3, 0.9]} />
      </Float>
      <Float speed={1.4} rotationIntensity={1.8} floatIntensity={1.3}>
        <Equipment kind="kettlebell" position={[-2.3, 1.5, -1.2]} scale={0.6} rotation={[-0.3, 0.2, -0.4]} />
      </Float>

      <Sparkles count={120} scale={[10, 6, 4]} size={2.2} speed={0.35} color="#ff3355" opacity={0.7} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ scene }) => {
        scene.fog = new THREE.Fog("#050506", 6, 14);
      }}
    >
      <Lighting />
      <Rig />
    </Canvas>
  );
}
