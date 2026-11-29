'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { TAILORING_GUIDE } from '@/data/products';
import { X, Scissors, Droplets, CheckCircle, Sparkles, BookOpen } from 'lucide-react';

export function FabricGuideModal() {
  const { isFabricGuideOpen, setIsFabricGuideOpen } = useCart();

  if (!isFabricGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-stone-200 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-950 to-stone-900 text-white p-6 relative">
          <button
            onClick={() => setIsFabricGuideOpen(false)}
            className="absolute top-4 right-4 p-2 text-stone-300 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Pakistani Tailoring & Fabric Guide</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-serif font-black text-stone-100">
            Darzi (Tailor) & Yardage Cheat-Sheet
          </h2>
          <p className="text-xs text-stone-300 mt-1">
            Essential guidelines for stitching Pakistani unstitched suits with perfection.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto text-xs text-stone-700">
          
          {/* Pre-stitching Shrink (Terai) Alert */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 items-start">
            <Droplets className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-amber-950 text-sm mb-1">
                How to Pre-Shrink Fabric (Terai) Before Stitching:
              </h4>
              <p className="text-amber-900 leading-relaxed mb-2">
                Pure cotton lawn, khaddar, linen, and men’s latha naturally contract slightly after the first wash. To ensure your tailored suit doesn&apos;t become tight:
              </p>
              <ol className="list-decimal list-inside space-y-1 text-amber-950 font-medium">
                <li>Submerge the unstitched fabric in cold tap water for 30 to 45 minutes.</li>
                <li>Add a tablespoon of ordinary salt to lock vibrant digital colors.</li>
                <li>Never wring harsh wrinkles; hang dry in a shaded area away from direct scorching sun.</li>
                <li>Steam press while slightly damp before handing over to your tailor.</li>
              </ol>
            </div>
          </div>

          {/* Standard Yardage Table */}
          <div className="space-y-3">
            <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
              <Scissors className="w-4 h-4 text-emerald-800" />
              <span>Standard Pakistani Cut Measurements</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                <span className="font-bold text-emerald-950 block text-xs">Women’s 3-Piece Suit</span>
                <ul className="mt-1.5 space-y-1 text-stone-600">
                  <li>• <strong>Shirt (Kameez):</strong> 3.0 Meters (Accommodates A-line, straight kurti, or kalidar frock with full sleeves)</li>
                  <li>• <strong>Dupatta:</strong> 2.5 Meters (Full width standard drape)</li>
                  <li>• <strong>Trouser (Shalwar):</strong> 2.5 Meters (Fit for tulip shalwar, cigarette pants, or straight trousers)</li>
                </ul>
              </div>

              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200">
                <span className="font-bold text-emerald-950 block text-xs">Men’s Eastern Suit (4.5m)</span>
                <ul className="mt-1.5 space-y-1 text-stone-600">
                  <li>• <strong>Length:</strong> 4.5 Meters continuous piece</li>
                  <li>• <strong>Arz (Width):</strong> 54 to 56 inches (Barnaaz)</li>
                  <li>• <strong>Coverage:</strong> Enough for tall men (up to 6&apos;3&quot;) with classic cuff, sherwani collar, and wide ghair shalwar.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Seasonal Fabric Guide */}
          <div className="space-y-3">
            <h4 className="font-bold text-stone-900 text-sm uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-800" />
              <span>Pakistani Seasonal Fabrics Explained</span>
            </h4>

            <div className="space-y-2">
              {TAILORING_GUIDE.map((guide, idx) => (
                <div key={idx} className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="font-bold text-emerald-900 block">{guide.title}</span>
                  <p className="text-stone-600 mt-0.5 leading-relaxed">{guide.details}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-4 border-t border-stone-200 flex justify-end">
          <button
            onClick={() => setIsFabricGuideOpen(false)}
            className="px-6 py-2 bg-emerald-900 text-amber-200 rounded-xl text-xs font-bold hover:bg-emerald-800 transition-all"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}
