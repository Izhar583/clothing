'use client';

import React, { useState } from 'react';
import { MensNavbar } from '@/components/mens/MensNavbar';
import { MensHero } from '@/components/mens/MensHero';
import { FeaturedFabrics } from '@/components/mens/FeaturedFabrics';
import { SummerBanner } from '@/components/mens/SummerBanner';
import { WinterBanner } from '@/components/mens/WinterBanner';
import { ShawlSection } from '@/components/mens/ShawlSection';
import { WaistcoatAndCaps } from '@/components/mens/WaistcoatAndCaps';
import { LookbookAndReviews } from '@/components/mens/LookbookAndReviews';
import { CleanFooter } from '@/components/CleanFooter';
import { ProductModal } from '@/components/ProductModal';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { FabricGuideModal } from '@/components/FabricGuideModal';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { Search, X } from 'lucide-react';
import Link from 'next/link';

export default function MensHomePage() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-white text-stone-900 selection:bg-amber-200">
      
      {/* 1. Header & Navigation */}
      <MensNavbar onOpenSearch={() => setIsSearchOpen(true)} />

      {/* 2. Hero Section (Cinematic Gentleman in Salon) */}
      <MensHero />

      {/* 3. Featured Collection (Fabric Rolls & Swatches) */}
      <FeaturedFabrics />

      {/* 4. Summer Collection Banner */}
      <SummerBanner />

      {/* 5. Winter Collection Banner */}
      <WinterBanner />

      {/* 6. Handwoven Shawl Collection */}
      <ShawlSection />

      {/* 7. Waistcoat, Karakuli Caps & Oud Fragrances */}
      <WaistcoatAndCaps />

      {/* 8. Lookbook, Real Results & Store Locator */}
      <LookbookAndReviews />

      {/* 9. Ladies Collection Callout Banner */}
      <section className="bg-stone-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-stone-800 text-center">
        <div className="max-w-3xl mx-auto space-y-3">
          <span className="text-[11px] tracking-[0.3em] uppercase text-amber-400 font-semibold">
            Also Explore
          </span>
          <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
            Riwayat Ladies Unstitched Store
          </h3>
          <p className="text-xs text-stone-400 font-light max-w-lg mx-auto">
            Explore our bestselling Swiss Lawn 3-Piece, Luxury Festive Chiffon, Chikankari, and daily wear co-ords.
          </p>
          <div className="pt-2">
            <Link
              href="/ladies"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-stone-950 hover:bg-amber-300 text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg transition-all"
            >
              <span>Visit Ladies Collection →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Clean Footer */}
      <CleanFooter />

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-24 px-4 animate-fadeIn">
          <div 
            className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                Search Men&apos;s Eastern Collection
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
                placeholder="Search boski, latha, wash & wear, karandi, shawl..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 text-sm bg-stone-50 border border-stone-200 rounded-2xl focus:outline-hidden focus:border-stone-900 text-stone-900"
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="text-stone-400 self-center">Popular:</span>
              <button 
                onClick={() => { setSearchQuery('boski'); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Chinese Boski
              </button>
              <button 
                onClick={() => { setSearchQuery('latha'); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Egyptian Latha
              </button>
              <button 
                onClick={() => { setSearchQuery('shawl'); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Pashmina Shawl
              </button>
              <button 
                onClick={() => { setSearchQuery('karandi'); }}
                className="px-3 py-1 bg-stone-100 hover:bg-stone-200 rounded-full text-stone-700"
              >
                Slub Karandi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Global Interactive Modals & Drawers */}
      <ProductModal />
      <CartDrawer />
      <CheckoutModal />
      <FabricGuideModal />
      <WhatsAppFloat />

    </div>
  );
}
