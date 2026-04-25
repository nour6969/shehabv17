'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Network, Orbit, BringToFront, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export function AboutSection() {
  return (
    <section className="relative w-full z-10 text-slate-100 flex flex-col pt-24 sm:pt-32 pb-40 sm:pb-64 px-4 sm:px-8 max-w-7xl mx-auto space-y-32 sm:space-y-64 md:space-y-96">
      
      {/* STEP 1: [GIVEN] */}
      <div className="min-h-[70vh] md:min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 w-full">
         <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8 }}
            className="flex-1 w-full relative"
         >
            {/* Geometric bounding box with Holographic Profile Image */}
            <div className="aspect-[4/5] w-full max-w-sm mx-auto border border-slate-800 bg-[#020617] relative overflow-hidden group">
                <div className="absolute inset-0 bg-grid-artistic opacity-20 mask-radial-gradient z-0" />
                <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-slate-500 z-30 mix-blend-difference">[GIVEN] Subject_Entity</div>
                
                {/* Profile Image with Holographic filters */}
                <div className="absolute inset-0 z-10 opacity-70 group-hover:opacity-100 transition-all duration-700 mix-blend-luminosity grayscale contrast-[1.2] brightness-90">
                   <Image 
                      src="/profile.jpg"
                      alt="Eng. Shehab"
                      fill
                      className="object-cover object-top"
                      referrerPolicy="no-referrer"
                   />
                </div>
                
                {/* Overlays for Holographic effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-cyan-500/10 z-20 pointer-events-none" />
                <div className="absolute inset-0 bg-cyan-950/30 mix-blend-color z-20 pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-8 text-center flex flex-col gap-2 z-30 bg-gradient-to-t from-[#020617] via-[#020617]/90 to-transparent pt-24 pointer-events-none">
                   <div className="font-mono text-[10px] tracking-widest text-cyan-400">DATA_NODE_MAPPED</div>
                   <div className="font-display text-4xl font-bold tracking-tight text-white drop-shadow-lg">ENG. SHEHAB</div>
                </div>
                
                {/* Scanning line */}
                <motion.div 
                   animate={{ top: ['0%', '100%', '0%'] }}
                   transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                   className="absolute left-0 right-0 h-[2px] bg-cyan-400/50 shadow-[0_0_15px_#22d3ee] z-30 pointer-events-none" 
                />
            </div>
         </motion.div>
         
         <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 font-sans space-y-6"
         >
            <h2 className="text-2xl sm:text-3xl font-display uppercase tracking-tight text-white border-b border-white/10 pb-4">
              01 // The Core Mission
            </h2>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg font-light">
              Transforming raw complexity into elegant, structured understanding. 
              Specializing in <strong className="text-cyan-400 font-normal">Calculus and Advanced Physics</strong> for the Thanaweya Amma echelon.
            </p>
         </motion.div>
      </div>

      {/* STEP 2: [HYPOTHESIS] */}
      <div className="flex flex-col gap-12 sm:gap-16 items-center justify-center relative w-full pt-16 sm:pt-0">
         <h2 className="text-xs sm:text-sm font-mono text-amber-500 tracking-[0.2em] uppercase text-center w-full">
            02 // Approach Variables
         </h2>
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
            {/* Panel 1 */}
            <motion.div 
               initial={{ opacity: 0, x: -100 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-20%" }}
               className="border border-white/5 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-md"
            >
               <Orbit className="w-8 h-8 text-cyan-400 mb-6" strokeWidth={1} />
               <h3 className="text-xl sm:text-2xl font-display mb-4 text-white">Logic & Precision</h3>
               <p className="text-slate-400 text-sm sm:text-base">
                  Mathematics is not memorization; it is the universal language of reality. 
                  My methodology is engineered to build unshakeable deductive reasoning.
               </p>
            </motion.div>
            
            {/* Panel 2 */}
            <motion.div 
               initial={{ opacity: 0, x: 100 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-20%" }}
               className="border border-white/5 bg-slate-900/50 p-6 sm:p-8 backdrop-blur-md"
            >
               <BringToFront className="w-8 h-8 text-amber-400 mb-6" strokeWidth={1} />
               <h3 className="text-xl sm:text-2xl font-display mb-4 text-white">Star-Level Teaching</h3>
               <p className="text-slate-400 text-sm sm:text-base">
                  Every concept is modeled visually and mentally to bridge the gap between 
                  pure abstraction and application. You become the master of the framework.
               </p>
            </motion.div>
         </div>
      </div>

      {/* STEP 3: [PROOF] */}
      <div className="min-h-[70vh] md:min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 w-full pt-16 sm:pt-0">
         <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            className="flex-1 w-full space-y-8"
         >
            <h2 className="text-2xl sm:text-3xl font-display uppercase tracking-tight text-white">
              03 // The Output
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-md">
              Demonstrable success parameters across advanced mathematical and physical frameworks.
            </p>
            
            <div className="flex flex-col sm:flex-row flex-wrap gap-8 sm:gap-12 mt-12">
                <MetricBar label="Success Rate" percentage={98.4} />
                <MetricBar label="Model Solves" percentage={100} displayValue="14,200+" />
            </div>
         </motion.div>
         
         <div className="flex-1 hidden md:flex items-center justify-center w-full">
            {/* Aesthetic geometric representation of 'The Proof' */}
             <motion.div
               animate={{ rotate: 360 }}
               transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
               className="w-full max-w-[24rem] aspect-square border border-cyan-500/20 rounded-full flex flex-col items-center justify-center relative"
             >
                <div className="absolute inset-4 border border-amber-500/20 rounded-full border-dashed" />
                <div className="absolute inset-12 border border-slate-700/50 rounded-full" />
                <div className="w-1/2 h-px bg-cyan-400 absolute left-1/2 origin-left rotate-45 transform" />
                <div className="w-1/2 h-px bg-amber-400 absolute left-1/2 origin-left -rotate-12 transform" />
                <CheckCircle2 className="w-16 h-16 text-cyan-400" strokeWidth={1} />
             </motion.div>
         </div>
      </div>
    </section>
  );
}

function MetricBar({ label, percentage, displayValue }: { label: string, percentage: number, displayValue?: string }) {
    return (
        <div className="space-y-1">
            <div className="text-[10px] font-mono text-slate-500 uppercase tracking-tighter">{label}</div>
            <div className="text-2xl font-light text-amber-500 flex items-baseline gap-1">
               {displayValue ? <span className="text-white font-mono">{displayValue}</span> : percentage}
               {!displayValue && <span className="text-xs">%</span>}
            </div>
            <div className="h-1 w-full max-w-[200px] bg-slate-800 relative overflow-hidden mt-2">
                <motion.div 
                   initial={{ scaleX: 0 }}
                   whileInView={{ scaleX: percentage / 100 }}
                   viewport={{ once: true }}
                   transition={{ duration: 1.5, ease: "circOut" }}
                   className="absolute inset-0 bg-amber-500 origin-left"
                />
            </div>
        </div>
    );
}

// Ensure the parent passes correct props
// I will just provide the full file edit below due to overlapping edits.
