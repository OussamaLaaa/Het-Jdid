"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Environment } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function AnimatedSphere() {
  const mesh = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.35;
    mesh.current.rotation.x += delta * 0.18;
  });

  return (
    <Float speed={2.2} rotationIntensity={0.8} floatIntensity={0.9}>
      <Sphere ref={mesh} args={[1.15, 128, 128]}>
        <MeshDistortMaterial
          color="#3ddc84"
          roughness={0.1}
          metalness={0.45}
          distort={0.35}
          speed={1.8}
        />
      </Sphere>
    </Float>
  );
}

export function HeroScene() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#07122a]/70 shadow-[0_25px_70px_rgba(0,0,0,0.45)] sm:h-[420px]">
      <Canvas camera={{ position: [0, 0, 3.3], fov: 50 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[2, 2, 2]} intensity={1.2} />
        <AnimatedSphere />
        <Environment preset="sunset" />
      </Canvas>
    </div>
  );
}
