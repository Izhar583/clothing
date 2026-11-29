'use client';

import React, { useState } from 'react';
import { MENS_FABRICS, MensCollectionItem } from '@/data/mensProducts';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, MessageCircle, Eye, Check } from 'lucide-react';
import { Product } from '@/types';

export function FeaturedFabrics() {
  const [activeTab, setActiveTab] = useState<'all' | 'wash-wear' | 'cotton-latha' | 'boski' | 'karandi'>('all');
  const { addToCart, setSelectedProduct } = useCart();
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredFabrics = MENS_FABRICS.filter((item) => {
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handleAddToCart = (item: MensCollectionItem) => {
    // Map to Product interface for cart compatibility
    const cartProduct: Product = {
      id: item.id,
      name: item.name,
      urduName: item.urduName,
      category: 'men-unstitched',
      pieces: '4.5m Men Unstitched',
      fabric: item.fabric as any,
      price: item.price,
      originalPrice: item.originalPrice,
      rating: item.rating,
      reviewsCount: item.reviewsCount,
      featuredImage: item.image,
      images: [item.image],
      description: item.description,
      color: item.colors[0],
      specifications: {
        shirt: item.cut,
        fabricFeel: item.fabric,
      },
      careInstructions: [
        'Shrink in normal water before tailoring',
        'Gentle machine wash',
        'Steam iron for best finish'
      ],
      stock: 25
    };

    addToCart(cartProduct, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleWhatsAppOrder = (item: MensCollectionItem) => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum Riwayat! I want to order this Men's Unstitched Fabric:\n` +
      `Product: ${item.name} (${item.urduName || ''})\n` +
      `Fabric: ${item.fabric} - ${item.cut}\n` +
      `Price: Rs. ${item.price.toLocaleString()}\n` +
      `Please confirm availability for Cash on Delivery.`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <section id="featured" className="py-16 sm:py-20 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Matches the reference) */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.18em] uppercase text-stone-900">
            Featured Collection
          </h2>
          <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-stone-500 font-light">
            All Time Classic Summer &amp; Winter Fabrics
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === 'all'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setActiveTab('wash-wear')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === 'wash-wear'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              Wash &amp; Wear
            </button>
            <button
              onClick={() => setActiveTab('cotton-latha')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === 'cotton-latha'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              Cotton &amp; Latha
            </button>
            <button
              onClick={() => setActiveTab('boski')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === 'boski'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              Royal Boski
            </button>
            <button
              onClick={() => setActiveTab('karandi')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                activeTab === 'karandi'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              Winter Karandi
            </button>
          </div>
        </div>

        {/* 4-Column Product Grid (Matches Fabric Swatch Cards from Screenshot) */}
        <div id="fabrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredFabrics.map((item) => (
            <div 
              key={item.id}
              className="group bg-white border border-stone-200/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with high detail fabric texture */}
              <div className="relative aspect-4/5 overflow-hidden bg-stone-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <span className="absolute top-2.5 left-2.5 bg-stone-900/80 backdrop-blur-md text-amber-300 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-md">
                  {item.cut}
                </span>

                {/* Quick action overlay */}
                <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex-1 py-2 bg-stone-900 text-white hover:bg-amber-400 hover:text-stone-950 text-xs font-semibold rounded-lg shadow-md transition-colors flex items-center justify-center gap-1.5"
                  >
                    {addedId === item.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleWhatsAppOrder(item)}
                    className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-md transition-colors"
                    title="Order on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Fabric Specs below card */}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  {/* Color dots row */}
                  <div className="flex items-center gap-1.5 mb-2">
                    {item.colors.map((c, i) => (
                      <span
                        key={i}
                        className="w-3.5 h-3.5 rounded-full border border-stone-300 inline-block shadow-2xs"
                        style={{ backgroundColor: c }}
                        title="Available colorway"
                      />
                    ))}
                    <span className="text-[10px] text-stone-400 ml-1">+{item.colors.length} shades</span>
                  </div>

                  <h3 className="font-serif font-bold text-stone-900 text-sm leading-snug line-clamp-1 group-hover:text-amber-700 transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-xs text-stone-500 font-light mt-0.5">
                    {item.fabric}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-baseline justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="font-bold text-base text-stone-950">
                      Rs. {item.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-stone-400 line-through">
                      Rs. {item.originalPrice.toLocaleString()}
                    </span>
                  </div>

                  <span className="text-[10px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-sm">
                    COD Available
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
