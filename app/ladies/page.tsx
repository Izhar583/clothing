'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { HeroClean } from '@/components/HeroClean';
import { CategoryGrid } from '@/components/CategoryGrid';
import { NewArrivalsSection } from '@/components/NewArrivalsSection';
import { Newsletter } from '@/components/Newsletter';
import { CleanFooter } from '@/components/CleanFooter';
import { ProductModal } from '@/components/ProductModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { FabricGuideModal } from '@/components/FabricGuideModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { Search, X, Sparkles, ArrowLeft } from 'lucide-react';

export default function LadiesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Filter for ladies collection
  const ladiesProducts = useMemo(() => {
    return PRODUCTS.filter((product) => product.category !== 'men-unstitched');
  }, []);

  const filteredProducts = useMemo(() => {
    return ladiesProducts.filter((product) => {
      // Category match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesUrdu = product.urduName?.includes(query);
        const matchesFabric = product.fabric.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesPieces = product.pieces.toLowerCase().includes(query);

        if (!matchesName && !matchesUrdu && !matchesFabric && !matchesDesc && !matchesPieces) {
          return false;
        }
      }
      return true;
    });
  }, [ladiesProducts, selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2] text-stone-900 selection:bg-amber-200">
      
      {/* Top Banner with Switcher to Men's Eastern Collection */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link 
            href="/" 
            className="flex items-center gap-1.5 text-amber-300 hover:text-white transition-colors font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Switch to <strong>Men&apos;s Royal Eastern Store</strong></span>
          </Link>

          <span className="text-[11px] text-stone-400 hidden sm:inline">
            Riwayat Ladies Atelier • Free Nationwide Shipping over Rs. 3,500
          </span>
        </div>
      </div>

      {/* Hero Section with Integrated Header & Trust Strip */}
      <HeroClean
        onSelectCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Category Row (4 Cards) */}
      <CategoryGrid 
        onSelectCategory={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      {/* Category Filter Pills (clean and minimal) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex items-center justify-between border-b border-stone-200/60 pb-3">
          <div className="flex items-center gap-2 overflow-x-auto text-xs no-scrollbar py-1">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-stone-900 text-white font-medium shadow-xs'
                  : 'bg-white/80 hover:bg-white text-stone-600 border border-stone-200'
              }`}
            >
              All Ladies Fabrics ({ladiesProducts.length})
            </button>
            <button
              onClick={() => setSelectedCategory('women-festive')}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                selectedCategory === 'women-festive'
                  ? 'bg-stone-900 text-white font-medium shadow-xs'
                  : 'bg-white/80 hover:bg-white text-stone-600 border border-stone-200'
              }`}
            >
              Festive Chiffon
            </button>
            <button
              onClick={() => setSelectedCategory('women-lawn')}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                selectedCategory === 'women-lawn'
                  ? 'bg-stone-900 text-white font-medium shadow-xs'
                  : 'bg-white/80 hover:bg-white text-stone-600 border border-stone-200'
              }`}
            >
              Summer Lawn 3-Pc
            </button>
            <button
              onClick={() => setSelectedCategory('women-daily')}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                selectedCategory === 'women-daily'
                  ? 'bg-stone-900 text-white font-medium shadow-xs'
                  : 'bg-white/80 hover:bg-white text-stone-600 border border-stone-200'
              }`}
            >
              Co-ords &amp; 2-Piece
            </button>
            <button
              onClick={() => setSelectedCategory('women-winter')}
              className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                selectedCategory === 'women-winter'
                  ? 'bg-stone-900 text-white font-medium shadow-xs'
                  : 'bg-white/80 hover:bg-white text-stone-600 border border-stone-200'
              }`}
            >
              Pure Khaddar
            </button>
          </div>

          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-rose-600 hover:underline shrink-0 ml-4"
            >
              Clear search &ldquo;{searchQuery}&rdquo;
            </button>
          )}
        </div>
      </div>

      {/* Main Collection: New Arrivals Section */}
      <NewArrivalsSection
        products={filteredProducts}
        onSelectCategory={setSelectedCategory}
      />

      {/* Newsletter Signup (Stay in the Riwayat Circle) */}
      <Newsletter />

      {/* Clean Minimalist Footer */}
      <CleanFooter />

      {/* Search Overlay Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4 animate-fadeIn">
          <div 
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Search Ladies Collection
              </span>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-800 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative mt-4">
              <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                autoFocus
                placeholder="Search lawn, chiffon, organza, khaddar, co-ords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setIsSearchOpen(false);
                }}
                className="w-full pl-11 pr-4 py-3 text-sm bg-stone-50 border border-stone-200 rounded-2xl focus:outline-hidden focus:border-stone-900 text-stone-900"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="text-stone-400 self-center">Popular:</span>
              <button 
                onClick={() => { setSearchQuery('lawn'); setIsSearchOpen(false); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Lawn 3-Piece
              </button>
              <button 
                onClick={() => { setSearchQuery('chiffon'); setIsSearchOpen(false); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Festive Chiffon
              </button>
              <button 
                onClick={() => { setSearchQuery('khaddar'); setIsSearchOpen(false); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Pure Khaddar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <FabricGuideModal />
      <WhatsAppFloat />

    </div>
  );
}
