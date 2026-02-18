'use client';

import Link from 'next/link';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleCart } from '@/store/slices/uiSlice';
import { selectCartCount } from '@/store/slices/cartSlice';
import { selectWishlistItems } from '@/store/slices/wishlistSlice';
import { useState, useEffect } from 'react';
import MiniCart from '@/components/cart/MiniCart';
import { usePathname } from 'next/navigation';
import { LuShoppingCart } from "react-icons/lu";
import { CiHeart } from "react-icons/ci";
import { IoIosSearch } from "react-icons/io";

export default function Navbar() {
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartCount);
  const wishlistItems = useAppSelector(selectWishlistItems);
  const cartOpen = useAppSelector((s) => s.ui.cartOpen);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMobileOpen(false), [pathname]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Shop' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-surface/95 backdrop-blur-xl border-b border-surface-border shadow-lg shadow-black/20`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-lg shadow-brand-500/30 group-hover:scale-110 transition-transform">
                <span className="text-white font-display font-bold text-sm">L</span>
              </div>
              <span className="font-display font-bold text-xl text-white">
                Luxe<span className="gradient-text">Shop</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${pathname === link.href ? 'text-brand-400' : 'text-slate-400 hover:text-white'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <Link href="/products" className="btn-ghost hidden sm:flex items-center gap-2 text-sm">
                <IoIosSearch className="w-4 h-4" />
                Search
              </Link>

              {/* Wishlist */}
              <Link href="/products" className="relative p-2 rounded-lg hover:bg-surface-elevated transition-colors">
                <CiHeart className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
                    {wishlistItems.length > 9 ? '9+' : wishlistItems.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => dispatch(toggleCart())}
                className="relative p-2 rounded-lg hover:bg-surface-elevated transition-colors"
              >
                <LuShoppingCart className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-xs rounded-full flex items-center justify-center font-medium animate-scale-in">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg hover:bg-surface-elevated transition-colors"
              >
                <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  {mobileOpen
                    ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-surface-border bg-surface/98 backdrop-blur-xl px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${pathname === link.href
                  ? 'bg-brand-600/20 text-brand-400'
                  : 'text-slate-400 hover:bg-surface-elevated hover:text-white'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>

      <MiniCart open={cartOpen} onClose={() => dispatch(toggleCart())} />

      {cartOpen && (
        <div
          className="fixed inset-0 modal-backdrop z-40"
          onClick={() => dispatch(toggleCart())}
        />
      )}
    </>
  );
}
