import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  category: '',
  brand: '',
  minPrice: 0,
  maxPrice: 10000,
  minRating: 0,
  sortBy: 'relevance',
  search: '',
  page: 1,
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setCategory: (state, action) => { state.category = action.payload; state.page = 1; },
    setBrand: (state, action) => { state.brand = action.payload; state.page = 1; },
    setPriceRange: (state, action) => {
      state.minPrice = action.payload.min;
      state.maxPrice = action.payload.max;
      state.page = 1;
    },
    setRating: (state, action) => { state.minRating = action.payload; state.page = 1; },
    setSortBy: (state, action) => { state.sortBy = action.payload; state.page = 1; },
    setSearch: (state, action) => { state.search = action.payload; state.page = 1; },
    setPage: (state, action) => { state.page = action.payload; },
    resetFilters: () => initialState,
  },
});

export const {
  setCategory, setBrand, setPriceRange, setRating,
  setSortBy, setSearch, setPage, resetFilters,
} = filterSlice.actions;

export default filterSlice.reducer;
export const selectFilters = (state) => state.filter;
