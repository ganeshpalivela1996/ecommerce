import { createSlice } from '@reduxjs/toolkit';

const PROMO_CODES = {
  SAVE10: { discount: 10, type: 'percent' },
  SAVE20: { discount: 20, type: 'percent' },
  FLAT50: { discount: 50, type: 'flat' },
  NEWUSER: { discount: 15, type: 'percent' },
  SUMMER30: { discount: 30, type: 'percent' },
};

const initialState = {
  items: [],
  promoCode: null,
  promoDiscount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1, selectedColor, selectedSize } = action.payload;
      const existing = state.items.find(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, product.stock);
      } else {
        state.items.push({ product, quantity, selectedColor, selectedSize });
      }
    },
    removeFromCart: (state, action) => {
      const { productId, selectedColor, selectedSize } = action.payload;
      state.items = state.items.filter(
        (item) =>
          !(item.product.id === productId &&
            item.selectedColor === selectedColor &&
            item.selectedSize === selectedSize)
      );
    },
    updateQuantity: (state, action) => {
      const { productId, quantity, selectedColor, selectedSize } = action.payload;
      const item = state.items.find(
        (i) =>
          i.product.id === productId &&
          i.selectedColor === selectedColor &&
          i.selectedSize === selectedSize
      );
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (i) =>
              !(i.product.id === productId &&
                i.selectedColor === selectedColor &&
                i.selectedSize === selectedSize)
          );
        } else {
          item.quantity = Math.min(quantity, item.product.stock);
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.promoCode = null;
      state.promoDiscount = 0;
    },
    applyPromoCode: (state, action) => {
      const code = action.payload.toUpperCase();
      const promo = PROMO_CODES[code];
      if (promo) {
        state.promoCode = code;
        const subtotal = state.items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
        if (promo.type === 'percent') {
          state.promoDiscount = (subtotal * promo.discount) / 100;
        } else {
          state.promoDiscount = Math.min(promo.discount, subtotal);
        }
      } else {
        state.promoCode = null;
        state.promoDiscount = 0;
      }
    },
    removePromoCode: (state) => {
      state.promoCode = null;
      state.promoDiscount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyPromoCode,
  removePromoCode,
} = cartSlice.actions;

export default cartSlice.reducer;

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectPromoCode = (state) => state.cart.promoCode;
export const selectPromoDiscount = (state) => state.cart.promoDiscount;
