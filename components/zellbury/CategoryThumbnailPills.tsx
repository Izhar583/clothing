'use client';

import React from 'react';
import { CATEGORY_TABS } from '@/data/unstitchedSuits';

interface CategoryThumbnailPillsProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export function CategoryThumbnailPills({ selectedCategory, onSelectCategory }: CategoryThumbnailPillsProps) {
  const currentCategory = CATEGORY_TABS.find((c) => c.id === selectedCategory) || CATEGORY_TABS[0];

  return (
    <div className="w-full pt-8 pb-4">
      {/* Category Title & Subtitle matching the top of the screenshot */}
      <div className="space-y-1 mb-6">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 tracking-tight">
          {currentCategory.id === 'all' ? 'Men Unstitched Shalwar Kameez Collection' : currentCategory.title}
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 max-w-2xl font-light">
          {currentCategory.subtitle}
        </p>
      </div>

      {/* Visual Category Thumbnails Row */}
      <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-3 no-scrollbar">
        {CATEGORY_TABS.slice(1).map((tab) => {
          const isActive = selectedCategory === tab.id;
          return (
            <div
              key={tab.id}
              onClick={() => onSelectCategory(tab.id)}
              className="group cursor-pointer shrink-0 flex flex-col items-center gap-2 text-center"
            >
              {/* Thumbnail Container */}
              <div 
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 transition-all duration-200 relative bg-stone-100 shadow-2xs ${
                  isActive 
                    ? 'border-stone-900 ring-2 ring-stone-900/10 scale-105' 
                    : 'border-stone-200/80 hover:border-stone-400 group-hover:scale-102'
                }`}
              >
                <img
                  src={tab.iconUrl}
                  alt={tab.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-transparent transition-colors" />
              </div>

              {/* Title */}
              <span className={`text-[11px] font-semibold tracking-tight transition-colors line-clamp-1 max-w-[85px] sm:max-w-[100px] ${
                isActive ? 'text-stone-950 font-bold underline underline-offset-4' : 'text-stone-600 group-hover:text-stone-900'
              }`}>
                {tab.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
