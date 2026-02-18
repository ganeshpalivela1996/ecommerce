import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard';
import { FaArrowRightLong } from "react-icons/fa6";

export default function TrendingProducts({ products }) {
  return (
    <section className="py-16 sm:py-24 bg-surface-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-brand-400 text-sm font-medium uppercase tracking-widest mb-2">Hot Right Now</p>
            <h2 className="section-title">Trending Products</h2>
          </div>
          <Link href="/products?sort=rating" className="text-brand-400 hover:text-brand-300 text-sm font-medium transition-colors hidden sm:block">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.slice(0, 12).map((product, idx) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${idx * 0.05}s`, animationFillMode: 'both' }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/products" className="btn-secondary inline-flex items-center gap-2 px-8">
            View All Products
            <FaArrowRightLong />
          </Link>
        </div>
      </div>
    </section>
  );
}
