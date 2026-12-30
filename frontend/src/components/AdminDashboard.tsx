import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Users, 
  Package, 
  Trash2, 
  CheckCircle2, 
  XCircle, 
  Activity, 
  TrendingUp, 
  Leaf, 
  ExternalLink,
  RotateCcw
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { 
    items, 
    reports, 
    metrics, 
    resolveReport, 
    deleteItem, 
    currentUser, 
    resetAllData,
    setSelectedItemForDetail
  } = useApp();

  const [adminTab, setAdminTab] = useState<'reports' | 'listings' | 'metrics' | 'activity'>('reports');

  const pendingReports = reports.filter(r => r.status === 'PENDING');

  return (
    <div className="min-h-screen bg-[#050805] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B110B] border border-cyan-500/30 shadow-[0_0_30px_rgba(0,240,255,0.15)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-cyan-950/60 border border-cyan-400 flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.4)]">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white font-display">Campus Admin & Moderation Console</h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
                  AUTHORITY: ACTIVE
                </span>
              </div>
              <p className="text-xs text-[#A0A8A0] mt-1">
                Logged in as {currentUser.name} • Campus Sustainability Office
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetAllData}
              className="px-4 py-2.5 rounded-xl bg-[#111A12] border border-amber-500/40 text-amber-300 hover:bg-amber-950/30 text-xs font-semibold flex items-center gap-1.5 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Platform State</span>
            </button>
          </div>
        </div>

        {/* Admin Overview Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 rounded-2xl bg-[#111A12] border border-cyan-500/20">
            <span className="text-xs font-mono uppercase text-[#A0A8A0]">Total Catalog Items</span>
            <div className="text-3xl font-black text-white font-display mt-1">{items.length}</div>
            <p className="text-[10px] text-cyan-400 mt-1">Active campus listings</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111A12] border border-rose-500/20">
            <span className="text-xs font-mono uppercase text-[#A0A8A0]">Pending Reports</span>
            <div className="text-3xl font-black text-rose-400 font-display mt-1">{pendingReports.length}</div>
            <p className="text-[10px] text-[#A0A8A0] mt-1">Needs moderator review</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20">
            <span className="text-xs font-mono uppercase text-[#A0A8A0]">Total CO₂e Averted</span>
            <div className="text-3xl font-black text-[#39FF14] font-display mt-1">{metrics.co2SavedKg} kg</div>
            <p className="text-[10px] text-[#A0A8A0] mt-1">Under UN SDG 12 formula</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#111A12] border border-emerald-500/20">
            <span className="text-xs font-mono uppercase text-[#A0A8A0]">Student Savings</span>
            <div className="text-3xl font-black text-white font-display mt-1">${metrics.totalMoneySavedUSD.toLocaleString()}</div>
            <p className="text-[10px] text-emerald-400 mt-1">Cumulative student wealth saved</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 border-b border-white/10 pb-2">
          <button
            onClick={() => setAdminTab('reports')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              adminTab === 'reports'
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Reported Items ({pendingReports.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('listings')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              adminTab === 'listings'
                ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                : 'text-[#A0A8A0] hover:text-white'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>All Campus Listings ({items.length})</span>
          </button>
        </div>

        {/* Tab: Reported Listings */}
        {adminTab === 'reports' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display">Student Reports Queue</h3>
            
            {pendingReports.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B110B] border border-white/10 text-xs text-[#A0A8A0]">
                Clean queue! No outstanding item reports from campus students.
              </div>
            ) : (
              <div className="space-y-3">
                {pendingReports.map(rep => (
                  <div
                    key={rep.id}
                    className="p-5 rounded-2xl bg-[#111A12] border border-rose-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/20 text-rose-300">
                          {rep.reason}
                        </span>
                        <span className="text-xs text-[#A0A8A0]">
                          Reported by {rep.reporterName} on {new Date(rep.reportedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-white mt-1">Item: {rep.itemTitle}</h4>
                      <p className="text-xs text-[#A0A8A0] mt-1 italic">
                        "{rep.details}"
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => resolveReport(rep.id, 'DISMISS')}
                        className="px-3 py-1.5 rounded-lg bg-[#0B110B] border border-white/20 text-white text-xs hover:border-white"
                      >
                        Dismiss (False Alarm)
                      </button>
                      <button
                        onClick={() => resolveReport(rep.id, 'REMOVE')}
                        className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors"
                      >
                        Remove Listing & Warn
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab: Listings Moderation */}
        {adminTab === 'listings' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display">Live Catalog Inventory</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map(item => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-[#111A12] border border-white/10 flex items-center justify-between gap-3"
                >
                  <img
                    src={item.images[0]}
                    alt={item.title}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h5 className="text-xs font-bold text-white truncate">{item.title}</h5>
                    <div className="text-[10px] text-[#A0A8A0] flex items-center gap-1.5 mt-0.5">
                      <span>Owner: {item.ownerName.split(' ')[0]}</span>
                      <span>•</span>
                      <span className="text-[#39FF14]">{item.status}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 rounded-lg bg-rose-950/40 text-rose-400 hover:text-rose-300"
                    title="Remove item as administrator"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
