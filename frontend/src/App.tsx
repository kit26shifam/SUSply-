import React from 'react';
import { useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marketplace } from './components/Marketplace';
import { StudentDashboard } from './components/StudentDashboard';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { AdminDashboard } from './components/AdminDashboard';
import { ItemDetailModal } from './components/ItemDetailModal';
import { AddItemModal } from './components/AddItemModal';
import { RequestModal } from './components/RequestModal';
import { HandoverModal } from './components/HandoverModal';
import { ReportModal } from './components/ReportModal';
import { AuthModal } from './components/AuthModal';
import { ArchitectureModal } from './components/ArchitectureModal';
import { Footer } from './components/Footer';
import { Compass, ArrowRight } from 'lucide-react';

export const MainContent: React.FC = () => {
  const { activeTab, setActiveTab } = useApp();

  return (
    <main className="min-h-screen">
      {activeTab === 'landing' && (
        <>
          <Hero />
          
          {/* Marketplace Preview Section on Landing */}
          <section className="py-12 bg-[#050805] border-t border-[#39FF14]/15">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-mono font-bold text-[#39FF14] uppercase tracking-wider">
                    Trending On Campus
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
                    Recently Circulated Academic Gear
                  </h2>
                </div>
                <button
                  onClick={() => { setActiveTab('explore'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white font-bold text-xs sm:text-sm hover:border-[#39FF14] hover:text-[#39FF14] transition-all self-start sm:self-auto"
                >
                  <span>View All 12+ Items</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Embed Marketplace catalog */}
              <Marketplace />
            </div>
          </section>

          <HowItWorksSection />
          <SustainabilitySection />
        </>
      )}

      {activeTab === 'explore' && <Marketplace />}
      {activeTab === 'dashboard' && <StudentDashboard />}
      {activeTab === 'how-it-works' && <HowItWorksSection />}
      {activeTab === 'sustainability' && <SustainabilitySection />}
      {activeTab === 'admin' && <AdminDashboard />}
    </main>
  );
};

export function App() {
  return (
    <div className="bg-[#050805] text-[#FFFFFF] min-h-screen flex flex-col font-sans selection:bg-[#39FF14] selection:text-black">
      <Navbar />
      <div className="flex-1">
        <MainContent />
      </div>
      <Footer />

      {/* Global Modals */}
      <ItemDetailModal />
      <AddItemModal />
      <RequestModal />
      <HandoverModal />
      <ReportModal />
      <AuthModal />
      <ArchitectureModal />
    </div>
  );
}

export default App;
