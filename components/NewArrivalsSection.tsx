'use client';

import React from 'react';
import { Product } from '@/types';
import { CleanProductCard } from './CleanProductCard';
import { ArrowRight } from 'lucide-react';

interface NewArrivalsSectionProps {
  products: Product[];
  onSelectCategory: (cat: string) => void;
}

export function NewArrivalsSection({ products, onSelectCategory }: NewArrivalsSectionProps) {
  // Take up to 8 products to show a balanced, clean grid
  const displayProducts = products.slice(0, 8);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Grid container with Left Banner Card + Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 sm:gap-6">
        
        {/* Left Intro Card (Matches the reference exactly!) */}
        <div className="flex flex-col justify-center sm:col-span-2 lg:col-span-1 pr-0 lg:pr-4 py-4 sm:py-6">
          <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-semibold mb-2">
            Our Collection
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-stone-900 leading-tight">
            New <br />
            Arrivals
          </h2>

          <p className="text-xs text-stone-500 font-light mt-3 mb-6 leading-relaxed">
            Discover the latest unstitched styles designed for the modern Pakistani wardrobe.
          </p>

          <div>
            <button
              onClick={() => onSelectCategory('all')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-medium rounded-full shadow-xs transition-all active:scale-95"
            >
              <span>Shop New Arrivals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 4 Cards in First Row */}
        {displayProducts.slice(0, 4).map((product) => (
          <div key={product.id} className="sm:col-span-1">
            <CleanProductCard product={product} />
          </div>
        ))}

      </div>

      {/* Second Row of Products if available */}
      {displayProducts.length > 4 && (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mt-8 pt-8 border-t border-stone-200/60">
          {displayProducts.slice(4, 8).map((product) => (
            <CleanProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
