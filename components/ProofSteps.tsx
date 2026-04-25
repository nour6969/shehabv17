'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

export function ProofSteps() {
  const { scrollYProgress } = useScroll();

  // Highlight points
  const yHighlight1 = useTransform(scrollYProgress, [0, 0.1, 0.3], [0, 1, 0]);
  const yHighlight2 = useTransform(scrollYProgress, [0.4, 0.5, 0.7], [0, 1, 0]);
  const yHighlight3 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);

  return (
    <nav className="fixed right-0 top-0 h-full w-24 border-l border-slate-800 flex flex-col items-center py-12 gap-20 z-50 pointer-events-none mix-blend-difference hidden sm:flex">
      <div className="absolute inset-y-0 right-2 w-px bg-slate-800" />
      
      {/* Progress Line Glow */}
      <motion.div 
          className="absolute right-2 top-0 w-px bg-cyan-400 z-0 origin-top"
          style={{ 
              height: '100%',
              scaleY: scrollYProgress,
              boxShadow: '0 0 10px #22d3ee'
          }}
      />

      {/* Step 1 */}
      <div className="relative flex flex-col items-end gap-1 group w-full px-2">
        <motion.span style={{ opacity: yHighlight1 }} className="text-[10px] font-mono tracking-widest text-slate-500 transition-opacity">
          01 // GIVEN
        </motion.span>
        <div className="w-8 h-[1px] bg-slate-700 relative self-end right-0">
            <motion.div 
               className="absolute inset-0 bg-cyan-400"
               style={{ scaleX: yHighlight1, transformOrigin: 'right' }} 
            />
        </div>
      </div>

      {/* Step 2 */}
      <div className="relative flex flex-col items-end gap-1 group w-full px-2">
        <motion.span style={{ opacity: yHighlight2 }} className="text-[10px] font-mono tracking-widest text-slate-500 transition-opacity">
          02 // ASSUME
        </motion.span>
        <div className="w-4 h-[1px] bg-slate-700 relative self-end right-0">
            <motion.div 
               className="absolute inset-0 bg-cyan-400"
               style={{ scaleX: yHighlight2, transformOrigin: 'right' }} 
            />
        </div>
      </div>

      {/* Step 3 */}
      <div className="relative flex flex-col items-end gap-1 group w-full px-2">
        <motion.span style={{ opacity: yHighlight3 }} className="text-[10px] font-mono tracking-widest text-slate-500 transition-opacity">
          03 // PROOF
        </motion.span>
        <div className="w-4 h-[1px] bg-slate-700 relative self-end right-0">
            <motion.div 
               className="absolute inset-0 bg-cyan-400"
               style={{ scaleX: yHighlight3, transformOrigin: 'right' }} 
            />
        </div>
      </div>
      
      <div className="mt-auto mb-8">
        <span className="text-[10px] font-mono text-cyan-500 rotate-90 inline-block translate-x-4">Q.E.D.</span>
      </div>
    </nav>
  );
}
