'use client';

import React from 'react';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { Heart, ShoppingBag, Eye, MessageCircle, Star } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setSelectedProduct, toggleWishlist, isWishlisted } = useCart();
  const wishlisted = isWishlisted(product.id);

  const discountPercent = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleWhatsAppOrder = (e: React.MouseEvent) => {
    e.stopPropagation();
    const message = encodeURIComponent(
      `Assalam-o-Alaikum! I am interested in ordering:\n` +
      `Product: ${product.name} (${product.urduName || ''})\n` +
      `Fabric: ${product.fabric} - ${product.pieces}\n` +
      `Price: Rs. ${product.price.toLocaleString()}\n` +
      `Please confirm availability for Cash on Delivery.`
    );
    window.open(`https://wa.me/923001234567?text=${message}`, '_blank');
  };

  return (
    <div 
      onClick={() => setSelectedProduct(product)}
      className="group relative bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative aspect-3/4 overflow-hidden bg-stone-100">
        <img
          src={product.featuredImage}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
          {product.isBestSeller && (
            <span className="bg-emerald-950 text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              ★ Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
              New Arrival
            </span>
          )}
          {discountPercent > 0 && (
            <span className="bg-rose-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full self-start shadow-sm">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all z-10 ${
            wishlisted
              ? 'bg-rose-50 text-rose-600'
              : 'bg-white/80 text-stone-600 hover:text-rose-600 hover:bg-white'
          }`}
          title={wishlisted ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
        </button>

        {/* Floating Quick Action Overlay on Desktop Hover */}
        <div className="absolute inset-x-3 bottom-3 hidden sm:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSelectedProduct(product);
            }}
            className="flex-1 py-2.5 bg-white/95 backdrop-blur-md hover:bg-white text-stone-800 text-xs font-semibold rounded-lg shadow-md flex items-center justify-center gap-1.5 transition-all active:scale-95"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Fabric Details</span>
          </button>

          <button
            onClick={handleWhatsAppOrder}
            className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-md flex items-center justify-center transition-all active:scale-95"
            title="Order instantly on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Piece and Fabric Tag */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 font-medium mb-1">
            <span className="text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded-md">
              {product.pieces}
            </span>
            <span>{product.fabric}</span>
          </div>

          {/* Urdu Subtitle */}
          {product.urduName && (
            <p className="text-[11px] font-serif text-amber-800/80 mb-0.5 truncate text-right">
              {product.urduName}
            </p>
          )}

          {/* Title */}
          <h3 className="font-serif font-bold text-stone-900 text-sm line-clamp-1 group-hover:text-emerald-900 transition-colors">
            {product.name}
          </h3>

          {/* Color & Rating */}
          <div className="flex items-center justify-between text-xs text-stone-500 mt-1.5">
            <span className="truncate max-w-[60%]">{product.color}</span>
            <div className="flex items-center gap-1 text-amber-600 font-medium">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
              <span className="text-stone-400 text-[10px]">({product.reviewsCount})</span>
            </div>
          </div>
        </div>

        {/* Price & Cart Action */}
        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-base text-emerald-950">
                Rs. {product.price.toLocaleString()}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-stone-400 line-through">
                  Rs. {product.originalPrice.toLocaleString()}
                </span>
              )}
            </div>
            <p className="text-[10px] text-emerald-700 font-medium">
              Cash on Delivery Available
            </p>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            className="p-2 sm:px-3 sm:py-2 bg-emerald-900 hover:bg-emerald-800 text-amber-300 hover:text-white rounded-lg transition-all flex items-center gap-1 text-xs font-semibold active:scale-95"
            title="Add to Shopping Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </div>
  );
}
