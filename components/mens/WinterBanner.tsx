'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export function WinterBanner() {
  return (
    <section id="winter" className="relative w-full bg-stone-900 overflow-hidden py-16 sm:py-24 border-y border-stone-800">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1800&q=80"
          alt="Pakistani Men Winter Karandi and Tweed"
          className="w-full h-full object-cover object-center brightness-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-stone-950/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-4">
        <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-amber-300">
          Seasonal Heritage
        </span>

        <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-white tracking-tight">
          Winter Collection
        </h2>

        <p className="text-stone-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
          Dense slub Karandi, tweed wool suiting, and warm blended fabrics designed for weddings, evening gatherings, and northern chills.
        </p>

        <div className="pt-2">
          <a
            href="#fabrics"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white text-white hover:text-stone-950 text-xs font-semibold tracking-wider uppercase rounded-full border border-white/30 backdrop-blur-md transition-all shadow-md"
          >
            <span>Discover Winter Range</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
