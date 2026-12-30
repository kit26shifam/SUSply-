import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Sparkles, 
  Leaf, 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  Image as ImageIcon,
  RotateCw,
  MapPin,
  HelpCircle
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, CAMPUS_PICKUP_SPOTS, simulateAISmartAnalysis } from '../services/dataService';
import { ItemCategory, ItemCondition, ListingType } from '../types';

export const AddItemModal: React.FC = () => {
  const { isAddItemOpen, setIsAddItemOpen, addNewItem, currentUser } = useApp();

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Engineering Textbooks');
  const [description, setDescription] = useState('');
  const [condition, setCondition] = useState<ItemCondition>('Like New');
  const [listingType, setListingType] = useState<ListingType>('Donate');
  const [price, setPrice] = useState<number>(15);
  const [desiredExchangeFor, setDesiredExchangeFor] = useState('');
  const [pickupLocation, setPickupLocation] = useState(CAMPUS_PICKUP_SPOTS[0]);
  const [imageUrl, setImageUrl] = useState('');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80'
  ]);
  
  // AI analysis state
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiSuggestions, setAiSuggestions] = useState<any>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (!isAddItemOpen) return null;

  // Preset quick fill options for instant demonstration
  const samplePresets = [
    {
      label: 'TI-84 Plus CE Calculator',
      title: 'Texas Instruments TI-84 Plus CE (Color Screen)',
      category: 'Scientific Calculators' as ItemCategory,
      condition: 'Like New' as ItemCondition,
      listingType: 'Resale' as ListingType,
      price: 35,
      description: 'Used for Calc II and Differential Equations. Fully functional with charger cable and protective slipcase.',
      image: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80'
    },
    {
      label: 'Lab Coat (100% Cotton)',
      title: 'Heavyweight Unisex Cotton Chemistry Lab Coat (Medium)',
      category: 'Lab Coats' as ItemCategory,
      condition: 'Good' as ItemCondition,
      listingType: 'Donate' as ListingType,
      price: 0,
      description: 'Freshly dry-cleaned campus lab coat. Complies with chemistry and microbiology course lab standards.',
      image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=600&auto=format&fit=crop&q=80'
    },
    {
      label: 'CLRS Algorithms Bible',
      title: 'Introduction to Algorithms (CLRS 3rd Edition)',
      category: 'Engineering Textbooks' as ItemCategory,
      condition: 'Good' as ItemCondition,
      listingType: 'Exchange' as ListingType,
      desiredExchangeFor: 'Operating Systems or Deep Learning books',
      description: 'Essential core CS algorithms textbook. Solid binding, no highlighting on problem sets.',
      image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3777a?w=600&auto=format&fit=crop&q=80'
    }
  ];

  const handleApplyPreset = (preset: typeof samplePresets[0]) => {
    setTitle(preset.title);
    setCategory(preset.category);
    setCondition(preset.condition);
    setListingType(preset.listingType);
    setPrice(preset.price || 0);
    setDescription(preset.description);
    if (preset.desiredExchangeFor) setDesiredExchangeFor(preset.desiredExchangeFor);
    setImages([preset.image]);
    setImageUrl(preset.image);
    handleTriggerAIAnalysis(preset.title, preset.description);
  };

  // Trigger AI Assistant Analysis
  const handleTriggerAIAnalysis = (t = title, d = description) => {
    if (!t.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = simulateAISmartAnalysis(t, d);
      setAiSuggestions(result);
      setCategory(result.suggestedCategory);
      setCondition(result.suggestedCondition);
      if (listingType === 'Resale' && !price) {
        setPrice(Math.round((result.suggestedPriceRange.min + result.suggestedPriceRange.max) / 2));
      }
      setIsAnalyzing(false);
    }, 600);
  };

  const handleAddCustomImage = () => {
    if (imageUrl.trim()) {
      setImages([imageUrl.trim()]);
    }
  };

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!title.trim()) errs.title = 'Item title is required';
    if (!description.trim()) errs.description = 'Please describe condition, usage, and reason for passing on';
    if (listingType === 'Resale' && (!price || price <= 0)) {
      errs.price = 'Please specify a fair student resale price ($1-$150)';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    addNewItem({
      title,
      category,
      description,
      condition,
      listingType,
      price: listingType === 'Resale' ? Number(price) : 0,
      desiredExchangeFor: listingType === 'Exchange' ? desiredExchangeFor : undefined,
      images,
      pickupLocation
    });

    setIsAddItemOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl rounded-3xl bg-[#0B110B] border border-[#39FF14]/30 shadow-2xl overflow-hidden my-8 p-6 sm:p-8">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#39FF14]/15">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-[#111A12] border border-[#39FF14]/40 flex items-center justify-center text-[#39FF14]">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white font-display">Pass On An Item</h2>
              <p className="text-xs text-[#A0A8A0]">List academic supplies for your campus community</p>
            </div>
          </div>
          <button
            onClick={() => setIsAddItemOpen(false)}
            className="p-2 rounded-full bg-[#111A12] text-[#A0A8A0] hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Click Sample Preload Bar */}
        <div className="mt-4 p-3 rounded-2xl bg-[#111A12]/80 border border-[#39FF14]/20 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-[#A3FF6F] font-mono font-medium">⚡ Quick Fill Demo:</span>
          <div className="flex flex-wrap gap-2">
            {samplePresets.map((p, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleApplyPreset(p)}
                className="px-2.5 py-1 rounded-lg bg-[#050805] border border-[#39FF14]/30 text-white hover:text-[#39FF14] hover:border-[#39FF14] transition-all"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          
          {/* Item Title & AI Analyze Button */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
              Item Name / Model *
            </label>
            <div className="relative flex items-center">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => handleTriggerAIAnalysis()}
                placeholder="e.g. Casio fx-991EX Scientific Calculator or Chem Lab Coat"
                className={`w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border text-white text-sm focus:outline-none focus:border-[#39FF14] transition-all ${
                  errors.title ? 'border-rose-500' : 'border-[#39FF14]/25'
                }`}
              />
              <button
                type="button"
                onClick={() => handleTriggerAIAnalysis()}
                disabled={isAnalyzing || !title.trim()}
                title="AI Auto-Detect Category & Carbon Impact"
                className="absolute right-2 px-3 py-1.5 rounded-lg bg-[#39FF14]/15 border border-[#39FF14]/40 text-[#39FF14] hover:bg-[#39FF14]/30 text-xs font-semibold flex items-center gap-1 transition-all disabled:opacity-40"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isAnalyzing ? 'Analyzing...' : 'AI Assist'}</span>
              </button>
            </div>
            {errors.title && (
              <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.title}
              </p>
            )}
          </div>

          {/* AI Suggestions Pill Bar (if analyzed) */}
          {aiSuggestions && (
            <div className="p-3 rounded-xl bg-emerald-950/25 border border-[#39FF14]/30 text-xs text-white space-y-1.5 animate-in fade-in">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#39FF14] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Suggested Eco-Impact:
                </span>
                <span className="font-mono text-[#A3FF6F]">
                  ~{aiSuggestions.estimatedCarbonOffsetKg} kg CO₂e offset
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {aiSuggestions.tags.map((t: string) => (
                  <span key={t} className="px-2 py-0.5 rounded-md bg-[#111A12] text-[10px] text-[#A0A8A0] border border-white/5">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Category & Condition Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Category */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Condition */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
                Physical Condition *
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ItemCondition)}
                className="w-full px-3 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
              >
                <option value="New">New (Unopened / Never Used)</option>
                <option value="Like New">Like New (Mint / Used 1-2 times)</option>
                <option value="Good">Good (Minor cosmetic wear, 100% functional)</option>
                <option value="Fair">Fair (Noticeable wear, fully usable)</option>
              </select>
            </div>

          </div>

          {/* Listing Type: Donate, Exchange, Resale */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-2">
              Listing Intention *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => { setListingType('Donate'); setPrice(0); }}
                className={`p-3 rounded-xl border text-center transition-all ${
                  listingType === 'Donate'
                    ? 'bg-[#39FF14]/15 border-[#39FF14] text-white shadow-neon-sm'
                    : 'bg-[#111A12] border-[#39FF14]/20 text-[#A0A8A0] hover:text-white'
                }`}
              >
                <span className="block text-xs font-bold text-[#39FF14]">DONATE</span>
                <span className="text-[10px] text-[#A0A8A0]">100% Free Gift</span>
              </button>

              <button
                type="button"
                onClick={() => setListingType('Exchange')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  listingType === 'Exchange'
                    ? 'bg-purple-500/20 border-purple-500 text-white shadow-sm'
                    : 'bg-[#111A12] border-[#39FF14]/20 text-[#A0A8A0] hover:text-white'
                }`}
              >
                <span className="block text-xs font-bold text-purple-300">EXCHANGE</span>
                <span className="text-[10px] text-[#A0A8A0]">Swap for gear</span>
              </button>

              <button
                type="button"
                onClick={() => setListingType('Resale')}
                className={`p-3 rounded-xl border text-center transition-all ${
                  listingType === 'Resale'
                    ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-sm'
                    : 'bg-[#111A12] border-[#39FF14]/20 text-[#A0A8A0] hover:text-white'
                }`}
              >
                <span className="block text-xs font-bold text-emerald-300">OPTIONAL RESALE</span>
                <span className="text-[10px] text-[#A0A8A0]">Student price</span>
              </button>
            </div>
          </div>

          {/* Resale Price Input */}
          {listingType === 'Resale' && (
            <div className="p-3.5 rounded-xl bg-[#111A12] border border-emerald-500/30 space-y-2">
              <label className="block text-xs font-mono uppercase tracking-wider text-emerald-300">
                Fair Student Price (USD $) *
              </label>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-white">$</span>
                <input
                  type="number"
                  min="1"
                  max="200"
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-32 px-3 py-2 rounded-lg bg-[#0B110B] border border-emerald-500/40 text-white text-sm focus:outline-none"
                />
                <span className="text-xs text-[#A0A8A0]">
                  Suggested affordable range: $10 - $40
                </span>
              </div>
              {errors.price && (
                <p className="text-xs text-rose-400">{errors.price}</p>
              )}
            </div>
          )}

          {/* Exchange Desired Input */}
          {listingType === 'Exchange' && (
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-purple-300 mb-1.5">
                What item(s) are you seeking in return?
              </label>
              <input
                type="text"
                value={desiredExchangeFor}
                onChange={(e) => setDesiredExchangeFor(e.target.value)}
                placeholder="e.g. TI-84 calculator, Organic Chemistry notes, or iPad pencil"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border border-purple-500/30 text-white text-sm focus:outline-none focus:border-purple-400"
              />
            </div>
          )}

          {/* Description */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
              Item Details & Course Context *
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="State edition, course requirement, accessories included, and current working status..."
              className={`w-full px-3.5 py-2.5 rounded-xl bg-[#111A12] border text-white text-sm focus:outline-none focus:border-[#39FF14] ${
                errors.description ? 'border-rose-500' : 'border-[#39FF14]/25'
              }`}
            />
            {errors.description && (
              <p className="text-xs text-rose-400 mt-1">{errors.description}</p>
            )}
          </div>

          {/* Campus Pickup Preference */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
              Campus Handover Location *
            </label>
            <select
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
            >
              {CAMPUS_PICKUP_SPOTS.map(spot => (
                <option key={spot} value={spot}>{spot}</option>
              ))}
            </select>
          </div>

          {/* Image Upload / Preview */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-[#A0A8A0] mb-1.5">
              Photo Preview & Image Link
            </label>
            <div className="flex gap-3 items-center">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#111A12] border border-[#39FF14]/30 shrink-0">
                <img
                  src={images[0]}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Paste image URL (or use preset photo above)..."
                    className="flex-1 px-3 py-2 rounded-xl bg-[#111A12] border border-[#39FF14]/20 text-white text-xs focus:outline-none focus:border-[#39FF14]"
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomImage}
                    className="px-3 py-2 rounded-xl bg-[#111A12] border border-[#39FF14]/40 text-xs text-white hover:text-[#39FF14]"
                  >
                    Set
                  </button>
                </div>
                <p className="text-[10px] text-[#A0A8A0] mt-1">
                  High quality photos increase campus request rates by 84%.
                </p>
              </div>
            </div>
          </div>

          {/* Submit Actions */}
          <div className="pt-4 border-t border-[#39FF14]/15 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsAddItemOpen(false)}
              className="px-5 py-2.5 rounded-xl bg-[#111A12] text-[#A0A8A0] hover:text-white text-xs font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon transition-all"
            >
              Publish Campus Listing
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};
