import { fetchProducts, fetchCategories } from '@/lib/api';
import HeroBanner from '@/components/home/HeroBanner';
import FeaturedCategories from '@/components/home/FeaturedCategories';
import TrendingProducts from '@/components/home/TrendingProducts';
import PromoStrip from '@/components/home/PromoStrip';

export default async function HomePage() {
  const [productsData, categories] = await Promise.all([
    fetchProducts({ limit: 12, sortBy: 'rating', order: 'desc' }),
    fetchCategories(),
  ]);

  return (
    <div className="min-h-screen">
      <HeroBanner />
      <PromoStrip />
      <FeaturedCategories categories={categories.slice(0, 8)} />
      <TrendingProducts products={productsData.products} />
    </div>
  );
}
