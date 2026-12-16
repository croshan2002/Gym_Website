"use client";

import { Environment, Lightformer } from "@react-three/drei";

/** Studio lighting with red neon accents. Uses Lightformers so no HDR file is fetched. */
export function Lighting({ intensity = 1 }: { intensity?: number }) {
  return (
    <>
      <ambientLight intensity={0.25 * intensity} color="#ff8090" />
      <spotLight position={[4, 6, 5]} angle={0.5} penumbra={0.8} intensity={90 * intensity} color="#fff1ee" castShadow />
      <spotLight position={[-5, 3, -3]} angle={0.6} penumbra={0.6} intensity={80 * intensity} color="#ff1f3d" />
      <pointLight position={[3, -1, 2]} intensity={6 * intensity} color="#ff3355" />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2} color="#ffffff" position={[0, 5, -5]} scale={[10, 2, 1]} />
        <Lightformer form="rect" intensity={4} color="#ff1f3d" position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[8, 0.6, 1]} />
        <Lightformer form="rect" intensity={4} color="#ff1f3d" position={[5, 1, 0]} rotation-y={-Math.PI / 2} scale={[8, 0.6, 1]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 2, 6]} scale={3} />
      </Environment>
    </>
  );
}
