'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionTemplate } from 'motion/react';

export function RevealSpotlight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const springX = useSpring(0, { stiffness: 300, damping: 30 });
  const springY = useSpring(0, { stiffness: 300, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      springX.set(e.clientX);
      springY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [springX, springY]);

  // Generates some complex dense math background
  const renderFormulas = () => {
    const formulas = [
      "∫(e^x * cos(x))dx", "∇ × B = μ₀J + μ₀ε₀(∂E/∂t)", "E = mc²",
      "iℏ(∂Ψ/∂t) = HΨ", "P(A|B) = [P(B|A)P(A)] / P(B)", "F = G(m₁m₂)/r²",
      "∮ E·dA = Q/ε₀", "ΔxΔp ≥ ℏ/2", "d/dx(u/v) = (v·du/dx - u·dv/dx)/v²",
      "lim(n→∞) (1 + 1/n)^n = e", "∑(n=1 to ∞) 1/n² = π²/6", "e^(iπ) + 1 = 0",
      "f'(x) = lim(h→0) [f(x+h) - f(x)]/h", "∇²ϕ = 0", "A = πr²"
    ];
    
    // Create a grid of formulas
    const grid = [];
    for (let i = 0; i < 12; i++) {
        for (let j=0; j < 12; j++) {
            grid.push(<span key={`${i}-${j}`} className="whitespace-nowrap text-[10px] sm:text-xs opacity-20 font-mono tracking-widest text-cyan-400/40 p-4 sm:p-8">{formulas[(i*j) % formulas.length]}</span>)
        }
    }
    return grid;
  };

  const maskImage = useMotionTemplate`radial-gradient(circle 300px at ${springX}px ${springY}px, transparent 0%, black 100%)`;
  const background = useMotionTemplate`radial-gradient(circle 400px at ${springX}px ${springY}px, rgba(34, 211, 238, 0.03) 0%, transparent 80%)`;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
      {/* Background layer populated with math formulas */}
      <div className="absolute inset-0 flex flex-wrap content-start opacity-40 mix-blend-screen w-[200vw] h-[200vh] -translate-x-[25%] -translate-y-[25%] rotate-12">
        {renderFormulas()}
      </div>

      {/* Specific Formula Display overlay from design */}
      <div className="absolute top-[22%] left-[32%] font-mono text-[10px] text-cyan-400 opacity-40 hidden md:block">
        lim(x→∞) (1 + 1/x)^x = e<br/>
        d/dx sin(x) = cos(x)<br/>
        ∫ e^x dx = e^x + C
      </div>

      {/* Spotlight Mask covering the formulas */}
      <motion.div
        className="absolute inset-0 bg-[#020617]"
        style={{
          WebkitMaskImage: maskImage,
          maskImage: maskImage,
        }}
      />
      
      {/* Spotlight blur effect from design */}
      <motion.div
         className="absolute top-[20%] left-[30%] w-64 h-64 rounded-full blur-3xl bg-cyan-500/10 hidden md:block"
         style={{
            x: useMotionTemplate`calc(${springX}px - 128px - 30vw)`,
            y: useMotionTemplate`calc(${springY}px - 128px - 20vh)`
         }}
      />

      {/* Spotlight glow layer */}
      <motion.div 
        className="absolute inset-0 pointer-events-none mix-blend-screen"
        style={{
            background: background,
        }}
      />
    </div>
  );
}
