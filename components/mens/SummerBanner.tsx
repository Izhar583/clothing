'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';

export function SummerBanner() {
  return (
    <section id="summer" className="relative w-full bg-stone-900 overflow-hidden py-16 sm:py-24">
      {/* Background Image matching gentleman with newspaper and tea */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1800&q=80"
          alt="Summer Lawn and Latha Gentleman"
          className="w-full h-full object-cover object-right sm:object-center brightness-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950 via-stone-950/70 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl space-y-4 text-white">
          <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-amber-300">
            New In
          </span>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight text-white tracking-tight">
            Summer <br />
            <span className="italic font-light text-amber-200">Collection</span>
          </h2>

          <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed">
            Feather-light combed cottons, liquid-drape synthetic Boski, and airy wash &amp; wear suiting crafted specifically to conquer Pakistan&apos;s soaring summer days in unmatched elegance.
          </p>

          <div className="pt-2">
            <a
              href="#fabrics"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-stone-950 hover:bg-amber-300 text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg transition-all"
            >
              <span>Explore Summer Fabrics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
