'use client';

import React from 'react';
import { Check, Lock, DollarSign, Truck, Sparkles } from 'lucide-react';

export function ZellburyTrustStats() {
  return (
    <section className="w-full bg-[#0a0a0a] text-white py-16 sm:py-24 border-t border-stone-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
        
        {/* Badge & Headline matching screenshot */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-900 border border-stone-800 text-[11px] font-medium text-amber-400 tracking-wider">
            <span>★</span>
            <span>Trust by Pakistan</span>
          </div>

          <h2 className="font-serif italic text-3xl sm:text-5xl font-light text-white tracking-tight leading-tight">
            Style that moves with you
          </h2>

          <p className="text-xs sm:text-sm text-stone-400 font-light leading-relaxed max-w-xl mx-auto">
            Over 8 million Pakistanis shop for unstitched fabric quality they can feel — at prices that make sense.
          </p>
        </div>

        {/* 3 Metric Stats Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-8 border-y border-stone-800/80">
          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-5xl font-normal text-amber-300">
              3.2M+
            </span>
            <p className="text-xs text-stone-400 font-light">
              Customers served across Pakistan &amp; beyond
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-5xl font-normal text-amber-300">
              94%
            </span>
            <p className="text-xs text-stone-400 font-light">
              Satisfaction rate based on post-purchase reviews
            </p>
          </div>

          <div className="space-y-1">
            <span className="font-serif text-3xl sm:text-5xl font-normal text-amber-300">
              200+
            </span>
            <p className="text-xs text-stone-400 font-light">
              New unstitched fabrics monthly from basics to executive
            </p>
          </div>
        </div>

        {/* 4 Feature Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-stone-300 font-medium pt-2">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
              <Check className="w-3.5 h-3.5" />
            </div>
            <span>Easy 7-day exchange</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
              <Lock className="w-3.5 h-3.5" />
            </div>
            <span>Secure checkout</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
              <DollarSign className="w-3.5 h-3.5" />
            </div>
            <span>Cash on delivery available</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-stone-800 flex items-center justify-center text-amber-400">
              <Truck className="w-3.5 h-3.5" />
            </div>
            <span>All Pakistan nationwide courier</span>
          </div>
        </div>

      </div>
    </section>
  );
}
