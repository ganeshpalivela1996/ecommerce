'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { removeFromCart, updateQuantity, selectCartItems, selectCartTotal } from '@/store/slices/cartSlice';
import { setCheckoutOpen } from '@/store/slices/uiSlice';
import { formatPrice, getDiscountedPrice } from '@/lib/api';

export default function MiniCart({ open, onClose }) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-surface-card border-l border-surface-border z-50 flex flex-col shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'
        }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-surface-border">
        <h2 className="font-display text-lg font-bold text-white">Cart ({items.length})</h2>
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-elevated text-slate-400 hover:text-white transition-colors">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-surface-elevated flex items-center justify-center">
              <svg className="w-8 h-8 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            <p className="text-slate-400 text-sm">Your cart is empty</p>
            <Link href="/products" onClick={onClose} className="btn-primary py-2 px-4 text-sm">
              Start Shopping
            </Link>
          </div>
        ) : (
          items.map((item) => {
            const price = getDiscountedPrice(item.product.price, item.product.discountPercentage);
            return (
              <div key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`} className="flex gap-3 bg-surface-elevated rounded-xl p-3">
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-surface-border">
                  <Image src={item.product.thumbnail} alt={item.product.title} fill className="object-cover" sizes="64px" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.product.id}`} onClick={onClose}>
                    <h4 className="text-white text-xs font-medium line-clamp-2 hover:text-brand-300 transition-colors">{item.product.title}</h4>
                  </Link>
                  {(item.selectedColor || item.selectedSize) && (
                    <p className="text-slate-500 text-xs mt-0.5">{[item.selectedColor, item.selectedSize].filter(Boolean).join(' / ')}</p>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-brand-400 font-bold text-sm">{formatPrice(price)}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1, selectedColor: item.selectedColor, selectedSize: item.selectedSize }))}
                        className="w-6 h-6 rounded-lg bg-surface-border hover:bg-brand-700 text-white text-sm flex items-center justify-center transition-colors"
                      >−</button>
                      <span className="text-white text-xs w-5 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1, selectedColor: item.selectedColor, selectedSize: item.selectedSize }))}
                        className="w-6 h-6 rounded-lg bg-surface-border hover:bg-brand-700 text-white text-sm flex items-center justify-center transition-colors"
                      >+</button>
                      <button
                        onClick={() => dispatch(removeFromCart({ productId: item.product.id, selectedColor: item.selectedColor, selectedSize: item.selectedSize }))}
                        className="w-6 h-6 rounded-lg hover:bg-red-500/20 text-slate-500 hover:text-red-400 flex items-center justify-center transition-colors ml-1"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      {items.length > 0 && (
        <div className="border-t border-surface-border p-5 space-y-3">
          <div className="flex items-center justify-between text-white font-bold text-lg">
            <span>Total</span>
            <span className="gradient-text">{formatPrice(total)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Link href="/cart" onClick={onClose} className="btn-secondary text-center text-sm py-2.5">
              View Cart
            </Link>
            <button
              onClick={() => { onClose(); dispatch(setCheckoutOpen(true)); }}
              className="btn-primary text-sm py-2.5"
            >
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
