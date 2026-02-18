import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartOpen: false,
  checkoutOpen: false,
  notification: null,
  mobileMenuOpen: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleCart: (state) => { state.cartOpen = !state.cartOpen; },
    setCartOpen: (state, action) => { state.cartOpen = action.payload; },
    toggleCheckout: (state) => { state.checkoutOpen = !state.checkoutOpen; },
    setCheckoutOpen: (state, action) => { state.checkoutOpen = action.payload; },
    showNotification: (state, action) => { state.notification = action.payload; },
    clearNotification: (state) => { state.notification = null; },
    toggleMobileMenu: (state) => { state.mobileMenuOpen = !state.mobileMenuOpen; },
  },
});

export const {
  toggleCart, setCartOpen, toggleCheckout, setCheckoutOpen,
  showNotification, clearNotification, toggleMobileMenu,
} = uiSlice.actions;

export default uiSlice.reducer;
