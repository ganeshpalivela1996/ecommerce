'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname, useSearchParams, useParams } from 'next/navigation';
import { CATEGORIES_DISPLAY } from '@/lib/api';
import ProductCard from '@/components/product/ProductCard';
import ProductCardSkeleton from '@/components/product/ProductCardSkeleton';
import { CiFilter } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { useSelector } from 'react-redux';

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Best Rated' },
  { value: 'newest', label: 'Newest' },
];

const RATING_OPTIONS = [4, 3, 2, 1];
const PRICE_RANGES = [
  { label: 'Under $25', min: 0, max: 25 },
  { label: '$25 - $100', min: 25, max: 100 },
  { label: '$100 - $500', min: 100, max: 500 },
  { label: '$500+', min: 500, max: 9999 },
];

const LIMIT = 20;

export default function ProductListingClient({
  initialProducts,
  total,
  categories,
  initialPage,
  initialSearch,
  initialCategory,
  initialSort,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const type = searchParams.get("type")

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState(initialSort);
  const [minRating, setMinRating] = useState(0);
  const [priceRange, setPriceRange] = useState(null);
  const [page, setPage] = useState(initialPage);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [totalCount, setTotalCount] = useState(total);
  const [loading, setLoading] = useState(false);

  const totalPages = Math.ceil(totalCount / LIMIT);

  const whislistProducts = useSelector(state => state.wishlist.items)
  console.log(whislistProducts, "wish")

  const updateURL = useCallback(
    (params) => {
      const current = new URLSearchParams(searchParams.toString());
      Object.entries(params).forEach(([k, v]) => {
        if (v) current.set(k, v);
        else current.delete(k);
      });
      router.push(`${pathname}?${current.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      let url = 'https://dummyjson.com/products';
      const params = [`limit=${LIMIT}`, `skip=${(page - 1) * LIMIT}`];

      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&` + params.join('&');
      } else if (category) {
        url = `https://dummyjson.com/products/category/${category}?` + params.join('&');
      } else {
        url += '?' + params.join('&');
      }

      if (sort === 'price_asc') url += '&sortBy=price&order=asc';
      else if (sort === 'price_desc') url += '&sortBy=price&order=desc';
      else if (sort === 'rating') url += '&sortBy=rating&order=desc';
      else if (sort === 'newest') url += '&sortBy=id&order=desc';

      const res = await fetch(url);
      const data = await res.json();

      let filtered = data.products;
      if (minRating > 0) filtered = filtered.filter((p) => p.rating >= minRating);
      if (priceRange) {
        const disc = (p) => p.price * (1 - p.discountPercentage / 100);
        filtered = filtered.filter((p) => disc(p) >= priceRange.min && disc(p) <= priceRange.max);
      }

      setProducts(filtered);
      setTotalCount(priceRange || minRating > 0 ? filtered.length : data.total);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }, [search, category, sort, page, minRating, priceRange]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSearch = (value) => {
    setSearch(value); setPage(1); setCategory('');
    updateURL({ search: value, category: '', page: '1' });
  };
  const handleCategory = (cat) => {
    setCategory(cat); setPage(1); setSearch('');
    updateURL({ category: cat, search: '', page: '1' });
    setSidebarOpen(false);
  };
  const handleSort = (value) => {
    setSort(value); setPage(1);
    updateURL({ sort: value, page: '1' });
  };
  const handlePage = (p) => {
    setPage(p); updateURL({ page: String(p) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const resetFilters = () => {
    setCategory(''); setSort('relevance'); setMinRating(0);
    setPriceRange(null); setSearch(''); setPage(1);
    updateURL({ category: '', sort: '', search: '', page: '1' });
  };

  const hasActiveFilters = category || sort !== 'relevance' || minRating > 0 || priceRange || search;

  function FilterSidebar() {
    return (
      <div className="space-y-6">
        {/* Category */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Category</h3>
          <div className="space-y-1 max-h-60 overflow-y-auto pr-1">
            <button
              onClick={() => handleCategory('')}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!category ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
            >All Products</button>
            {categories.map((cat) => {
              const name = CATEGORIES_DISPLAY[cat] || cat.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
              return (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${category === cat ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
                >{name}</button>
              );
            })}
          </div>
        </div>

        {/* Price */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Price Range</h3>
          <div className="space-y-1">
            <button
              onClick={() => setPriceRange(null)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${!priceRange ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
            >Any Price</button>
            {PRICE_RANGES.map((range) => (
              <button
                key={range.label}
                onClick={() => setPriceRange(range)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${priceRange?.label === range.label ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
              >{range.label}</button>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div>
          <h3 className="text-white font-semibold text-sm mb-3">Min. Rating</h3>
          <div className="space-y-1">
            <button
              onClick={() => setMinRating(0)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${minRating === 0 ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
            >Any Rating</button>
            {RATING_OPTIONS.map((r) => (
              <button
                key={r}
                onClick={() => setMinRating(r)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center gap-2 ${minRating === r ? 'bg-brand-600/30 text-brand-300 font-medium' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
              >
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} className={`w-3 h-3 ${i < r ? 'text-amber-400' : 'text-gray-600'}`} viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                {r}+ Stars
              </button>
            ))}
          </div>
        </div>

        {hasActiveFilters && (
          <button onClick={resetFilters} className="w-full text-center text-xs text-red-400 hover:text-red-300 transition-colors py-2 border border-red-900/30 rounded-lg hover:bg-red-900/10">
            ✕ Clear All Filters
          </button>
        )}
      </div>
    );
  }

  console.log([...type === "WHISLIST" ? products : products])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="section-title mb-1">
          {category ? (CATEGORIES_DISPLAY[category] || category) : search ? `Search: "${search}"` : 'All Products'}
        </h1>
        <p className="text-slate-500 text-sm">{loading ? 'Loading...' : `${totalCount} products found`}</p>
      </div>

      {/* Search + Sort */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="input pl-10 text-sm"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={sort}
            onChange={(e) => handleSort(e.target.value)}
            className="input text-sm min-w-[160px] appearance-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-surface-card">{opt.label}</option>
            ))}
          </select>
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden btn-secondary p-2.5 flex items-center gap-2 text-sm">
            <CiFilter className="w-4 h-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <div className="card p-5 sticky top-20">
            <h2 className="text-white font-bold mb-5 flex items-center gap-2">
              <CiFilter className="w-6 h-6 text-brand-400" />
              Filters
            </h2>
            <FilterSidebar />
          </div>
        </aside>

        {/* Products */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className={`grid gap-4 grid-cols-2 sm:grid-cols-3 xl:grid-cols-4`}>
              {Array.from({ length: 12 }).map((_, i) => <ProductCardSkeleton key={i} />)}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
              <div className="text-5xl">🔍</div>
              <h3 className="text-white text-xl font-bold">No products found</h3>
              <p className="text-slate-400 text-sm">Try adjusting your filters or search terms</p>
              <button onClick={resetFilters} className="btn-primary px-6">Reset Filters</button>
            </div>
          ) : (
            <div className={`grid gap-4 grid-cols-2 sm:grid-cols-3 xl:grid-cols-4`}>
              {products?.map((product, idx) => (
                <div key={product.id} className="animate-fade-in" style={{ animationDelay: `${idx * 0.03}s`, animationFillMode: 'both' }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {!loading && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button disabled={page === 1} onClick={() => handlePage(page - 1)} className="btn-secondary px-4 py-2 text-sm disabled:opacity-40">← Prev</button>
              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
                  const p = i + 1;
                  return (
                    <button
                      key={p}
                      onClick={() => handlePage(p)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium transition-colors ${p === page ? 'bg-brand-600 text-white' : 'text-slate-400 hover:bg-surface-elevated hover:text-white'}`}
                    >{p}</button>
                  );
                })}
                {totalPages > 7 && <span className="text-slate-500 px-1">…</span>}
              </div>
              <button disabled={page === totalPages} onClick={() => handlePage(page + 1)} className="btn-secondary px-4 py-2 text-sm disabled:opacity-40">Next →</button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {sidebarOpen && (
        <>
          <div className="fixed inset-0 modal-backdrop z-50" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-72 bg-surface-card border-r border-surface-border z-50 p-5 overflow-y-auto animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-white font-bold">Filters</h2>
              <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white">
                <RxCross2 />
              </button>
            </div>
            <FilterSidebar />
          </div>
        </>
      )}
    </div>
  );
}
