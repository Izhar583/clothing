'use client';

import React from 'react';
import { ArrowDown, ArrowRight, ShieldCheck, Truck, Scissors } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function MensHero() {
  const { setIsFabricGuideOpen } = useCart();

  return (
    <section className="relative w-full min-h-[600px] sm:min-h-[720px] bg-stone-950 text-white flex flex-col justify-between overflow-hidden">
      {/* Background Cinematic Image matching the reference image hero */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1920&q=85"
          alt="Pakistani Gentlemen Eastern Suiting"
          className="w-full h-full object-cover object-center brightness-75 scale-105"
        />
        {/* Cinematic Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-stone-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/40 to-transparent" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-32 pb-16 flex-1 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.3em] uppercase text-amber-400 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-amber-400/20">
            <span>Executive Eastern Luxury</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-white leading-[1.08] tracking-tight">
            The Royal <br />
            <span className="italic text-amber-200 font-light">Gentleman</span>
          </h1>

          <p className="text-stone-300 text-sm sm:text-base font-light leading-relaxed max-w-lg">
            Impeccable 4.5-meter unstitched cuts in authentic Chinese Boski, Egyptian Giza Latha, and Handloom Slub Karandi. Tailored for Pakistan&apos;s most distinguished wardrobes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#featured"
              className="px-7 py-3.5 bg-white text-stone-950 hover:bg-amber-300 text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg transition-all transform active:scale-95 flex items-center gap-2"
            >
              <span>Explore Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setIsFabricGuideOpen(true)}
              className="px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase rounded-full border border-white/20 backdrop-blur-md transition-all flex items-center gap-2"
            >
              <Scissors className="w-3.5 h-3.5 text-amber-400" />
              <span>Tailoring Guide</span>
            </button>
          </div>

        </div>
      </div>

      {/* Bottom Trust & Benefit Strip */}
      <div className="relative z-10 border-t border-stone-800/80 bg-stone-950/80 backdrop-blur-md py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-stone-400">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Cash on Delivery Across Pakistan</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
            <span>100% Original Chinese Boski &amp; Latha</span>
          </div>
          <div className="flex items-center gap-2">
            <Scissors className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Full 4.5m 56-inch Barnaaz Cuts</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">2-4</span>
            <span>Days Express Delivery via TCS</span>
          </div>
        </div>
      </div>
    </section>
  );
}
