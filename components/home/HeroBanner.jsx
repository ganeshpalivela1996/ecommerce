'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

const slides = [
  {
    title: 'Discover Premium Collections',
    subtitle: 'Exclusive deals on top brands with up to 50% off',
    badge: 'New Arrivals',
    cta: 'Shop Now',
    accent: '#d946ef',
    bgColor: 'from-purple-900 to-indigo-900',
  },
  {
    title: 'Summer Sale is Live',
    subtitle: 'Get the best deals on electronics, fashion & more',
    badge: 'Limited Time',
    cta: 'Explore Deals',
    accent: '#f59e0b',
    bgColor: 'from-orange-900 to-red-900',
  },
  {
    title: 'Top Rated Products',
    subtitle: 'Handpicked favorites loved by thousands of customers',
    badge: 'Best Sellers',
    cta: 'View All',
    accent: '#10b981',
    bgColor: 'from-emerald-900 to-teal-900',
  },
];


export default function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % slides.length);
        setAnimating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative overflow-hidden" style={{ minHeight: '88vh' }}>
      <div className={`absolute inset-0 bg-gradient-to-br ${slide.bgColor} transition-all duration-700`} />

      {/* Decorative blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full blur-3xl opacity-30" style={{ background: slide.accent }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full blur-3xl opacity-20" style={{ background: slide.accent }} />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div
        className={`relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center h-full transition-opacity duration-300 ${animating ? 'opacity-0' : 'opacity-100'}`}
        style={{ minHeight: '88vh' }}
      >
        <div className="max-w-2xl">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-sm font-medium mb-6 animate-fade-in"
            style={{ borderColor: `${slide.accent}50`, color: slide.accent, background: `${slide.accent}15` }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: slide.accent }} />
            {slide.badge}
          </span>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight mb-6 animate-slide-up">
            {slide.title}
          </h1>
          <p className="text-slate-300 text-lg sm:text-xl mb-8 leading-relaxed animate-slide-up" style={{ animationDelay: '0.1s' }}>
            {slide.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link
              href="/products"
              className="btn-primary text-base px-8 py-4 shadow-lg"
              style={{ background: `linear-gradient(135deg, ${slide.accent}, ${slide.accent}cc)`, boxShadow: `0 8px 32px ${slide.accent}40` }}
            >
              {slide.cta} →
            </Link>
            <Link href="/products" className="btn-secondary text-base px-8 py-4">Browse All</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
