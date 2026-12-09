import { configureStore } from '@reduxjs/toolkit'
import cartsReducer from "./cartSlice.js"
export const store = configureStore({
  reducer: {
    carts: cartsReducer,
  },
})