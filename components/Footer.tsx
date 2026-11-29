'use client';

import React from 'react';
import { PhoneCall, Mail, MapPin, Scissors, ShieldCheck, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export function Footer() {
  const { setIsFabricGuideOpen } = useCart();

  return (
    <footer className="bg-emerald-950 text-stone-300 pt-14 pb-8 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-emerald-900/60">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-400 text-emerald-950 flex items-center justify-center font-serif text-xl font-bold shadow-sm">
                ر
              </div>
              <div>
                <span className="font-serif text-2xl font-black tracking-wider text-amber-200 uppercase">
                  Riwayat
                </span>
                <span className="text-xs text-emerald-400 font-semibold block tracking-widest">
                  روایات • UNSTITCHED LUXURY
                </span>
              </div>
            </div>

            <p className="text-xs text-stone-300 leading-relaxed max-w-sm">
              Pakistan’s premier destination for genuine unstitched lawn, festive chiffon formals, pure winter khaddar, and gentlemen’s Chinese boski & Egyptian latha fabrics.
            </p>

            <div className="space-y-2 text-xs text-stone-300 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Gulberg III, Lahore & Clifton, Karachi, Pakistan</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-amber-400 shrink-0" />
                <span>UAN / WhatsApp: +92 300 1234567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>care@riwayatfabrics.pk</span>
              </div>
            </div>
          </div>

          {/* Fabrics Menu */}
          <div>
            <h4 className="font-serif font-bold text-amber-300 text-sm mb-3 uppercase tracking-wider">
              Our Fabrics
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li className="hover:text-amber-200 cursor-pointer">Summer Swiss Lawn (3-Pc)</li>
              <li className="hover:text-amber-200 cursor-pointer">Chikankari & Voile Dupatta</li>
              <li className="hover:text-amber-200 cursor-pointer">Festive Crinkle Chiffon</li>
              <li className="hover:text-amber-200 cursor-pointer">Pure Cotton Khaddar & Karandi</li>
              <li className="hover:text-amber-200 cursor-pointer">Men&apos;s Royal Boski (4.5m)</li>
              <li className="hover:text-amber-200 cursor-pointer">Super Fine Giza Latha</li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 className="font-serif font-bold text-amber-300 text-sm mb-3 uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2 text-xs text-stone-300">
              <li>
                <button 
                  onClick={() => setIsFabricGuideOpen(true)}
                  className="hover:text-amber-200 text-left flex items-center gap-1.5"
                >
                  <Scissors className="w-3.5 h-3.5 text-amber-400" />
                  <span>Tailor & Yardage Guide</span>
                </button>
              </li>
              <li className="hover:text-amber-200 cursor-pointer">Nationwide TCS Delivery Info</li>
              <li className="hover:text-amber-200 cursor-pointer">7-Day Return & Exchange Policy</li>
              <li className="hover:text-amber-200 cursor-pointer">Track Cash on Delivery Order</li>
              <li className="hover:text-amber-200 cursor-pointer">Wholesale & Thaan Inquiries</li>
            </ul>
          </div>

          {/* Payment & Trust */}
          <div>
            <h4 className="font-serif font-bold text-amber-300 text-sm mb-3 uppercase tracking-wider">
              Payment & Security
            </h4>
            <div className="space-y-2.5 text-xs text-stone-300">
              <div className="p-2.5 bg-emerald-900/60 rounded-xl border border-emerald-800 text-[11px]">
                <span className="font-bold text-amber-300 block mb-0.5">🇵🇰 Cash on Delivery</span>
                <span>Pay cash to the rider anywhere in Pakistan.</span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[10px] text-stone-400">
                <span className="bg-emerald-900/40 px-2 py-1 rounded-sm border border-emerald-800">JazzCash</span>
                <span className="bg-emerald-900/40 px-2 py-1 rounded-sm border border-emerald-800">EasyPaisa</span>
                <span className="bg-emerald-900/40 px-2 py-1 rounded-sm border border-emerald-800">Bank Alfalah</span>
                <span className="bg-emerald-900/40 px-2 py-1 rounded-sm border border-emerald-800">Meezan Bank</span>
                <span className="bg-emerald-900/40 px-2 py-1 rounded-sm border border-emerald-800">Visa / MC</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            &copy; 2026 Riwayat Fabrics (Pvt.) Ltd. Made for Pakistan with pride.
          </p>
          <div className="flex items-center gap-2">
            <span>Powered by Next.js & Pure Pakistani Cotton</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
