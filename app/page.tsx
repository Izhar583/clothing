'use client';

import React, { useState, useMemo } from 'react';
import { UNSTITCHED_SUITS, UnstitchedSuit } from '@/data/unstitchedSuits';
import { ZellburyNavbar } from '@/components/zellbury/ZellburyNavbar';
import { CategoryThumbnailPills } from '@/components/zellbury/CategoryThumbnailPills';
import { FabricFilterBar } from '@/components/zellbury/FabricFilterBar';
import { ZellburySuitCard } from '@/components/zellbury/ZellburySuitCard';
import { ZellburyTrustStats } from '@/components/zellbury/ZellburyTrustStats';
import { ZellburyFooter } from '@/components/zellbury/ZellburyFooter';
import { ZellburyDetailsModal } from '@/components/zellbury/ZellburyDetailsModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { FabricGuideModal } from '@/components/FabricGuideModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { Search, X, RotateCcw } from 'lucide-react';

export default function UnstitchedSuitsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedSuitForModal, setSelectedSuitForModal] = useState<UnstitchedSuit | null>(null);

  // Filter logic
  const filteredSuits = useMemo(() => {
    return UNSTITCHED_SUITS.filter((suit) => {
      // Category
      if (selectedCategory !== 'all' && suit.category !== selectedCategory) {
        return false;
      }
      // Season
      if (selectedSeason !== 'all' && suit.season !== selectedSeason) {
        return false;
      }
      // Color
      if (selectedColor !== 'all') {
        const colorLower = suit.colorName.toLowerCase();
        if (selectedColor === 'black' && !colorLower.includes('black')) return false;
        if (selectedColor === 'white' && !colorLower.includes('white') && !colorLower.includes('ecru')) return false;
        if (selectedColor === 'cream' && !colorLower.includes('cream') && !colorLower.includes('almond') && !colorLower.includes('boski')) return false;
        if (selectedColor === 'navy' && !colorLower.includes('navy') && !colorLower.includes('blue')) return false;
        if (selectedColor === 'charcoal' && !colorLower.includes('charcoal') && !colorLower.includes('grey') && !colorLower.includes('graphite')) return false;
        if (selectedColor === 'olive' && !colorLower.includes('olive') && !colorLower.includes('sage') && !colorLower.includes('khaki')) return false;
      }
      // Price range
      if (selectedPriceRange !== 'all') {
        if (selectedPriceRange === 'under3000' && suit.price >= 3000) return false;
        if (selectedPriceRange === '3000to4000' && (suit.price < 3000 || suit.price > 4000)) return false;
        if (selectedPriceRange === 'above4000' && suit.price <= 4000) return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = suit.name.toLowerCase().includes(q);
        const matchesEmbossed = suit.embossedName.toLowerCase().includes(q);
        const matchesColor = suit.colorName.toLowerCase().includes(q);
        const matchesFabric = suit.fabric.toLowerCase().includes(q);
        const matchesDesc = suit.description.toLowerCase().includes(q);
        if (!matchesName && !matchesEmbossed && !matchesColor && !matchesFabric && !matchesDesc) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });
  }, [selectedCategory, selectedSeason, selectedColor, selectedPriceRange, sortBy, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedSeason('all');
    setSelectedColor('all');
    setSelectedPriceRange('all');
    setSortBy('featured');
    setSearchQuery('');
  };

  const hasActiveFilters = 
    selectedCategory !== 'all' || 
    selectedSeason !== 'all' || 
    selectedColor !== 'all' || 
    selectedPriceRange !== 'all' || 
    searchQuery.trim() !== '';

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 selection:bg-amber-200">
      
      {/* 1. Top Navbar */}
      <ZellburyNavbar
        onOpenSearch={() => setIsSearchOpen(true)}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* 2. Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 w-full pb-16">
        
        {/* Category Header & Visual Category Thumbnails Row */}
        <CategoryThumbnailPills
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        {/* Filter & Sort Bar */}
        <FabricFilterBar
          totalItems={filteredSuits.length}
          selectedSeason={selectedSeason}
          onSelectSeason={setSelectedSeason}
          selectedColor={selectedColor}
          onSelectColor={setSelectedColor}
          selectedPriceRange={selectedPriceRange}
          onSelectPriceRange={setSelectedPriceRange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onResetFilters={resetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        {/* Product Cards Grid matching the Zellbury screenshot */}
        {filteredSuits.length === 0 ? (
          <div className="bg-stone-50 rounded-2xl p-12 text-center border border-stone-200 my-8 space-y-3 max-w-md mx-auto">
            <h3 className="font-serif text-lg font-bold text-stone-800">
              No unstitched suits found
            </h3>
            <p className="text-xs text-stone-500">
              Try adjusting your filter options or clear the search query.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2 bg-stone-900 text-white rounded-full text-xs font-semibold hover:bg-stone-800"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 pt-2">
            {filteredSuits.map((suit) => (
              <ZellburySuitCard
                key={suit.id}
                suit={suit}
                onOpenDetails={(s) => setSelectedSuitForModal(s)}
              />
            ))}
          </div>
        )}

      </main>

      {/* 3. Style That Moves With You - Pakistani Trust Banner */}
      <ZellburyTrustStats />

      {/* 4. Purpose Statement & Footer */}
      <ZellburyFooter />

      {/* Fabric Details Modal */}
      <ZellburyDetailsModal
        suit={selectedSuitForModal}
        onClose={() => setSelectedSuitForModal(null)}
      />

      {/* Instant Search Drawer */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-24 px-4 animate-fadeIn">
          <div 
            className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-stone-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Search Unstitched Suits
              </span>
              <button onClick={() => setIsSearchOpen(false)} className="p-1 text-stone-400 hover:text-stone-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative mt-4">
              <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                placeholder="Search legacy, boski, latha, supreme, marvel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') setIsSearchOpen(false); }}
                className="w-full pl-11 pr-4 py-2.5 text-xs bg-stone-50 border border-stone-200 rounded-xl focus:outline-hidden focus:border-stone-900"
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
              <span className="text-stone-400 self-center">Popular:</span>
              <button 
                onClick={() => { setSearchQuery('boski'); setIsSearchOpen(false); }}
                className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Royal Boski
              </button>
              <button 
                onClick={() => { setSearchQuery('latha'); setIsSearchOpen(false); }}
                className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Egyptian Latha
              </button>
              <button 
                onClick={() => { setSearchQuery('supreme'); setIsSearchOpen(false); }}
                className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Supreme Black
              </button>
              <button 
                onClick={() => { setSearchQuery('merino'); setIsSearchOpen(false); }}
                className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Merino Wool
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Shopping Bag, Cash on Delivery Checkout & WhatsApp */}
      <CartDrawer />
      <CheckoutModal />
      <FabricGuideModal />
      <WhatsAppFloat />

    </div>
  );
}
