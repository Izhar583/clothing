'use client';

import React, { useState } from 'react';
import { UnstitchedSuit } from '@/data/unstitchedSuits';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';
import { 
  X, 
  ShoppingBag, 
  MessageCircle, 
  Scissors, 
  Droplets, 
  Check, 
  Truck, 
  ShieldCheck, 
  Heart,
  Star
} from 'lucide-react';

interface ZellburyDetailsModalProps {
  suit: UnstitchedSuit | null;
  onClose: () => void;
}

export function ZellburyDetailsModal({ suit, onClose }: ZellburyDetailsModalProps) {
  const { addToCart, toggleWishlist, isWishlisted, setIsFabricGuideOpen } = useCart();
  const [qty, setQty] = useState(1);

  if (!suit) return null;

  const wishlisted = isWishlisted(suit.id);

  const handleAddToCart = () => {
    const cartProduct: Product = {
      id: suit.id,
      name: suit.name,
      urduName: suit.embossedName,
      category: 'men-unstitched',
      pieces: '4.5m Men Unstitched',
      fabric: suit.fabric as any,
      price: suit.price,
      originalPrice: suit.originalPrice,
      rating: suit.rating,
      reviewsCount: suit.reviewsCount,
      featuredImage: suit.image,
      images: [suit.image],
      description: suit.description,
      color: suit.colorName,
      specifications: {
        shirt: suit.cut,
        fabricFeel: `${suit.fabric} (${suit.width})`,
      },
      careInstructions: [
        'Shrink in normal water before tailoring',
        'Gentle machine wash with mild detergent',
        'Steam iron for best finish'
      ],
      stock: 30
    };

    addToCart(cartProduct, qty);
    onClose();
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum! I want to order:\n` +
      `Product: ${suit.name}\n` +
      `Collection: ${suit.embossedName}\n` +
      `Quantity: ${qty}\n` +
      `Total: Rs. ${(suit.price * qty).toLocaleString()}\n` +
      `Delivery: Cash on Delivery`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div 
        className="relative bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border border-stone-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 max-h-[90vh] overflow-y-auto">
          {/* Image */}
          <div className="md:col-span-5 bg-stone-100 p-4 sm:p-6 flex flex-col justify-between">
            <div className="relative aspect-4/5 rounded-2xl overflow-hidden shadow-inner bg-white">
              <img
                src={suit.image}
                alt={suit.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 left-3 bg-black/50 backdrop-blur-md text-amber-300 text-xs font-semibold px-2.5 py-1 rounded-md">
                {suit.season}
              </span>

              <button
                onClick={() => toggleWishlist(suit.id)}
                className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all ${
                  wishlisted ? 'bg-rose-50 text-rose-600' : 'bg-white/80 text-stone-600 hover:text-rose-600'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
              </button>

              <div className="absolute bottom-3 right-3">
                <span className="font-serif text-lg font-bold tracking-[0.2em] text-amber-200 drop-shadow-md">
                  {suit.embossedName}
                </span>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-stone-200 text-xs text-stone-500 space-y-1">
              <div className="flex items-center gap-1.5 font-medium text-emerald-800">
                <Truck className="w-3.5 h-3.5" />
                <span>Nationwide Express COD (2-4 Days)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-stone-700" />
                <span>Original Brand Identity Guarantee</span>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full">
                  {suit.categoryTitle}
                </span>

                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-2">
                  {suit.name}
                </h2>

                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.floor(suit.rating) ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-stone-700">{suit.rating}</span>
                  <span className="text-xs text-stone-400">({suit.reviewsCount} verified reviews)</span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-black text-stone-950">
                    Rs. {suit.price.toLocaleString()}
                  </span>
                  {suit.originalPrice > suit.price && (
                    <span className="text-sm text-stone-400 line-through ml-2">
                      Rs. {suit.originalPrice.toLocaleString()}
                    </span>
                  )}
                  <p className="text-[11px] text-stone-500 mt-0.5">Taxes included. Cash on Delivery nationwide.</p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-full">
                  In Stock
                </span>
              </div>

              {/* Description */}
              <p className="text-xs text-stone-600 leading-relaxed">
                {suit.description}
              </p>

              {/* Specifications */}
              <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
                <div className="flex justify-between bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <span className="font-semibold text-stone-700">Suit Cut:</span>
                  <span className="font-bold text-stone-900">{suit.cut}</span>
                </div>
                <div className="flex justify-between bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <span className="font-semibold text-stone-700">Arz / Width:</span>
                  <span className="text-stone-900">{suit.width}</span>
                </div>
                <div className="flex justify-between bg-stone-50 p-2.5 rounded-lg border border-stone-200">
                  <span className="font-semibold text-stone-700">Fabric Type:</span>
                  <span className="text-stone-900">{suit.fabric}</span>
                </div>
              </div>

              {/* Shrink Instructions */}
              <div className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                <Droplets className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">Tailor Shrinking (Terai) Advice:</p>
                  <p>Pre-soak in room temperature water for 30 minutes before giving to your tailor (Darzi) to prevent any shrinkage after tailoring.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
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
                  onClick={handleAddToCart}
                  className="flex-1 py-3 px-4 bg-stone-950 hover:bg-stone-800 text-amber-300 font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag (Rs. {(suit.price * qty).toLocaleString()})</span>
                </button>
              </div>

              <button
                onClick={handleWhatsApp}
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
