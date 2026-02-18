import ProductCard from '@/components/product/ProductCard';

export default function RelatedProducts({ products }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-16 bg-surface-card/30 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-brand-400 text-sm font-medium uppercase tracking-widest mb-2">You May Also Like</p>
          <h2 className="section-title">Similar Products</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.slice(0, 6).map((product, idx) => (
            <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.07}s`, animationFillMode: 'both' }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
