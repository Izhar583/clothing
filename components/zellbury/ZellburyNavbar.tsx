'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { 
  Menu, 
  Search, 
  User, 
  ShoppingBag, 
  Heart, 
  X,
  Scissors,
  PhoneCall,
  Sparkles
} from 'lucide-react';

interface ZellburyNavbarProps {
  onOpenSearch: () => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export function ZellburyNavbar({ onOpenSearch, selectedCategory, onSelectCategory }: ZellburyNavbarProps) {
  const { cartCount, setIsCartOpen, wishlist, setIsFabricGuideOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
      {/* Top Notice Bar */}
      <div className="bg-stone-900 text-stone-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-[11px]">
          <div className="flex items-center gap-2">
            <span>🇵🇰</span>
            <span>Nationwide Cash on Delivery (COD) | <strong>FREE Delivery</strong> over Rs. 3,500</span>
          </div>

          <div className="flex items-center gap-4 text-stone-300">
            <a 
              href="https://wa.me/923001234567?text=Assalam-o-Alaikum!%20I%20have%20an%20inquiry%20regarding%20Men%20Unstitched%20Suits." 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 hover:text-white"
            >
              <PhoneCall className="w-3 h-3 text-amber-400" />
              <span>WhatsApp: +92 300 1234567</span>
            </a>
            <span className="hidden sm:inline">•</span>
            <button
              onClick={() => setIsFabricGuideOpen(true)}
              className="flex items-center gap-1 hover:text-amber-300 font-medium"
            >
              <Scissors className="w-3 h-3 text-amber-400" />
              <span>Darzi &amp; Shrink Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation (Zellbury minimal header style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between">
          
          {/* Left: Mobile Drawer Trigger / Category Nav */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-stone-700 hover:text-stone-950"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Quick Category link chips for desktop */}
            <nav className="hidden md:flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-stone-600 pl-4 border-l border-stone-200">
              <button 
                onClick={() => onSelectCategory('all')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'all' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                All Unstitched
              </button>
              <button 
                onClick={() => onSelectCategory('blended')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'blended' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                Blended
              </button>
              <button 
                onClick={() => onSelectCategory('cotton')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'cotton' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                Cotton
              </button>
              <button 
                onClick={() => onSelectCategory('boski')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'boski' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                Royal Boski
              </button>
              <button 
                onClick={() => onSelectCategory('karandi')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'karandi' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                Karandi
              </button>
              <button 
                onClick={() => onSelectCategory('latha')} 
                className={`hover:text-stone-950 transition-colors ${selectedCategory === 'latha' ? 'text-stone-950 font-bold underline underline-offset-4' : ''}`}
              >
                Latha
              </button>
            </nav>
          </div>

          {/* Center: Brand Logo */}
          <div 
            onClick={() => onSelectCategory('all')} 
            className="cursor-pointer text-center"
          >
            <span className="font-serif text-2xl sm:text-3xl font-black tracking-[0.25em] text-stone-900 uppercase">
              Riwayat
            </span>
          </div>

          {/* Right: Search, Account, Wishlist, Bag */}
          <div className="flex items-center gap-3 sm:gap-4 text-stone-800">
            <button 
              onClick={onOpenSearch} 
              className="p-1 hover:text-stone-950" 
              title="Search fabrics"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            
            <button 
              onClick={() => setIsFabricGuideOpen(true)} 
              className="p-1 hover:text-stone-950 hidden sm:block" 
              title="Tailor Guide"
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <button 
              onClick={() => alert(`You have ${wishlist.length} suit(s) in your saved list.`)} 
              className="relative p-1 hover:text-stone-950" 
              title="Wishlist"
            >
              <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-stone-900 text-white font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button 
              onClick={() => setIsCartOpen(true)} 
              className="relative p-1 hover:text-stone-950" 
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-black text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Slide-in Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-stone-50 border-t border-stone-200 px-4 py-4 space-y-2 text-xs font-semibold uppercase tracking-wider">
          <p className="text-[10px] text-stone-400 font-bold mb-2">Unstitched Collections</p>
          <button 
            onClick={() => { onSelectCategory('all'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'all' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            All Unstitched Suits
          </button>
          <button 
            onClick={() => { onSelectCategory('blended'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'blended' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Unstitched Blended (Wash &amp; Wear)
          </button>
          <button 
            onClick={() => { onSelectCategory('cotton'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'cotton' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Unstitched Combed Cotton
          </button>
          <button 
            onClick={() => { onSelectCategory('boski'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'boski' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Royal Boski (Silk Finish)
          </button>
          <button 
            onClick={() => { onSelectCategory('karandi'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'karandi' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Winter Slub Karandi
          </button>
          <button 
            onClick={() => { onSelectCategory('latha'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'latha' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Egyptian Giza Latha
          </button>
          <button 
            onClick={() => { onSelectCategory('wool'); setMobileMenuOpen(false); }}
            className={`w-full text-left p-2 rounded-lg ${selectedCategory === 'wool' ? 'bg-stone-900 text-white' : 'hover:bg-stone-200'}`}
          >
            Merino Wool Blend
          </button>
        </div>
      )}
    </header>
  );
}
