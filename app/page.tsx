import { MathematicalAttractor } from '@/components/MathematicalAttractor';
import { RevealSpotlight } from '@/components/RevealSpotlight';
import { ProofSteps } from '@/components/ProofSteps';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { ResourceHub } from '@/components/ResourceHub';

export default function Home() {
  return (
    <main className="relative min-h-[300vh] bg-[#020617] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-white w-full max-w-[100vw] overflow-x-hidden">
      {/* Mathematical Grid Background */}
      <div className="fixed inset-0 bg-grid-artistic opacity-30 z-0 pointer-events-none"></div>

      {/* Global Background Elements */}
      <MathematicalAttractor />
      <RevealSpotlight />
      <ProofSteps />

      {/* Pages / Sections */}
      <div className="relative z-10 w-full">
        <HeroSection />
        <AboutSection />
        <ResourceHub />
      </div>

      {/* HUD Status Elements */}
      <div className="fixed bottom-8 right-8 text-right font-mono z-50 pointer-events-none mix-blend-difference hidden sm:block">
        <div className="text-[10px] text-cyan-500/50">SYSTEM CORE: OPERATIONAL</div>
        <div className="text-[10px] text-slate-600">ENGINEERING THE FUTURE OF MATH</div>
      </div>
      
      <div className="fixed top-8 left-8 gap-8 font-mono z-50 pointer-events-none mix-blend-difference hidden sm:flex">
        <div className="flex flex-col">
          <span className="text-[8px] text-slate-600">COORD_X</span>
          <span className="text-[10px] text-cyan-400">52.0039</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[8px] text-slate-600">COORD_Y</span>
          <span className="text-[10px] text-cyan-400">19.2281</span>
        </div>
      </div>
    </main>
  );
}
