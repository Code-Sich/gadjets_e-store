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
        id: string | number;
        color: string;
        capacity: string;
      }>,
    ) => {
      console.log('removeFromCompareByKey called with', action.payload);
      console.log('current items before', state.items);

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
  },
});

export const {
  addToCompare,
  removeFromCompareByKey,
  clearCompare,
  clearCompareByCategory,
} = compareSlice.actions;

export default compareSlice.reducer;
