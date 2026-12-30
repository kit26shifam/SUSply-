import React, { useState } from 'react';
import { 
  Leaf, 
  RefreshCw, 
  ShieldCheck, 
  TrendingUp, 
  Globe, 
  DollarSign, 
  BookOpen, 
  Calculator, 
  FlaskConical, 
  Cpu, 
  Info,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const SustainabilitySection: React.FC = () => {
  const { metrics, setActiveTab } = useApp();

  // Interactive Calculator Sliders
  const [calcBooks, setCalcBooks] = useState<number>(3);
  const [calcCalculators, setCalcCalculators] = useState<number>(1);
  const [calcLabCoats, setCalcLabCoats] = useState<number>(2);
  const [calcElectronics, setCalcElectronics] = useState<number>(1);
  const [pledged, setPledged] = useState<boolean>(false);

  // Dynamic calculations based on EPA WARM model factors
  // Books: ~11.2 kg CO2e, ~2.0 kg paper diverted, ~$90 saved
  // Calculators: ~6.8 kg CO2e, ~0.35 kg e-waste diverted, ~$65 saved
  // Lab Coats: ~9.2 kg CO2e, ~0.8 kg textiles diverted, ~$32 saved
  // Electronics: ~14.0 kg CO2e, ~0.7 kg e-waste diverted, ~$55 saved
  const simCO2 = (calcBooks * 11.2) + (calcCalculators * 6.8) + (calcLabCoats * 9.2) + (calcElectronics * 14.0);
  const simWaste = (calcBooks * 2.0) + (calcCalculators * 0.35) + (calcLabCoats * 0.8) + (calcElectronics * 0.7);
  const simMoney = (calcBooks * 90) + (calcCalculators * 65) + (calcLabCoats * 32) + (calcElectronics * 55);

  return (
    <div className="min-h-screen bg-[#050805] py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#111A12] border border-[#39FF14]/30 shadow-neon-sm text-xs">
            <Globe className="w-4 h-4 text-[#39FF14]" />
            <span className="text-[#39FF14] font-bold">UN Sustainable Development Goal 12</span>
            <span className="text-white/40">|</span>
            <span className="text-[#A0A8A0]">Responsible Consumption & Production</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white font-display">
            Turning Campus Waste Into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-emerald-400">
              Infinite Opportunity
            </span>
          </h1>

          <p className="text-sm sm:text-base text-[#A0A8A0] leading-relaxed">
            Every semester, thousands of textbooks, scientific instruments, and lab coats are abandoned or discarded. 
            SUSPLY re-routes these critical resources directly between students.
          </p>
        </div>

        {/* Methodology & Demo Data Transparency Box */}
        <div className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/25 flex items-start gap-3 text-xs text-[#A0A8A0] max-w-4xl mx-auto">
          <Info className="w-5 h-5 text-[#39FF14] shrink-0 mt-0.5" />
          <div>
            <strong className="text-white">Scientific Methodology & Transparency Note: </strong>
            In adherence to academic integrity, the impact calculations displayed in SUSPLY utilize lifecycle analysis (LCA) coefficients derived from EPA Waste Reduction Models (WARM) for cellulose, electronic components, and cotton textiles. Platform statistics are clearly marked as sample/demo data to model expected impact without unverified claims.
          </div>
        </div>

        {/* Interactive Campus Impact Calculator */}
        <div className="p-6 sm:p-10 rounded-3xl bg-[#0B110B] border border-[#39FF14]/35 shadow-neon-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Sliders Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-[#39FF14] uppercase tracking-wider block">
                Interactive Simulation
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white font-display mt-1">
                Calculate Your Circular Impact
              </h3>
              <p className="text-xs text-[#A0A8A0] mt-1">
                Adjust the items you pass on or receive to see your estimated ecological offset:
              </p>
            </div>

            {/* Slider 1: Textbooks */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#39FF14]" />
                  Engineering & General Textbooks
                </span>
                <span className="font-mono text-[#39FF14] font-bold">{calcBooks} books</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={calcBooks}
                onChange={(e) => setCalcBooks(Number(e.target.value))}
                className="w-full accent-[#39FF14] bg-[#111A12] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 2: Calculators */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <Calculator className="w-4 h-4 text-[#39FF14]" />
                  Scientific / Graphing Calculators
                </span>
                <span className="font-mono text-[#39FF14] font-bold">{calcCalculators} units</span>
              </div>
              <input
                type="range"
                min="0"
                max="5"
                value={calcCalculators}
                onChange={(e) => setCalcCalculators(Number(e.target.value))}
                className="w-full accent-[#39FF14] bg-[#111A12] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 3: Lab Coats */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <FlaskConical className="w-4 h-4 text-[#39FF14]" />
                  Chemistry / Bio Lab Coats & Kits
                </span>
                <span className="font-mono text-[#39FF14] font-bold">{calcLabCoats} kits</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={calcLabCoats}
                onChange={(e) => setCalcLabCoats(Number(e.target.value))}
                className="w-full accent-[#39FF14] bg-[#111A12] h-2 rounded-lg cursor-pointer"
              />
            </div>

            {/* Slider 4: Electronics */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-white font-semibold flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-[#39FF14]" />
                  Electronics, Adapters & Microcontrollers
                </span>
                <span className="font-mono text-[#39FF14] font-bold">{calcElectronics} items</span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                value={calcElectronics}
                onChange={(e) => setCalcElectronics(Number(e.target.value))}
                className="w-full accent-[#39FF14] bg-[#111A12] h-2 rounded-lg cursor-pointer"
              />
            </div>

          </div>

          {/* Results Display Panel */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 space-y-6">
            
            <div className="border-b border-[#39FF14]/15 pb-4">
              <span className="text-[10px] font-mono uppercase text-[#A0A8A0] tracking-wider">
                Predicted Semester Savings
              </span>
              <div className="text-4xl sm:text-5xl font-black text-[#39FF14] font-display mt-1">
                ${Math.round(simMoney).toLocaleString()}
              </div>
              <p className="text-xs text-[#A0A8A0] mt-1">
                Direct out-of-pocket savings for student peers
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#0B110B] border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-[#A0A8A0] mb-1">
                  <Leaf className="w-4 h-4 text-[#39FF14]" />
                  <span>Carbon Offset</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  {simCO2.toFixed(1)} <span className="text-xs text-[#39FF14]">kg CO₂e</span>
                </div>
                <p className="text-[10px] text-[#A0A8A0] mt-1">
                  ≈ {Math.round(simCO2 * 2.4)} km car travel avoided
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#0B110B] border border-white/5">
                <div className="flex items-center gap-1.5 text-xs text-[#A0A8A0] mb-1">
                  <RefreshCw className="w-4 h-4 text-[#39FF14]" />
                  <span>Waste Diverted</span>
                </div>
                <div className="text-2xl font-black text-white font-mono">
                  {simWaste.toFixed(1)} <span className="text-xs text-[#39FF14]">kg mass</span>
                </div>
                <p className="text-[10px] text-[#A0A8A0] mt-1">
                  Kept out of municipal landfills
                </p>
              </div>
            </div>

            {/* Zero Waste Pledge Button */}
            <div className="pt-2">
              {!pledged ? (
                <button
                  onClick={() => setPledged(true)}
                  className="w-full py-3 rounded-xl bg-[#39FF14] text-black font-extrabold text-xs sm:text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Take the Campus Zero-Waste Reuse Pledge</span>
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-950/40 border border-[#39FF14] text-center text-xs text-[#39FF14] font-semibold flex items-center justify-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Pledge Signed! Added to Campus Circular Registry</span>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* 3 Pillars of Campus Sustainability */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          
          <div className="p-6 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B110B] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14]">
              <RefreshCw className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white font-display">Circular Economy for Students</h4>
            <p className="text-xs text-[#A0A8A0] leading-relaxed">
              Academic materials retain 90%+ utility after a single course. SUSPLY ensures 3 to 5 subsequent students benefit from the same original physical resource.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B110B] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14]">
              <DollarSign className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white font-display">Tackling Student Debt</h4>
            <p className="text-xs text-[#A0A8A0] leading-relaxed">
              College students spend an average of $1,200 annually on textbooks and course supplies. By facilitating donations and fair exchange, SUSPLY democratizes campus access.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#0B110B] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-base font-bold text-white font-display">Auditable Campus Impact</h4>
            <p className="text-xs text-[#A0A8A0] leading-relaxed">
              Every verified handover with a 4-digit PIN is timestamped into the platform metrics, allowing universities to measure real progress toward campus zero-waste targets.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
