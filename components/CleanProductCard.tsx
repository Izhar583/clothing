'use client';

import React from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingBag } from 'lucide-react';

interface CleanProductCardProps {
  product: Product;
}

export function CleanProductCard({ product }: CleanProductCardProps) {
  const { setSelectedProduct, toggleWishlist, isWishlisted, addToCart } = useCart();
  const wishlisted = isWishlisted(product.id);

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div 
      onClick={() => setSelectedProduct(product)}
      className="group cursor-pointer flex flex-col justify-between"
    >
      {/* Image Container with Warm Light Backdrop */}
      <div className="relative aspect-3/4 rounded-2xl overflow-hidden bg-[#f4efeb] shadow-2xs group-hover:shadow-md transition-shadow">
        <img
          src={product.featuredImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Circular Heart Button on Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white shadow-xs flex items-center justify-center transition-transform active:scale-90 ${
            wishlisted ? 'text-rose-600' : 'text-stone-500 hover:text-stone-800'
          }`}
          title={wishlisted ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Quick Add Overlay on hover */}
        <div className="absolute inset-x-2 bottom-2 hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className="w-full py-2 bg-white/95 backdrop-blur-md hover:bg-stone-900 hover:text-white text-stone-900 text-xs font-medium rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>

      {/* Product Details below image */}
      <div className="pt-2.5 space-y-1">
        <h4 className="text-xs sm:text-sm font-medium text-stone-900 group-hover:text-[#b66f44] transition-colors truncate">
          {product.name}
        </h4>

        {/* Price Row: Current, Strikethrough, Discount Pill */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-bold text-xs sm:text-sm text-stone-900">
            Rs. {product.price.toLocaleString()}
          </span>

          {product.originalPrice > product.price && (
            <span className="text-stone-400 text-xs line-through">
              Rs. {product.originalPrice.toLocaleString()}
            </span>
          )}

          {discountPercent > 0 && (
            <span className="text-[10px] font-bold text-[#b65d28] bg-[#fdece2] px-1.5 py-0.5 rounded-xs">
              {discountPercent}% OFF
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
