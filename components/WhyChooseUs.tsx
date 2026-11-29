import React from 'react';
import { Truck, ShieldCheck, RefreshCw, PhoneCall } from 'lucide-react';

export function WhyChooseUs() {
  const perks = [
    {
      icon: Truck,
      title: 'Nationwide Cash on Delivery',
      desc: 'Deliveries to Karachi, Lahore, Islamabad, Peshawar, Quetta, and all 150+ Pakistani cities & tehsils via TCS & Leopards.'
    },
    {
      icon: ShieldCheck,
      title: '100% Original Fabric Guarantee',
      desc: 'Authentic 80/80 Swiss lawn, Egyptian cotton, pure Chinese boski, and genuine handloom khaddar with color fastness guarantee.'
    },
    {
      icon: RefreshCw,
      title: '7-Day Easy Exchange',
      desc: 'Didn’t like the color or fabric in person? Exchange without hassle before cutting or stitching the unstitched suit.'
    },
    {
      icon: PhoneCall,
      title: 'Direct WhatsApp Support',
      desc: 'Chat directly with our fabric specialists for video swatches, darzi yardage guidance, and instant order tracking.'
    }
  ];

  return (
    <section className="py-12 bg-stone-50 border-y border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full">
            The Riwayat Standard
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900 mt-2">
            Why Pakistan Loves Riwayat Unstitched
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Carefully curated unstitched collections tailored to Pakistan’s weather and traditions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {perks.map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div 
                key={i} 
                className="bg-white p-6 rounded-2xl border border-stone-200 shadow-xs hover:shadow-md transition-shadow text-center flex flex-col items-center"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-900 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif font-bold text-stone-900 text-sm mb-1.5">
                  {perk.title}
                </h3>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {perk.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
