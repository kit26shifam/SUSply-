import React, { useState } from 'react';
import { 
  X, 
  Cpu, 
  Database, 
  Server, 
  Layers, 
  ShieldCheck, 
  Code2, 
  Sparkles, 
  ExternalLink,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ArchitectureModal: React.FC = () => {
  const { isArchitectureModalOpen, setIsArchitectureModalOpen } = useApp();
  const [activeTab, setActiveTab] = useState<'stack' | 'database' | 'ai' | 'roadmap'>('stack');

  if (!isArchitectureModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#0B110B] border border-[#39FF14]/40 shadow-neon p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={() => setIsArchitectureModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="pb-4 border-b border-[#39FF14]/15">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#39FF14]">
            <Cpu className="w-4 h-4" />
            <span>SUSPLY SYSTEM ARCHITECTURE & AI SPECIFICATIONS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-display mt-1">
            Enterprise Architecture & Roadmap
          </h2>
          <p className="text-xs text-[#A0A8A0] mt-1">
            Clean, modular, scalable stack designed for student developer teams and campus sustainability offices.
          </p>
        </div>

        {/* Sub-Tabs */}
        <div className="flex items-center gap-2 border-b border-white/10 pt-4 pb-2">
          <button
            onClick={() => setActiveTab('stack')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'stack' ? 'bg-[#39FF14] text-black' : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            Tech Stack
          </button>
          <button
            onClick={() => setActiveTab('database')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'database' ? 'bg-[#39FF14] text-black' : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            PostgreSQL Schema
          </button>
          <button
            onClick={() => setActiveTab('ai')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'ai' ? 'bg-[#39FF14] text-black' : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            AI Engine
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
              activeTab === 'roadmap' ? 'bg-[#39FF14] text-black' : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            Future Roadmap
          </button>
        </div>

        {/* Tab 1: Tech Stack */}
        {activeTab === 'stack' && (
          <div className="mt-4 space-y-4 text-xs text-[#A0A8A0]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/25 space-y-2">
                <span className="font-mono text-[#39FF14] font-bold block flex items-center gap-1.5">
                  <Code2 className="w-4 h-4" />
                  Frontend Architecture
                </span>
                <ul className="space-y-1 font-mono text-[11px] text-white/90">
                  <li>• React 18 + Vite (High-speed HMR)</li>
                  <li>• TypeScript (Strict type safety)</li>
                  <li>• Tailwind CSS (Neon-Dark Design System)</li>
                  <li>• Lucide React (Minimalist vector icons)</li>
                  <li>• Canvas Confetti (Handover celebrations)</li>
                  <li>• Reactive Context State Layer (LocalStorage synced)</li>
                </ul>
              </div>

              <div className="p-4 rounded-2xl bg-[#111A12] border border-cyan-500/25 space-y-2">
                <span className="font-mono text-cyan-300 font-bold block flex items-center gap-1.5">
                  <Server className="w-4 h-4" />
                  Backend & API Readiness
                </span>
                <ul className="space-y-1 font-mono text-[11px] text-white/90">
                  <li>• Python FastAPI / Supabase Backend</li>
                  <li>• RESTful endpoints: /items, /requests, /verify</li>
                  <li>• PostgreSQL Relational Database</li>
                  <li>• JWT-based College Domain (.edu) Auth</li>
                  <li>• S3 / Supabase Bucket for Photo Storage</li>
                  <li>• Webhook dispatch for campus notifications</li>
                </ul>
              </div>

            </div>

            <div className="p-3.5 rounded-xl bg-[#050805] border border-white/10 font-mono text-[11px] text-[#A0A8A0] space-y-1">
              <span className="text-[#39FF14] font-bold">API Route Contract:</span>
              <p>POST /api/v1/items  →  Creates listing with automated SDG 12 LCA score</p>
              <p>POST /api/v1/requests  →  Dispatches reuse request to item owner</p>
              <p>POST /api/v1/requests/{`{id}`}/verify  →  Validates 4-digit Handover PIN</p>
            </div>
          </div>
        )}

        {/* Tab 2: Database Schema */}
        {activeTab === 'database' && (
          <div className="mt-4 space-y-3 font-mono text-xs">
            <div className="p-4 rounded-2xl bg-[#050805] border border-[#39FF14]/30 overflow-x-auto text-[11px] text-emerald-300 leading-relaxed">
              <pre>{`-- PostgreSQL Production Schema for SUSPLY

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL, -- Must end in institutional domain
    name VARCHAR(255) NOT NULL,
    college VARCHAR(255) NOT NULL,
    major VARCHAR(255) NOT NULL,
    student_id VARCHAR(50) NOT NULL,
    eco_points INT DEFAULT 0,
    trust_score NUMERIC(3, 2) DEFAULT 5.0,
    role VARCHAR(20) DEFAULT 'student' -- 'student' | 'admin'
);

CREATE TABLE items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    condition VARCHAR(50) NOT NULL,
    listing_type VARCHAR(20) NOT NULL, -- 'Donate' | 'Exchange' | 'Resale'
    price NUMERIC(10, 2) DEFAULT 0,
    owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
    pickup_location VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'AVAILABLE',
    co2_saved_kg NUMERIC(6, 2) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE exchange_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    item_id UUID REFERENCES items(id) ON DELETE CASCADE,
    requester_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'REQUESTED', -- 'REQUESTED' | 'ACCEPTED' | 'HANDED OVER'
    handover_pin VARCHAR(4) NOT NULL,
    pickup_slot VARCHAR(255) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);`}</pre>
            </div>
          </div>
        )}

        {/* Tab 3: AI Engine */}
        {activeTab === 'ai' && (
          <div className="mt-4 space-y-4 text-xs text-[#A0A8A0]">
            <div className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/25 space-y-2">
              <span className="font-mono text-[#39FF14] font-bold block flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Active Intelligent Modules in SUSPLY:
              </span>
              <div className="space-y-2 pt-1">
                <div className="p-2.5 rounded-xl bg-[#0B110B] border border-white/5">
                  <strong className="text-white">1. Natural Language Search Parser: </strong>
                  Processes queries like <em>"find a scientific calculator available for exchange"</em> into instant structured filters (Category: Scientific Calculators, Type: Exchange).
                </div>
                <div className="p-2.5 rounded-xl bg-[#0B110B] border border-white/5">
                  <strong className="text-white">2. Smart Item Categorizer & LCA Estimator: </strong>
                  Runs heuristic analysis on title and description in Add Item module to auto-suggest category, physical condition, fair student price range, and carbon offset in kg CO₂e.
                </div>
                <div className="p-2.5 rounded-xl bg-[#0B110B] border border-white/5">
                  <strong className="text-white">3. Curriculum-Aligned Recommendations: </strong>
                  Suggests relevant course supplies based on the student's declared major (Computer Science, Biotech, Mechanical Engineering).
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Future Roadmap */}
        {activeTab === 'roadmap' && (
          <div className="mt-4 space-y-3 text-xs">
            <p className="text-[#A0A8A0]">
              The following modules are planned for campus federation and marked clearly as future scope:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-[#111A12] border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-white">Inter-College Exchanges</strong>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-amber-500/15 text-amber-300">Phase 2</span>
                </div>
                <p className="text-[11px] text-[#A0A8A0]">Secure inter-campus shuttle courier drops for textbook sharing.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111A12] border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-white">IoT Smart Drop-Box Lockers</strong>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-amber-500/15 text-amber-300">Phase 2</span>
                </div>
                <p className="text-[11px] text-[#A0A8A0]">Unmanned 24/7 locker stations unlocked by 4-digit Handover PIN.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111A12] border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-white">AI Image Inspection Vision</strong>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-purple-500/15 text-purple-300">Phase 3</span>
                </div>
                <p className="text-[11px] text-[#A0A8A0]">Automated spine and screen defect detection via computer vision model.</p>
              </div>

              <div className="p-3 rounded-xl bg-[#111A12] border border-white/10 space-y-1">
                <div className="flex items-center justify-between">
                  <strong className="text-white">Multilingual Campus Support</strong>
                  <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-cyan-500/15 text-cyan-300">Phase 3</span>
                </div>
                <p className="text-[11px] text-[#A0A8A0]">Instant localization for international students and exchange cohorts.</p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-white/10 flex justify-end">
          <button
            onClick={() => setIsArchitectureModalOpen(false)}
            className="px-5 py-2 rounded-xl bg-[#111A12] border border-white/20 text-white text-xs hover:border-[#39FF14]"
          >
            Close Specifications
          </button>
        </div>

      </div>

    </div>
  );
};
