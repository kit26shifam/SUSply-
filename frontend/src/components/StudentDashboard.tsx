import React, { useState } from 'react';
import { 
  Package, 
  Send, 
  CheckCircle2, 
  DollarSign, 
  Leaf, 
  PlusCircle, 
  Clock, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  KeyRound, 
  Heart, 
  Trash2, 
  AlertCircle, 
  Compass, 
  TrendingUp,
  MapPin,
  Calendar,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ItemCard } from './ItemCard';
import { ExchangeRequest, Item } from '../types';

export const StudentDashboard: React.FC = () => {
  const { 
    currentUser, 
    items, 
    requests, 
    savedItemIds, 
    updateRequestStatus, 
    setIsHandoverModalOpen, 
    setActiveHandoverRequest, 
    setIsAddItemOpen, 
    setActiveTab, 
    deleteItem,
    setSelectedItemForDetail
  } = useApp();

  const [dashboardTab, setDashboardTab] = useState<'my-listings' | 'incoming-requests' | 'outgoing-requests' | 'recommended' | 'saved' | 'eco-scorecard'>('my-listings');

  // Filter student's own items
  const myListings = items.filter(i => i.ownerId === currentUser.id);

  // Incoming requests (people requesting items from this student)
  const incomingRequests = requests.filter(r => r.ownerId === currentUser.id);

  // Outgoing requests (this student requesting from others)
  const outgoingRequests = requests.filter(r => r.requesterId === currentUser.id);

  // Saved items
  const savedItems = items.filter(i => savedItemIds.includes(i.id));

  // AI Recommended items (based on student major/department, excluding own items)
  const recommendedItems = items.filter(i => {
    if (i.ownerId === currentUser.id) return false;
    if (currentUser.major.includes('Computer') && (i.category === 'Engineering Textbooks' || i.category === 'Electronics')) return true;
    if (currentUser.major.includes('Bio') && (i.category === 'Lab Equipment' || i.category === 'Lab Coats')) return true;
    if (currentUser.major.includes('Mech') && (i.category === 'Scientific Calculators' || i.category === 'Lab Equipment')) return true;
    return i.listingType === 'Donate';
  }).slice(0, 4);

  // Key Statistics
  const totalListed = myListings.length;
  const activeRequestsCount = incomingRequests.filter(r => r.status === 'REQUESTED' || r.status === 'ACCEPTED').length +
                              outgoingRequests.filter(r => r.status === 'REQUESTED' || r.status === 'ACCEPTED').length;
  const successfulExchanges = currentUser.exchangesCompleted;
  const estimatedMoneySaved = currentUser.moneySaved;

  return (
    <div className="min-h-screen bg-[#050805] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Profile Welcome Header */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0B110B] border border-[#39FF14]/25 shadow-neon-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#39FF14]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="relative">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-[#39FF14] shadow-neon-sm"
                />
                <span className="absolute -bottom-1.5 -right-1.5 p-1 rounded-full bg-[#050805] text-[#39FF14] ring-1 ring-[#39FF14]/40" title="Verified Campus Identity">
                  <ShieldCheck className="w-4 h-4 fill-[#39FF14]/20" />
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
                    Welcome back, {currentUser.name}
                  </h1>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30">
                    ID: {currentUser.studentId}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#A0A8A0] mt-1">
                  {currentUser.major} • {currentUser.college} • Class of {currentUser.graduationYear}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-2 text-xs">
                  <span className="text-[#39FF14] font-semibold flex items-center gap-1 font-mono">
                    <Sparkles className="w-3.5 h-3.5" />
                    {currentUser.ecoPoints} Eco-Points
                  </span>
                  <span className="text-white/40">•</span>
                  <span className="text-white font-mono">
                    ⭐ {currentUser.trustScore} Campus Trust Score
                  </span>
                  <span className="text-white/40">•</span>
                  <span className="text-[#A0A8A0]">
                    Member since {currentUser.joinedDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsAddItemOpen(true)}
                className="px-5 py-3 rounded-xl bg-[#39FF14] text-black font-extrabold text-xs sm:text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center gap-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>List an Item</span>
              </button>
              <button
                onClick={() => setActiveTab('explore')}
                className="px-4 py-3 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white font-semibold text-xs sm:text-sm hover:border-[#39FF14] transition-all flex items-center gap-2"
              >
                <Compass className="w-4 h-4 text-[#39FF14]" />
                <span>Browse Campus</span>
              </button>
            </div>

          </div>
        </div>

        {/* 4 Neon Statistics Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1: Items Listed */}
          <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A0A8A0] mb-2 font-mono uppercase tracking-wider">
              <span>Items Listed</span>
              <Package className="w-4 h-4 text-[#39FF14]" />
            </div>
            <div className="text-3xl font-black text-white font-display">
              {totalListed}
            </div>
            {/* Neon micro-graph bar */}
            <div className="w-full bg-[#050805] h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-[#39FF14] h-full rounded-full shadow-[0_0_8px_#39FF14]"
                style={{ width: `${Math.min(totalListed * 20, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-[#A0A8A0] mt-2">
              {totalListed > 0 ? `${myListings.filter(i => i.status === 'AVAILABLE').length} currently active` : 'No items listed yet'}
            </p>
          </div>

          {/* Card 2: Active Requests */}
          <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A0A8A0] mb-2 font-mono uppercase tracking-wider">
              <span>Active Requests</span>
              <Send className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-3xl font-black text-white font-display">
              {activeRequestsCount}
            </div>
            <div className="w-full bg-[#050805] h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-cyan-400 h-full rounded-full shadow-[0_0_8px_#00f0ff]"
                style={{ width: `${Math.min(activeRequestsCount * 30, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-[#A0A8A0] mt-2">
              {incomingRequests.filter(r => r.status === 'REQUESTED').length} incoming awaiting review
            </p>
          </div>

          {/* Card 3: Successful Exchanges */}
          <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A0A8A0] mb-2 font-mono uppercase tracking-wider">
              <span>Exchanges Done</span>
              <CheckCircle2 className="w-4 h-4 text-[#39FF14]" />
            </div>
            <div className="text-3xl font-black text-white font-display">
              {successfulExchanges}
            </div>
            <div className="w-full bg-[#050805] h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-emerald-400 h-full rounded-full shadow-[0_0_8px_#10b981]"
                style={{ width: `${Math.min(successfulExchanges * 8, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-[#A0A8A0] mt-2">
              Level 3 Circular Citizen
            </p>
          </div>

          {/* Card 4: Estimated Money Saved */}
          <div className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/20 shadow-neon-card hover:border-[#39FF14]/40 transition-all">
            <div className="flex items-center justify-between text-xs text-[#A0A8A0] mb-2 font-mono uppercase tracking-wider">
              <span>Money Saved</span>
              <DollarSign className="w-4 h-4 text-[#39FF14]" />
            </div>
            <div className="text-3xl font-black text-[#39FF14] font-display">
              ${estimatedMoneySaved}
            </div>
            <div className="w-full bg-[#050805] h-1.5 rounded-full mt-3 overflow-hidden">
              <div 
                className="bg-[#39FF14] h-full rounded-full shadow-[0_0_8px_#39FF14]"
                style={{ width: `${Math.min(estimatedMoneySaved / 5, 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-[#A0A8A0] mt-2">
              Versus buying new retail gear
            </p>
          </div>

        </div>

        {/* Dashboard Sub-navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto border-b border-[#39FF14]/15 pb-2">
          
          <button
            onClick={() => setDashboardTab('my-listings')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              dashboardTab === 'my-listings'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Listings ({myListings.length})</span>
          </button>

          <button
            onClick={() => setDashboardTab('incoming-requests')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap relative ${
              dashboardTab === 'incoming-requests'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <span>Incoming Requests ({incomingRequests.length})</span>
            {incomingRequests.filter(r => r.status === 'REQUESTED').length > 0 && (
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
            )}
          </button>

          <button
            onClick={() => setDashboardTab('outgoing-requests')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              dashboardTab === 'outgoing-requests'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <span>My Outgoing Requests ({outgoingRequests.length})</span>
          </button>

          <button
            onClick={() => setDashboardTab('recommended')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              dashboardTab === 'recommended'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>AI Recommended</span>
          </button>

          <button
            onClick={() => setDashboardTab('saved')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              dashboardTab === 'saved'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Items ({savedItems.length})</span>
          </button>

          <button
            onClick={() => setDashboardTab('eco-scorecard')}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
              dashboardTab === 'eco-scorecard'
                ? 'bg-[#39FF14] text-black shadow-neon-sm'
                : 'text-[#A0A8A0] hover:text-white hover:bg-[#111A12]'
            }`}
          >
            <Leaf className="w-4 h-4" />
            <span>Eco-Scorecard</span>
          </button>

        </div>

        {/* Tab Content 1: My Listings */}
        {dashboardTab === 'my-listings' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white font-display">Items You Currently List</h3>
              <button
                onClick={() => setIsAddItemOpen(true)}
                className="text-xs text-[#39FF14] hover:underline flex items-center gap-1"
              >
                + Add another item
              </button>
            </div>

            {myListings.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B110B] border border-[#39FF14]/20 space-y-3">
                <Package className="w-10 h-10 text-[#A0A8A0] mx-auto" />
                <h4 className="text-base font-bold text-white">You haven't listed any items yet</h4>
                <p className="text-xs text-[#A0A8A0] max-w-sm mx-auto">
                  Have textbooks, scientific calculators, or lab coats you no longer use? List them to earn Eco-Points and assist fellow students!
                </p>
                <button
                  onClick={() => setIsAddItemOpen(true)}
                  className="px-4 py-2 rounded-xl bg-[#39FF14] text-black font-bold text-xs"
                >
                  List Your First Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {myListings.map(item => {
                  const reqCount = requests.filter(r => r.itemId === item.id).length;
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#111A12] border border-[#39FF14]/25 flex flex-col justify-between gap-3 shadow-neon-card"
                    >
                      <div className="flex gap-3">
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-16 h-16 rounded-xl object-cover ring-1 ring-[#39FF14]/30 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#A3FF6F] uppercase">{item.category}</span>
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-white/5 text-white">{item.condition}</span>
                          </div>
                          <h4 
                            onClick={() => setSelectedItemForDetail(item)}
                            className="text-xs font-bold text-white truncate cursor-pointer hover:text-[#39FF14] mt-0.5"
                          >
                            {item.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-1 text-[11px]">
                            <span className="font-mono text-[#39FF14] font-bold">
                              {item.listingType === 'Donate' ? 'Free Gift' : item.listingType === 'Exchange' ? 'Exchange' : `$${item.price}`}
                            </span>
                            <span className="text-white/40">•</span>
                            <span className="text-[#A0A8A0]">{reqCount} requests received</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-xs">
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#39FF14]/15 text-[#39FF14]">
                          STATUS: {item.status}
                        </span>
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors"
                          title="Delete Listing"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 2: Incoming Requests (Owner Perspective) */}
        {dashboardTab === 'incoming-requests' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display">
              Requests Received for Your Items
            </h3>

            {incomingRequests.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B110B] border border-[#39FF14]/20 text-[#A0A8A0] text-xs">
                No incoming reuse requests at the moment.
              </div>
            ) : (
              <div className="space-y-3">
                {incomingRequests.map(req => (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 shadow-neon-card flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={req.itemImage}
                        alt={req.itemTitle}
                        className="w-14 h-14 rounded-xl object-cover ring-1 ring-[#39FF14]/30 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{req.itemTitle}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            req.status === 'ACCEPTED' ? 'bg-cyan-500/20 text-cyan-300' :
                            req.status === 'HANDED OVER' ? 'bg-[#39FF14]/20 text-[#39FF14]' :
                            'bg-amber-500/20 text-amber-300'
                          }`}>
                            {req.status}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-1 text-xs text-[#A0A8A0]">
                          <span>Requester: <strong className="text-white">{req.requesterName}</strong> ({req.requesterMajor})</span>
                        </div>

                        <p className="text-xs text-[#A0A8A0] mt-1.5 italic bg-[#0B110B] p-2 rounded-lg border border-white/5">
                          "{req.message}"
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-[#A0A8A0]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#39FF14]" />
                            {req.preferredPickupSlot}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#39FF14]" />
                            {req.pickupLocation}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Controls for Owner */}
                    <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                      {req.status === 'REQUESTED' && (
                        <>
                          <button
                            onClick={() => updateRequestStatus(req.id, 'ACCEPTED')}
                            className="px-4 py-2 rounded-xl bg-[#39FF14] text-black font-extrabold text-xs hover:bg-[#A3FF6F] shadow-neon-sm"
                          >
                            Accept Request
                          </button>
                          <button
                            onClick={() => updateRequestStatus(req.id, 'REJECTED')}
                            className="px-3 py-2 rounded-xl bg-[#0B110B] border border-white/10 text-[#A0A8A0] text-xs hover:text-white"
                          >
                            Decline
                          </button>
                        </>
                      )}

                      {req.status === 'ACCEPTED' && (
                        <button
                          onClick={() => {
                            setActiveHandoverRequest(req);
                            setIsHandoverModalOpen(true);
                          }}
                          className="px-4 py-2 rounded-xl bg-cyan-400 text-black font-extrabold text-xs hover:bg-cyan-300 shadow-[0_0_15px_rgba(0,240,255,0.4)] flex items-center gap-1.5"
                        >
                          <KeyRound className="w-3.5 h-3.5" />
                          <span>Verify Handover PIN</span>
                        </button>
                      )}

                      {req.status === 'HANDED OVER' && (
                        <span className="px-3 py-1.5 rounded-xl bg-[#39FF14]/15 border border-[#39FF14]/40 text-[#39FF14] text-xs font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Completed</span>
                        </span>
                      )}
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 3: Outgoing Requests (Requester Perspective) */}
        {dashboardTab === 'outgoing-requests' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display">
              Items You Requested From Campus Peers
            </h3>

            {outgoingRequests.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B110B] border border-[#39FF14]/20 text-[#A0A8A0] text-xs">
                You haven't requested any items yet.
              </div>
            ) : (
              <div className="space-y-3">
                {outgoingRequests.map(req => (
                  <div
                    key={req.id}
                    className="p-5 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 shadow-neon-card flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <img
                        src={req.itemImage}
                        alt={req.itemTitle}
                        className="w-14 h-14 rounded-xl object-cover ring-1 ring-[#39FF14]/30 shrink-0"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{req.itemTitle}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            req.status === 'ACCEPTED' ? 'bg-cyan-500/20 text-cyan-300' :
                            req.status === 'HANDED OVER' ? 'bg-[#39FF14]/20 text-[#39FF14]' :
                            'bg-amber-500/20 text-amber-300'
                          }`}>
                            {req.status}
                          </span>
                        </div>

                        <div className="text-xs text-[#A0A8A0] mt-1">
                          Owner: <strong className="text-white">{req.ownerName}</strong>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 mt-2 text-[11px] text-[#A0A8A0]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-[#39FF14]" />
                            {req.preferredPickupSlot}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#39FF14]" />
                            {req.pickupLocation}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Handover PIN Display Box for Requester */}
                    <div className="bg-[#0B110B] p-3 rounded-2xl border border-[#39FF14]/30 text-center shrink-0">
                      <span className="text-[10px] font-mono text-[#A0A8A0] uppercase block">
                        Your Handover PIN:
                      </span>
                      <span className="text-2xl font-mono font-black text-[#39FF14] tracking-widest block my-0.5">
                        {req.handoverPin}
                      </span>
                      <span className="text-[9px] text-[#A0A8A0] block">
                        Show to {req.ownerName.split(' ')[0]} at meetup
                      </span>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 4: Recommended for You */}
        {dashboardTab === 'recommended' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white font-display">
                  AI Recommended for {currentUser.major}
                </h3>
                <p className="text-xs text-[#A0A8A0]">Curated supplies matching your academic curriculum</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recommendedItems.map(item => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        )}

        {/* Tab Content 5: Saved Items */}
        {dashboardTab === 'saved' && (
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white font-display">
              Your Bookmarked Items ({savedItems.length})
            </h3>

            {savedItems.length === 0 ? (
              <div className="p-8 text-center rounded-2xl bg-[#0B110B] border border-[#39FF14]/20 text-[#A0A8A0] text-xs">
                No items bookmarked yet. Tap the heart icon on any item card in Explore Items.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {savedItems.map(item => (
                  <ItemCard key={item.id} item={item} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab Content 6: Eco-Scorecard */}
        {dashboardTab === 'eco-scorecard' && (
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#0B110B] border border-emerald-500/30 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#111A12] border border-[#39FF14] flex items-center justify-center text-[#39FF14] shadow-neon">
                  <Leaf className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-display">
                    Campus Circular Citizen Level 3
                  </h3>
                  <p className="text-xs text-[#A0A8A0]">
                    You have diverted approximately 28.5 kg of academic waste from landfill
                  </p>
                </div>
              </div>

              {/* Progress to Level 4 */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-[#A0A8A0]">Progress to Level 4 (Campus Eco-Ambassador):</span>
                  <span className="text-[#39FF14] font-bold">460 / 600 pts</span>
                </div>
                <div className="w-full bg-[#111A12] h-2.5 rounded-full overflow-hidden border border-[#39FF14]/20">
                  <div className="bg-gradient-to-r from-[#39FF14] to-emerald-400 h-full rounded-full w-[76%]" />
                </div>
              </div>

              {/* Badge Collection */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#39FF14]/15">
                <div className="p-3 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 text-center">
                  <span className="text-2xl block mb-1">📚</span>
                  <span className="text-xs font-bold text-white block">Book Pioneer</span>
                  <span className="text-[10px] text-[#A0A8A0]">6 Textbooks Reused</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 text-center">
                  <span className="text-2xl block mb-1">🔬</span>
                  <span className="text-xs font-bold text-white block">Lab Guardian</span>
                  <span className="text-[10px] text-[#A0A8A0]">Donated 2 Lab Coats</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 text-center">
                  <span className="text-2xl block mb-1">⚡</span>
                  <span className="text-xs font-bold text-white block">PIN Master</span>
                  <span className="text-[10px] text-[#A0A8A0]">100% Punctual Meetups</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#111A12] border border-[#39FF14]/30 text-center">
                  <span className="text-2xl block mb-1">🌱</span>
                  <span className="text-xs font-bold text-white block">SDG 12 Leader</span>
                  <span className="text-[10px] text-[#A0A8A0]">Zero Landfill Pledge</span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
