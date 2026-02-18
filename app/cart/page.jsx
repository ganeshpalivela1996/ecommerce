'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectCartItems, selectCartTotal, selectPromoCode, selectPromoDiscount,
  removeFromCart, updateQuantity, applyPromoCode, removePromoCode, clearCart,
} from '@/store/slices/cartSlice';
import { setCheckoutOpen, showNotification } from '@/store/slices/uiSlice';
import { formatPrice, getDiscountedPrice } from '@/lib/api';

const VALID_CODES = ['SAVE10', 'SAVE20', 'FLAT50', 'NEWUSER', 'SUMMER30'];

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const promoCode = useAppSelector(selectPromoCode);
  const promoDiscount = useAppSelector(selectPromoDiscount);
  const [codeInput, setCodeInput] = useState('');
  const [promoError, setPromoError] = useState('');

  const TAX_RATE = 0.08;
  const subtotal = items.reduce(
    (s, i) => s + getDiscountedPrice(i.product.price, i.product.discountPercentage) * i.quantity,
    0
  );
  const mrpTotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const discountSavings = mrpTotal - subtotal;
  const afterPromo = Math.max(0, subtotal - promoDiscount);
  const tax = afterPromo * TAX_RATE;
  const shipping = subtotal >= 50 ? 0 : 4.99;
  const grandTotal = afterPromo + tax;

  const handlePromo = () => {
    if (!codeInput.trim()) { setPromoError('Please enter a promo code'); return; }
    const code = codeInput.toUpperCase();
    if (!VALID_CODES.includes(code)) {
      setPromoError('Invalid promo code. Try: SAVE10, SAVE20, FLAT50');
      return;
    }
    dispatch(applyPromoCode(code));
    dispatch(showNotification({ message: `Promo code "${code}" applied!`, type: 'success' }));
    setPromoError('');
    setCodeInput('');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center gap-6">
        <div className="w-24 h-24 rounded-full bg-surface-elevated flex items-center justify-center">
          <svg className="w-12 h-12 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-bold text-white">Your cart is empty</h1>
        <p className="text-slate-400">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/products" className="btn-primary px-8">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 pb-28 lg:pb-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="section-title">Shopping Cart</h1>
          <p className="text-slate-500 text-sm mt-1">{items.reduce((s, i) => s + i.quantity, 0)} items</p>
        </div>
        <button
          onClick={() => { dispatch(clearCart()); dispatch(showNotification({ message: 'Cart cleared', type: 'info' })); }}
          className="text-red-400 hover:text-red-300 text-sm transition-colors flex items-center gap-1.5 border border-red-900/30 hover:bg-red-900/10 px-3 py-1.5 rounded-lg"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            const price = getDiscountedPrice(item.product.price, item.product.discountPercentage);
            const lineTotal = price * item.quantity;
            return (
              <div
                key={`${item.product.id}-${item.selectedColor}-${item.selectedSize}`}
                className="card p-4 sm:p-5 flex gap-4 hover:border-brand-800/50 transition-colors"
              >
                <Link href={`/product/${item.product.id}`} className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 rounded-xl overflow-hidden bg-surface-elevated">
                  <Image src={item.product.thumbnail} alt={item.product.title} fill className="object-cover" sizes="96px" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs text-brand-400 font-medium uppercase tracking-wider">{item.product.brand}</p>
                      <Link href={`/product/${item.product.id}`}>
                        <h3 className="text-white font-medium text-sm sm:text-base line-clamp-2 hover:text-brand-300 transition-colors">{item.product.title}</h3>
                      </Link>
                      {(item.selectedColor || item.selectedSize) && (
                        <p className="text-slate-500 text-xs mt-0.5">{[item.selectedColor, item.selectedSize].filter(Boolean).join(' / ')}</p>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        dispatch(removeFromCart({ productId: item.product.id, selectedColor: item.selectedColor, selectedSize: item.selectedSize }));
                        dispatch(showNotification({ message: 'Item removed', type: 'info' }));
                      }}
                      className="flex-shrink-0 text-slate-500 hover:text-red-400 transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center rounded-xl border border-surface-border overflow-hidden">
                      <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1, selectedColor: item.selectedColor, selectedSize: item.selectedSize }))}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors font-bold"
                      >−</button>
                      <span className="w-10 h-8 flex items-center justify-center text-white font-medium text-sm border-x border-surface-border bg-surface-elevated">{item.quantity}</span>
                      <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1, selectedColor: item.selectedColor, selectedSize: item.selectedSize }))}
                        className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white hover:bg-surface-elevated transition-colors font-bold"
                      >+</button>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">{formatPrice(lineTotal)}</p>
                      {item.quantity > 1 && <p className="text-slate-500 text-xs">{formatPrice(price)} each</p>}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Promo Code */}
          <div className="card p-5">
            <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
              <span>🏷️</span> Promo Code
            </h3>
            {promoCode ? (
              <div className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3">
                <div>
                  <span className="text-emerald-400 font-bold text-sm">{promoCode} applied!</span>
                  <p className="text-emerald-300 text-xs mt-0.5">You saved {formatPrice(promoDiscount)}</p>
                </div>
                <button
                  onClick={() => { dispatch(removePromoCode()); dispatch(showNotification({ message: 'Promo code removed', type: 'info' })); }}
                  className="text-slate-400 hover:text-white"
                >✕</button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => { setCodeInput(e.target.value.toUpperCase()); setPromoError(''); }}
                  onKeyDown={(e) => e.key === 'Enter' && handlePromo()}
                  placeholder="Enter promo code"
                  className="input text-sm flex-1"
                />
                <button onClick={handlePromo} className="btn-primary px-4 py-2 text-sm whitespace-nowrap">Apply</button>
              </div>
            )}
            {promoError && <p className="text-red-400 text-xs mt-2">{promoError}</p>}
            {!promoCode && !promoError && (
              <p className="text-slate-600 text-xs mt-2">Try: SAVE10, SAVE20, FLAT50, NEWUSER, SUMMER30</p>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-5 space-y-4 sticky top-20">
            <h2 className="text-white font-bold text-lg">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">MRP Total</span>
                <span className="text-slate-400 line-through">{formatPrice(mrpTotal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Product Discount</span>
                <span className="text-emerald-400">-{formatPrice(discountSavings)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">Promo ({promoCode})</span>
                  <span className="text-emerald-400">-{formatPrice(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">Subtotal</span>
                <span className="text-white">{formatPrice(afterPromo)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Shipping</span>
                <span className={shipping === 0 ? 'text-emerald-400' : 'text-white'}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tax (8%)</span>
                <span className="text-white">{formatPrice(tax)}</span>
              </div>
            </div>
            <div className="border-t border-surface-border pt-4">
              <div className="flex justify-between items-center">
                <span className="text-white font-bold text-base">Total</span>
                <span className="font-display text-2xl font-black gradient-text">{formatPrice(grandTotal + shipping)}</span>
              </div>
              {(discountSavings + promoDiscount) > 0 && (
                <p className="text-emerald-400 text-xs mt-1 text-right">
                  You&apos;re saving {formatPrice(discountSavings + promoDiscount)} 🎉
                </p>
              )}
            </div>
            <button onClick={() => dispatch(setCheckoutOpen(true))} className="btn-primary w-full py-4 text-base flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Proceed to Checkout
            </button>
            <Link href="/products" className="btn-secondary w-full text-center text-sm py-3 block">
              Continue Shopping
            </Link>
            {shipping > 0 && (
              <p className="text-slate-500 text-xs text-center">
                Add {formatPrice(50 - subtotal)} more for free shipping
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Mobile sticky checkout bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface-card/95 backdrop-blur-xl border-t border-surface-border lg:hidden z-30">
        <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
          <div>
            <p className="text-slate-400 text-xs">Total</p>
            <p className="font-display text-xl font-black text-white">{formatPrice(grandTotal + shipping)}</p>
          </div>
          <button onClick={() => dispatch(setCheckoutOpen(true))} className="btn-primary flex-1 py-3.5 text-sm">
            Checkout Now
          </button>
        </div>
      </div>
    </div>
  );
}
