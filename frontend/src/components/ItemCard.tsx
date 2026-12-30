import React from 'react';
import { 
  Heart, 
  MapPin, 
  Tag, 
  ShieldCheck, 
  ArrowUpRight, 
  Leaf, 
  Star, 
  Eye, 
  RotateCw,
  Flag
} from 'lucide-react';
import { Item } from '../types';
import { useApp } from '../context/AppContext';

interface ItemCardProps {
  item: Item;
}

export const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const { 
    currentUser, 
    savedItemIds, 
    toggleSaveItem, 
    setSelectedItemForDetail, 
    setSelectedItemForRequest,
    setItemToReport,
    setIsReportModalOpen
  } = useApp();

  const isSaved = savedItemIds.includes(item.id);
  const isOwner = item.ownerId === currentUser.id;

  // Condition Badge Color Helper
  const getConditionColor = (cond: string) => {
    switch (cond) {
      case 'New':
        return 'bg-emerald-500/20 text-[#39FF14] border-emerald-500/40';
      case 'Like New':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      case 'Good':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/40';
      case 'Fair':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default:
        return 'bg-neutral-800 text-neutral-300 border-neutral-700';
    }
  };

  // Transaction Type Badge
  const renderListingTypeBadge = () => {
    if (item.listingType === 'Donate') {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-black tracking-wide bg-[#39FF14] text-black shadow-neon-sm">
          FREE DONATION
        </span>
      );
    }
    if (item.listingType === 'Exchange') {
      return (
        <span className="px-2.5 py-1 rounded-full text-xs font-bold tracking-wide bg-purple-500/20 text-purple-300 border border-purple-500/40 flex items-center gap-1">
          <RotateCw className="w-3 h-3" />
          EXCHANGE
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full text-xs font-extrabold tracking-wide bg-[#111A12] text-[#39FF14] border border-[#39FF14]/50 shadow-neon-sm font-mono">
        ${item.price}
      </span>
    );
  };

  // Availability Badge
  const renderAvailabilityBadge = () => {
    switch (item.status) {
      case 'AVAILABLE':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30">
            AVAILABLE
          </span>
        );
      case 'REQUESTED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-400 border border-amber-500/40">
            PENDING REQUEST
          </span>
        );
      case 'ACCEPTED':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">
            IN HANDOVER
          </span>
        );
      case 'HANDED OVER':
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-neutral-800 text-neutral-400 border border-neutral-700">
            CIRCULATED
          </span>
        );
    }
  };

  return (
    <div className="group relative rounded-2xl bg-[#111A12] border border-[#39FF14]/20 hover:border-[#39FF14]/60 transition-all duration-300 flex flex-col overflow-hidden shadow-neon-card hover:shadow-neon-card-hover">
      
      {/* Top Image Box */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B110B]">
        <img
          src={item.images[0]}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111A12] via-transparent to-black/60" />

        {/* Top Badges Floating */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center gap-1.5">
            {renderListingTypeBadge()}
            {renderAvailabilityBadge()}
          </div>

          {/* Action Buttons: Save & Quick Detail */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleSaveItem(item.id);
              }}
              title={isSaved ? 'Remove from Saved' : 'Save for later'}
              className={`p-2 rounded-xl backdrop-blur-md transition-all ${
                isSaved 
                  ? 'bg-rose-500 text-white shadow-[0_0_12px_rgba(244,63,94,0.6)]' 
                  : 'bg-black/60 text-white/80 hover:text-white hover:bg-black/80'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Environmental Offset Tag */}
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-black/75 backdrop-blur-md border border-[#39FF14]/30 text-[10px] text-[#A3FF6F] font-mono">
          <Leaf className="w-3 h-3 text-[#39FF14]" />
          <span>Averts ~{item.ecoSavings.co2SavedKg} kg CO₂e</span>
        </div>
      </div>

      {/* Card Content Area */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        
        <div>
          {/* Category & Condition */}
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#A0A8A0]">
              {item.category}
            </span>
            <span className={`px-2 py-0.5 rounded text-[10px] font-medium border ${getConditionColor(item.condition)}`}>
              {item.condition}
            </span>
          </div>

          {/* Item Title */}
          <h3 
            onClick={() => setSelectedItemForDetail(item)}
            className="text-base font-bold text-white hover:text-[#39FF14] transition-colors line-clamp-2 cursor-pointer leading-snug"
            title={item.title}
          >
            {item.title}
          </h3>

          {/* Description snippet */}
          <p className="text-xs text-[#A0A8A0] mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>

          {/* Desired Exchange Mention (if applicable) */}
          {item.listingType === 'Exchange' && item.desiredExchangeFor && (
            <div className="mt-2 p-2 rounded-lg bg-purple-950/30 border border-purple-500/25 text-[11px] text-purple-200">
              <span className="font-semibold text-purple-300">Wants: </span>
              <span className="italic">{item.desiredExchangeFor}</span>
            </div>
          )}
        </div>

        {/* Pickup Spot */}
        <div className="pt-2 border-t border-[#39FF14]/10 flex items-center gap-1.5 text-xs text-[#A0A8A0]">
          <MapPin className="w-3.5 h-3.5 text-[#39FF14] shrink-0" />
          <span className="truncate">{item.pickupLocation}</span>
        </div>

        {/* Owner Info & Request CTA Row */}
        <div className="pt-2 border-t border-[#39FF14]/10 flex items-center justify-between gap-2">
          
          {/* Owner Details */}
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={item.ownerAvatar}
              alt={item.ownerName}
              className="w-7 h-7 rounded-lg object-cover ring-1 ring-[#39FF14]/30 shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-white truncate">
                  {item.ownerName.split(' ')[0]}
                </span>
                <ShieldCheck className="w-3 h-3 text-[#39FF14] shrink-0" />
              </div>
              <div className="flex items-center gap-1 text-[10px] text-[#A0A8A0]">
                <span>⭐ {item.ownerRating}</span>
                <span>•</span>
                <span className="truncate">{item.ownerMajor.split(' ')[0]}</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSelectedItemForDetail(item)}
              title="View full details"
              className="p-2 rounded-xl bg-[#0B110B] border border-[#39FF14]/20 hover:border-[#39FF14] text-[#A0A8A0] hover:text-white transition-all"
            >
              <Eye className="w-4 h-4" />
            </button>

            {isOwner ? (
              <span className="px-3 py-2 rounded-xl bg-[#0B110B] border border-[#39FF14]/40 text-[#39FF14] text-xs font-semibold">
                Your Item
              </span>
            ) : item.status === 'AVAILABLE' ? (
              <button
                onClick={() => setSelectedItemForRequest(item)}
                className="px-3.5 py-2 rounded-xl bg-[#39FF14] text-black font-extrabold text-xs hover:bg-[#A3FF6F] shadow-neon-sm transition-all flex items-center gap-1 whitespace-nowrap"
              >
                <span>Request</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                disabled
                className="px-3 py-2 rounded-xl bg-[#0B110B] border border-white/10 text-[#A0A8A0] text-xs font-medium cursor-not-allowed opacity-60"
              >
                {item.status === 'REQUESTED' ? 'In Review' : 'Claimed'}
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
