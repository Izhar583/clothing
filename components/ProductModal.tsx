'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { 
  X, 
  ShoppingBag, 
  MessageCircle, 
  Scissors, 
  CheckCircle2, 
  AlertCircle, 
  Truck, 
  Heart,
  Star
} from 'lucide-react';

export function ProductModal() {
  const { 
    selectedProduct, 
    setSelectedProduct, 
    addToCart, 
    toggleWishlist, 
    isWishlisted,
    setIsFabricGuideOpen 
  } = useCart();
  
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [qty, setQty] = useState(1);

  if (!selectedProduct) return null;

  const wishlisted = isWishlisted(selectedProduct.id);

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `Assalam-o-Alaikum Riwayat Team!\n` +
      `I want to place an order for:\n` +
      `*${selectedProduct.name}*\n` +
      `Fabric: ${selectedProduct.fabric} (${selectedProduct.pieces})\n` +
      `Quantity: ${qty}\n` +
      `Price: Rs. ${(selectedProduct.price * qty).toLocaleString()}\n` +
      `Delivery Mode: Cash on Delivery (COD)\n` +
      `Please let me know how to proceed!`
    );
    window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white rounded-3xl max-w-4xl w-full shadow-2xl overflow-hidden border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          
          {/* Images Section */}
          <div className="md:col-span-6 bg-stone-100 p-4 sm:p-6 flex flex-col justify-between">
            <div className="relative aspect-3/4 rounded-2xl overflow-hidden shadow-inner bg-white">
              <img
                src={selectedProduct.images[activeImageIdx] || selectedProduct.featuredImage}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />

              {/* Wishlist toggle */}
              <button
                onClick={() => toggleWishlist(selectedProduct.id)}
                className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all ${
                  wishlisted
                    ? 'bg-rose-50 text-rose-600'
                    : 'bg-white/80 text-stone-600 hover:text-rose-600'
                }`}
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
              </button>

              <div className="absolute bottom-3 left-3 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[11px] font-semibold px-2.5 py-1 rounded-md">
                {selectedProduct.pieces} Cut
              </div>
            </div>

            {/* Thumbnail switcher if multiple images */}
            {selectedProduct.images.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-16 h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      activeImageIdx === idx ? 'border-emerald-800 scale-105' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 pt-3 border-t border-stone-200/80 flex items-center justify-between text-xs text-stone-600">
              <span className="flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-emerald-700" />
                <span>2-4 Days Delivery via TCS</span>
              </span>
              <span className="flex items-center gap-1 font-medium text-emerald-900">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Cash on Delivery</span>
              </span>
            </div>
          </div>

          {/* Details Section */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">
                    {selectedProduct.fabric}
                  </span>
                  <span className="text-xs text-stone-500 font-medium">
                    SKU: {selectedProduct.id.toUpperCase()}
                  </span>
                </div>

                {selectedProduct.urduName && (
                  <p className="font-serif text-sm font-semibold text-amber-900/80">
                    {selectedProduct.urduName}
                  </p>
                )}

                <h2 className="text-xl sm:text-2xl font-serif font-black text-stone-900 mt-1">
                  {selectedProduct.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(selectedProduct.rating) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-stone-700">{selectedProduct.rating}</span>
                  <span className="text-xs text-stone-400">({selectedProduct.reviewsCount} Pakistani buyers)</span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/70 flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-black text-emerald-950">
                    Rs. {selectedProduct.price.toLocaleString()}
                  </span>
                  {selectedProduct.originalPrice > selectedProduct.price && (
                    <span className="text-sm text-stone-400 line-through ml-2">
                      Rs. {selectedProduct.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <p className="text-[11px] text-stone-500 mt-0.5">Taxes included. Cash on Delivery nationwide.</p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full">
                  In Stock ({selectedProduct.stock} left)
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* Fabric & Yardage Specifications */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-emerald-800" />
                    <span>Fabric Yardage Breakdown</span>
                  </h4>
                  <button
                    onClick={() => setIsFabricGuideOpen(true)}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    Darzi Guide
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-1.5 text-xs">
                  <div className="bg-stone-50 px-3 py-2 rounded-lg border border-stone-200/60 flex justify-between">
                    <span className="font-semibold text-stone-700">Shirt / Kameez:</span>
                    <span className="text-stone-900 text-right">{selectedProduct.specifications.shirt}</span>
                  </div>
                  {selectedProduct.specifications.dupatta && (
                    <div className="bg-stone-50 px-3 py-2 rounded-lg border border-stone-200/60 flex justify-between">
                      <span className="font-semibold text-stone-700">Dupatta / Shawl:</span>
                      <span className="text-stone-900 text-right">{selectedProduct.specifications.dupatta}</span>
                    </div>
                  )}
                  {selectedProduct.specifications.trouser && (
                    <div className="bg-stone-50 px-3 py-2 rounded-lg border border-stone-200/60 flex justify-between">
                      <span className="font-semibold text-stone-700">Trouser / Shalwar:</span>
                      <span className="text-stone-900 text-right">{selectedProduct.specifications.trouser}</span>
                    </div>
                  )}
                  {selectedProduct.specifications.embroidery && (
                    <div className="bg-amber-50/70 px-3 py-2 rounded-lg border border-amber-200/60 flex justify-between">
                      <span className="font-semibold text-amber-900">Patches & Borders:</span>
                      <span className="text-amber-950 text-right">{selectedProduct.specifications.embroidery}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Care & Shrink Tips */}
              <div className="bg-amber-50/50 p-3 rounded-xl border border-amber-200/50 text-[11px] text-amber-900 space-y-1">
                <div className="flex items-center gap-1 font-bold text-amber-950">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
                  <span>Darzi (Tailor) Shrinking Instructions:</span>
                </div>
                <ul className="list-disc list-inside space-y-0.5 text-amber-800">
                  {selectedProduct.careInstructions.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Actions: Quantity + Add to Bag + WhatsApp */}
            <div className="pt-6 mt-4 border-t border-stone-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-stone-300 rounded-xl overflow-hidden bg-white">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 font-bold"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 font-bold text-sm text-stone-800">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-2 text-stone-600 hover:bg-stone-100 font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => {
                    addToCart(selectedProduct, qty);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3 px-4 bg-emerald-900 hover:bg-emerald-800 text-amber-200 font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag (Rs. {(selectedProduct.price * qty).toLocaleString()})</span>
                </button>
              </div>

              {/* Direct WhatsApp Order */}
              <button
                onClick={handleWhatsAppOrder}
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant Order via WhatsApp (+92 300 1234567)</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
