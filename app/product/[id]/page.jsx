import { fetchProduct, fetchRelatedProducts } from '@/lib/api';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import RelatedProducts from '@/components/product/RelatedProducts';

export default async function ProductDetailPage({ params }) {
  const id = parseInt(params.id, 10);
  if (isNaN(id)) notFound();

  const product = await fetchProduct(id).catch(() => null);
  if (!product) notFound();

  const related = await fetchRelatedProducts(product.category, product.id);

  return (
    <div className="min-h-screen">
      <ProductDetailClient product={product} />
      <RelatedProducts products={related} />
    </div>
  );
}


