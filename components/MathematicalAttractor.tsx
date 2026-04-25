'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScroll } from 'motion/react';

function AttractorParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const { scrollYProgress } = useScroll();

  // Generate Lorenz Attractor points
  const [positions, colors] = useMemo(() => {
    const numPoints = 25000;
    const positions = new Float32Array(numPoints * 3);
    const colors = new Float32Array(numPoints * 3);
    
    let x = 0.1, y = 0, z = 0;
    const a = 10, b = 28, c = 8 / 3;
    const dt = 0.005;

    const color1 = new THREE.Color('#22d3ee'); // cyan
    const color2 = new THREE.Color('#f59e0b'); // amber

    for (let i = 0; i < numPoints; i++) {
      const dx = a * (y - x) * dt;
      const dy = (x * (b - z) - y) * dt;
      const dz = (x * y - c * z) * dt;

      x += dx;
      y += dy;
      z += dz;

      // Scale down and center
      positions[i * 3] = x * 0.5;
      positions[i * 3 + 1] = y * 0.5 - 10;
      positions[i * 3 + 2] = z * 0.5 - 15;

      // Color interpolation based on z depth/position
      const mixRatio = Math.sin(i * 0.001) * 0.5 + 0.5;
      const mixedColor = color1.clone().lerp(color2, mixRatio);
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    const scroll = scrollYProgress.get();
    
    // Slow continuous rotation + scroll-based rotation
    pointsRef.current.rotation.y = t * 0.05 + scroll * Math.PI * 2;
    pointsRef.current.rotation.x = scroll * Math.PI;
    pointsRef.current.rotation.z = t * 0.02;
    
    // Slight breathing effect
    const scale = 1 + Math.sin(t * 0.5) * 0.05;
    pointsRef.current.scale.set(scale, scale, scale);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
          count={colors.length / 3}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.6}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

export function MathematicalAttractor() {
  return (
    <div className="fixed inset-0 z-[-1] bg-slate-950 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
        <fog attach="fog" args={['#020617', 15, 60]} />
        <AttractorParticles />
      </Canvas>
    </div>
  );
}
