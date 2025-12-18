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

    removeFromCompareByKey: (
      state,
      action: PayloadAction<{
        id: number | string;
        color: string;
        capacity: string;
      }>,
    ) => {
      const { id, color, capacity } = action.payload;
      state.items = state.items.filter(
        (i) => !(i.id === id && i.color === color && i.capacity === capacity),
      );
    },

    clearCompare: (state) => {
      state.items = [];
    },

    clearCompareByCategory: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((p) => p.category !== action.payload);
    },

    toggleCompare: (state, action: PayloadAction<ProductType>) => {
      const product = action.payload;
      const existsIndex = state.items.findIndex(
        (i) =>
          i.id === product.id &&
          i.color === product.color &&
          i.capacity === product.capacity,
      );

      if (existsIndex >= 0) {
        state.items.splice(existsIndex, 1);
      } else {
        state.items.push(product);
      }
    },
  },
});

export const {
  addToCompare,
  removeFromCompareByKey,
  clearCompare,
  clearCompareByCategory,
  toggleCompare,
} = compareSlice.actions;

export default compareSlice.reducer;
