'use client';

import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

export function ShawlSection() {
  const handleOrderShawl = () => {
    const text = encodeURIComponent(
      'Assalam-o-Alaikum! I want to order from the Pure Pashmina Wool Handwoven Shawl Collection.'
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <section id="shawls" className="py-16 bg-[#faf7f2] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left: Model draped in regal white wool shawl */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-4/5 sm:aspect-4/3 lg:aspect-auto shadow-md group">
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
              alt="Pakistani Men Pure Pashmina Shawl"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[10px] tracking-[0.25em] uppercase text-amber-300 font-semibold">
                Pure Wool &amp; Pashmina
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mt-1 text-white">
                The Heritage Draped Shawl
              </h3>
            </div>
          </div>

          {/* Right: Detailed texture and CTA card */}
          <div className="lg:col-span-6 bg-stone-900 text-white rounded-2xl p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden shadow-md">
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-4 relative z-10">
              <span className="text-[11px] tracking-[0.3em] uppercase text-amber-300 font-semibold">
                Handcrafted Weaves
              </span>

              <h3 className="font-serif text-3xl sm:text-4xl font-normal leading-tight text-white">
                Handwoven <br />
                <span className="italic font-light text-amber-200">Shawl Collection</span>
              </h3>

              <p className="text-stone-300 text-xs sm:text-sm font-light leading-relaxed max-w-md">
                Woven on traditional wooden looms in Swat and Kashmir. Each shawl features authentic four-sided zardozi patti borders and unmatched pure wool insulation.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
                <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                  <span className="font-bold text-amber-300 block">Pure Pashmina</span>
                  <span className="text-stone-400 text-[11px]">Feather-light warmth</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-3 rounded-xl">
                  <span className="font-bold text-amber-300 block">Size: 2.75m</span>
                  <span className="text-stone-400 text-[11px]">Generous gentleman drape</span>
                </div>
              </div>
            </div>

            <div className="pt-8 relative z-10 flex flex-wrap items-center gap-3">
              <button
                onClick={handleOrderShawl}
                className="px-6 py-3 bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-semibold tracking-wider uppercase rounded-full shadow-lg transition-all flex items-center gap-2"
              >
                <span>Order Shawl via WhatsApp</span>
                <MessageCircle className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
