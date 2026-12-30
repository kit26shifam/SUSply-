import React from 'react';
import { Leaf, Globe, RotateCcw, Cpu, Heart, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setActiveTab, setIsArchitectureModalOpen, resetAllData } = useApp();

  return (
    <footer className="w-full bg-[#050805] border-t border-[#39FF14]/15 py-12 text-xs text-[#A0A8A0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#111A12] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14]">
                <Leaf className="w-4 h-4" />
              </div>
              <span className="text-xl font-black tracking-widest text-white font-display">
                SUS<span className="text-[#39FF14]">PLY</span>
              </span>
            </div>

            <p className="text-sm font-semibold text-white">
              "Don't Waste It. Pass It On."
            </p>

            <p className="text-xs text-[#A0A8A0] max-w-sm leading-relaxed">
              Intelligent campus sustainability ecosystem that connects students who have unused academic and personal items with students who need them.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111A12] border border-[#39FF14]/25 text-[11px] text-[#39FF14]">
              <Globe className="w-3.5 h-3.5" />
              <span>Aligned with UN Sustainable Development Goal 12</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 space-y-2">
            <span className="font-mono text-white font-bold uppercase tracking-wider block">Platform Navigation</span>
            <ul className="space-y-1.5">
              <li>
                <button onClick={() => { setActiveTab('landing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Home Landing
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Explore Campus Items
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('dashboard'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  Student Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('how-it-works'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  How Handover PIN Works
                </button>
              </li>
              <li>
                <button onClick={() => { setActiveTab('sustainability'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                  SDG 12 Impact Calculator
                </button>
              </li>
            </ul>
          </div>

          {/* Engineering & Standards */}
          <div className="md:col-span-4 space-y-2">
            <span className="font-mono text-white font-bold uppercase tracking-wider block">Technical Standards</span>
            <p className="text-[11px] text-[#A0A8A0] leading-relaxed">
              Designed with React, TypeScript, Tailwind CSS, and structured for FastAPI and PostgreSQL persistence. All impact indicators adhere strictly to transparent sample metrics modeling.
            </p>
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                onClick={() => setIsArchitectureModalOpen(true)}
                className="px-3 py-1.5 rounded-lg bg-[#111A12] border border-[#39FF14]/30 text-white hover:text-[#39FF14] text-xs flex items-center gap-1.5"
              >
                <Cpu className="w-3.5 h-3.5 text-[#39FF14]" />
                <span>Architecture Specs</span>
              </button>
              <button
                onClick={resetAllData}
                className="px-3 py-1.5 rounded-lg bg-[#111A12] border border-amber-500/30 text-amber-300 hover:text-white text-xs flex items-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Demo State</span>
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
          <div>
            © 2026 SUSPLY Ecosystem. Built for campus sustainability, zero landfill waste & student affordability.
          </div>
          <div className="flex items-center gap-1 text-[#A0A8A0]">
            <span>Developed with</span>
            <Heart className="w-3.5 h-3.5 text-[#39FF14] fill-current" />
            <span>for Next-Gen Campuses</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
