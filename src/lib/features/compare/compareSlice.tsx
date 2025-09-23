import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProductType } from '@/types/CategoryType';

interface CompareState {
  items: ProductType[];
}

const initialState: CompareState = {
  items: [],
};

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    addToCompare: (state, action: PayloadAction<ProductType>) => {
      const product = action.payload;

      const exists = state.items.some(
        (i) =>
          i.id === product.id &&
          i.color === product.color &&
          i.capacity === product.capacity,
      );

      if (!exists) state.items.push(product);
    },

    removeFromCompare: (state, action: PayloadAction<ProductType>) => {
      const product = action.payload;

      state.items = state.items.filter(
        (i) =>
          !(
            i.id === product.id &&
            i.color === product.color &&
            i.capacity === product.capacity
          ),
      );
    },

    clearCompare: (state) => {
      state.items = [];
    },

    clearCompareByCategory: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((p) => p.category !== action.payload);
    },
  },
});

export const {
  addToCompare,
  removeFromCompare,
  clearCompare,
  clearCompareByCategory,
} = compareSlice.actions;

export default compareSlice.reducer;
