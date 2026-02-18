'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '@/store/slices/wishlistSlice';
import { showNotification } from '@/store/slices/uiSlice';
import { formatPrice, getDiscountedPrice } from '@/lib/api';
import StarRating from '@/components/ui/StarRating';

export default function ProductCard({ product }) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(showNotification({ message: `${product.title} added to cart!`, type: 'success' }));
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    dispatch(showNotification({
      message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!',
      type: isWishlisted ? 'info' : 'success',
    }));
  };

  return (
    <Link href={`/product/${product.id}`} className="product-card card group relative flex flex-col hover:border-brand-700 transition-all duration-300 hover:shadow-lg hover:shadow-brand-500/10">
      <div className="relative aspect-square overflow-hidden bg-surface-elevated">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          className="product-image object-cover"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="bg-brand-600 hover:bg-brand-500 text-white text-sm font-medium px-5 py-2 rounded-xl transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 shadow-lg shadow-brand-500/30"
          >
            Add to Cart
          </button>
        </div>
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.discountPercentage > 5 && (
            <span className="badge bg-brand-600 text-white text-xs font-medium px-2 py-0.5 rounded-lg">
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg ${isWishlisted
            ? 'bg-red-500 text-white scale-110'
            : 'bg-black/50 text-slate-300 hover:bg-black/70 hover:text-white opacity-0 group-hover:opacity-100'
            }`}
        >
          <svg className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <p className="text-xs text-brand-400 font-medium uppercase tracking-wider">{product.brand}</p>
        <h3 className="text-white font-medium text-sm line-clamp-2 leading-snug group-hover:text-brand-300 transition-colors flex-1">
          {product.title}
        </h3>
        <StarRating rating={product.rating} size="sm" />
        <div className="flex items-center justify-between mt-1">
          <div>
            <span className="text-white font-bold text-base">{formatPrice(discountedPrice)}</span>
            {product.discountPercentage > 0 && (
              <span className="text-slate-500 line-through text-xs ml-2">{formatPrice(product.price)}</span>
            )}
          </div>
          {product.stock === 0 && (
            <span className="text-red-400 text-xs font-medium">Out of stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
