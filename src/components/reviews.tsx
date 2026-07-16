"use client";

import React, { useEffect, useRef } from 'react';

interface Review {
  id: number;
  name: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  product: string;
  title: string;
  content: string;
  verified: boolean;
  helpful: number;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Marcus Chen",
    location: "San Francisco, CA",
    avatar: "MC",
    rating: 5,
    date: "2 weeks ago",
    product: "ChromaBuds Pro",
    title: "Best earbuds I've ever owned",
    content: "The soundstage is incredible — these earbuds rival my over-ear headphones. The transparency mode is seamless, and they're comfortable for all-day wear. Battery life easily lasts my work week with moderate use.",
    verified: true,
    helpful: 18,
  },
  {
    id: 2,
    name: "Sarah Mitchell",
    location: "Austin, TX",
    avatar: "SM",
    rating: 5,
    date: "1 month ago",
    product: "ChromaBuds Pro",
    title: "Worth every penny",
    content: "I was skeptical at the price point, but after a month of daily use, I'm completely sold. The noise cancellation is top-tier, and the call quality is crystal clear even in noisy environments. Highly recommend.",
    verified: true,
    helpful: 12,
  },
  {
    id: 3,
    name: "James Liu",
    location: "New York, NY",
    avatar: "JL",
    rating: 4,
    date: "3 weeks ago",
    product: "ChromaBuds Pro",
    title: "Almost perfect",
    content: "Sound quality is phenomenal and the build feels premium. Knocking off one star because the fit took some getting used to — I had to try different ear tip sizes. Once I found the right fit though, they've been excellent.",
    verified: true,
    helpful: 7,
  },
  {
    id: 4,
    name: "Emily Rodriguez",
    location: "Seattle, WA",
    avatar: "ER",
    rating: 5,
    date: "1 week ago",
    product: "ChromaBuds Pro",
    title: "Perfect for commuting",
    content: "I take the train to work every day and these have been a game-changer. The ANC blocks out nearly all ambient noise, and the transparency mode lets me hear announcements when needed. Comfortable for my 45-minute commute.",
    verified: true,
    helpful: 14,
  },
  {
    id: 5,
    name: "David Park",
    location: "Chicago, IL",
    avatar: "DP",
    rating: 5,
    date: "2 months ago",
    product: "ChromaBuds Pro",
    title: "Upgraded from AirPods — no regrets",
    content: "I made the switch and couldn't be happier. The bass response is tighter, the highs are clearer, and the overall tuning is more natural. The app's EQ lets me dial in exactly what I want. These are keepers.",
    verified: false,
    helpful: 9,
  },
  {
    id: 6,
    name: "Jessica Thompson",
    location: "Denver, CO",
    avatar: "JT",
    rating: 4,
    date: "3 weeks ago",
    product: "ChromaBuds Pro",
    title: "Great for workouts too",
    content: "IPX5 rating means I don't worry about sweat during runs. The fit is secure even during sprints, and the controls work well with gloves on. Sound quality outdoors is still impressive despite wind noise.",
    verified: true,
    helpful: 21,
  },
];
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${
            star <= rating ? 'text-yellow-400' : 'text-gray-200'
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleScroll = () => {
      const cards = section.querySelectorAll('.review-card');
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 80 && rect.bottom > 0;
        if (isVisible) {
          (card as HTMLElement).style.opacity = '1';
          (card as HTMLElement).style.transform = 'translateY(0)';
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="w-full bg-gray-50 py-16 md:py-24">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-semibold text-gray-400 uppercase tracking-[0.2em] mb-4">
            Хэрэглэгчдийн сэтгэгдэл
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Авсан хүмүүсийн сэтгэгдэл
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            ChromaBuds Pro-г өдөр тутам хэрэглэдэг бодит хүмүүсийн сэтгэгдэл.
          </p>
          {/* Aggregate Rating */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg
                  key={star}
                  className="w-5 h-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-2xl font-bold text-gray-900">4.8</span>
            <span className="text-gray-400 text-sm">5-аас</span>
            <span className="text-gray-300 mx-2">•</span>
            <span className="text-gray-400 text-sm">6 баталгаажсан сэтгэгдэл</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className="review-card bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-500"
              style={{
                opacity: 0,
                transform: 'translateY(30px)',
                transitionDelay: `${index * 100}ms`,
              }}
            >
              {/* Review Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center text-white text-sm font-semibold shrink-0">
                    {review.avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-gray-900">{review.name}</span>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{review.location}</span>
                  </div>
                </div>
                <span className="text-xs text-gray-400 shrink-0">{review.date}</span>
              </div>

              {/* Star Rating */}
              <StarRating rating={review.rating} />

              {/* Product Tag */}
              <div className="mt-3 mb-2">
                <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                  {review.product}
                </span>
              </div>

              {/* Review Title */}
              <h3 className="font-semibold text-gray-900 text-sm mb-2 leading-snug">
                {review.title}
              </h3>

              {/* Review Content */}
              <p className="text-sm text-gray-500 leading-relaxed">
                &ldquo;{review.content}&rdquo;
              </p>

              {/* Helpful Footer */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs text-gray-400">
                  <button className="hover:text-gray-600 transition-colors cursor-pointer flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                    </svg>
                    Тус болсон
                  </button>
                  <span>·</span>
                  <span>{review.helpful} хүн тус болсон гэж үзсэн</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900 bg-white px-8 py-3.5 rounded-full border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm">
            Сэтгэгдэл үлдээх
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}