import React from 'react';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Leaf, 
  ArrowUpRight, 
  Heart, 
  Flag, 
  Calendar, 
  Sparkles, 
  RotateCw,
  Share2,
  DollarSign
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const ItemDetailModal: React.FC = () => {
  const { 
    selectedItemForDetail, 
    setSelectedItemForDetail, 
    setSelectedItemForRequest,
    currentUser,
    savedItemIds,
    toggleSaveItem,
    setItemToReport,
    setIsReportModalOpen
  } = useApp();

  if (!selectedItemForDetail) return null;

  const item = selectedItemForDetail;
  const isSaved = savedItemIds.includes(item.id);
  const isOwner = item.ownerId === currentUser.id;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl overflow-hidden my-8">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedItemForDetail(null)}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white/80 hover:text-white hover:bg-black transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          
          {/* Left Column: Image Gallery */}
          <div className="md:col-span-5 bg-[#050805] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#39FF14]/15">
            <div className="space-y-4">
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-[#111A12] border border-[#39FF14]/20 relative">
                <img
                  src={item.images[0]}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#39FF14] text-black">
                    {item.status}
                  </span>
                </div>
              </div>

              {/* UN SDG 12 Footprint Box */}
              <div className="p-4 rounded-2xl bg-[#111A12] border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#39FF14]">
                  <Leaf className="w-4 h-4 text-[#39FF14]" />
                  <span>UN SDG 12 IMPACT METRICS</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                  <div className="p-2 rounded-xl bg-[#0B110B] border border-white/5">
                    <span className="text-[10px] text-[#A0A8A0] block">CO₂e Averted</span>
                    <span className="text-base font-bold text-white font-mono">
                      ~{item.ecoSavings.co2SavedKg} kg
                    </span>
                  </div>
                  <div className="p-2 rounded-xl bg-[#0B110B] border border-white/5">
                    <span className="text-[10px] text-[#A0A8A0] block">Money Saved</span>
                    <span className="text-base font-bold text-[#39FF14] font-mono">
                      ~${item.ecoSavings.moneySavedEstimate}
                    </span>
                  </div>
                </div>
                <p className="text-[10px] text-[#A0A8A0] leading-relaxed">
                  Reusing this gear diverts ~{item.ecoSavings.wasteDivertedKg}kg of physical materials from municipal landfill.
                </p>
              </div>
            </div>

            {/* Report Listing Button */}
            <div className="pt-4 flex items-center justify-between text-xs">
              <button
                onClick={() => {
                  setItemToReport(item);
                  setIsReportModalOpen(true);
                }}
                className="text-[#A0A8A0] hover:text-rose-400 flex items-center gap-1.5 transition-colors"
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Report suspicious listing</span>
              </button>
            </div>
          </div>

          {/* Right Column: Details & Owner */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            
            <div className="space-y-4">
              
              {/* Category, Condition & Type */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#111A12] text-[#39FF14] border border-[#39FF14]/30">
                  {item.category}
                </span>
                <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white/5 text-white border border-white/10">
                  Condition: {item.condition}
                </span>
                {item.listingType === 'Donate' ? (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-[#39FF14] text-black">
                    FREE DONATION
                  </span>
                ) : item.listingType === 'Exchange' ? (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    EXCHANGE
                  </span>
                ) : (
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                    RESALE: ${item.price}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-black text-white font-display leading-snug">
                {item.title}
              </h2>

              {/* Description */}
              <div className="space-y-1">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A0A8A0]">Item Description</span>
                <p className="text-sm text-[#A0A8A0] leading-relaxed whitespace-pre-line bg-[#111A12]/40 p-3 rounded-xl border border-white/5">
                  {item.description}
                </p>
              </div>

              {/* Exchange desired note */}
              {item.listingType === 'Exchange' && item.desiredExchangeFor && (
                <div className="p-3 rounded-xl bg-purple-950/20 border border-purple-500/30 text-xs">
                  <span className="font-bold text-purple-300">Owner's Preferred Exchange: </span>
                  <span className="text-purple-200">{item.desiredExchangeFor}</span>
                </div>
              )}

              {/* Pickup Location */}
              <div className="flex items-center gap-2 text-xs text-white bg-[#111A12] p-3 rounded-xl border border-[#39FF14]/20">
                <MapPin className="w-4 h-4 text-[#39FF14] shrink-0" />
                <div>
                  <span className="font-semibold text-[#A3FF6F] block">Campus Pickup Spot:</span>
                  <span className="text-[#A0A8A0]">{item.pickupLocation}</span>
                </div>
              </div>

              {/* Owner Info Card */}
              <div className="p-3.5 rounded-2xl bg-[#111A12] border border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={item.ownerAvatar}
                    alt={item.ownerName}
                    className="w-11 h-11 rounded-xl object-cover ring-2 ring-[#39FF14]/40"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-sm text-white">{item.ownerName}</span>
                      <ShieldCheck className="w-4 h-4 text-[#39FF14]" />
                      <span className="text-[10px] px-1.5 py-0.2 bg-[#39FF14]/15 text-[#39FF14] rounded">
                        Verified Student
                      </span>
                    </div>
                    <p className="text-xs text-[#A0A8A0]">{item.ownerMajor}</p>
                    <p className="text-[10px] text-[#39FF14] font-mono mt-0.5">
                      ⭐ {item.ownerRating} Trust Score • {item.ownerCollege}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[#39FF14]/15 flex items-center gap-3">
              <button
                onClick={() => toggleSaveItem(item.id)}
                className={`p-3 rounded-xl border transition-all flex items-center justify-center ${
                  isSaved
                    ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                    : 'bg-[#111A12] border-white/10 text-white hover:border-[#39FF14]/40'
                }`}
                title="Save Item"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>

              {isOwner ? (
                <div className="flex-1 py-3 text-center rounded-xl bg-[#111A12] border border-[#39FF14]/40 text-[#39FF14] font-semibold text-sm">
                  This is your listed item
                </div>
              ) : item.status === 'AVAILABLE' ? (
                <button
                  onClick={() => {
                    setSelectedItemForDetail(null);
                    setSelectedItemForRequest(item);
                  }}
                  className="flex-1 py-3 rounded-xl bg-[#39FF14] text-black font-black text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center justify-center gap-2"
                >
                  <span>Request This Item</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex-1 py-3 text-center rounded-xl bg-[#111A12] border border-white/10 text-[#A0A8A0] text-sm">
                  Item is currently {item.status.toLowerCase()}
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
