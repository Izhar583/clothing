'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  Scissors, 
  PhoneCall, 
  Menu, 
  X,
  Sparkles
} from 'lucide-react';

interface MensNavbarProps {
  onOpenSearch: () => void;
  activeFilter?: string;
  onSelectFilter?: (f: string) => void;
}

export function MensNavbar({ onOpenSearch, activeFilter, onSelectFilter }: MensNavbarProps) {
  const { cartCount, setIsCartOpen, wishlist, setIsFabricGuideOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-stone-950/95 backdrop-blur-md text-white border-b border-stone-800 shadow-md">
      {/* Top Announcement Bar */}
      <div className="bg-[#121212] text-stone-300 text-[11px] py-1.5 px-4 border-b border-stone-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="text-amber-400">🇵🇰</span>
            <span>Nationwide Cash on Delivery (COD) | <strong>FREE Delivery</strong> over Rs. 3,500</span>
          </div>

          <div className="flex items-center gap-4 text-stone-400 text-[11px]">
            <a 
              href="https://wa.me/923001234567?text=Assalam-o-Alaikum!%20I%20want%20to%20inquire%20about%20Men%20Eastern%20Unstitched%20fabrics."
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 hover:text-amber-300 transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-amber-400" />
              <span>UAN: +92 300 1234567</span>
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

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-2 cursor-pointer group">
            <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.22em] text-white uppercase group-hover:text-amber-300 transition-colors">
              Riwayat
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-stone-400 font-light hidden sm:inline">
              Men&apos;s Atelier
            </span>
          </Link>

          {/* Center Navigation Links matching the reference */}
          <nav className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-wider font-medium text-stone-300">
            <a href="#featured" className="hover:text-amber-300 transition-colors">Featured</a>
            <a href="#fabrics" className="hover:text-amber-300 transition-colors">Unstitched</a>
            <a href="#summer" className="hover:text-amber-300 transition-colors">Summer</a>
            <a href="#winter" className="hover:text-amber-300 transition-colors">Winter</a>
            <a href="#shawls" className="hover:text-amber-300 transition-colors">Shawls</a>
            <a href="#waistcoats" className="hover:text-amber-300 transition-colors">Waistcoat</a>
            <a href="#caps" className="hover:text-amber-300 transition-colors">Caps</a>
            <a href="#fragrances" className="hover:text-amber-300 transition-colors">Fragrances</a>
            
            {/* Direct Switcher to Ladies Store */}
            <Link 
              href="/ladies"
              className="flex items-center gap-1.5 px-3 py-1 bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border border-amber-400/30 rounded-full transition-all normal-case tracking-normal text-xs font-semibold"
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>Ladies Store</span>
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3 sm:gap-4 text-stone-300">
            <button 
              onClick={onOpenSearch} 
              className="hover:text-white p-1"
              title="Search Men's Collection"
            >
              <Search className="w-4 h-4" />
            </button>
            <button 
              onClick={() => alert(`You have ${wishlist.length} item(s) in your favorites.`)} 
              className="relative hover:text-white p-1"
              title="Wishlist"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-stone-900 font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)} 
              className="relative hover:text-white p-1"
              title="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-stone-900 font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-stone-900 border-t border-stone-800 px-4 py-4 space-y-3 text-xs tracking-wider uppercase font-medium">
          <a href="#featured" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Featured Collection</a>
          <a href="#fabrics" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Unstitched Fabrics</a>
          <a href="#summer" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Summer Collection</a>
          <a href="#winter" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Winter Karandi</a>
          <a href="#shawls" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Pashmina Shawls</a>
          <a href="#waistcoats" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Waistcoats</a>
          <a href="#caps" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Karakuli Caps</a>
          <a href="#fragrances" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-amber-300">Oud &amp; Fragrances</a>
          
          <div className="pt-2 border-t border-stone-800">
            <Link 
              href="/ladies"
              className="w-full py-2 px-3 bg-amber-400 text-stone-950 font-bold rounded-lg flex items-center justify-center gap-1.5 normal-case"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Ladies Unstitched Store</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
