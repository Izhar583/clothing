import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

export function ReviewsSection() {
  const reviews = [
    {
      name: 'Ayesha Tariq',
      city: 'Gulberg, Lahore',
      suit: 'Gul-e-Noor Embroidered Lawn 3-Piece',
      review: 'The lawn fabric is remarkably soft and breathable for Lahore’s peak summer heat. My tailor stitched a gorgeous frock because the 3.0m cut was very generous. The chiffon dupatta drape is heavenly!',
      rating: 5,
      date: '2 days ago'
    },
    {
      name: 'Hammad Asif',
      city: 'DHA, Karachi',
      suit: 'Royal Boski Finish Wash & Wear (Men 4.5m)',
      review: 'Ordered this for Friday prayers and upcoming Eid. The liquid fall and zero-wrinkle finish is identical to original Chinese Boski. TCS rider brought it in 48 hours with cash on delivery.',
      rating: 5,
      date: '1 week ago'
    },
    {
      name: 'Dr. Mahnoor Malik',
      city: 'F-8, Islamabad',
      suit: 'Firouzi Zarbaft Luxury Chiffon 3-Piece',
      review: 'Wore this to a family wedding dholki. The tilla work and organza border finish looks like a designer piece worth Rs. 25,000. Everyone asked where I bought the unstitched fabric from!',
      rating: 5,
      date: '2 weeks ago'
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
            Real Customer Stories
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-black text-stone-900 mt-2">
            Loved Across Pakistan
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Read experiences of ladies & gentlemen who styled our unstitched suits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div 
              key={i} 
              className="bg-stone-50 rounded-2xl p-6 border border-stone-200/80 shadow-xs flex flex-col justify-between relative"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-stone-200 pointer-events-none" />

              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-xs text-stone-700 italic leading-relaxed mb-4">
                  &ldquo;{r.review}&rdquo;
                </p>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-xs text-stone-900 flex items-center gap-1">
                    {r.name}
                    <CheckCircle className="w-3 h-3 text-emerald-600" />
                  </span>
                  <span className="text-[10px] text-stone-400">{r.date}</span>
                </div>
                <p className="text-[11px] text-emerald-800 font-medium">{r.city}</p>
                <p className="text-[10px] text-stone-400 mt-0.5 truncate">Verified purchase: {r.suit}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
