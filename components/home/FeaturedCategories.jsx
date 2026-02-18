import Link from 'next/link';
import { CATEGORIES_DISPLAY } from '@/lib/api';

const categoryIcons = {
  'smartphones': '📱', 'laptops': '💻', 'fragrances': '🌸',
  'skincare': '✨', 'groceries': '🛒', 'home-decoration': '🏠',
  'furniture': '🛋️', 'tops': '👕', 'womens-dresses': '👗',
  'womens-shoes': '👠', 'mens-shirts': '👔', 'mens-shoes': '👟',
  'mens-watches': '⌚', 'womens-watches': '⌚', 'womens-bags': '👜',
  'womens-jewellery': '💍', 'sunglasses': '🕶️', 'automotive': '🚗',
  'motorcycle': '🏍️', 'lighting': '💡',
};

const categoryGradients = [
  'from-purple-900/80 to-purple-700/40',
  'from-blue-900/80 to-blue-700/40',
  'from-rose-900/80 to-rose-700/40',
  'from-amber-900/80 to-amber-700/40',
  'from-emerald-900/80 to-emerald-700/40',
  'from-cyan-900/80 to-cyan-700/40',
  'from-orange-900/80 to-orange-700/40',
  'from-indigo-900/80 to-indigo-700/40',
];

export default function FeaturedCategories({ categories }) {
  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-brand-400 text-sm font-medium uppercase tracking-widest mb-2">Shop By</p>
          <h2 className="section-title">Featured Categories</h2>
        </div>
        <Link href="/products" className="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors hidden sm:block">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat, idx) => {
          const displayName = CATEGORIES_DISPLAY[cat] || cat.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
          const icon = categoryIcons[cat] || '🛍️';
          const gradient = categoryGradients[idx % categoryGradients.length];

          return (
            <Link
              key={cat}
              href={`/products?category=${cat}`}
              className={`group relative overflow-hidden rounded-2xl p-5 sm:p-6 bg-gradient-to-br ${gradient} border border-surface-border hover:border-brand-700 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/10 hover:-translate-y-1`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              <div className="relative">
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">{icon}</span>
                <p className="text-white font-semibold text-sm sm:text-base leading-tight">{displayName}</p>
                <div className="flex items-center gap-1 mt-2 text-slate-400 group-hover:text-brand-300 transition-colors text-xs">
                  <span>Explore</span>
                  <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
