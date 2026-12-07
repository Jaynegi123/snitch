import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authslice.js";
import productReducer from "../features/product/state/productslice.js";
import cartreducer from "../features/cart/state/cartslice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    product: productReducer,
    cart:cartreducer
  },
});
