'use client';

import React from 'react';
import { ChevronDown, SlidersHorizontal, RotateCcw } from 'lucide-react';

interface FabricFilterBarProps {
  totalItems: number;
  selectedSeason: string;
  onSelectSeason: (s: string) => void;
  selectedColor: string;
  onSelectColor: (c: string) => void;
  selectedPriceRange: string;
  onSelectPriceRange: (p: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export function FabricFilterBar({
  totalItems,
  selectedSeason,
  onSelectSeason,
  selectedColor,
  onSelectColor,
  selectedPriceRange,
  onSelectPriceRange,
  sortBy,
  onSortChange,
  onResetFilters,
  hasActiveFilters,
}: FabricFilterBarProps) {
  return (
    <div className="w-full py-3 border-y border-stone-200 my-4 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-stone-700">
      
      {/* Left Filter Dropdowns */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        
        {/* Season Filter */}
        <div className="relative">
          <select
            value={selectedSeason}
            onChange={(e) => onSelectSeason(e.target.value)}
            className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-lg pl-3 pr-7 py-1.5 font-medium cursor-pointer focus:outline-hidden focus:border-stone-900"
          >
            <option value="all">Season: All</option>
            <option value="All Season">All Season</option>
            <option value="Winter">Winter</option>
            <option value="Summer">Summer</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Colorway Filter */}
        <div className="relative">
          <select
            value={selectedColor}
            onChange={(e) => onSelectColor(e.target.value)}
            className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-lg pl-3 pr-7 py-1.5 font-medium cursor-pointer focus:outline-hidden focus:border-stone-900"
          >
            <option value="all">Color: All Shades</option>
            <option value="black">Jet Black</option>
            <option value="white">White &amp; Off-White</option>
            <option value="cream">Cream &amp; Boski Tint</option>
            <option value="navy">Midnight Navy</option>
            <option value="charcoal">Charcoal &amp; Grey</option>
            <option value="olive">Olive &amp; Khaki</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Price Filter */}
        <div className="relative">
          <select
            value={selectedPriceRange}
            onChange={(e) => onSelectPriceRange(e.target.value)}
            className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-lg pl-3 pr-7 py-1.5 font-medium cursor-pointer focus:outline-hidden focus:border-stone-900"
          >
            <option value="all">Price: All</option>
            <option value="under3000">Under Rs. 3,000</option>
            <option value="3000to4000">Rs. 3,000 - Rs. 4,000</option>
            <option value="above4000">Above Rs. 4,000</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Reset Filter Button */}
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="flex items-center gap-1 text-rose-600 hover:text-rose-700 bg-rose-50 px-2.5 py-1.5 rounded-lg border border-rose-200/60 font-semibold"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Right Items Count & Sort */}
      <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
        <span className="text-stone-500 font-medium text-xs">
          {totalItems} items
        </span>

        {/* Sort Select */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="appearance-none bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-lg pl-3 pr-7 py-1.5 font-semibold text-stone-900 cursor-pointer focus:outline-hidden focus:border-stone-900"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Customer Rated</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

    </div>
  );
}
