import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  Sparkles, 
  RotateCcw, 
  BookOpen, 
  Calculator, 
  FlaskConical, 
  Cpu, 
  Layers, 
  CheckCircle2, 
  DollarSign, 
  ArrowUpDown,
  ShoppingBag,
  Leaf
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ItemCard } from './ItemCard';
import { CATEGORIES } from '../services/dataService';
import { ItemCategory } from '../types';

export const Marketplace: React.FC = () => {
  const { 
    items, 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory, 
    selectedCondition, 
    setSelectedCondition, 
    selectedType, 
    setSelectedType, 
    sortBy, 
    setSortBy,
    runNaturalLanguageAIQuery,
    setIsAddItemOpen
  } = useApp();

  const [maxPrice, setMaxPrice] = useState<number>(100);
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  // Category Icon Mapper
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'Engineering Textbooks':
      case 'General Books':
        return BookOpen;
      case 'Scientific Calculators':
        return Calculator;
      case 'Lab Equipment':
      case 'Lab Coats':
        return FlaskConical;
      case 'Electronics':
        return Cpu;
      default:
        return Layers;
    }
  };

  // Filtered & Sorted items computation
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // 1. Search query (title, description, category, tags)
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesLocation = item.pickupLocation.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesCat && !matchesLocation) {
          return false;
        }
      }

      // 2. Category
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // 3. Condition
      if (selectedCondition !== 'All' && item.condition !== selectedCondition) {
        return false;
      }

      // 4. Listing Type
      if (selectedType !== 'All' && item.listingType !== selectedType) {
        return false;
      }

      // 5. Price filter for resale items
      if (item.listingType === 'Resale' && (item.price || 0) > maxPrice) {
        return false;
      }

      // 6. Only Available filter
      if (onlyAvailable && item.status !== 'AVAILABLE') {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === 'price-low') {
        return (a.price || 0) - (b.price || 0);
      }
      if (sortBy === 'price-high') {
        return (b.price || 0) - (a.price || 0);
      }
      if (sortBy === 'saved') {
        return b.savedCount - a.savedCount;
      }
      return 0;
    });
  }, [items, searchQuery, selectedCategory, selectedCondition, selectedType, maxPrice, onlyAvailable, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSelectedType('All');
    setMaxPrice(100);
    setOnlyAvailable(false);
    setSortBy('newest');
  };

  const activeFiltersCount = 
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedCondition !== 'All' ? 1 : 0) +
    (selectedType !== 'All' ? 1 : 0) +
    (maxPrice < 100 ? 1 : 0) +
    (onlyAvailable ? 1 : 0) +
    (searchQuery ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#050805] py-8 lg:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Marketplace Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#39FF14]/15">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold bg-[#39FF14]/15 text-[#39FF14] border border-[#39FF14]/30">
                SDG 12 CAMPUS MARKETPLACE
              </span>
              <span className="text-xs text-[#A0A8A0]">
                • {filteredItems.length} items found
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white font-display mt-2">
              Campus Reuse Catalog
            </h1>
            <p className="text-sm text-[#A0A8A0] mt-1 max-w-xl">
              Browse textbooks, electronics, scientific tools, and supplies passed on by your fellow students.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAddItemOpen(true)}
              className="px-5 py-2.5 rounded-xl bg-[#39FF14] text-black font-extrabold text-sm hover:bg-[#A3FF6F] shadow-neon transition-all flex items-center gap-2"
            >
              <span>+ List New Item</span>
            </button>
          </div>
        </div>

        {/* Category Horizontal Scroll Pills */}
        <div className="py-6 flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
              selectedCategory === 'All'
                ? 'bg-[#39FF14] text-black shadow-neon-sm font-bold'
                : 'bg-[#111A12] border border-[#39FF14]/20 text-[#A0A8A0] hover:text-white hover:border-[#39FF14]/50'
            }`}
          >
            <span>All Categories</span>
            <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-black/20 text-current">
              {items.length}
            </span>
          </button>

          {CATEGORIES.map((cat) => {
            const count = items.filter(i => i.category === cat).length;
            const Icon = getCategoryIcon(cat);
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#39FF14] text-black shadow-neon-sm font-bold'
                    : 'bg-[#111A12] border border-[#39FF14]/20 text-[#A0A8A0] hover:text-white hover:border-[#39FF14]/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isSelected ? 'bg-black/25 text-black' : 'bg-white/5 text-[#A0A8A0]'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Controls Bar */}
        <div className="p-4 rounded-2xl bg-[#0B110B] border border-[#39FF14]/20 mb-8 space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            
            {/* Natural Language / Keyword Search */}
            <div className="md:col-span-6 relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#39FF14]">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search items, titles, authors, course codes or locations..."
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white placeholder-[#A0A8A0]/60 text-sm focus:outline-none focus:border-[#39FF14] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#A0A8A0] hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Transaction Type Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
              >
                <option value="All">All Types</option>
                <option value="Donate">Donate (Free)</option>
                <option value="Exchange">Exchange</option>
                <option value="Resale">Optional Resale</option>
              </select>
            </div>

            {/* Condition Filter */}
            <div className="md:col-span-2">
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
              >
                <option value="All">All Conditions</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>

            {/* Sorting */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full py-2.5 px-3 rounded-xl bg-[#111A12] border border-[#39FF14]/30 text-white text-xs sm:text-sm focus:outline-none focus:border-[#39FF14]"
              >
                <option value="newest">Recently Added</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="saved">Most Saved</option>
              </select>
            </div>

          </div>

          {/* Secondary Filter Row: Price Slider & Quick Toggles */}
          <div className="pt-3 border-t border-[#39FF14]/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            
            {/* Price Slider */}
            <div className="flex items-center gap-3">
              <span className="text-[#A0A8A0] whitespace-nowrap">Max Resale Price:</span>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-[#39FF14] w-28 sm:w-36 cursor-pointer"
              />
              <span className="font-mono font-bold text-[#39FF14]">${maxPrice}</span>
            </div>

            {/* Only Available Toggle */}
            <label className="flex items-center gap-2 cursor-pointer text-white">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
                className="rounded border-[#39FF14]/40 text-[#39FF14] focus:ring-[#39FF14] bg-[#111A12] w-4 h-4"
              />
              <span className="text-xs text-[#A0A8A0]">Only show available items</span>
            </label>

            {/* Active Filters Clear Button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111A12] border border-[#39FF14]/30 text-[#39FF14] hover:bg-[#39FF14]/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Filters ({activeFiltersCount})</span>
              </button>
            )}

          </div>

        </div>

        {/* Marketplace Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-16 text-center rounded-3xl bg-[#0B110B] border border-[#39FF14]/20 p-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-[#111A12] border border-[#39FF14]/30 flex items-center justify-center text-[#39FF14]">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white font-display">No matching campus items found</h3>
            <p className="text-sm text-[#A0A8A0] max-w-md mx-auto">
              We couldn't find items matching your current filters. Try searching for broader terms or list this item yourself!
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#111A12] border border-[#39FF14]/40 text-white text-xs hover:border-[#39FF14]"
              >
                Clear all filters
              </button>
              <button
                onClick={() => setIsAddItemOpen(true)}
                className="px-4 py-2 rounded-xl bg-[#39FF14] text-black font-bold text-xs hover:bg-[#A3FF6F]"
              >
                List what you need
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
