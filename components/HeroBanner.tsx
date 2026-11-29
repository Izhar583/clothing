'use client';

import React from 'react';
import { Sparkles, Scissors, ShieldCheck, Truck, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface HeroBannerProps {
  onSelectCategory: (cat: string) => void;
}

export function HeroBanner({ onSelectCategory }: HeroBannerProps) {
  const { setIsFabricGuideOpen } = useCart();

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-stone-900 via-emerald-950 to-stone-900 text-white py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-b border-amber-900/30">
      {/* Decorative Pakistani Mughal Arch & Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      {/* Subtle Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Summer Lawn ’26 & Festive Collection</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-stone-100 leading-[1.15]">
              Pure Pakistani <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
                Unstitched Fabrics
              </span>
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Experience the unmatched luxury of Pakistan’s finest textile heritage. From lightweight Swiss Lawn & crinkle Chiffon to authentic Chinese Boski & handloom textured Khaddar.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2 text-xs text-stone-300 font-medium">
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-xs">
                <Scissors className="w-3.5 h-3.5 text-amber-300" />
                Full 3.0m Shirt + 2.5m Dupatta Cuts
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-xs">
                <Truck className="w-3.5 h-3.5 text-emerald-400" />
                Cash on Delivery (All Pakistan)
              </span>
              <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-xs">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                100% Color Fastness Guarantee
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-4">
              <button
                onClick={() => onSelectCategory('women-lawn')}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-emerald-950 font-bold rounded-full shadow-lg shadow-amber-900/40 hover:shadow-xl transition-all transform active:scale-95 flex items-center justify-center gap-2"
              >
                <span>Shop Women&apos;s Lawn</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onSelectCategory('men-unstitched')}
                className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full border border-white/20 backdrop-blur-xs transition-all flex items-center justify-center gap-2"
              >
                <span>Men&apos;s Boski & Latha</span>
              </button>

              <button
                onClick={() => setIsFabricGuideOpen(true)}
                className="w-full sm:w-auto px-5 py-3.5 text-amber-200 hover:text-white font-medium text-sm transition-all flex items-center justify-center gap-1.5 underline underline-offset-4"
              >
                <Scissors className="w-4 h-4" />
                <span>Tailoring Guide</span>
              </button>
            </div>
          </div>

          {/* Right Column: Visual highlights of the 3 Pakistani categories */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div 
              onClick={() => onSelectCategory('women-lawn')}
              className="group relative rounded-2xl overflow-hidden aspect-4/5 cursor-pointer shadow-xl border border-white/10 transform transition-transform hover:-translate-y-1"
            >
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
                alt="Pakistani Lawn Unstitched Suit"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-300 bg-emerald-950/80 px-2 py-0.5 rounded-sm">
                  Lawn 3-Piece
                </span>
                <h3 className="font-serif text-sm font-bold mt-1 text-stone-100 group-hover:text-amber-200 transition-colors">
                  Chikankari & Voile
                </h3>
                <p className="text-[11px] text-stone-300">From Rs. 2,650</p>
              </div>
            </div>

            <div className="space-y-3.5">
              <div 
                onClick={() => onSelectCategory('men-unstitched')}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer shadow-xl border border-white/10 transform transition-transform hover:-translate-y-1"
              >
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80"
                  alt="Pakistani Men Unstitched Boski"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 bg-stone-900/80 px-1.5 py-0.5 rounded-sm">
                    Men&apos;s Eastern
                  </span>
                  <h3 className="font-serif text-xs font-bold text-stone-100">
                    Royal Boski & Latha (4.5m)
                  </h3>
                </div>
              </div>

              <div 
                onClick={() => onSelectCategory('women-festive')}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer shadow-xl border border-white/10 transform transition-transform hover:-translate-y-1"
              >
                <img
                  src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80"
                  alt="Luxury Chiffon Pakistani Suit"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-amber-300 bg-stone-900/80 px-1.5 py-0.5 rounded-sm">
                    Festive Formals
                  </span>
                  <h3 className="font-serif text-xs font-bold text-stone-100">
                    Embroidered Pure Chiffon
                  </h3>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
