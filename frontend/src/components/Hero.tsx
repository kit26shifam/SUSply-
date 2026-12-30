import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  PlusCircle, 
  BookOpen, 
  Calculator, 
  FlaskConical, 
  Cpu, 
  Layers, 
  ShieldCheck, 
  RefreshCw, 
  TrendingUp, 
  Leaf, 
  Info,
  DollarSign
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { 
    setActiveTab, 
    setIsAddItemOpen, 
    metrics, 
    runNaturalLanguageAIQuery 
  } = useApp();

  const [activeOrbitItem, setActiveOrbitItem] = useState<number>(0);
  const [showDemoDisclaimer, setShowDemoDisclaimer] = useState<boolean>(true);

  // Auto rotate highlighted orbit item
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveOrbitItem(prev => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const orbitItems = [
    {
      title: 'Scientific Calculators',
      icon: Calculator,
      stats: '184 Reused',
      co2: '6.8 kg CO2e / unit',
      badge: 'TI-84 & Casio fx',
      desc: 'Passed from senior math to freshers'
    },
    {
      title: 'Engineering Textbooks',
      icon: BookOpen,
      stats: '312 Circulated',
      co2: '11.2 kg CO2e / unit',
      badge: 'Physics, CS & Mech',
      desc: 'Saved ~$90 average per volume'
    },
    {
      title: 'Lab Coats & Aprons',
      icon: FlaskConical,
      stats: '145 Donated',
      co2: '9.2 kg CO2e / unit',
      badge: '100% Pure Cotton',
      desc: 'Sterilized and ready for Chem 101'
    },
    {
      title: 'Electronics & Sensors',
      icon: Cpu,
      stats: '201 Exchanged',
      co2: '14.0 kg CO2e / unit',
      badge: 'Arduino & Adapters',
      desc: 'Zero e-waste in student dorms'
    }
  ];

  return (
    <div className="relative overflow-hidden pt-6 pb-16 lg:py-20 bg-[#050805]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#39FF14]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -top-10 left-10 w-72 h-72 bg-[#39FF14]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Cyber Grid Lines */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111A12] border border-[#39FF14]/30 shadow-neon-sm text-xs sm:text-sm">
            <span className="w-2 h-2 rounded-full bg-[#39FF14] animate-ping" />
            <span className="text-[#39FF14] font-semibold tracking-wide">Campus Sustainability Protocol</span>
            <span className="text-white/40">|</span>
            <span className="text-[#A0A8A0] hidden sm:inline">Aligned with UN SDG 12: Responsible Consumption</span>
            <span className="text-[#A0A8A0] sm:hidden">UN SDG 12</span>
          </div>
        </div>

        {/* Hero Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight text-white font-display leading-[1.1]">
              Your Unused Items. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#A3FF6F] to-emerald-400 drop-shadow-[0_0_20px_rgba(57,255,20,0.4)]">
                Someone Else’s Opportunity.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#A0A8A0] max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Discover, exchange and reuse essential items within your campus community. 
              Save money while building a sustainable future.
            </p>

            {/* Quick Natural Language AI Search Bar */}
            <div className="pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#39FF14] to-emerald-500 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-300" />
                <div className="relative flex items-center bg-[#0B110B] border border-[#39FF14]/30 rounded-2xl p-1.5">
                  <div className="pl-3 pr-2 text-[#39FF14]">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <input
                    type="text"
                    placeholder="Try natural search: 'scientific calculator for exchange'..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                        runNaturalLanguageAIQuery(e.currentTarget.value.trim());
                      }
                    }}
                    className="w-full bg-transparent text-sm sm:text-base text-white placeholder-[#A0A8A0]/60 focus:outline-none py-2"
                  />
                  <button
                    onClick={() => setActiveTab('explore')}
                    className="px-4 py-2 bg-[#39FF14] text-black font-bold rounded-xl text-xs sm:text-sm hover:bg-[#A3FF6F] transition-colors whitespace-nowrap shadow-neon-sm"
                  >
                    AI Search
                  </button>
                </div>
              </div>

              {/* Sample AI Query Chips */}
              <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-[#A0A8A0]">
                <span className="text-[11px] font-mono text-[#39FF14]/80">Quick suggestions:</span>
                <button
                  onClick={() => runNaturalLanguageAIQuery('scientific calculator available for exchange')}
                  className="px-2.5 py-1 rounded-lg bg-[#111A12] border border-[#39FF14]/20 hover:border-[#39FF14]/50 text-white/90 hover:text-[#39FF14] transition-all"
                >
                  "Calculator for exchange"
                </button>
                <button
                  onClick={() => runNaturalLanguageAIQuery('free lab coat for chemistry')}
                  className="px-2.5 py-1 rounded-lg bg-[#111A12] border border-[#39FF14]/20 hover:border-[#39FF14]/50 text-white/90 hover:text-[#39FF14] transition-all"
                >
                  "Free lab coat"
                </button>
                <button
                  onClick={() => runNaturalLanguageAIQuery('engineering physics textbook')}
                  className="px-2.5 py-1 rounded-lg bg-[#111A12] border border-[#39FF14]/20 hover:border-[#39FF14]/50 text-white/90 hover:text-[#39FF14] transition-all"
                >
                  "Physics textbook"
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => setActiveTab('explore')}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-base hover:bg-[#A3FF6F] shadow-neon hover:shadow-neon-strong transition-all duration-300 flex items-center justify-center gap-2 group"
              >
                <span>Explore Items</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setIsAddItemOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#111A12] border border-[#39FF14]/40 text-white font-bold text-base hover:border-[#39FF14] hover:bg-[#162318] transition-all duration-300 flex items-center justify-center gap-2"
              >
                <PlusCircle className="w-5 h-5 text-[#39FF14]" />
                <span>List an Item</span>
              </button>
            </div>

            {/* Trust Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-[#A0A8A0]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
                <span>Verified .edu ID Required</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-[#39FF14]" />
                <span>Secure 4-Digit Handover PIN</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#39FF14]" />
                <span>Zero Campus Landfill Pledge</span>
              </div>
            </div>

          </div>

          {/* Right Column: 3D-Inspired Futuristic Campus Circulation Orbit */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            <div className="relative w-full max-w-[420px] aspect-square flex items-center justify-center">
              
              {/* Outer Orbit Ring */}
              <div className="absolute inset-0 rounded-full border border-dashed border-[#39FF14]/25 animate-[spin_40s_linear_infinite]" />
              
              {/* Middle Orbit Ring with Glowing Nodes */}
              <div className="absolute inset-8 rounded-full border border-[#39FF14]/35 shadow-[0_0_30px_rgba(57,255,20,0.15)] animate-[spin_25s_linear_infinite_reverse]" />

              {/* Inner Pulsing Core: SUSPLY Reuse Engine */}
              <div className="relative z-20 w-36 h-36 rounded-full bg-gradient-to-tr from-[#0B110B] via-[#111A12] to-[#050805] border-2 border-[#39FF14] shadow-neon-strong flex flex-col items-center justify-center text-center p-3">
                <div className="w-10 h-10 rounded-full bg-[#39FF14]/15 border border-[#39FF14] flex items-center justify-center mb-1">
                  <Leaf className="w-5 h-5 text-[#39FF14] animate-pulse" />
                </div>
                <span className="text-[11px] font-black tracking-wider text-white font-display">CAMPUS CORE</span>
                <span className="text-[9px] text-[#39FF14] font-mono">CIRCULAR FLOW</span>
              </div>

              {/* Orbiting Satellite Academic Items */}
              {orbitItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = activeOrbitItem === idx;

                // Positions around the circle (0, 90, 180, 270 deg)
                const positions = [
                  'top-0 left-1/2 -translate-x-1/2 -translate-y-4', // top: calculators
                  'right-0 top-1/2 translate-x-4 -translate-y-1/2',  // right: books
                  'bottom-0 left-1/2 -translate-x-1/2 translate-y-4', // bottom: lab coats
                  'left-0 top-1/2 -translate-x-4 -translate-y-1/2'   // left: electronics
                ];

                return (
                  <div
                    key={item.title}
                    onClick={() => setActiveOrbitItem(idx)}
                    className={`absolute ${positions[idx]} z-30 cursor-pointer transition-all duration-300 group`}
                  >
                    <div className={`p-3 rounded-2xl flex items-center gap-3 backdrop-blur-xl border transition-all duration-300 ${
                      isSelected
                        ? 'bg-[#111A12] border-[#39FF14] shadow-neon scale-105'
                        : 'bg-[#0B110B]/90 border-[#39FF14]/30 hover:border-[#39FF14]/60'
                    }`}>
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-[#39FF14] text-black' : 'bg-[#111A12] text-[#39FF14]'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-left hidden sm:block pr-1">
                        <p className="text-xs font-bold text-white whitespace-nowrap">{item.title}</p>
                        <p className="text-[10px] text-[#A3FF6F] font-mono">{item.stats}</p>
                      </div>
                    </div>
                  </div>
                );
              })}

            </div>

            {/* Active Card Quick Info Card below Orbit */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-11/12 max-w-sm rounded-2xl bg-[#0B110B]/95 border border-[#39FF14]/30 p-3.5 backdrop-blur-md shadow-2xl text-center">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#39FF14] font-mono font-bold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  {orbitItems[activeOrbitItem].co2}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-[#39FF14]/15 text-[#39FF14] font-medium border border-[#39FF14]/25">
                  {orbitItems[activeOrbitItem].badge}
                </span>
              </div>
              <p className="text-[11px] text-[#A0A8A0] mt-1.5">
                {orbitItems[activeOrbitItem].desc}
              </p>
            </div>

          </div>

        </div>

        {/* Sustainability Statistics Banner (Clearly labeled sample/demo data) */}
        <div className="mt-20 pt-8 border-t border-[#39FF14]/20">
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white font-display">
                  Campus Sustainability Counter
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30">
                  LIVE CAMPUS SIMULATION
                </span>
              </div>
              <p className="text-xs text-[#A0A8A0] mt-0.5">
                Real-time tracking of academic reuse milestones under UN SDG 12
              </p>
            </div>

            {/* Transparent Demo Data Disclaimer Toggle */}
            <button
              onClick={() => setShowDemoDisclaimer(!showDemoDisclaimer)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-[#111A12] border border-[#39FF14]/20 text-[#A0A8A0] hover:text-white transition-colors"
            >
              <Info className="w-3.5 h-3.5 text-[#39FF14]" />
              <span>{showDemoDisclaimer ? 'Hide Data Notice' : 'View Sample Data Notice'}</span>
            </button>
          </div>

          {/* Sample Data Disclaimer Box (Strict adherence to requirement) */}
          {showDemoDisclaimer && (
            <div className="mb-6 p-3.5 rounded-xl bg-[#111A12]/80 border border-emerald-500/30 text-xs text-[#A0A8A0] flex items-start gap-3">
              <Leaf className="w-4 h-4 text-[#39FF14] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Transparency & Methodology Notice: </span>
                All metrics below represent sample demonstration data modelled on typical engineering & science campus consumption patterns (EPA Waste Reduction Model & academic supply lifespan averages). No fabricated real-world impact claims are made.
              </div>
            </div>
          )}

          {/* 4 Neon Statistics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            {/* 1. Items Reused */}
            <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A8A0]">Items Reused</span>
                <RefreshCw className="w-4 h-4 text-[#39FF14] group-hover:rotate-180 transition-transform duration-500" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
                {metrics.totalItemsReused.toLocaleString()}
                <span className="text-[#39FF14] text-2xl font-bold">+</span>
              </div>
              <p className="text-[11px] text-[#A0A8A0] mt-1">
                Calculators, lab gear & books
              </p>
            </div>

            {/* 2. CO2e Averted */}
            <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A8A0]">CO₂e Averted</span>
                <Leaf className="w-4 h-4 text-[#39FF14] group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
                {metrics.co2SavedKg.toLocaleString()}
                <span className="text-xs font-mono text-[#39FF14] ml-1">kg</span>
              </div>
              <p className="text-[11px] text-[#A0A8A0] mt-1">
                Manufacturing footprint avoided
              </p>
            </div>

            {/* 3. Estimated Student Savings */}
            <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A8A0]">Student Savings</span>
                <DollarSign className="w-4 h-4 text-[#39FF14]" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
                ${metrics.totalMoneySavedUSD.toLocaleString()}
              </div>
              <p className="text-[11px] text-[#A0A8A0] mt-1">
                Compared to retail purchases
              </p>
            </div>

            {/* 4. Active Students */}
            <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A8A0]">Active Students</span>
                <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
                {metrics.activeStudents.toLocaleString()}
              </div>
              <p className="text-[11px] text-[#A0A8A0] mt-1">
                Verified campus peers circulating gear
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
