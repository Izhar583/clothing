'use client';

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-[#f2eee9] rounded-[28px] sm:rounded-3xl p-8 sm:p-12 lg:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Headline & description */}
        <div className="space-y-2 text-center md:text-left max-w-md">
          <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-stone-900 leading-tight">
            Stay in the Riwayat Circle
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Get new unstitched collection updates, styling insights and exclusive launch offers.
          </p>
        </div>

        {/* Right Side: Subscription Form Pill */}
        <div className="w-full md:w-auto min-w-[280px] sm:min-w-[420px]">
          {subscribed ? (
            <div className="bg-white px-6 py-4 rounded-full flex items-center justify-center gap-2 text-xs font-semibold text-stone-900 shadow-xs">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Thank you for joining the Riwayat Circle!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative flex items-center bg-white rounded-full p-1.5 shadow-xs border border-stone-200/60">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-5 pr-32 py-2.5 text-xs text-stone-800 placeholder:text-stone-400 bg-transparent focus:outline-hidden"
              />
              <button
                type="submit"
                className="absolute right-1.5 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-semibold tracking-wider uppercase rounded-full transition-all flex items-center gap-1.5 active:scale-95 shrink-0"
              >
                <span>Subscribe</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
