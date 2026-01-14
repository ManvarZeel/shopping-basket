import { configureStore } from "@reduxjs/toolkit";
import groceryReducer from "../features/grocery/grocerySlice";
import productsReducer from "../features/products/productsSlice";

export const store = configureStore({
  reducer: {
    grocery: groceryReducer,
    products: productsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;