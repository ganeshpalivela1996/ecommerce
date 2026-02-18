'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '@/store/slices/wishlistSlice';
import { showNotification, setCartOpen } from '@/store/slices/uiSlice';
import { formatPrice, getDiscountedPrice, SIZES, COLORS, CATEGORIES_DISPLAY } from '@/lib/api';
import StarRating from '@/components/ui/StarRating';

export default function ProductDetailClient({ product }) {
  const dispatch = useAppDispatch();
  const isWishlisted = useAppSelector(selectIsWishlisted(product.id));
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(undefined);
  const [selectedSize, setSelectedSize] = useState(undefined);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const images =
    product.images.length >= 3
      ? product.images
      : [...product.images, product.thumbnail, product.thumbnail].slice(0, 3);

  const discountedPrice = getDiscountedPrice(product.price, product.discountPercentage);
  const savings = product.price - discountedPrice;
  const tax = discountedPrice * 0.08;

  const needsVariant = ['tops', 'womens-dresses', 'mens-shirts', 'womens-shoes', 'mens-shoes'].includes(product.category);

  const handleAddToCart = () => {
    dispatch(addToCart({ product, quantity, selectedColor, selectedSize }));
    dispatch(showNotification({ message: `${product.title} added to cart!`, type: 'success' }));
    dispatch(setCartOpen(true));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500 mb-6">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-white transition-colors">Shop</Link>
        <span>/</span>
        <Link href={`/products?category=${product.category}`} className="hover:text-white transition-colors">
          {CATEGORIES_DISPLAY[product.category] || product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-300 line-clamp-1">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-surface-elevated border border-surface-border group">
            <Image
              src={images[activeImage] || product.thumbnail}
              alt={product.title}
              fill
              className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {product.discountPercentage > 5 && (
              <div className="absolute top-4 left-4 bg-brand-600 text-white text-sm font-bold px-3 py-1 rounded-xl">
                -{Math.round(product.discountPercentage)}% OFF
              </div>
            )}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setActiveImage((prev) => (prev - 1 + images.length) % images.length)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >‹</button>
                <button
                  onClick={() => setActiveImage((prev) => (prev + 1) % images.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >›</button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex gap-3 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImage(idx)}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200 ${
                  activeImage === idx ? 'border-brand-500 shadow-lg shadow-brand-500/30' : 'border-surface-border hover:border-surface-elevated'
                }`}
              >
                <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="badge bg-brand-600/20 text-brand-300 text-xs px-2.5 py-1 rounded-lg">{product.brand}</span>
              <span className="badge bg-surface-elevated text-slate-400 text-xs px-2.5 py-1 rounded-lg capitalize">
                {CATEGORIES_DISPLAY[product.category] || product.category}
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight">{product.title}</h1>
          </div>

          <div className="flex items-center gap-4">
            <StarRating rating={product.rating} reviews={product.reviews?.length || 0} size="md" />
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${
              product.stock > 10 ? 'bg-emerald-500/10 text-emerald-400' :
              product.stock > 0 ? 'bg-amber-500/10 text-amber-400' :
              'bg-red-500/10 text-red-400'
            }`}>
              {product.stock > 10 ? '✓ In Stock' : product.stock > 0 ? `⚠ Only ${product.stock} left` : '✕ Out of Stock'}
            </span>
          </div>

          {/* Price */}
          <div className="bg-surface-elevated rounded-2xl p-5 border border-surface-border space-y-2">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-4xl font-black text-white">{formatPrice(discountedPrice)}</span>
              {product.discountPercentage > 0 && (
                <span className="text-slate-500 line-through text-lg">{formatPrice(product.price)}</span>
              )}
            </div>
            {savings > 0 && (
              <div className="flex items-center gap-2 text-sm">
                <span className="text-emerald-400 font-medium">You save {formatPrice(savings)}</span>
                <span className="text-slate-500">+{formatPrice(tax)} tax</span>
              </div>
            )}
            {product.shippingInformation && (
              <p className="text-slate-500 text-xs flex items-center gap-1.5">
                <span>🚀</span> {product.shippingInformation}
              </p>
            )}
          </div>

          {/* Colors */}
          {needsVariant && (
            <div>
              <p className="text-sm font-medium text-slate-300 mb-3">
                Color {selectedColor && <span className="text-brand-400">— {selectedColor}</span>}
              </p>
              <div className="flex gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(selectedColor === color.name ? undefined : color.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${selectedColor === color.name ? 'border-white scale-110 shadow-lg' : 'border-surface-border hover:border-slate-400'}`}
                    style={{ background: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {needsVariant && (
            <div>
              <p className="text-sm font-medium text-slate-300 mb-3">
                Size {selectedSize && <span className="text-brand-400">— {selectedSize}</span>}
              </p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(selectedSize === size ? undefined : size)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-brand-600 border-brand-500 text-white'
                        : 'border-surface-border text-slate-400 hover:border-brand-700 hover:text-white'
                    }`}
                  >{size}</button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-sm font-medium text-slate-300 mb-3">Quantity</p>
            <div className="flex items-center gap-3">
              <div className="flex items-center rounded-xl border border-surface-border overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors text-lg font-bold"
                >−</button>
                <span className="w-12 h-10 flex items-center justify-center text-white font-bold bg-surface-elevated border-x border-surface-border">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors text-lg font-bold"
                >+</button>
              </div>
              <span className="text-slate-500 text-sm">{product.stock} available</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="flex-1 btn-primary py-4 text-base flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
            <button
              onClick={() => {
                dispatch(toggleWishlist(product));
                dispatch(showNotification({ message: isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!', type: isWishlisted ? 'info' : 'success' }));
              }}
              className={`p-4 rounded-xl border transition-all duration-200 flex items-center justify-center ${
                isWishlisted ? 'bg-red-500/20 border-red-500/50 text-red-400' : 'border-surface-border text-slate-400 hover:border-red-500/50 hover:text-red-400'
              }`}
            >
              <svg className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Policies */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: '🛡️', text: product.warrantyInformation || '1 Year Warranty' },
              { icon: '↩️', text: product.returnPolicy || '30-day Returns' },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 bg-surface-elevated rounded-xl px-3 py-2.5 border border-surface-border">
                <span className="text-lg">{item.icon}</span>
                <span className="text-slate-400 text-xs">{item.text}</span>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="border border-surface-border rounded-2xl overflow-hidden">
            <div className="flex border-b border-surface-border">
              {['description', 'reviews', 'specs'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-sm font-medium capitalize transition-colors ${
                    activeTab === tab ? 'bg-brand-600/20 text-brand-300 border-b-2 border-brand-500' : 'text-slate-400 hover:text-white hover:bg-surface-elevated'
                  }`}
                >{tab}</button>
              ))}
            </div>
            <div className="p-5">
              {activeTab === 'description' && (
                <p className="text-slate-300 text-sm leading-relaxed">{product.description}</p>
              )}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  {product.reviews && product.reviews.length > 0 ? (
                    product.reviews.slice(0, 3).map((review, idx) => (
                      <div key={idx} className="border-b border-surface-border last:border-0 pb-4 last:pb-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-white text-sm font-medium">{review.reviewerName}</p>
                            <StarRating rating={review.rating} size="sm" />
                          </div>
                          <span className="text-slate-500 text-xs">{new Date(review.date).toLocaleDateString()}</span>
                        </div>
                        <p className="text-slate-400 text-xs leading-relaxed">{review.comment}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-slate-500 text-sm text-center py-4">No reviews yet</p>
                  )}
                </div>
              )}
              {activeTab === 'specs' && (
                <div className="space-y-2 text-sm">
                  {[
                    { label: 'Brand', value: product.brand },
                    { label: 'Category', value: CATEGORIES_DISPLAY[product.category] || product.category },
                    { label: 'Stock', value: `${product.stock} units` },
                    { label: 'SKU', value: `LX-${String(product.id).padStart(5, '0')}` },
                    { label: 'Rating', value: `${product.rating}/5` },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <span className="text-slate-500 w-24 flex-shrink-0">{label}</span>
                      <span className="text-white">{value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
