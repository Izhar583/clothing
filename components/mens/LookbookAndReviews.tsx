'use client';

import React from 'react';
import { Star, MapPin, PhoneCall, Clock, CheckCircle } from 'lucide-react';

export function LookbookAndReviews() {
  const reviews = [
    {
      name: 'Malik Hamza',
      city: 'Gulberg, Lahore',
      text: 'The Chinese Boski fabric fall is extraordinary. Did not wrinkle even after sitting throughout the long family wedding function.',
      rating: 5,
      suit: 'Imperial 6-Pound Chinese Boski'
    },
    {
      name: 'Col. (R) Tariq Niazi',
      city: 'F-7/2, Islamabad',
      text: 'I have worn Egyptian Latha for over 30 years. The crispness and the way it absorbs Kalaf (starch) is identical to top luxury bespoke brands.',
      rating: 5,
      suit: 'Executive Giza Cotton Latha'
    },
    {
      name: 'Danyal Mansoor',
      city: 'DHA Phase 6, Karachi',
      text: 'Ordered 3 unstitched wash & wear suits for Eid. TCS delivered in 48 hours with cash on delivery. The cloth feels premium and breezy.',
      rating: 5,
      suit: 'Signature Mocha Wash & Wear'
    }
  ];

  const lookbookImages = [
    'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <div className="w-full bg-[#faf7f2] border-t border-stone-200 py-16 space-y-20">
      
      {/* 1. LOOKBOOK SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10 space-y-1">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.25em] uppercase text-stone-900">
            Look Book
          </h2>
          <p className="text-xs text-stone-500 uppercase tracking-wider font-light">
            Editorial Perspectives on Pakistani Gentleman Style
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {lookbookImages.map((img, i) => (
            <div key={i} className="aspect-3/4 rounded-2xl overflow-hidden shadow-sm group">
              <img
                src={img}
                alt="Gentleman Lookbook"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 2. REAL RESULTS / TESTIMONIALS (Matches screenshot) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-1">
          <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.25em] uppercase text-stone-900">
            Real Results
          </h2>
          <p className="font-serif italic text-2xl text-amber-700 font-light">
            Real Luxury
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div 
              key={i}
              className="bg-white p-6 sm:p-8 rounded-2xl border border-stone-200/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-stone-700 font-light italic leading-relaxed mb-6">
                  &ldquo;{r.text}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-stone-900 flex items-center gap-1">
                    {r.name}
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                  </h4>
                  <p className="text-[11px] text-stone-400">{r.city}</p>
                </div>
                <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-sm">Verified</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FLAGSHIP ATELIERS & STORE LOCATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-bold">
              Visit Our Ateliers
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
              Flagship Stores in Pakistan
            </h3>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Experience the touch of 100% pure combed cotton, Chinese Boski, and cashmere wool swatches in person.
            </p>

            <div className="space-y-3 pt-2 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Lahore:</strong>
                  <span className="text-stone-500">MM Alam Road, Gulberg III &amp; Mall Road</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Karachi:</strong>
                  <span className="text-stone-500">Clifton Block 4 &amp; Dolmen Mall Clifton</span>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-stone-700 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-stone-900 block">Islamabad:</strong>
                  <span className="text-stone-500">Jinnah Super Market (F-7 Markaz)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Visual */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-stone-200 shadow-inner h-64 sm:h-72 bg-stone-100 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d217759.99380853754!2d74.19430635292972!3d31.48293523447953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              title="Riwayat Atelier Locations Pakistan"
              className="grayscale contrast-125 opacity-80"
            />
            <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-lg text-xs font-bold text-stone-900 shadow-xs border border-stone-200">
              📍 3 Flagship Ateliers Nationwide
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
