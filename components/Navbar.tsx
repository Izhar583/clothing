'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingBag, 
  Heart, 
  Search, 
  PhoneCall, 
  Scissors, 
  Truck, 
  Sparkles,
  Menu,
  X
} from 'lucide-react';

interface NavbarProps {
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export function Navbar({ onSearchChange, selectedCategory, onSelectCategory }: NavbarProps) {
  const { cartCount, setIsCartOpen, wishlist, setIsFabricGuideOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
    onSearchChange(e.target.value);
  };

  const navCategories = [
    { id: 'all', label: 'All Fabrics' },
    { id: 'women-lawn', label: "Summer Lawn 3-Pc" },
    { id: 'women-festive', label: 'Festive & Chiffon' },
    { id: 'women-winter', label: 'Pure Khaddar' },
    { id: 'women-daily', label: 'Daily 2-Piece' },
    { id: 'men-unstitched', label: "Men's Boski & Latha" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-xs">
      {/* Top Announcement Bar */}
      <div className="bg-emerald-950 text-amber-200 text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-block animate-pulse">🇵🇰</span>
            <span>Cash on Delivery (COD) across Pakistan | <strong>FREE Delivery</strong> over Rs. 3,500</span>
          </div>
          <div className="flex items-center gap-4 text-emerald-200 text-[11px]">
            <a 
              href="https://wa.me/923001234567?text=Assalam-o-Alaikum,%20I%20have%20an%20inquiry%20about%20unstitched%20fabrics" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-white transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-emerald-400" />
              <span>Helpline: +92 300 1234567</span>
            </a>
            <span className="hidden md:inline">•</span>
            <button 
              onClick={() => setIsFabricGuideOpen(true)}
              className="hidden md:flex items-center gap-1 hover:text-amber-300 font-semibold underline underline-offset-2"
            >
              <Scissors className="w-3 h-3" />
              <span>Darzi & Tailoring Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4">
          
          {/* Mobile menu trigger */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-stone-700 hover:text-emerald-900 rounded-lg hover:bg-stone-100"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectCategory('all')}>
            <div className="w-10 h-10 rounded-full bg-emerald-900 text-amber-300 flex items-center justify-center font-serif text-xl font-bold shadow-sm ring-2 ring-amber-300/40">
              ر
            </div>
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-2xl font-black tracking-wider text-emerald-950 uppercase">
                  Riwayat
                </span>
                <span className="text-xs font-semibold text-amber-700 uppercase tracking-widest hidden sm:inline">
                  روایات
                </span>
              </div>
              <p className="text-[10px] text-stone-500 font-medium tracking-wide">
                Authentic Pakistani Unstitched Fabrics
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchValue}
                onChange={handleSearch}
                placeholder="Search lawn, chiffon, boski, khaddar, karandi..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-stone-50 border border-stone-200 rounded-full focus:outline-hidden focus:border-emerald-700 focus:bg-white focus:ring-2 focus:ring-emerald-700/10 transition-all text-stone-800 placeholder:text-stone-400"
              />
              {searchValue && (
                <button 
                  onClick={() => { setSearchValue(''); onSearchChange(''); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-xs bg-stone-200 rounded-full w-4 h-4 flex items-center justify-center"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Fabric Guide trigger */}
            <button
              onClick={() => setIsFabricGuideOpen(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 rounded-full border border-emerald-200/70 transition-colors"
              title="Tailor Yardage and Fabric Guide"
            >
              <Scissors className="w-3.5 h-3.5 text-emerald-700" />
              <span>Darzi Guide</span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => {
                alert(`You have ${wishlist.length} item(s) saved in your favorites.`);
              }}
              className="relative p-2 text-stone-700 hover:text-emerald-900 rounded-full hover:bg-stone-100 transition-colors"
              title="Saved items"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 text-[10px] bg-rose-600 text-white rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-emerald-900 hover:bg-emerald-800 text-amber-300 px-3.5 py-2 rounded-full shadow-xs hover:shadow-md transition-all active:scale-95"
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5 text-amber-300" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-2 bg-amber-400 text-emerald-950 font-black text-[11px] rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-white hidden sm:inline">Bag</span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-3 lg:hidden">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              value={searchValue}
              onChange={handleSearch}
              placeholder="Search lawn, chiffon, boski, khaddar..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:outline-hidden focus:border-emerald-700 text-stone-800"
            />
          </div>
        </div>

        {/* Category Navigation Bar (Desktop) */}
        <nav className="hidden md:flex items-center justify-center gap-1 mt-3 pt-2 border-t border-stone-100 overflow-x-auto text-xs font-semibold">
          {navCategories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-4 py-1.5 rounded-full transition-all whitespace-nowrap ${
                  active
                    ? 'bg-emerald-900 text-amber-200 shadow-xs'
                    : 'text-stone-700 hover:text-emerald-900 hover:bg-stone-100'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-stone-200 px-4 py-4 space-y-2 shadow-lg animate-fadeIn">
          <p className="text-xs uppercase font-bold text-stone-400 tracking-wider mb-2">Explore Fabrics</p>
          {navCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                onSelectCategory(cat.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
                selectedCategory === cat.id
                  ? 'bg-emerald-900 text-amber-200 font-semibold'
                  : 'text-stone-700 hover:bg-stone-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
          <div className="pt-3 border-t border-stone-100">
            <button
              onClick={() => {
                setIsFabricGuideOpen(true);
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-emerald-900 font-semibold bg-emerald-50 rounded-lg"
            >
              <Scissors className="w-4 h-4 text-emerald-700" />
              <span>Tailor Yardage & Fabric Guide</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
