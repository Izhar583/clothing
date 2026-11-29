'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export function WhatsAppFloat() {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleClick = () => {
    const text = encodeURIComponent(
      'Assalam-o-Alaikum Riwayat! I am visiting your unstitched fabric website and would like some assistance with choosing a suit.'
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {showTooltip && (
        <div className="bg-white border border-stone-200 shadow-xl rounded-2xl p-3 max-w-xs text-xs text-stone-700 animate-bounce relative mr-2">
          <button 
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -right-1.5 bg-stone-200 hover:bg-stone-300 text-stone-600 rounded-full w-4 h-4 flex items-center justify-center text-[10px]"
          >
            <X className="w-2.5 h-2.5" />
          </button>
          <p className="font-bold text-emerald-950 flex items-center gap-1">
            <span>👋 Need help choosing fabric?</span>
          </p>
          <p className="text-[11px] text-stone-500 mt-0.5">
            Chat with our fabric consultant on WhatsApp!
          </p>
        </div>
      )}

      <button
        onClick={handleClick}
        className="w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group ring-4 ring-emerald-600/20"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white fill-white/20 group-hover:scale-105 transition-transform" />
      </button>
    </div>
  );
}
