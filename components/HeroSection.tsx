'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Small parallax 3D floating object constraint to mouse
function FloatingWireframes() {
  const meshRef1 = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    // Use pointer data seamlessly handled by fiber
    const { pointer } = state;
    
    if (meshRef1.current) {
        meshRef1.current.rotation.x = t * 0.1 + pointer.y * 0.5;
        meshRef1.current.rotation.y = t * 0.2 + pointer.x * 0.5;
        meshRef1.current.position.x = THREE.MathUtils.lerp(meshRef1.current.position.x, pointer.x * 5 - 3, 0.05);
        meshRef1.current.position.y = THREE.MathUtils.lerp(meshRef1.current.position.y, pointer.y * 5 + 2, 0.05);
    }
  });

  return (
    <group position={[4, 2, 0]}>
      <mesh ref={meshRef1}>
        <octahedronGeometry args={[2, 0]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative w-full h-[100svh] flex flex-col justify-center overflow-hidden z-10 px-4 sm:px-20 perspective-1000">
      {/* 3D Foreground Elements */}
      <div className="absolute inset-0 -z-0 pointer-events-none">
         <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
            <FloatingWireframes />
         </Canvas>
      </div>

      <motion.div 
         style={{ y: y1, opacity }}
         className="relative flex flex-col items-start select-none w-full max-w-4xl pt-16 sm:pt-0"
      >
        <div className="mb-2 flex flex-wrap items-center gap-2 sm:gap-4">
          <span className="text-[10px] sm:text-xs font-mono text-amber-500 bg-amber-500/10 px-2 py-0.5 border border-amber-500/30 uppercase tracking-widest">Verified Educator</span>
          <div className="h-px w-12 sm:w-24 bg-slate-800"></div>
          <span className="text-[8px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-[0.3em]">Uplink Stable</span>
        </div>

        {/* Massive masked text matching design precisely */}
        <h1 className="text-[18vw] sm:text-[120px] font-bold leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-400 to-slate-700 w-full mt-2 sm:mt-0">
          SHEHAB<br/>ELEBADY
        </h1>

        <div className="mt-4 sm:mt-6 flex flex-wrap items-baseline gap-4 sm:gap-6">
          <p className="text-base sm:text-2xl font-mono text-cyan-400 font-light tracking-[0.2em] uppercase">
            The Math Star
          </p>
          <div className="flex gap-1 hidden sm:flex">
            <span className="w-1 h-1 bg-cyan-500"></span>
            <span className="w-1 h-1 bg-cyan-500/50"></span>
            <span className="w-1 h-1 bg-cyan-500/20"></span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
