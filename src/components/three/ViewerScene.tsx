"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Equipment, type EquipmentKind } from "./Equipment";
import { Lighting } from "./Lighting";

const placement: Record<EquipmentKind, { scale: number; position: [number, number, number]; rotation?: [number, number, number] }> = {
  dumbbell: { scale: 2.6, position: [0, 0.2, 0], rotation: [0.2, 0.4, 0.15] },
  barbell: { scale: 1.12, position: [0, 0.2, 0], rotation: [0.15, 0.5, 0] },
  kettlebell: { scale: 2.2, position: [0, -0.8, 0] },
  bag: { scale: 1.05, position: [0, 2.1, 0] },
  glove: { scale: 2.1, position: [0, 0.3, 0], rotation: [-0.2, 0.6, 0.3] },
};

export default function ViewerScene({ kind }: { kind: EquipmentKind }) {
  const p = placement[kind];
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.6, 5.5], fov: 40 }} gl={{ toneMapping: THREE.ACESFilmicToneMapping }}>
      <Lighting intensity={1.1} />
      <Float key={kind} speed={1.2} rotationIntensity={0.25} floatIntensity={0.5}>
        <Equipment kind={kind} scale={p.scale} position={p.position} rotation={p.rotation} />
      </Float>
      <ContactShadows position={[0, -1.25, 0]} opacity={0.7} scale={8} blur={2.4} far={3} color="#ff1f3d" />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.6} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.8} />
    </Canvas>
  );
}
