'use client';

import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { MENS_CAPS, MENS_FRAGRANCES } from '@/data/mensProducts';

export function WaistcoatAndCaps() {
  const handleWaistcoatInquiry = () => {
    const text = encodeURIComponent(
      'Assalam-o-Alaikum! I am interested in inquiring about the Raw Silk and Tweed Waistcoat collection.'
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  const handleFragranceInquiry = (name: string) => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum! I want to order the luxury fragrance: ${name}`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="w-full space-y-16 py-16 bg-white">
      
      {/* 1. WAISTCOAT SECTION */}
      <section id="waistcoats" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-stone-50 rounded-3xl p-6 sm:p-12 border border-stone-200">
          
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-stone-400">
              Formal Layering
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-stone-900 tracking-tight">
              Waistcoat
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed max-w-md">
              Tailored with sharp mandarin sherwani collars, antique metallic brass crest buttons, and structured inner canvas to sit perfectly over plain and embroidered Shalwar Kameez.
            </p>
            <div className="pt-2">
              <button
                onClick={handleWaistcoatInquiry}
                className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold tracking-wider uppercase rounded-full shadow-md transition-all flex items-center gap-2"
              >
                <span>Inquire Waistcoats</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 aspect-4/3 sm:aspect-16/10 rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80"
              alt="Raw Silk Men Waistcoat"
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
            />
          </div>

        </div>
      </section>

      {/* 2. PREMIUM CAPS (Karakuli & Eastern Caps) */}
      <section id="caps" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-1">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.2em] uppercase text-stone-900">
            Premium Caps
          </h2>
          <p className="text-xs text-stone-500 tracking-wider uppercase font-light">
            Traditional Astrakhan Karakuli &amp; Woolen Caps
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {MENS_CAPS.map((cap) => (
            <div 
              key={cap.id}
              className="bg-stone-50 rounded-2xl p-4 text-center border border-stone-200 shadow-2xs hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div className="aspect-square bg-stone-200/60 rounded-xl overflow-hidden flex items-center justify-center p-4">
                {/* Visual cap representation */}
                <div 
                  className="w-20 h-14 rounded-t-full shadow-md border-b-4 border-stone-800"
                  style={{
                    backgroundColor: 
                      cap.color === 'Brown' ? '#4E342E' :
                      cap.color === 'Grey' ? '#546E7A' :
                      cap.color === 'Black' ? '#1A1A1A' : '#ECEFF1'
                  }}
                />
              </div>

              <div className="pt-3">
                <h4 className="text-xs font-bold text-stone-900 line-clamp-1">{cap.name}</h4>
                <p className="text-xs font-semibold text-stone-700 mt-1">Rs. {cap.price.toLocaleString()}</p>
                <button
                  onClick={() => {
                    const text = encodeURIComponent(`Assalam-o-Alaikum! I want to order the cap: ${cap.name}`);
                    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
                  }}
                  className="mt-2 w-full py-1.5 bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-semibold tracking-wider uppercase rounded-lg"
                >
                  Order on WhatsApp
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FRAGRANCES (Attar & Oud Bottles) */}
      <section id="fragrances" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-14 border border-stone-800 shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[11px] font-semibold tracking-[0.3em] uppercase text-amber-400">
              Luxury Perfumery
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-wide text-white">
              Fragrances &amp; Dehn Al Oud
            </h2>
            <p className="text-xs text-stone-400 font-light">
              Distilled in Grasse &amp; the Middle East. Pure oils and long-lasting oriental perfumes crafted to accompany eastern attire.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MENS_FRAGRANCES.map((perfume) => (
              <div 
                key={perfume.id} 
                className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] tracking-wider uppercase text-amber-300 font-semibold">{perfume.size}</span>
                  <h4 className="font-serif font-bold text-sm text-white mt-1">{perfume.name}</h4>
                  <p className="text-[11px] text-stone-400 font-light mt-1">{perfume.notes}</p>
                </div>

                <div className="pt-4 mt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-bold text-sm text-amber-300">Rs. {perfume.price.toLocaleString()}</span>
                  <button
                    onClick={() => handleFragranceInquiry(perfume.name)}
                    className="px-3 py-1.5 bg-white text-stone-950 hover:bg-amber-300 text-[10px] font-semibold tracking-wider uppercase rounded-lg transition-colors"
                  >
                    Buy
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
