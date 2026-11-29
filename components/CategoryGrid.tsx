'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES_LIST } from '@/data/products';

interface CategoryGridProps {
  onSelectCategory: (cat: string) => void;
  selectedCategory: string;
}

export function CategoryGrid({ onSelectCategory, selectedCategory }: CategoryGridProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
        {CATEGORIES_LIST.map((item) => {
          const isActive = selectedCategory === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onSelectCategory(item.id)}
              className={`group relative aspect-4/5 sm:aspect-[4/4.2] rounded-2xl overflow-hidden cursor-pointer shadow-xs hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
                isActive ? 'ring-2 ring-stone-900' : ''
              }`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none" />

              {/* Card Footer Info */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between">
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-normal text-white group-hover:text-amber-200 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-stone-300 font-light mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                {/* Circular White Arrow Button */}
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white text-stone-900 flex items-center justify-center shrink-0 shadow-sm group-hover:bg-amber-300 transition-colors">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
