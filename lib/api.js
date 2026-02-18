const BASE_URL = 'https://dummyjson.com';

export async function fetchProducts(params = {}) {
  const { limit = 20, skip = 0, search, category, sortBy, order } = params;
  let url;

  if (search) {
    url = `${BASE_URL}/products/search?q=${search}&limit=${limit}&skip=${skip}`;
  } else if (category) {
    url = `${BASE_URL}/products/category/${category}?limit=${limit}&skip=${skip}`;
  } else {
    url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
  }

  if (sortBy) url += `&sortBy=${sortBy}&order=${order || 'asc'}`;

  const res = await fetch(url, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(id) {
  const res = await fetch(`${BASE_URL}/products/${id}`, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Failed to fetch product ${id}`);
  return res.json();
}

export async function fetchCategories() {
  const res = await fetch(`${BASE_URL}/products/category-list`, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error('Failed to fetch categories');
  return res.json();
}

export async function fetchRelatedProducts(category, excludeId) {
  const res = await fetch(
    `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=10`,
    { next: { revalidate: 300 } }
  );
  if (!res.ok) return [];
  const data = await res.json();
  return data.products.filter((p) => p.id !== excludeId).slice(0, 6);
}

export function getDiscountedPrice(price, discountPercentage) {
  return Math.round(price * (1 - discountPercentage / 100) * 100) / 100;
}

export function formatPrice(price) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);
}

export const CATEGORIES_DISPLAY = {
  'smartphones': 'Smartphones',
  'laptops': 'Laptops',
  'fragrances': 'Fragrances',
  'skincare': 'Skincare',
  'groceries': 'Groceries',
  'home-decoration': 'Home Decor',
  'furniture': 'Furniture',
  'tops': 'Tops',
  'womens-dresses': 'Dresses',
  'womens-shoes': "Women's Shoes",
  'mens-shirts': "Men's Shirts",
  'mens-shoes': "Men's Shoes",
  'mens-watches': 'Watches',
  'womens-watches': "Women's Watches",
  'womens-bags': 'Bags',
  'womens-jewellery': 'Jewellery',
  'sunglasses': 'Sunglasses',
  'automotive': 'Automotive',
  'motorcycle': 'Motorcycle',
  'lighting': 'Lighting',
};

export const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Navy', hex: '#1e3a5f' },
  { name: 'Red', hex: '#dc2626' },
  { name: 'Green', hex: '#16a34a' },
  { name: 'Purple', hex: '#9333ea' },
];
