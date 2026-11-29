'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, Scissors, PhoneCall, Mail, MapPin } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function ZellburyFooter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { setIsFabricGuideOpen } = useCart();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="w-full bg-black text-white">
      
      {/* 1. Newsletter Strip matching screenshot */}
      <div className="border-b border-stone-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <h3 className="text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase text-stone-300">
            Get The Latest Trends First
          </h3>

          {subscribed ? (
            <div className="bg-stone-900 border border-stone-800 px-6 py-3 rounded-full inline-flex items-center gap-2 text-xs text-amber-300 font-medium">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>Thank you for subscribing to new fabric releases!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="relative max-w-md mx-auto flex items-center border-b border-stone-700 pb-1">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-2 text-xs text-white placeholder:text-stone-500 focus:outline-hidden"
              />
              <button
                type="submit"
                className="p-2 text-stone-400 hover:text-white transition-colors"
                title="Subscribe"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* 2. Our Purpose matching screenshot */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-3">
        <h4 className="font-serif text-base sm:text-lg font-normal text-stone-200 tracking-wide">
          Our Purpose: Empower Growth for All
        </h4>
        <p className="text-stone-400 text-xs font-light leading-relaxed max-w-3xl mx-auto">
          We are committed to building a culture of responsibility, nurturing individual empowerment, and delivering premium unstitched menswear quality. Through continuous improvement and innovation, we strive to empower the growth of our employees, communities, and stakeholders by operating as a sustainable and ethical organization guided by our core values of respect, ownership, and honesty. Driven by principles such as teamwork, commitment, transparency, strong leadership, dedication, and result orientation, we work together to accelerate meaningful growth and achieve our shared mission and vision.
        </p>
      </div>

      {/* 3. Multi-Column Footer Grid matching screenshot */}
      <div className="border-t border-stone-800/80 py-12 px-4 sm:px-6 lg:px-8 text-xs text-stone-400">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          
          {/* Contact */}
          <div className="space-y-2">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-white">Contact</h5>
            <p className="text-stone-300 font-medium">Customer Support</p>
            <p>UAN: +92 300 1234567</p>
            <p className="text-[11px] text-stone-500">MON-SAT / 9:00 AM - 6:00 PM PKT</p>
            <p>care@riwayatfabrics.pk</p>
          </div>

          {/* Help */}
          <div className="space-y-2">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-white">Help</h5>
            <ul className="space-y-1.5 text-stone-400">
              <li className="hover:text-white cursor-pointer">FAQs</li>
              <li className="hover:text-white cursor-pointer">How To Buy</li>
              <li className="hover:text-white cursor-pointer">Payment</li>
              <li className="hover:text-white cursor-pointer">Tracking</li>
              <li className="hover:text-white cursor-pointer">Shipping &amp; Deliveries</li>
              <li className="hover:text-white cursor-pointer">Exchange &amp; Returns</li>
              <li>
                <button 
                  onClick={() => setIsFabricGuideOpen(true)}
                  className="hover:text-white text-left text-amber-300 font-medium"
                >
                  Darzi &amp; Shrink Guide
                </button>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="space-y-2">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-white">About Riwayat</h5>
            <ul className="space-y-1.5 text-stone-400">
              <li className="hover:text-white cursor-pointer">About Us</li>
              <li className="hover:text-white cursor-pointer">Contact Us</li>
              <li className="hover:text-white cursor-pointer">Work With Us</li>
              <li className="hover:text-white cursor-pointer">Store Locator (Lahore, KHI, ISB)</li>
            </ul>
          </div>

          {/* Payment Methods */}
          <div className="space-y-3">
            <h5 className="text-[11px] font-bold uppercase tracking-wider text-white">Payment Methods</h5>
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 bg-stone-900 border border-stone-800 rounded-sm text-[11px] font-semibold text-white">
                VISA
              </span>
              <span className="px-2.5 py-1 bg-stone-900 border border-stone-800 rounded-sm text-[11px] font-semibold text-white">
                Mastercard
              </span>
              <span className="px-2.5 py-1 bg-stone-900 border border-stone-800 rounded-sm text-[11px] font-semibold text-amber-300">
                PayFast
              </span>
              <span className="px-2.5 py-1 bg-stone-900 border border-stone-800 rounded-sm text-[11px] font-bold text-emerald-400">
                Cash on Delivery
              </span>
            </div>
            <p className="text-[11px] text-stone-500 pt-2">
              All transactions are encrypted and secured under State Bank of Pakistan ecommerce guidelines.
            </p>
          </div>

        </div>

        {/* Bottom fine print */}
        <div className="mt-12 pt-6 border-t border-stone-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
          <div className="flex items-center gap-4">
            <span className="hover:text-white cursor-pointer">FAQs</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Terms and Condition</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          </div>
          <p>© 2026 RIWAYAT. ALL RIGHTS RESERVED.</p>
        </div>
      </div>

    </footer>
  );
}
