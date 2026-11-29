'use client';

import React, { useState } from 'react';
import { UnstitchedSuit } from '@/data/unstitchedSuits';
import { useCart } from '@/context/CartContext';
import { Product } from '@/types';
import { ShoppingBag, MessageCircle, Heart, Check, Eye } from 'lucide-react';

interface ZellburySuitCardProps {
  suit: UnstitchedSuit;
  onOpenDetails: (suit: UnstitchedSuit) => void;
}

export function ZellburySuitCard({ suit, onOpenDetails }: ZellburySuitCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(suit.id);
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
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

    addToCart(cartProduct, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = encodeURIComponent(
      `Assalam-o-Alaikum! I want to order this Unstitched Men Suit:\n` +
      `Product: ${suit.name}\n` +
      `Collection: ${suit.embossedName}\n` +
      `Cut: ${suit.cut} (${suit.width})\n` +
      `Price: Rs. ${suit.price.toLocaleString()}\n` +
      `Delivery: Cash on Delivery`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div 
      onClick={() => onOpenDetails(suit)}
      className="group cursor-pointer flex flex-col justify-between"
    >
      {/* Fabric Roll Image Container with Golden Embossed Text (Zellbury Style) */}
      <div className="relative aspect-4/5 rounded-2xl overflow-hidden bg-stone-100 shadow-2xs group-hover:shadow-md transition-shadow border border-stone-200/60">
        <img
          src={suit.image}
          alt={suit.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top-Left Season Tag */}
        <span className="absolute top-2.5 left-2.5 bg-black/40 backdrop-blur-md text-white text-[10px] font-semibold tracking-wider uppercase px-2.5 py-0.5 rounded-full border border-white/20">
          {suit.season}
        </span>

        {/* Top-Right Wishlist Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(suit.id);
          }}
          className={`absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 backdrop-blur-xs shadow-xs flex items-center justify-center transition-transform active:scale-90 ${
            wishlisted ? 'text-rose-600' : 'text-stone-500 hover:text-stone-900'
          }`}
          title={wishlisted ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Heart className={`w-3.5 h-3.5 ${wishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Gold / Champagne Metallic Embossed Collection Name in bottom of fabric */}
        <div className="absolute inset-x-4 bottom-4 flex justify-end pointer-events-none">
          <span className="font-serif text-lg sm:text-xl font-normal tracking-[0.25em] text-amber-200/90 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] uppercase">
            {suit.embossedName}
          </span>
        </div>

        {/* Hover Quick Action Buttons */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleAddToCart}
            className="flex-1 py-2 bg-stone-950 text-white hover:bg-amber-400 hover:text-stone-950 text-xs font-semibold rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>Added to Bag</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Bag</span>
              </>
            )}
          </button>

          <button
            onClick={handleWhatsApp}
            className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-md transition-colors"
            title="Order instantly on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Details below fabric image */}
      <div className="pt-2.5 space-y-1">
        <h3 className="text-xs sm:text-sm font-medium text-stone-900 line-clamp-1 group-hover:text-amber-800 transition-colors">
          {suit.name}
        </h3>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-xs sm:text-sm text-stone-900">
              Rs. {suit.price.toLocaleString()}
            </span>
            {suit.originalPrice > suit.price && (
              <span className="text-[11px] text-stone-400 line-through">
                Rs. {suit.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          <span className="text-[10px] text-stone-400 font-light truncate max-w-[40%]">
            {suit.cut}
          </span>
        </div>
      </div>
    </div>
  );
}
