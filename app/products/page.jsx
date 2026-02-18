import { fetchProducts, fetchCategories } from '@/lib/api';
import ProductListingClient from '@/components/product/ProductListingClient';

export default async function ProductsPage({ searchParams }) {
  const page = parseInt(searchParams.page || '1', 10);
  const limit = 20;
  const skip = (page - 1) * limit;

  const sortMap = {
    price_asc: { sortBy: 'price', order: 'asc' },
    price_desc: { sortBy: 'price', order: 'desc' },
    rating: { sortBy: 'rating', order: 'desc' },
    newest: { sortBy: 'id', order: 'desc' },
  };

  const sortParams = sortMap[searchParams.sort || 'relevance'] || {};

  const [productsData, categories] = await Promise.all([
    fetchProducts({
      limit,
      skip,
      search: searchParams.search,
      category: searchParams.category,
      ...sortParams,
    }),
    fetchCategories(),
  ]);

  return (
    <div className="min-h-screen">
      <ProductListingClient
        initialProducts={productsData.products}
        total={productsData.total}
        categories={categories}
        initialPage={page}
        initialSearch={searchParams.search || ''}
        initialCategory={searchParams.category || ''}
        initialSort={searchParams.sort || 'relevance'}
      />
    </div>
  );
}

export const dynamic = 'force-dynamic';
