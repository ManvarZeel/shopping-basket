import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GroceryItem {
  productId: string;
  quantity: number;
}

const initialState: GroceryItem[] = [];

const grocerySlice = createSlice({
  name: "grocery",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<string>) {
      const item = state.find(i => i.productId === action.payload);
      item ? item.quantity++ : state.push({ productId: action.payload, quantity: 1 });
    },
    removeItem(state, action: PayloadAction<string>) {
      return state.filter(i => i.productId !== action.payload);
    },
    decrementItem(state, action: PayloadAction<string>) {
        const item = state.find(i => i.productId === action.payload);
        if (!item) return;
      
        if (item.quantity === 1) {
          return state.filter(i => i.productId !== action.payload);
        } else {
          item.quantity--;
        }
      }
  },
});

export const { addItem, removeItem, decrementItem } = grocerySlice.actions;
export default grocerySlice.reducer;
