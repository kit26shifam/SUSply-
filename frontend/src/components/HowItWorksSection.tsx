import React from 'react';
import { 
  PlusCircle, 
  Search, 
  KeyRound, 
  Leaf, 
  ArrowRight, 
  ShieldCheck, 
  MapPin, 
  Sparkles 
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const HowItWorksSection: React.FC = () => {
  const { setActiveTab, setIsAddItemOpen } = useApp();

  const steps = [
    {
      num: '01',
      title: 'Snap & List in 30 Seconds',
      desc: 'Take a picture of your unused textbooks, scientific calculator, lab coat, or electronics. Our AI Assistant auto-suggests category, condition, and fair campus valuation.',
      icon: PlusCircle,
      tag: 'AI Smart Tagging'
    },
    {
      num: '02',
      title: 'Match with Campus Peers',
      desc: 'Fellow verified university students discover your listing. They submit a reuse request with a polite note and their preferred free time slot.',
      icon: Search,
      tag: 'Verified .edu Only'
    },
    {
      num: '03',
      title: 'Secure Handover at Safe Spots',
      desc: 'Meet at designated campus spots (e.g. Central Library reception or Student Activity Center). Exchange the item safely using a unique 4-digit Handover PIN.',
      icon: KeyRound,
      tag: '4-Digit PIN Security'
    },
    {
      num: '04',
      title: 'Celebrate Circular Impact',
      desc: 'The exchange instantly logs into campus sustainability statistics under UN SDG 12. Both students earn Eco-Points and celebrate money saved!',
      icon: Leaf,
      tag: 'UN SDG 12 Rewards'
    }
  ];

  return (
    <div className="min-h-screen bg-[#050805] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30">
            SIMPLE, SAFE & CIRCULAR
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white font-display">
            How SUSPLY Works
          </h1>
          <p className="text-sm sm:text-base text-[#A0A8A0]">
            From your dorm shelf to another student’s backpack in four friction-free steps.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="p-6 rounded-3xl bg-[#111A12] border border-[#39FF14]/25 hover:border-[#39FF14]/60 transition-all duration-300 flex flex-col justify-between shadow-neon-card hover:shadow-neon-card-hover group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 text-3xl font-black font-mono text-[#39FF14]/15 group-hover:text-[#39FF14]/30 transition-colors">
                  {step.num}
                </div>

                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0B110B] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14] group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#39FF14]/10 text-[#39FF14] border border-[#39FF14]/20">
                    {step.tag}
                  </span>

                  <h3 className="text-lg font-bold text-white font-display">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#A0A8A0] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 mt-4 text-[11px] text-[#39FF14] flex items-center gap-1 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Safe Campus Pickup Spot Feature Spotlight */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0B110B] border border-[#39FF14]/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-mono font-bold text-[#39FF14] uppercase tracking-wider">
              Campus Trust & Safety Architecture
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display">
              Zero Uncomfortable Meetups. <br />
              100% Verified Campus Coordinates.
            </h2>
            <p className="text-xs sm:text-sm text-[#A0A8A0] leading-relaxed">
              Unlike generic classifieds or public e-commerce sites, SUSPLY mandates that exchanges occur at monitored campus locations: university libraries, faculty reception desks, student activity centers, and maker spaces.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-white">
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111A12] border border-white/5">
                <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
                <span>Verified .edu Institutional Email</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111A12] border border-white/5">
                <KeyRound className="w-4 h-4 text-[#39FF14]" />
                <span>Contactless 4-Digit Handover Code</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111A12] border border-white/5">
                <MapPin className="w-4 h-4 text-[#39FF14]" />
                <span>Pre-Approved Campus Drop Spots</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#111A12] border border-white/5">
                <Sparkles className="w-4 h-4 text-[#39FF14]" />
                <span>Zero Hidden Fees or Platform Cuts</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-center justify-center text-center p-6 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 space-y-4">
            <span className="text-4xl">🎓</span>
            <h4 className="text-base font-bold text-white">Ready to join your campus reuse circle?</h4>
            <p className="text-xs text-[#A0A8A0]">
              Start listing what you don't need or discover free items right now.
            </p>
            <div className="flex gap-3 w-full">
              <button
                onClick={() => setIsAddItemOpen(true)}
                className="flex-1 py-2.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-xs hover:bg-[#A3FF6F]"
              >
                List Item
              </button>
              <button
                onClick={() => setActiveTab('explore')}
                className="flex-1 py-2.5 rounded-xl bg-[#050805] border border-white/20 text-white font-semibold text-xs hover:border-[#39FF14]"
              >
                Explore Items
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
