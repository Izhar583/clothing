'use client';

import React from 'react';
import { 
  Truck, 
  RefreshCw, 
  CreditCard, 
  Headphones, 
  ArrowRight, 
  Search, 
  User, 
  Heart, 
  ShoppingBag,
  Scissors
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface HeroProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
  onOpenSearch: () => void;
}

export function HeroClean({ onSelectCategory, selectedCategory, onOpenSearch }: HeroProps) {
  const { cartCount, setIsCartOpen, wishlist, setIsFabricGuideOpen } = useCart();

  return (
    <div className="w-full">
      {/* Top Bar outside the card (matches the reference top row) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-3 pb-3 flex items-center justify-between">
        <a 
          href="https://wa.me/923001234567?text=Assalam-o-Alaikum!%20I%20have%20an%20inquiry%20regarding%20unstitched%20fabrics" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#b66f44] hover:bg-[#a35e35] text-white text-[11px] font-medium tracking-wider uppercase px-4 py-2 rounded-full transition-all shadow-xs"
        >
          <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">✉</span>
          <span>Contact Us</span>
        </a>

        <div className="flex items-center gap-3 text-xs text-stone-500 font-medium">
          <button
            onClick={() => setIsFabricGuideOpen(true)}
            className="hidden sm:flex items-center gap-1.5 text-stone-700 hover:text-[#b66f44] font-medium transition-colors"
          >
            <Scissors className="w-3.5 h-3.5 text-[#b66f44]" />
            <span>Darzi & Tailoring Guide</span>
          </button>
          <span className="hidden sm:inline text-stone-300">•</span>
          <span className="text-[11px] tracking-wider uppercase text-stone-400">
            Riwayat Atelier • Pakistan
          </span>
        </div>
      </div>

      {/* Main Hero Card Container (Warm Terracotta / Caramel Rounded Card) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-gradient-to-r from-[#6e4125] via-[#854f2f] to-[#aa6e40] text-white shadow-xl min-h-[520px] sm:min-h-[580px] lg:min-h-[640px] flex flex-col justify-between">
          
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-[450px] h-[450px] bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-96 h-96 bg-stone-950/20 rounded-full blur-3xl pointer-events-none" />

          {/* Integrated Navbar inside Hero */}
          <header className="relative z-20 px-6 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between">
            {/* Logo */}
            <div 
              onClick={() => onSelectCategory('all')} 
              className="cursor-pointer group flex items-baseline gap-2"
            >
              <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.22em] text-white uppercase group-hover:text-amber-200 transition-colors">
                Riwayat
              </span>
            </div>

            {/* Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-xs font-normal tracking-wide text-stone-200">
              <button 
                onClick={() => onSelectCategory('all')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'all' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                New Arrivals
              </button>
              <button 
                onClick={() => onSelectCategory('women-festive')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'women-festive' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                Festive Wear
              </button>
              <button 
                onClick={() => onSelectCategory('women-lawn')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'women-lawn' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                Lawn 3-Piece
              </button>
              <button 
                onClick={() => onSelectCategory('women-daily')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'women-daily' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                Co-ords / 2-Pc
              </button>
              <button 
                onClick={() => onSelectCategory('men-unstitched')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'men-unstitched' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                Men&apos;s Boski
              </button>
              <button 
                onClick={() => onSelectCategory('women-winter')} 
                className={`hover:text-white transition-colors ${selectedCategory === 'women-winter' ? 'text-white font-semibold underline underline-offset-4' : ''}`}
              >
                Pure Khaddar
              </button>
            </nav>

            {/* Right Icons: Search, User, Wishlist, Bag */}
            <div className="flex items-center gap-4 text-stone-200">
              <button 
                onClick={onOpenSearch} 
                className="hover:text-white transition-colors p-1"
                title="Search unstitched collection"
              >
                <Search className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsFabricGuideOpen(true)}
                className="hover:text-white transition-colors p-1 hidden sm:block" 
                title="Darzi yardage guide"
              >
                <User className="w-4 h-4" />
              </button>
              <button 
                onClick={() => alert(`You have ${wishlist.length} item(s) in your favorites.`)}
                className="relative hover:text-white transition-colors p-1"
                title="Wishlist"
              >
                <Heart className="w-4 h-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-stone-900 font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setIsCartOpen(true)} 
                className="relative hover:text-white transition-colors p-1"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-300 text-stone-900 font-bold text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Hero Body */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center px-6 sm:px-12 py-8 flex-1">
            
            {/* Left Content (Exact layout from the reference image) */}
            <div className="lg:col-span-7 space-y-6 pt-4 sm:pt-8 max-w-xl">
              
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 text-[11px] uppercase tracking-[0.25em] text-amber-200/90 font-light">
                <span className="w-6 h-px bg-amber-200/60 inline-block" />
                <span>New Season</span>
              </div>

              {/* Huge Editorial Headline */}
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-normal text-white leading-[1.04] tracking-tight">
                Festive <br />
                <span className="italic font-light">Collection</span>
              </h1>

              {/* Subtitle */}
              <p className="text-stone-200/90 text-sm sm:text-base font-light leading-relaxed max-w-md">
                Modern ethnic unstitched wear for every celebration. Elegant designs, rich fabrics and timeless Pakistani style.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onSelectCategory('women-festive')}
                  className="px-6 py-3 bg-white text-stone-900 hover:bg-stone-100 font-medium text-xs rounded-full shadow-md flex items-center gap-2 transition-all transform active:scale-95"
                >
                  <span>Shop the Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onSelectCategory('all')}
                  className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium text-xs rounded-full border border-white/30 backdrop-blur-xs transition-all"
                >
                  Explore All
                </button>
              </div>

              {/* Slide Counter (01 —— 03) */}
              <div className="pt-6 sm:pt-8 flex items-center gap-3 text-xs text-stone-300 font-mono font-light">
                <span className="text-white font-medium">01</span>
                <span className="w-12 h-px bg-white/40 inline-block" />
                <span>03</span>
              </div>

            </div>

            {/* Right Side: Radiant model photograph matching the reference */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end self-end -mb-2 sm:-mb-4">
              <div className="relative w-72 sm:w-80 lg:w-[380px] aspect-3/4 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                  alt="Pakistani Festive Ethnic Collection Model"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* 4-Item Feature / Trust Strip (directly below Hero Card) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 py-4 border-b border-stone-200">
          
          <div className="flex items-start gap-3">
            <div className="text-stone-700 mt-0.5">
              <Truck className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">Free Shipping</h4>
              <p className="text-[11px] text-stone-500 mt-0.5">On all orders above Rs. 3,500</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-stone-700 mt-0.5">
              <RefreshCw className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">Easy Returns</h4>
              <p className="text-[11px] text-stone-500 mt-0.5">7-day hassle free return policy</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-stone-700 mt-0.5">
              <CreditCard className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">Secure Payments</h4>
              <p className="text-[11px] text-stone-500 mt-0.5">Cash on Delivery across Pakistan</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="text-stone-700 mt-0.5">
              <Headphones className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-stone-900">Customer Support</h4>
              <p className="text-[11px] text-stone-500 mt-0.5">Mon - Sat, 10 AM to 7 PM / WhatsApp</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
